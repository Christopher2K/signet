import { useCreateBookmarkFlow } from "@signet/core/bookmarks/react";
import { Typography } from "@signet/design-system";
import { useTranslation } from "@signet/locale/react";
import { useRouter } from "expo-router";
import { BookmarkCancelToolbar } from "../../../features/library/components/bookmark-cancel-toolbar";
import { BookmarkForm } from "../../../features/library/components/bookmark-form";
import { BookmarkScreenLayout } from "../../../features/library/components/bookmark-screen-layout";
import { DuplicateBookmarkWarning } from "../../../features/library/components/duplicate-bookmark-warning";

const CreateBookmarkScreen = () => {
  const router = useRouter();
  const { t } = useTranslation("mobile");
  const flow = useCreateBookmarkFlow({ onComplete: () => router.back() });

  return (
    <>
      <BookmarkCancelToolbar />
      {flow.warning ? (
        <BookmarkScreenLayout>
          <DuplicateBookmarkWarning
            checkFailed={flow.warning.checkFailed}
            error={flow.warningError}
            existing={flow.warning.bookmarks[0]}
            onBack={flow.backToForm}
            onOpenExisting={(id) =>
              router.replace({ pathname: "/bookmark/[id]", params: { id } })
            }
            onSaveAnyway={() => void flow.saveAnyway()}
            pending={flow.savingAnyway}
            url={flow.pendingRequest?.url ?? ""}
          />
        </BookmarkScreenLayout>
      ) : (
        <BookmarkForm
          initialValues={flow.initialValues}
          onSubmit={flow.submit}
          pendingLabel={
            flow.checking ? t("actions.checking") : t("actions.saving")
          }
          submitLabel={t("actions.save")}
        >
          <Typography tone="secondary" variant="caption">
            {t("library.createDescription")}
          </Typography>
        </BookmarkForm>
      )}
    </>
  );
};

export default CreateBookmarkScreen;
