"use server";

import { validateActionRequest } from "@/lib/auth/validate-action-request";
import { ActionResult } from "@/lib/shared/types/action";
import {
  ConfirmActionAdminDto,
  ConfirmActionAdminSchema,
} from "@/lib/sharedSchemas/confirmAdminAction";
import { validateId } from "@/lib/shared/validation/validate-id";
import { authenticatedApiRequest } from "@/utils/authenticated-api-request";
import { getZodErrorMessages } from "@/utils/get-zod-error-message";
import { revalidateTag } from "next/cache";

export async function deleteUserAdminAction(
  userId: string,
  data: ConfirmActionAdminDto,
): Promise<ActionResult> {
  const idErrors = validateId(userId);
  if (idErrors) return { success: false, errors: idErrors };

  const validation = await validateActionRequest();
  if (!validation.success) return { success: false, errors: validation.errors };

  const parsed = ConfirmActionAdminSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      errors: getZodErrorMessages(parsed.error),
    };
  }

  const res = await authenticatedApiRequest(
    `/admin/users/${userId}/delete`,
    validation.token,
    {
      method: "DELETE",
      body: JSON.stringify(parsed.data),
      headers: { "Content-Type": "application/json" },
    },
  );

  if (!res.success) return { success: false, errors: res.errors };

  revalidateTag("users", "max");
  revalidateTag(`user-${userId}`, "max");
  return { success: true, errors: [] };
}
