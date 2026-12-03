import type { CreateBookmarkRequest } from "@signet/api";
import { useCallback, useEffect, useRef, useState } from "react";
import { getBookmarkError } from "./bookmarks-errors";
import {
  type BookmarkFormErrors,
  type BookmarkFormValues,
  emptyBookmarkValues,
  toBookmarkRequest,
  validateBookmark,
} from "./bookmarks-validation";

const fieldFocusOrder: (keyof BookmarkFormValues)[] = [
  "url",
  "title",
  "image",
  "notes",
];

/** Outcome of a bookmark form submission attempt. */
export type BookmarkFormSubmitResult =
  | { firstInvalidField?: keyof BookmarkFormValues; status: "invalid" }
  | { status: "submitted" };

/** Options for the shared bookmark form controller. */
export type UseBookmarkFormOptions = {
  /** Extra pending work owned by the screen, such as an external delete. */
  busy?: boolean;
  initialValues?: BookmarkFormValues;
  onSubmit: (request: CreateBookmarkRequest) => Promise<void>;
};

/** State and commands shared by every bookmark editor. */
export type BookmarkFormController = {
  /** Combined local and screen-owned pending state. */
  busy: boolean;
  /** Field-specific validation or server errors. */
  fieldErrors: BookmarkFormErrors;
  /** Form-level validation or server error key. */
  formError?: string;
  /** Whether this form's own submission is in flight. */
  pending: boolean;
  /** Whether the current image preview failed to load. */
  previewFailed: boolean;
  /** Records that the current image preview failed to load. */
  setPreviewFailed: (failed: boolean) => void;
  /** Validates and submits the current values. */
  submit: () => Promise<BookmarkFormSubmitResult>;
  /** Updates one field and clears its validation error. */
  updateValue: (field: keyof BookmarkFormValues, value: string) => void;
  /** Current editable values. */
  values: BookmarkFormValues;
};

/**
 * Owns bookmark form state, validation, and submission projection.
 *
 * Presentation, focus management, keyboard dismissal, and delete ownership
 * stay with each client.
 */
export const useBookmarkForm = ({
  busy: screenBusy = false,
  initialValues = emptyBookmarkValues,
  onSubmit,
}: UseBookmarkFormOptions): BookmarkFormController => {
  const [values, setValues] = useState(initialValues);
  const [fieldErrors, setFieldErrors] = useState<BookmarkFormErrors>({});
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const pendingRef = useRef(false);
  const mountedRef = useRef(true);
  const busy = pending || screenBusy;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const updateValue = useCallback(
    (field: keyof BookmarkFormValues, value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      setFieldErrors((current) => ({ ...current, [field]: undefined }));
      setFormError(undefined);
      if (field === "image") {
        setPreviewFailed(false);
      }
    },
    [],
  );

  const submit = useCallback(async (): Promise<BookmarkFormSubmitResult> => {
    if (pendingRef.current || screenBusy) {
      return { status: "submitted" };
    }

    const errors = validateBookmark(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return {
        firstInvalidField: fieldFocusOrder.find((field) => errors[field]),
        status: "invalid",
      };
    }

    pendingRef.current = true;
    setPending(true);
    setFormError(undefined);

    try {
      await onSubmit(toBookmarkRequest(values));
      return { status: "submitted" };
    } catch (error) {
      const bookmarkError = getBookmarkError(error);
      if (mountedRef.current) {
        setFieldErrors(bookmarkError.fieldErrors);
        setFormError(
          Object.values(bookmarkError.fieldErrors).some(Boolean)
            ? undefined
            : bookmarkError.message,
        );
      }
      return { status: "submitted" };
    } finally {
      pendingRef.current = false;
      if (mountedRef.current) {
        setPending(false);
      }
    }
  }, [onSubmit, screenBusy, values]);

  return {
    busy,
    fieldErrors,
    formError,
    pending,
    previewFailed,
    setPreviewFailed,
    submit,
    updateValue,
    values,
  };
};
