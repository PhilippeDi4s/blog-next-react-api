"use server";

import { validateActionRequest } from "@/lib/auth/validate-action-request";
import { ActionResult } from "@/lib/shared/types/action";
import { validateId } from "@/lib/shared/validation/validate-id";
import { authenticatedApiRequest } from "@/utils/authenticated-api-request";
import { revalidateTag } from "next/cache";

export async function deletePostAdminAction(
  postId: string,
): Promise<ActionResult> {
  const idErrors = validateId(postId);
  if (idErrors) return { success: false, errors: idErrors };

  const validation = await validateActionRequest();
  if (!validation.success) return { success: false, errors: validation.errors };

  const res = await authenticatedApiRequest(`/post/me/${postId}`, validation.token, {
    method: "DELETE",
  });

  if (!res.success) return { success: false, errors: res.errors };

  revalidateTag("posts", "max");
  revalidateTag(`post-${postId}`, "max");
  return { success: true, errors: [] };
}
