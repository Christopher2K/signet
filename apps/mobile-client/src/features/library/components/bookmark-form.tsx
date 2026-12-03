import type { CreateBookmarkRequest } from "@signet/api";
import type { BookmarkFormValues } from "@signet/core/bookmarks";
import { useBookmarkForm } from "@signet/core/bookmarks/react";
import {
  Button,
  colors,
  radii,
  spacing,
  TextAreaField,
  TextField,
  Typography,
} from "@signet/design-system";
import { useTranslation } from "@signet/locale/react";
import { Image } from "expo-image";
import type { ReactNode } from "react";
import { Keyboard, StyleSheet } from "react-native";
import { css, html } from "react-strict-dom";
import { BookmarkScreenLayout } from "./bookmark-screen-layout";

/** Native bookmark editor properties. */
type BookmarkFormProps = {
  children?: ReactNode;
  deleteError?: string;
  deletePending?: boolean;
  initialValues?: BookmarkFormValues;
  onCancel?: () => void;
  onDelete?: () => void;
  onSubmit: (request: CreateBookmarkRequest) => Promise<void>;
  pendingLabel?: string;
  submitLabel: string;
};

export const BookmarkForm = ({
  children,
  deleteError,
  deletePending = false,
  initialValues,
  onCancel,
  onDelete,
  onSubmit,
  pendingLabel,
  submitLabel,
}: BookmarkFormProps) => {
  const { t } = useTranslation("mobile");
  const {
    busy,
    fieldErrors,
    formError,
    pending,
    previewFailed,
    setPreviewFailed,
    submit,
    updateValue,
    values,
  } = useBookmarkForm({
    busy: deletePending,
    initialValues,
    onSubmit,
  });

  const handleSubmit = async () => {
    Keyboard.dismiss();
    await submit();
  };

  return (
    <BookmarkScreenLayout
      dockedAction={
        <Button
          disabled={busy}
          onClick={() => void handleSubmit()}
          size="lg"
          style={styles.action}
        >
          {pending ? (pendingLabel ?? t("actions.saving")) : submitLabel}
        </Button>
      }
    >
      {children}
      <html.div
        aria-busy={busy}
        data-layoutconformance="strict"
        style={styles.form}
      >
        <TextField
          autoCapitalize="none"
          autoComplete="url"
          autoFocus
          disabled={busy}
          error={fieldErrors.url ? t(fieldErrors.url) : undefined}
          id="native-bookmark-url"
          label={t("form.link")}
          onValueChange={(value) => updateValue("url", value)}
          placeholder="https://example.com/article"
          required
          size="lg"
          type="url"
          value={values.url}
        />
        <TextField
          disabled={busy}
          error={fieldErrors.title ? t(fieldErrors.title) : undefined}
          id="native-bookmark-title"
          label={t("form.title")}
          maxLength={200}
          onValueChange={(value) => updateValue("title", value)}
          placeholder={t("form.titlePlaceholder")}
          required
          size="lg"
          value={values.title}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="off"
          disabled={busy}
          error={fieldErrors.image ? t(fieldErrors.image) : undefined}
          id="native-bookmark-image"
          label={t("form.imageUrlOptional")}
          onValueChange={(value) => updateValue("image", value)}
          placeholder="https://example.com/image.jpg"
          size="lg"
          type="url"
          value={values.image}
        />
        {values.image.trim() && !fieldErrors.image ? (
          <html.div style={styles.preview}>
            {previewFailed ? (
              <Typography tone="secondary" variant="caption">
                {t("form.imagePreviewUnavailable")}
              </Typography>
            ) : (
              <Image
                accessibilityLabel={t("form.artworkPreview")}
                contentFit="cover"
                onError={() => setPreviewFailed(true)}
                source={{ uri: values.image.trim() }}
                style={nativeStyles.previewImage}
              />
            )}
          </html.div>
        ) : null}
        <TextAreaField
          disabled={busy}
          error={fieldErrors.notes ? t(fieldErrors.notes) : undefined}
          id="native-bookmark-notes"
          label={t("form.notesOptional")}
          maxLength={2000}
          onValueChange={(value) => updateValue("notes", value)}
          placeholder={t("form.notesPlaceholder")}
          rows={4}
          size="lg"
          value={values.notes}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="off"
          disabled={busy}
          error={fieldErrors.tags ? t(fieldErrors.tags) : undefined}
          id="native-bookmark-tags"
          label={t("form.tagsOptional")}
          onValueChange={(value) => updateValue("tags", value)}
          placeholder={t("form.tagsPlaceholder")}
          size="lg"
          value={values.tags}
        />
        <Typography tone="secondary" variant="caption">
          {t("form.tagsHint")}
        </Typography>
        {formError || deleteError ? (
          <Typography role="alert" style={styles.error} tone="danger">
            {t(formError ?? deleteError ?? "")}
          </Typography>
        ) : null}
        {onCancel || onDelete ? (
          <html.div style={styles.actions}>
            {onCancel ? (
              <Button
                disabled={busy}
                onClick={onCancel}
                size="lg"
                style={styles.action}
                variant="secondary"
              >
                {t("actions.cancel")}
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                disabled={busy}
                onClick={onDelete}
                size="lg"
                style={styles.action}
                variant="destructive"
              >
                {deletePending ? t("actions.deleting") : t("actions.delete")}
              </Button>
            ) : null}
          </html.div>
        ) : null}
      </html.div>
    </BookmarkScreenLayout>
  );
};

const nativeStyles = StyleSheet.create({
  previewImage: {
    borderRadius: 8,
    height: 160,
    width: "100%",
  },
});

const styles = css.create({
  form: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[4],
    width: "100%",
  },
  preview: {
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radii.md,
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "center",
    minHeight: 96,
    overflow: "hidden",
    padding: spacing[2],
  },
  error: {
    lineHeight: 1.5,
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[3],
    marginTop: spacing[2],
  },
  action: {
    alignSelf: "stretch",
    borderRadius: radii.lg,
  },
});
