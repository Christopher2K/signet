import { type LoginValues, validateLogin } from "@signet/core/auth";
import { useAuthForm } from "@signet/core/auth/react";
import { Button, TextField, Typography } from "@signet/design-system";
import { spacing } from "@signet/design-system/tokens.css";
import { useTranslation } from "@signet/locale/react";
import { useNavigate } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { css, html } from "react-strict-dom";
import { useAuth } from "../auth-context";

const initialValues: LoginValues = { email: "", password: "" };

export const LoginForm = () => {
  const { t } = useTranslation("web");
  const navigate = useNavigate();
  const { login } = useAuth();
  const { fieldErrors, formError, pending, submit, updateValue, values } =
    useAuthForm<LoginValues, LoginValues>({
      initialValues,
      onSubmit: async (request) => {
        await login(request);
        await navigate({ to: "/", replace: true });
      },
      toRequest: (current) => ({ ...current, email: current.email.trim() }),
      validate: validateLogin,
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
        autoComplete="email"
        disabled={pending}
        error={fieldErrors.email ? t(fieldErrors.email) : undefined}
        id="login-email"
        label={t("auth.fields.email")}
        name="email"
        onValueChange={(value) => updateValue("email", value)}
        placeholder={t("auth.placeholders.email")}
        required
        type="email"
        value={values.email}
      />
      <TextField
        autoComplete="current-password"
        disabled={pending}
        error={fieldErrors.password ? t(fieldErrors.password) : undefined}
        id="login-password"
        label={t("auth.fields.password")}
        maxLength={128}
        name="password"
        onValueChange={(value) => updateValue("password", value)}
        required
        type="password"
        value={values.password}
      />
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
        {pending ? t("auth.login.pending") : t("auth.login.title")}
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
