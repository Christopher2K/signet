import type { Bookmark, CreateBookmarkRequest } from "@signet/api";
import { createBookmarkMutation } from "@signet/api/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { getBookmarkError } from "./bookmarks-errors";
import {
  cacheCreatedBookmark,
  findDuplicateBookmarks,
  useBookmarkClient,
} from "./bookmarks-queries";
import {
  type BookmarkFormValues,
  bookmarkRequestToFormValues,
} from "./bookmarks-validation";

/** Duplicate lookup outcome that pauses creation for a confirmation. */
export type BookmarkCreateWarning = {
  bookmarks: Bookmark[];
  checkFailed: boolean;
};

/** Screen-independent services used by the create-bookmark flow. */
export type BookmarkCreateFlowServices = {
  createBookmark: (request: CreateBookmarkRequest) => Promise<Bookmark>;
  findDuplicates: (url: string) => Promise<Bookmark[]>;
  saveToCache: (bookmark: Bookmark) => void;
};

/** Dependencies accepted by the reusable create-bookmark controller. */
export type UseCreateBookmarkFlowControllerOptions = {
  onComplete: (bookmark: Bookmark) => void;
  services: BookmarkCreateFlowServices;
};

/** Public options for the bookmark-backed create flow. */
export type UseCreateBookmarkFlowOptions = {
  onComplete: (bookmark: Bookmark) => void;
};

/** State and commands shared by every bookmark-creation surface. */
export type CreateBookmarkFlow = {
  /** Returns to the editable form while keeping the submitted request. */
  backToForm: () => void;
  /** Whether the duplicate lookup is in flight. */
  checking: boolean;
  /** Values restored when the duplicate warning is dismissed. */
  initialValues?: BookmarkFormValues;
  /** Request waiting on duplicate confirmation. */
  pendingRequest?: CreateBookmarkRequest;
  /** Saves the pending request after a duplicate warning. */
  saveAnyway: () => Promise<void>;
  /** Whether a save-anyway request is in flight. */
  savingAnyway: boolean;
  /** Checks for duplicates, then saves or pauses for confirmation. */
  submit: (request: CreateBookmarkRequest) => Promise<void>;
  /** Duplicate warning that replaces the form. */
  warning?: BookmarkCreateWarning;
  /** Localized error key from a failed save-anyway request. */
  warningError?: string;
};

/**
 * Runs the duplicate-aware bookmark creation workflow.
 *
 * Async results are ignored after a later submission starts or the owning
 * screen unmounts, and reentry is blocked while a lookup or save is pending.
 */
export const useCreateBookmarkFlowController = ({
  onComplete,
  services,
}: UseCreateBookmarkFlowControllerOptions): CreateBookmarkFlow => {
  const [checking, setChecking] = useState(false);
  const [savingAnyway, setSavingAnyway] = useState(false);
  const [pendingRequest, setPendingRequest] = useState<
    CreateBookmarkRequest | undefined
  >(undefined);
  const [warning, setWarning] = useState<BookmarkCreateWarning>();
  const [warningError, setWarningError] = useState<string>();
  const mountedRef = useRef(true);
  const runRef = useRef(0);
  const activeRequestRef = useRef<CreateBookmarkRequest | undefined>(undefined);
  const checkingRef = useRef(false);
  const savingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      runRef.current += 1;
    };
  }, []);

  const isCurrentRun = useCallback(
    (run: number) => mountedRef.current && runRef.current === run,
    [],
  );

  const save = useCallback(
    async (request: CreateBookmarkRequest) => {
      const bookmark = await services.createBookmark(request);
      services.saveToCache(bookmark);
      return bookmark;
    },
    [services],
  );

  const submit = useCallback(
    async (request: CreateBookmarkRequest) => {
      if (checkingRef.current || savingRef.current) {
        return;
      }

      checkingRef.current = true;
      const run = runRef.current + 1;
      runRef.current = run;
      activeRequestRef.current = request;
      setPendingRequest(request);
      setChecking(true);
      setWarningError(undefined);

      let duplicates: Bookmark[];
      try {
        duplicates = await services.findDuplicates(request.url);
      } catch {
        checkingRef.current = false;
        if (isCurrentRun(run)) {
          setChecking(false);
          setWarning({ bookmarks: [], checkFailed: true });
        }
        return;
      }

      if (!isCurrentRun(run)) {
        checkingRef.current = false;
        return;
      }

      setChecking(false);
      checkingRef.current = false;

      if (duplicates.length > 0) {
        setWarning({ bookmarks: duplicates, checkFailed: false });
        return;
      }

      try {
        const bookmark = await save(request);
        if (isCurrentRun(run)) {
          onComplete(bookmark);
        }
      } finally {
        if (isCurrentRun(run)) {
          checkingRef.current = false;
        }
      }
    },
    [isCurrentRun, onComplete, save, services],
  );

  const saveAnyway = useCallback(async () => {
    const request = activeRequestRef.current;
    if (!request || checkingRef.current || savingRef.current) {
      return;
    }

    savingRef.current = true;
    const run = runRef.current;
    setSavingAnyway(true);
    setWarningError(undefined);

    try {
      const bookmark = await save(request);
      if (isCurrentRun(run)) {
        onComplete(bookmark);
      }
    } catch (error) {
      if (isCurrentRun(run)) {
        setWarningError(getBookmarkError(error).message);
      }
    } finally {
      savingRef.current = false;
      if (isCurrentRun(run)) {
        setSavingAnyway(false);
      }
    }
  }, [isCurrentRun, onComplete, save]);

  const backToForm = useCallback(() => {
    if (checkingRef.current || savingRef.current) {
      return;
    }
    runRef.current += 1;
    setWarning(undefined);
    setWarningError(undefined);
  }, []);

  return {
    backToForm,
    checking,
    initialValues: pendingRequest
      ? bookmarkRequestToFormValues(pendingRequest)
      : undefined,
    pendingRequest,
    saveAnyway,
    savingAnyway,
    submit,
    warning,
    warningError,
  };
};

/** Creates bookmarks through the app's API client and query cache. */
export const useCreateBookmarkFlow = ({
  onComplete,
}: UseCreateBookmarkFlowOptions): CreateBookmarkFlow => {
  const client = useBookmarkClient();
  const queryClient = useQueryClient();
  const mutation = useMutation(createBookmarkMutation({ client }));

  return useCreateBookmarkFlowController({
    onComplete,
    services: {
      createBookmark: async (request) =>
        (await mutation.mutateAsync({ body: request })).data,
      findDuplicates: (url) => findDuplicateBookmarks(queryClient, client, url),
      saveToCache: (bookmark) =>
        cacheCreatedBookmark(queryClient, client, bookmark),
    },
  });
};
