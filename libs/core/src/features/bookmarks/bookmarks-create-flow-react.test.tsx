// @vitest-environment jsdom

import type { Bookmark, CreateBookmarkRequest } from "@signet/api";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  type BookmarkCreateFlowServices,
  useCreateBookmarkFlowController,
} from "./bookmarks-create-flow-react";

const bookmark: Bookmark = {
  createdAt: "2026-01-01T00:00:00Z",
  icon: null,
  id: "bookmark-1",
  image: null,
  notes: null,
  ownerId: "owner-1",
  tags: [],
  title: "Example",
  updatedAt: "2026-01-01T00:00:00Z",
  url: "https://example.com",
};

const request: CreateBookmarkRequest = {
  image: null,
  notes: null,
  tags: [],
  title: "Example",
  url: "https://example.com",
};

type Deferred<TValue> = {
  promise: Promise<TValue>;
  reject: (reason?: unknown) => void;
  resolve: (value: TValue) => void;
};

const createDeferred = <TValue,>(): Deferred<TValue> => {
  let resolve: (value: TValue) => void = () => undefined;
  let reject: (reason?: unknown) => void = () => undefined;
  const promise = new Promise<TValue>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, reject, resolve };
};

const createServices = (
  overrides: Partial<BookmarkCreateFlowServices> = {},
): BookmarkCreateFlowServices => ({
  createBookmark: vi.fn().mockResolvedValue(bookmark),
  findDuplicates: vi.fn().mockResolvedValue([]),
  saveToCache: vi.fn(),
  ...overrides,
});

const renderFlow = (
  services: BookmarkCreateFlowServices,
  onComplete = vi.fn(),
) =>
  renderHook(() => useCreateBookmarkFlowController({ onComplete, services }));

describe("useCreateBookmarkFlowController", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("saves immediately when no duplicates are found", async () => {
    const services = createServices();
    const onComplete = vi.fn();
    const { result } = renderFlow(services, onComplete);

    await act(() => result.current.submit(request));

    expect(services.findDuplicates).toHaveBeenCalledWith(request.url);
    expect(services.createBookmark).toHaveBeenCalledWith(request);
    expect(services.saveToCache).toHaveBeenCalledWith(bookmark);
    expect(onComplete).toHaveBeenCalledWith(bookmark);
    expect(result.current.checking).toBe(false);
    expect(result.current.warning).toBeUndefined();
  });

  it("pauses on duplicates instead of saving", async () => {
    const duplicate = { ...bookmark, id: "bookmark-2" };
    const services = createServices({
      findDuplicates: vi.fn().mockResolvedValue([duplicate]),
    });
    const onComplete = vi.fn();
    const { result } = renderFlow(services, onComplete);

    await act(() => result.current.submit(request));

    expect(services.createBookmark).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    expect(result.current.warning).toEqual({
      bookmarks: [duplicate],
      checkFailed: false,
    });
    expect(result.current.pendingRequest).toEqual(request);
  });

  it("warns but allows a deliberate save when the lookup fails", async () => {
    const services = createServices({
      findDuplicates: vi.fn().mockRejectedValue(new TypeError("offline")),
    });
    const { result } = renderFlow(services);

    await act(() => result.current.submit(request));

    expect(result.current.warning).toEqual({
      bookmarks: [],
      checkFailed: true,
    });
    expect(result.current.checking).toBe(false);

    await act(() => result.current.saveAnyway());

    expect(services.createBookmark).toHaveBeenCalledWith(request);
  });

  it("reports a failed initial save without completing", async () => {
    const services = createServices({
      createBookmark: vi.fn().mockRejectedValue(new TypeError("unavailable")),
    });
    const onComplete = vi.fn();
    const { result } = renderFlow(services, onComplete);

    await act(async () => {
      await expect(result.current.submit(request)).rejects.toBeInstanceOf(
        TypeError,
      );
    });

    expect(onComplete).not.toHaveBeenCalled();
    expect(result.current.checking).toBe(false);
  });

  it("projects save-anyway failures into the warning", async () => {
    const services = createServices({
      createBookmark: vi
        .fn()
        .mockRejectedValue({ error: { code: "conflict" } }),
      findDuplicates: vi.fn().mockResolvedValue([bookmark]),
    });
    const { result } = renderFlow(services);

    await act(() => result.current.submit(request));
    await act(() => result.current.saveAnyway());

    expect(result.current.warningError).toBeDefined();
    expect(result.current.savingAnyway).toBe(false);
  });

  it("restores the submitted request after returning to the form", async () => {
    const services = createServices({
      findDuplicates: vi.fn().mockResolvedValue([bookmark]),
    });
    const { result } = renderFlow(services);

    await act(() => result.current.submit(request));
    act(() => result.current.backToForm());

    expect(result.current.warning).toBeUndefined();
    expect(result.current.pendingRequest).toEqual(request);
    expect(result.current.initialValues).toEqual({
      image: "",
      notes: "",
      tags: "",
      title: "Example",
      url: "https://example.com",
    });

    await act(() => result.current.submit(request));
    expect(services.findDuplicates).toHaveBeenCalledTimes(2);
  });

  it("ignores reentry while the lookup is pending", async () => {
    const lookup = createDeferred<Bookmark[]>();
    const services = createServices({
      findDuplicates: vi.fn().mockReturnValue(lookup.promise),
    });
    const { result } = renderFlow(services);

    let first: Promise<void> | undefined;
    act(() => {
      first = result.current.submit(request);
      void result.current.submit(request);
    });

    expect(services.findDuplicates).toHaveBeenCalledOnce();

    await act(async () => {
      lookup.resolve([]);
      await first;
    });

    expect(services.createBookmark).toHaveBeenCalledOnce();
  });

  it("ignores delayed lookups after unmount", async () => {
    const lookup = createDeferred<Bookmark[]>();
    const services = createServices({
      findDuplicates: vi.fn().mockReturnValue(lookup.promise),
    });
    const onComplete = vi.fn();
    const { result, unmount } = renderFlow(services, onComplete);
    let submission: Promise<void> | undefined;

    act(() => {
      submission = result.current.submit(request);
    });
    unmount();

    await act(async () => {
      lookup.resolve([]);
      await submission;
    });

    expect(services.createBookmark).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    await waitFor(() => expect(services.saveToCache).not.toHaveBeenCalled());
  });
});
