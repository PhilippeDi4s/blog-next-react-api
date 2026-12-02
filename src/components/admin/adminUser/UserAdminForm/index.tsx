"use client";

import { AdminUserFormValuesDto } from "@/lib/user/schemas";
import { InputText } from "@/components/ui/InputText";
import { InputSelect } from "@/components/ui/InputSelect";
import { roleOptions, Roles } from "@/lib/user/enums/roles";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmAdminActionModal } from "../../ConfirmAdminActionModal";
import { getFieldErrors } from "@/lib/forms/get-field-errors";
import { useUserAdminForm } from "@/lib/user/useUserAdminForm";
import { Notice, redirectWithNotice } from "@/lib/notifications";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { showMessage } from "@/lib/notifications/toast/show-message";
import { DeleteUserAdminSection } from "@/components/admin/adminUser/DeleteUserAdminSection";
import {
  CheckIcon,
  LockKeyholeIcon,
  LockKeyholeOpenIcon,
  LogOutIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";
import { SessionStatus } from "@/lib/user/enums/sessionStatus";

type UserAdminFormProps = {
  userId: string;
  initialData: AdminUserFormValuesDto;
};

export function UserAdminForm({ userId, initialData }: UserAdminFormProps) {
  if (!userId) {
    redirectWithNotice("*", Notice.USER_NOT_FOUND);
  }
  const {
    current,
    setCurrent,
    fieldErrors,
    handleSubmit,
    modalProps,
    hasChanges,
  } = useUserAdminForm(userId, initialData);

  const [isDeleting, setIsDeleting] = useState(false);

  const errorsByField = getFieldErrors(fieldErrors);

  function handleCancelForm() {
    showMessage.dismiss();
    setCurrent(initialData);
    redirectWithNotice("admin/users", Notice.ACTION_CANCELLED);
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-4"
      >
        <InputText
          labelText="Nome do usuário"
          placeholder="Digite o nome do usuário"
          icon={UserIcon}
          type="text"
          name="name"
          error={errorsByField.name}
          value={current.name}
          disabled={isDeleting}
          onChange={(e) => {
            setCurrent((prev) => ({
              ...prev,
              name: e.target.value,
            }));
          }}
        />

        <InputText
          labelText="E-mail do usuário"
          placeholder="Digite o e-mail do usuário"
          type="email"
          name="email"
          icon={MailIcon}
          error={errorsByField.email}
          value={current.email}
          disabled={isDeleting}
          onChange={(e) => {
            setCurrent((prev) => ({
              ...prev,
              email: e.target.value,
            }));
          }}
        />

        <InputSelect
          labelText="Papel do usuário"
          name="role"
          error={errorsByField.role}
          value={current.role}
          disabled={isDeleting}
          onChange={(value) => setCurrent({ ...current, role: value as Roles })}
          options={roleOptions}
        />

        <InputSelect
          labelText="Status de bloqueio"
          name="isBlocked"
          error={errorsByField.isBlocked}
          value={current.isBlocked ? "true" : "false"}
          disabled={isDeleting}
          onChange={(value) => {
            setCurrent((prev) => ({
              ...prev,
              isBlocked: value === "true",
            }));
          }}
          options={[
            {
              label: "Desbloqueado",
              value: "false",
              icon: LockKeyholeOpenIcon,
              iconClassName: "text-green-600",
            },
            {
              label: "Bloqueado",
              value: "true",
              icon: LockKeyholeIcon,
              iconClassName: "text-red-600",
            },
          ]}
        />
        {current.sessionStatus === SessionStatus.ACTIVE && (
          <>
            <InputSelect
              disabled={isDeleting}
              defaultValue={current.isLogged ? "true" : "false"}
              labelText="Status da seção"
              name="isLogged"
              options={[
                {
                  label: "Logado",
                  value: "true",
                  icon: CheckIcon,
                  iconClassName: "text-green-600",
                },
                {
                  label: "Forçar LogOut",
                  value: "false",
                  icon: LogOutIcon,
                  iconClassName: "text-red-600",
                },
              ]}
              error={errorsByField.isLogged}
              onChange={(value) => {
                setCurrent((prev) => ({
                  ...prev,
                  isLogged: value === "true",
                }));
              }}
            />
            <InfoMessage>
              A opção de forçar logout só aparecerá se o usuário possuir uma
              sessão registrada como aberta.
            </InfoMessage>{" "}
          </>
        )}

        <div className="flex gap-2 w-full">
          <Button
            variant="danger"
            type="submit"
            disabled={!hasChanges || isDeleting}
          >
            Atualizar
          </Button>

          <Button
            variant="default"
            type="button"
            onClick={handleCancelForm}
            disabled={isDeleting}
          >
            Cancelar
          </Button>
        </div>
      </form>
      <DeleteUserAdminSection
        userId={userId}
        userName={current.name}
        disabled={isDeleting}
        onSubmittingChange={setIsDeleting}
      />
      <ConfirmAdminActionModal {...modalProps} />
    </>
  );
}
