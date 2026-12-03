import { normalizeServerUrl } from "@signet/core/auth";
import { useAuth, useAuthForm } from "@signet/core/auth/react";
import { Button, spacing, TextField, Typography } from "@signet/design-system";
import { useTranslation } from "@signet/locale/react";
import { useRouter } from "expo-router";
import { Keyboard } from "react-native";
import { css, html } from "react-strict-dom";
import type { SignupValues } from "../types";
import { validateSignup } from "../validation";

export const SignupForm = () => {
  const router = useRouter();
  const { serverUrl, signup } = useAuth();
  const { t } = useTranslation("mobile");
  const { fieldErrors, formError, pending, submit, updateValue, values } =
    useAuthForm<SignupValues, SignupValues>({
      initialValues: () => ({
        email: "",
        name: "",
        password: "",
        serverUrl,
      }),
      onSubmit: async (request) => {
        await signup(request);
        router.replace("/");
      },
      toRequest: (current) => ({
        ...current,
        email: current.email.trim(),
        name: current.name.trim(),
        serverUrl: normalizeServerUrl(current.serverUrl),
      }),
      validate: validateSignup,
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
          id="signup-server-url"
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
          autoComplete="name"
          disabled={pending}
          error={fieldErrors.name ? t(fieldErrors.name) : undefined}
          id="signup-name"
          label={t("auth.name")}
          maxLength={100}
          name="name"
          onValueChange={(value) => updateValue("name", value)}
          placeholder={t("auth.namePlaceholder")}
          required
          size="lg"
          type="text"
          value={values.name}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="email"
          disabled={pending}
          error={fieldErrors.email ? t(fieldErrors.email) : undefined}
          id="signup-email"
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
          autoComplete="new-password"
          disabled={pending}
          error={fieldErrors.password ? t(fieldErrors.password) : undefined}
          id="signup-password"
          label={t("auth.password")}
          maxLength={128}
          name="password"
          onValueChange={(value) => updateValue("password", value)}
          required
          size="lg"
          type="password"
          value={values.password}
        />
        <Typography as="p" tone="secondary" variant="caption">
          {t("auth.passwordHint")}
        </Typography>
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
          {pending ? t("auth.creatingAccount") : t("auth.createAccount")}
        </Button>
      </html.div>
      <html.button
        onClick={() => router.push("/login")}
        role="link"
        style={styles.footer}
        type="button"
      >
        <Typography tone="secondary">
          {t("auth.alreadyHaveAccount")}{" "}
          <Typography style={strictStyles.link} tone="accent">
            {t("auth.logIn")}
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
