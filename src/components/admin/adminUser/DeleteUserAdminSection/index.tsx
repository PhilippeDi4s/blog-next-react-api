"use client";

import { deleteUserAdminAction } from "@/app/actions/admin/user/delete-user-admin-action";
import { ConfirmAdminActionModal } from "@/components/admin/ConfirmAdminActionModal";
import { Button } from "@/components/ui/Button";
import { ConfirmActionAdminSchema } from "@/lib/sharedSchemas/confirmAdminAction";
import { ActionResult, PendingAction } from "@/lib/shared/types/action";
import { Notice, redirectWithNotice, showMessage } from "@/lib/notifications";
import { Trash2Icon } from "lucide-react";
import { useRef, useState } from "react";

const DELETE_USER_KEY = "deleteUser";
const DELETE_USER_FALLBACK = "Não foi possível excluir o usuário";

type DeleteUserAdminSectionProps = {
  userId: string;
  userName: string;
  disabled?: boolean;
  onSubmittingChange?: (submitting: boolean) => void;
};

export function DeleteUserAdminSection({
  userId,
  userName,
  disabled = false,
  onSubmittingChange,
}: DeleteUserAdminSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [reasonErrors, setReasonErrors] = useState<Record<string, string>>({});
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const passwordRef = useRef("");

  const pendingActions: PendingAction[] = [
    {
      key: DELETE_USER_KEY,
      label: "Motivo da exclusão do usuário",
      needsPassword: true,
      run: (reason) =>
        deleteUserAdminAction(userId, {
          reason,
          password: passwordRef.current,
        }),
    },
  ];

  function setIsSubmitting(value: boolean) {
    setSubmitting(value);
    onSubmittingChange?.(value);
  }

  function resetModalState() {
    setReasons({});
    setReasonErrors({});
    setPasswordError(null);
    passwordRef.current = "";
  }

  function handleCancel() {
    setModalOpen(false);
    resetModalState();
  }

  function handleReasonChange(key: string, value: string) {
    setReasons((prev) => ({ ...prev, [key]: value }));
    setReasonErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function canConfirm(password: string) {
    return ConfirmActionAdminSchema.safeParse({
      reason: reasons[DELETE_USER_KEY] ?? "",
      password,
    }).success;
  }

  async function handleConfirm(password: string) {
    setIsSubmitting(true);
    setPasswordError(null);
    setReasonErrors({});
    passwordRef.current = password;

    let result: ActionResult<unknown>;
    try {
      result = await pendingActions[0].run(reasons[DELETE_USER_KEY] ?? "");
    } catch {
      showMessage.error(DELETE_USER_FALLBACK);
      setIsSubmitting(false);
      return;
    }

    if (!result.success) {
      let hasMessage = false;
      for (const error of result.errors) {
        if (error.message?.trim()) {
          showMessage.error(error.message);
          hasMessage = true;
        }
        if (error.field === "password") setPasswordError(error.message);
        if (error.field === "reason") {
          setReasonErrors({ [DELETE_USER_KEY]: error.message });
        }
      }
      if (!hasMessage) showMessage.error(DELETE_USER_FALLBACK);
      setIsSubmitting(false);
      return;
    }

    redirectWithNotice("admin/users", Notice.USER_DELETED);
  }

  return (
    <>
      <section className="mt-8 border-t border-red-500/40 pt-6">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">
          Zona de perigo
        </h2>
        <p className="my-3 text-slate-600 dark:text-slate-300">
          Exclua este usuário permanentemente. Esta ação não pode ser desfeita.
        </p>
        <Button
          type="button"
          variant="danger"
          disabled={disabled || submitting}
          aria-label={`Deletar usuário ${userName}`}
          title={`Deletar usuário ${userName}`}
          onClick={() => setModalOpen(true)}
        >
          <Trash2Icon />
          Deletar usuário
        </Button>
      </section>

      <ConfirmAdminActionModal
        open={modalOpen}
        submitting={submitting}
        needAdminPassword={true}
        pendingActions={pendingActions}
        reasons={reasons}
        reasonErrors={reasonErrors}
        passwordError={passwordError}
        canConfirm={canConfirm}
        onReasonChange={handleReasonChange}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
}
