import { useCallback, useEffect, useRef, useState } from "react";
import { toAuthError } from "./auth-errors";
import type { FormFieldErrors } from "./auth-validation";

/** Options for the shared login and signup form lifecycle. */
export type UseAuthFormOptions<TValues, TRequest> = {
  /** Initial field values, optionally derived after mount. */
  initialValues: TValues | (() => TValues);
  /** Submits the normalized request and routes or reports completion. */
  onSubmit: (request: TRequest) => Promise<void>;
  /** Converts validated form values into the request shape. */
  toRequest: (values: TValues) => TRequest;
  /** Client validation, including any platform-specific fields. */
  validate: (values: TValues) => FormFieldErrors<TValues>;
};

/** State and commands shared by the login and signup forms. */
export type AuthFormController<TValues> = {
  /** Field-specific validation or server errors. */
  fieldErrors: FormFieldErrors<TValues>;
  /** Form-level validation or server error key. */
  formError?: string;
  /** Whether a submission is in flight. */
  pending: boolean;
  /** Validates and submits the current values. */
  submit: () => Promise<void>;
  /** Updates one field and clears its validation error. */
  updateValue: (field: keyof TValues, value: string) => void;
  /** Current field values. */
  values: TValues;
};

const resolveInitialValues = <TValues>(
  initialValues: TValues | (() => TValues),
): TValues =>
  typeof initialValues === "function"
    ? (initialValues as () => TValues)()
    : initialValues;

/**
 * Owns authentication form state, validation, and server error projection.
 *
 * Routing, keyboard dismissal, and platform-specific server URL
 * normalization stay with each client.
 */
export const useAuthForm = <TValues, TRequest>({
  initialValues,
  onSubmit,
  toRequest,
  validate,
}: UseAuthFormOptions<TValues, TRequest>): AuthFormController<TValues> => {
  const [values, setValues] = useState<TValues>(() =>
    resolveInitialValues(initialValues),
  );
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors<TValues>>({});
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const updateValue = useCallback((field: keyof TValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setFormError(undefined);
  }, []);

  const submit = useCallback(async () => {
    if (pendingRef.current) {
      return;
    }

    const errors = validate(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    pendingRef.current = true;
    setPending(true);
    setFormError(undefined);

    try {
      await onSubmit(toRequest(values));
    } catch (error) {
      const authError = toAuthError(error);
      const serverFields: FormFieldErrors<TValues> = {};
      for (const field of Object.keys(values as object) as (keyof TValues)[]) {
        serverFields[field] = authError.fieldErrors[String(field)]?.[0];
      }
      if (mountedRef.current) {
        setFieldErrors(serverFields);
        setFormError(
          Object.values(serverFields).some(Boolean)
            ? undefined
            : authError.message,
        );
      }
    } finally {
      pendingRef.current = false;
      if (mountedRef.current) {
        setPending(false);
      }
    }
  }, [onSubmit, toRequest, validate, values]);

  return {
    fieldErrors,
    formError,
    pending,
    submit,
    updateValue,
    values,
  };
};
