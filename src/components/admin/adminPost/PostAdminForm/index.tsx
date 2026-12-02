"use client";

import { AdminPostFormValuesDto, PostResponseDto } from "@/lib/post/schemas";
import { ConfirmAdminActionModal } from "../../ConfirmAdminActionModal";
import { PostFormFields } from "@/components/post/PostFormFields";
import { usePostAdminForm } from "@/lib/post/usePostAdminForm";
import { Button } from "@/components/ui/Button";
import { Notice, redirectWithNotice } from "@/lib/notifications";
import { getAllImagesAdminAction } from "@/app/actions/admin/image/get-all-images-admin-action";
import type { FetchImages } from "@/lib/image/types/fetchImagesType";
import { useState } from "react";
import { deletePostAdminAction } from "@/app/actions/admin/post/delete-post-admin-action";
import { DefaultModal } from "@/components/ui/DefaultModal";
import { showMessage } from "@/lib/notifications/toast/show-message";
import { Trash2Icon } from "lucide-react";

const fetchAdminGalleryImages: FetchImages = async (page) => {
  const res = await getAllImagesAdminAction(page);

  if (!res.success) {
    return { success: false, errors: res.errors };
  }

  return { success: true, errors: res.errors, data: res.data };
};

type PostAdminFormProps = {
  initialData: PostResponseDto;
};

export function PostAdminForm({ initialData }: PostAdminFormProps) {
  if (!initialData) {
    redirectWithNotice("*", Notice.POST_NOT_FOUND);
  }
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    current,
    setCurrent,
    fieldErrors,
    clearFieldError,
    handleSubmit,
    modalProps,
  } = usePostAdminForm(initialData);

  function handleFieldChange(
    field: keyof AdminPostFormValuesDto,
    value: string | boolean,
  ) {
    setCurrent((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  }

  function handleCancel() {
    redirectWithNotice("admin/posts", Notice.ACTION_CANCELLED);
  }

  async function handleDeletePost() {
    showMessage.dismiss();
    setIsDeleting(true);

    let result: Awaited<ReturnType<typeof deletePostAdminAction>>;
    try {
      result = await deletePostAdminAction(initialData.id);
    } catch {
      showMessage.error("Não foi possível excluir o post");
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
      return;
    }

    if (!result.success) {
      const message = result.errors
        .map((error) => error.message)
        .find((error) => typeof error === "string" && error.trim());
      showMessage.error(message ?? "Não foi possível excluir o post");
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
      return;
    }

    redirectWithNotice("admin/posts", Notice.POST_DELETED);
  }

  return (
    <>
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <PostFormFields
          id={initialData.id}
          slug={initialData.slug}
          authorName={initialData.author?.name ?? "Usuário excluído"}
          formState={current}
          isPending={modalProps.submitting || isDeleting}
          contentValue={current.content}
          setContentValue={(v) => {
            setCurrent((prev) => ({ ...prev, content: v }));
            clearFieldError("content");
          }}
          onFieldChange={handleFieldChange}
          errors={fieldErrors}
          fetchImages={fetchAdminGalleryImages}
          setUploading={setIsUploading}
          isUploading={isUploading}
          isAdminForm={true}
        />
        <div className="flex gap-2 w-full">
          <Button
            variant="danger"
            type="submit"
            disabled={modalProps.submitting || isDeleting}
          >
            Atualizar
          </Button>
          <Button
            variant="default"
            type="button"
            disabled={modalProps.submitting || isDeleting || isUploading}
            onClick={handleCancel}
          >
            Cancelar
          </Button>
        </div>
      </form>
      <section className="mt-8 border-t border-red-500/40 pt-6">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">
          Zona de perigo
        </h2>
        <p className="my-3 text-slate-600 dark:text-slate-300">
          Exclua este post permanentemente. Esta ação não pode ser desfeita.
        </p>
        <Button
          type="button"
          variant="danger"
          disabled={modalProps.submitting || isDeleting || isUploading}
          onClick={() => setIsDeleteModalOpen(true)}
        >
          <Trash2Icon />
          Deletar post
        </Button>
      </section>
      <DefaultModal
        modalTitle="Deletar post"
        modalQuestion={
          <>
            Tem certeza que deseja deletar o post{" "}
            <strong>{initialData.title}</strong>? Esta ação é irreversível.
          </>
        }
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        isDismissible={!isDeleting}
      >
        <Button
          type="button"
          variant="danger"
          onClick={handleDeletePost}
          disabled={isDeleting}
        >
          {isDeleting ? "Deletando..." : "Deletar post"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => setIsDeleteModalOpen(false)}
          disabled={isDeleting}
        >
          Cancelar
        </Button>
      </DefaultModal>
      <ConfirmAdminActionModal {...modalProps} />
    </>
  );
}
