import { useCreateBookmarkFlow } from "@signet/core/bookmarks/react";
import { Button, Icon, Typography } from "@signet/design-system";
import { colors, radii, spacing } from "@signet/design-system/tokens.css";
import { useTranslation } from "@signet/locale/react";
import { css, html } from "react-strict-dom";
import { BookmarkForm } from "./bookmark-form";
import { Dialog } from "./dialog";

/** New bookmark dialog properties. */
export type CreateBookmarkDialogProps = {
  onClose: () => void;
  onOpenExisting: (id: string) => void;
};

export const CreateBookmarkDialog = ({
  onClose,
  onOpenExisting,
}: CreateBookmarkDialogProps) => {
  const { t } = useTranslation("web");
  const flow = useCreateBookmarkFlow({ onComplete: onClose });
  const existing = flow.warning?.bookmarks[0];

  const handleClose = () => {
    if (!flow.checking && !flow.savingAnyway) {
      onClose();
    }
  };

  return (
    <Dialog
      onClose={handleClose}
      title={
        flow.warning
          ? flow.warning.checkFailed
            ? t("library.create.duplicateCheckFailedTitle")
            : t("library.create.duplicateTitle")
          : t("actions.newBookmark")
      }
    >
      {flow.warning ? (
        <html.div style={styles.warningContent}>
          <html.div style={styles.warningMessage}>
            <Icon name="warning" size={24} />
            <Typography as="p" style={styles.message} tone="secondary">
              {flow.warning.checkFailed
                ? t("library.create.duplicateCheckFailedMessage")
                : t("library.create.duplicateMessage")}
            </Typography>
          </html.div>
          <html.div style={styles.linkPreview}>
            <Typography style={styles.link} variant="code">
              {flow.pendingRequest?.url}
            </Typography>
          </html.div>
          {flow.warningError ? (
            <Typography role="alert" tone="danger">
              {t(flow.warningError)}
            </Typography>
          ) : null}
          <html.div style={styles.warningActions}>
            <Button
              disabled={flow.savingAnyway}
              onClick={flow.backToForm}
              variant="secondary"
            >
              {t("actions.backToForm")}
            </Button>
            {existing ? (
              <Button
                disabled={flow.savingAnyway}
                onClick={() => onOpenExisting(existing.id)}
                variant="secondary"
              >
                {t("actions.openExisting")}
              </Button>
            ) : null}
            <Button
              disabled={flow.savingAnyway}
              onClick={() => void flow.saveAnyway()}
            >
              {flow.savingAnyway
                ? t("library.form.saving")
                : t("actions.saveAnyway")}
            </Button>
          </html.div>
        </html.div>
      ) : (
        <>
          <Typography as="p" tone="secondary" variant="caption">
            {t("library.create.description")}
          </Typography>
          <BookmarkForm
            idPrefix="create-bookmark"
            initialValues={flow.initialValues}
            onCancel={handleClose}
            onSubmit={flow.submit}
            pendingLabel={
              flow.checking
                ? t("library.create.checking")
                : t("library.form.saving")
            }
            submitLabel={t("actions.save")}
          />
        </>
      )}
    </Dialog>
  );
};

const styles = css.create({
  warningContent: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[4],
  },
  warningMessage: {
    alignItems: "flex-start",
    color: colors.textSecondary,
    display: "flex",
    gap: spacing[3],
  },
  message: {
    lineHeight: 1.5,
  },
  linkPreview: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    padding: spacing[3],
  },
  link: {
    overflowWrap: "anywhere",
  },
  warningActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: spacing[3],
    justifyContent: "flex-end",
  },
});
