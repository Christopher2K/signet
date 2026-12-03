import { normalizeServerUrl } from "@signet/core/auth";
import { useAuth, useAuthForm } from "@signet/core/auth/react";
import { Button, spacing, TextField, Typography } from "@signet/design-system";
import { useTranslation } from "@signet/locale/react";
import { useRouter } from "expo-router";
import { Keyboard } from "react-native";
import { css, html } from "react-strict-dom";
import type { LoginValues } from "../types";
import { validateLogin } from "../validation";

export const LoginForm = () => {
  const router = useRouter();
  const { login, serverUrl } = useAuth();
  const { t } = useTranslation("mobile");
  const { fieldErrors, formError, pending, submit, updateValue, values } =
    useAuthForm<LoginValues, LoginValues>({
      initialValues: () => ({
        email: "",
        password: "",
        serverUrl,
      }),
      onSubmit: async (request) => {
        await login(request);
        router.replace("/");
      },
      toRequest: (current) => ({
        ...current,
        email: current.email.trim(),
        serverUrl: normalizeServerUrl(current.serverUrl),
      }),
      validate: validateLogin,
    });

  const handleSubmit = async () => {
    Keyboard.dismiss();
    await submit();
  };

  return (
    <>
      <html.div aria-busy={pending} style={strictStyles.form}>
        <TextField
          autoCapitalize="none"
          autoComplete="off"
          disabled={pending}
          error={fieldErrors.serverUrl ? t(fieldErrors.serverUrl) : undefined}
          id="login-server-url"
          label={t("auth.serverUrl")}
          name="serverUrl"
          onValueChange={(value) => updateValue("serverUrl", value)}
          placeholder="https://signet.example.com"
          required
          size="lg"
          type="url"
          value={values.serverUrl}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="email"
          disabled={pending}
          error={fieldErrors.email ? t(fieldErrors.email) : undefined}
          id="login-email"
          label={t("auth.email")}
          name="email"
          onValueChange={(value) => updateValue("email", value)}
          placeholder="name@example.com"
          required
          size="lg"
          type="email"
          value={values.email}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="current-password"
          disabled={pending}
          error={fieldErrors.password ? t(fieldErrors.password) : undefined}
          id="login-password"
          label={t("auth.password")}
          maxLength={128}
          name="password"
          onValueChange={(value) => updateValue("password", value)}
          required
          size="lg"
          type="password"
          value={values.password}
        />
        {formError ? (
          <Typography
            as="p"
            role="alert"
            style={strictStyles.error}
            tone="danger"
            variant="caption"
          >
            {t(formError)}
          </Typography>
        ) : null}
        <Button
          disabled={pending}
          onClick={() => void handleSubmit()}
          size="lg"
          style={strictStyles.submit}
        >
          {pending ? t("auth.loggingIn") : t("auth.logIn")}
        </Button>
      </html.div>
      <html.button
        onClick={() => router.push("/signup")}
        role="link"
        style={styles.footer}
        type="button"
      >
        <Typography tone="secondary">
          {t("auth.newToSignet")}{" "}
          <Typography style={strictStyles.link} tone="accent">
            {t("auth.createAccount")}
          </Typography>
        </Typography>
      </html.button>
    </>
  );
};

const styles = css.create({
  footer: {
    alignItems: "center",
    backgroundColor: "transparent",
    borderStyle: "none",
    boxSizing: "border-box",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    minHeight: 44,
    opacity: {
      default: 1,
      ":active": 0.6,
    },
    padding: 0,
    width: "100%",
  },
});

const strictStyles = css.create({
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
    alignSelf: "stretch",
    marginTop: spacing[2],
  },
  link: {
    fontWeight: "700",
  },
});
