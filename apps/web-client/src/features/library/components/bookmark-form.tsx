import type { CreateBookmarkRequest } from "@signet/api";
import type { BookmarkFormValues } from "@signet/core/bookmarks";
import { useBookmarkForm } from "@signet/core/bookmarks/react";
import {
  Button,
  TextAreaField,
  TextField,
  Typography,
} from "@signet/design-system";
import { colors, radii, spacing } from "@signet/design-system/tokens.css";
import { useTranslation } from "@signet/locale/react";
import type { FormEvent } from "react";
import { css, html } from "react-strict-dom";

/** Shared bookmark editor properties. */
export type BookmarkFormProps = {
  idPrefix: string;
  initialValues?: BookmarkFormValues;
  onCancel: () => void;
  onDelete?: () => void;
  onSubmit: (request: CreateBookmarkRequest) => Promise<void>;
  pendingLabel?: string;
  submitLabel: string;
};

export const BookmarkForm = ({
  idPrefix,
  initialValues,
  onCancel,
  onDelete,
  onSubmit,
  pendingLabel,
  submitLabel,
}: BookmarkFormProps) => {
  const { t } = useTranslation("web");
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
  } = useBookmarkForm({ initialValues, onSubmit });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await submit();
    if (result.status === "invalid" && result.firstInvalidField) {
      document
        .getElementById(`${idPrefix}-${result.firstInvalidField}`)
        ?.focus();
    }
  };

  return (
    <html.form
      {...{ noValidate: true, onSubmit: handleSubmit }}
      aria-busy={pending}
      style={styles.form}
    >
      <TextField
        autoComplete="url"
        autoFocus
        disabled={pending}
        error={fieldErrors.url ? t(fieldErrors.url) : undefined}
        id={`${idPrefix}-url`}
        label={t("library.form.link")}
        name="url"
        onValueChange={(value) => updateValue("url", value)}
        placeholder="https://example.com/article"
        required
        type="url"
        value={values.url}
      />
      <TextField
        disabled={pending}
        error={fieldErrors.title ? t(fieldErrors.title) : undefined}
        id={`${idPrefix}-title`}
        label={t("library.form.title")}
        maxLength={200}
        name="title"
        onValueChange={(value) => updateValue("title", value)}
        placeholder={t("library.form.titlePlaceholder")}
        required
        type="text"
        value={values.title}
      />
      <TextField
        disabled={pending}
        error={fieldErrors.image ? t(fieldErrors.image) : undefined}
        id={`${idPrefix}-image`}
        label={t("library.form.imageUrl")}
        name="image"
        onValueChange={(value) => updateValue("image", value)}
        placeholder="https://example.com/image.jpg"
        type="url"
        value={values.image}
      />
      {values.image.trim() && !fieldErrors.image ? (
        <html.div style={styles.preview}>
          {previewFailed ? (
            <Typography tone="secondary" variant="caption">
              {t("library.form.imagePreviewUnavailable")}
            </Typography>
          ) : (
            <html.img
              alt={t("library.form.imagePreviewAlt")}
              onError={() => setPreviewFailed(true)}
              src={values.image.trim()}
              style={styles.previewImage}
            />
          )}
        </html.div>
      ) : null}
      <TextAreaField
        disabled={pending}
        error={fieldErrors.notes ? t(fieldErrors.notes) : undefined}
        id={`${idPrefix}-notes`}
        label={t("library.form.notes")}
        maxLength={2000}
        name="notes"
        onValueChange={(value) => updateValue("notes", value)}
        placeholder={t("library.form.notesPlaceholder")}
        rows={4}
        style={styles.textarea}
        value={values.notes}
      />
      <TextField
        disabled={pending}
        error={fieldErrors.tags ? t(fieldErrors.tags) : undefined}
        id={`${idPrefix}-tags`}
        label={t("library.form.tags")}
        name="tags"
        onValueChange={(value) => updateValue("tags", value)}
        placeholder={t("library.form.tagsPlaceholder")}
        type="text"
        value={values.tags}
      />
      <Typography tone="secondary" variant="caption">
        {t("library.form.tagsHelp")}
      </Typography>
      {formError ? (
        <Typography role="alert" style={styles.error} tone="danger">
          {t(formError)}
        </Typography>
      ) : null}
      <html.div style={styles.actions}>
        {onDelete ? (
          <Button
            disabled={busy}
            onClick={onDelete}
            style={styles.actionButton}
            type="button"
            variant="destructive"
          >
            {t("actions.delete")}
          </Button>
        ) : null}
        <html.div style={styles.actionGroup}>
          <Button
            disabled={busy}
            onClick={onCancel}
            style={styles.actionButton}
            type="button"
            variant="secondary"
          >
            {t("actions.cancel")}
          </Button>
          <Button disabled={busy} style={styles.actionButton} type="submit">
            {pending ? (pendingLabel ?? t("library.form.saving")) : submitLabel}
          </Button>
        </html.div>
      </html.div>
    </html.form>
  );
};

const styles = css.create({
  form: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[4],
  },
  textarea: {
    resize: "vertical",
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
  previewImage: {
    borderRadius: radii.sm,
    maxHeight: 180,
    objectFit: "cover",
    width: "100%",
  },
  error: {
    lineHeight: 1.5,
  },
  actions: {
    alignItems: "center",
    display: "flex",
    flexDirection: {
      default: "row",
      "@media (max-width: 600px)": "column-reverse",
    },
    gap: spacing[3],
    justifyContent: "space-between",
    marginTop: spacing[2],
  },
  actionGroup: {
    display: "flex",
    flexDirection: {
      default: "row",
      "@media (max-width: 600px)": "column",
    },
    gap: spacing[3],
    justifyContent: "flex-end",
    marginInlineStart: "auto",
    width: {
      default: "auto",
      "@media (max-width: 600px)": "100%",
    },
  },
  actionButton: {
    width: {
      default: "auto",
      "@media (max-width: 600px)": "100%",
    },
  },
});
