import * as z from "zod";
import { QueryParams } from "./pagination.js";

export const SessionBase = z.object({
  patientId: z.uuid(),
  therapyType: z.string(),
  therapyDate: z.iso.datetime({ offset: true }),
  durationMinutes: z.coerce.number().gte(1),
  diagnosis: z.string(),
  observations: z.string(),
  progress: z.string(),
  recommendations: z.string(),
});

export const SessionQueryParams = QueryParams.extend({
  progress: z.string().nullish(),
  therapyType: z.string().nullish(),
});

export const SessionCreate = z.object({ ...SessionBase.shape });

export const SessionUpdate = z.object({
  therapyType: z.string().nullish(),
  therapyDate: z.iso.datetime().nullish(),
  durationMinutes: z.int().gte(1).nullish(),
  diagnosis: z.string().nullish(),
  observations: z.string().nullish(),
  progress: z.string().nullish(),
  recommendations: z.string().nullish(),
});

export const SessionResponse = SessionBase.extend({
  id: z.uuid(),
  therapyDate: z.date().transform((d) => d.toISOString()),
  updatedAt: z
    .date()
    .transform((d) => d.toISOString())
    .nullable(),
  createdAt: z.date().transform((d) => d.toISOString()),
});
