// @vitest-environment jsdom

import type { CreateBookmarkRequest } from "@signet/api";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useBookmarkForm } from "./bookmarks-form-react";

const emptyValues = {
  image: "",
  notes: "",
  tags: "",
  title: "",
  url: "",
};

const validValues = {
  image: "",
  notes: "",
  tags: "",
  title: "Example",
  url: "https://example.com/article",
};

describe("useBookmarkForm", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("updates values and clears the edited field error", async () => {
    const { result } = renderHook(() => useBookmarkForm({ onSubmit: vi.fn() }));

    await act(async () => {
      await result.current.submit();
    });
    expect(result.current.fieldErrors.url).toBeDefined();
    expect(result.current.fieldErrors.title).toBeDefined();

    act(() => result.current.updateValue("url", "https://example.com"));
    act(() => result.current.updateValue("title", "Example"));

    expect(result.current.values).toEqual({
      ...emptyValues,
      title: "Example",
      url: "https://example.com",
    });
    expect(result.current.fieldErrors.url).toBeUndefined();
    expect(result.current.fieldErrors.title).toBeUndefined();
  });

  it("reports the first invalid field without submitting", async () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() => useBookmarkForm({ onSubmit }));
    act(() => result.current.updateValue("url", "not-a-url"));

    let outcome: Awaited<ReturnType<typeof result.current.submit>> | undefined;
    await act(async () => {
      outcome = await result.current.submit();
    });

    expect(outcome).toEqual({
      firstInvalidField: "url",
      status: "invalid",
    });
    expect(result.current.fieldErrors.url).toBeDefined();
    expect(result.current.fieldErrors.title).toBeDefined();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("converts and submits valid values", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const { result } = renderHook(() =>
      useBookmarkForm({ initialValues: validValues, onSubmit }),
    );
    act(() => result.current.updateValue("tags", "One, two, one"));

    await act(async () => {
      await result.current.submit();
    });

    expect(onSubmit).toHaveBeenCalledWith({
      image: null,
      notes: null,
      tags: ["one", "two"],
      title: "Example",
      url: "https://example.com/article",
    } satisfies CreateBookmarkRequest);
    expect(result.current.pending).toBe(false);
  });

  it("projects server field errors and form errors", async () => {
    const onSubmit = vi
      .fn()
      .mockRejectedValueOnce({
        error: { details: { title: ["Title is taken."] } },
      })
      .mockRejectedValueOnce(new TypeError("offline"));
    const { result } = renderHook(() =>
      useBookmarkForm({ initialValues: validValues, onSubmit }),
    );

    await act(async () => {
      await result.current.submit();
    });
    expect(result.current.fieldErrors.title).toBe("Title is taken.");
    expect(result.current.formError).toBeUndefined();

    await act(async () => {
      await result.current.submit();
    });
    expect(result.current.formError).toBe("common:errors.unavailable");
  });

  it("ignores reentry while a submission is pending", async () => {
    let finish: () => void = () => undefined;
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    const { result } = renderHook(() =>
      useBookmarkForm({ initialValues: validValues, onSubmit }),
    );

    let first: Promise<unknown> | undefined;
    act(() => {
      first = result.current.submit();
      void result.current.submit();
    });

    expect(onSubmit).toHaveBeenCalledOnce();
    expect(result.current.pending).toBe(true);

    await act(async () => {
      finish();
      await first;
    });

    expect(result.current.pending).toBe(false);
  });

  it("includes screen-owned pending work in busy", () => {
    const { result } = renderHook(() =>
      useBookmarkForm({ busy: true, onSubmit: vi.fn() }),
    );

    expect(result.current.busy).toBe(true);
  });

  it("clears the preview failure when the image changes", async () => {
    const { result } = renderHook(() =>
      useBookmarkForm({ initialValues: validValues, onSubmit: vi.fn() }),
    );

    act(() => result.current.setPreviewFailed(true));
    expect(result.current.previewFailed).toBe(true);

    await act(async () => {
      result.current.updateValue("image", "https://example.com/a.png");
    });
    expect(result.current.previewFailed).toBe(false);
  });
});
