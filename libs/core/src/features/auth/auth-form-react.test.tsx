// @vitest-environment jsdom

import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuthError } from "./auth-errors";
import { useAuthForm } from "./auth-form-react";
import { validateLogin, validateSignup } from "./auth-validation";

type LoginValues = {
  email: string;
  password: string;
  serverUrl?: string;
};

describe("useAuthForm", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("seeds, updates, and clears field errors", async () => {
    const { result } = renderHook(() =>
      useAuthForm<LoginValues, LoginValues>({
        initialValues: { email: "", password: "" },
        onSubmit: vi.fn(),
        toRequest: (values) => values,
        validate: validateLogin,
      }),
    );

    await act(async () => {
      await result.current.submit();
    });
    expect(result.current.fieldErrors.email).toBeDefined();

    act(() => result.current.updateValue("email", "name@example.com"));

    expect(result.current.values.email).toBe("name@example.com");
    expect(result.current.fieldErrors.email).toBeUndefined();
  });

  it("normalizes through the injected request converter", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const { result } = renderHook(() =>
      useAuthForm<LoginValues, LoginValues>({
        initialValues: {
          email: " name@example.com ",
          password: "a secure password",
        },
        onSubmit,
        toRequest: (values) => ({
          ...values,
          email: values.email.trim(),
        }),
        validate: validateLogin,
      }),
    );

    await act(async () => {
      await result.current.submit();
    });

    expect(onSubmit).toHaveBeenCalledWith({
      email: "name@example.com",
      password: "a secure password",
    });
    expect(result.current.pending).toBe(false);
  });

  it("validates platform-specific fields through the injected validator", async () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() =>
      useAuthForm<LoginValues, LoginValues>({
        initialValues: {
          email: "name@example.com",
          password: "a secure password",
          serverUrl: "",
        },
        onSubmit,
        toRequest: (values) => values,
        validate: (values) => ({
          ...validateLogin(values),
          ...(values.serverUrl ? {} : { serverUrl: "server-required" }),
        }),
      }),
    );

    await act(async () => {
      await result.current.submit();
    });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current.fieldErrors.serverUrl).toBe("server-required");
  });

  it("projects validation errors from the server", async () => {
    const onSubmit = vi.fn().mockRejectedValue(
      new AuthError("check fields", "validation", {
        email: ["Already registered."],
      }),
    );
    const { result } = renderHook(() =>
      useAuthForm<LoginValues, LoginValues>({
        initialValues: { email: "name@example.com", password: "short" },
        onSubmit,
        toRequest: (values) => values,
        validate: validateLogin,
      }),
    );

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.fieldErrors.email).toBe("Already registered.");
    expect(result.current.formError).toBeUndefined();
  });

  it("shows a form-level error when the server reports no fields", async () => {
    const onSubmit = vi
      .fn()
      .mockRejectedValue(new AuthError("check credentials"));
    const { result } = renderHook(() =>
      useAuthForm<LoginValues, LoginValues>({
        initialValues: { email: "name@example.com", password: "short" },
        onSubmit,
        toRequest: (values) => values,
        validate: validateLogin,
      }),
    );

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.formError).toBe("check credentials");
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
      useAuthForm<LoginValues, LoginValues>({
        initialValues: {
          email: "name@example.com",
          password: "a secure password",
        },
        onSubmit,
        toRequest: (values) => values,
        validate: validateLogin,
      }),
    );

    let first: Promise<void> | undefined;
    act(() => {
      first = result.current.submit();
      void result.current.submit();
    });

    expect(onSubmit).toHaveBeenCalledOnce();

    await act(async () => {
      finish();
      await first;
    });
  });

  it("validates with the injected signup schema", async () => {
    const { result } = renderHook(() =>
      useAuthForm<
        { email: string; name: string; password: string },
        { email: string; name: string; password: string }
      >({
        initialValues: { email: "", name: "", password: "short" },
        onSubmit: vi.fn(),
        toRequest: (values) => values,
        validate: validateSignup,
      }),
    );

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.fieldErrors.email).toBeDefined();
    expect(result.current.fieldErrors.name).toBeDefined();
    expect(result.current.fieldErrors.password).toBeDefined();
  });
});
