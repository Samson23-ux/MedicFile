import * as z from "zod";

export const QueryParams = z.object({
  page: z.coerce.number().gte(1).default(1),
  limit: z.coerce.number().gte(1).default(10),
  sort: z.enum(["created_at", "-created_at"]).default("-created_at"),
});
