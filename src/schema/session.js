import * as z from "zod";

export const SessionResultBase = z.object({
  therapyType: z.string(),
  therapyDate: z.iso.datetime(),
  durationMinutes: z.int().gte(1),
  diagnosis: z.string(),
  observations: z.string(),
  progress: z.string(),
  recommendations: z.string(),
  note: z.string().nullable(),
});

export const SessionResultCreate = z.object({ ...SessionResultBase });

export const SessionResultResponse = SessionResultBase.extend({
  id: z.uuid(),
  createdAt: z.date().transform((d) => d.toISOString()),
});
