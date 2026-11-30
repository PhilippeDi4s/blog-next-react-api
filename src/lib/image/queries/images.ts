"use server";
import { getLoginSessionOrRedirect } from "@/lib/auth/session";
import { authenticatedApiRequest } from "@/utils/authenticated-api-request";
import { cacheTag } from "next/cache";
import { ImageResponseDto } from "../schema";
import { QueryResult } from "@/lib/shared/types/query";
import { toQueryResult } from "@/utils/to-query-result";
import { PaginatedResponse } from "@/lib/shared/types/pagination";

const findAllImagesOwnedCached = async (
  jwtToken: string | null,
  page: number,
): Promise<QueryResult<PaginatedResponse<ImageResponseDto>>> => {
  "use cache";
  cacheTag("images");

  const result = await authenticatedApiRequest<
    PaginatedResponse<ImageResponseDto>
  >(`/images/me?page=${page}`, jwtToken, {
    headers: { "Content-Type": "application/json" },
  });
  return toQueryResult(result);
};

export async function getAllImagesOwned(
  page: number,
): Promise<QueryResult<PaginatedResponse<ImageResponseDto>>> {
  const jwtToken = await getLoginSessionOrRedirect();
  return findAllImagesOwnedCached(jwtToken || null, page);
}
