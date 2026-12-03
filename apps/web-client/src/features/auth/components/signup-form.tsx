import { type SignupValues, validateSignup } from "@signet/core/auth";
import { useAuthForm } from "@signet/core/auth/react";
import { Button, TextField, Typography } from "@signet/design-system";
import { spacing } from "@signet/design-system/tokens.css";
import { useTranslation } from "@signet/locale/react";
import { useNavigate } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { css, html } from "react-strict-dom";
import { useAuth } from "../auth-context";

const initialValues: SignupValues = { email: "", name: "", password: "" };

export const SignupForm = () => {
  const { t } = useTranslation("web");
  const navigate = useNavigate();
  const { signup } = useAuth();
  const { fieldErrors, formError, pending, submit, updateValue, values } =
    useAuthForm<SignupValues, SignupValues>({
      initialValues,
      onSubmit: async (request) => {
        await signup(request);
        await navigate({ to: "/", replace: true });
      },
      toRequest: (current) => ({
        ...current,
        email: current.email.trim(),
        name: current.name.trim(),
      }),
      validate: validateSignup,
    });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submit();
  };

  return (
    <html.form
      {...{ noValidate: true, onSubmit: handleSubmit }}
      aria-busy={pending}
      style={styles.form}
    >
      <TextField
        autoComplete="name"
        disabled={pending}
        error={fieldErrors.name ? t(fieldErrors.name) : undefined}
        id="signup-name"
        label={t("auth.fields.name")}
        maxLength={100}
        name="name"
        onValueChange={(value) => updateValue("name", value)}
        placeholder={t("auth.placeholders.name")}
        required
        type="text"
        value={values.name}
      />
      <TextField
        autoComplete="email"
        disabled={pending}
        error={fieldErrors.email ? t(fieldErrors.email) : undefined}
        id="signup-email"
        label={t("auth.fields.email")}
        name="email"
        onValueChange={(value) => updateValue("email", value)}
        placeholder={t("auth.placeholders.email")}
        required
        type="email"
        value={values.email}
      />
      <TextField
        autoComplete="new-password"
        disabled={pending}
        error={fieldErrors.password ? t(fieldErrors.password) : undefined}
        id="signup-password"
        label={t("auth.fields.password")}
        maxLength={128}
        minLength={12}
        name="password"
        onValueChange={(value) => updateValue("password", value)}
        required
        type="password"
        value={values.password}
      />
      <Typography as="p" tone="secondary" variant="caption">
        {t("auth.signup.passwordHint")}
      </Typography>
      {formError ? (
        <Typography
          as="p"
          role="alert"
          style={styles.error}
          tone="danger"
          variant="caption"
        >
          {t(formError)}
        </Typography>
      ) : null}
      <Button disabled={pending} style={styles.submit} type="submit">
        {pending ? t("auth.signup.pending") : t("auth.signup.title")}
      </Button>
    </html.form>
  );
};

const styles = css.create({
  form: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[4],
    width: "100%",
  },
  error: {
    lineHeight: 1.5,
  },
  submit: {
    alignSelf: "flex-start",
    marginTop: spacing[2],
  },
});
