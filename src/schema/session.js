import * as z from "zod";
import { QueryParams } from "./pagination.js";

export const SessionBase = z.object({
  patientId: z.uuid(),
  therapyType: z.string(),
  therapyDate: z.iso.datetime(),
  durationMinutes: z.int().gte(1),
  diagnosis: z.string(),
  observations: z.string(),
  progress: z.string(),
  recommendations: z.string(),
});

export const SessionQueryParams = QueryParams.extend({
  progress: z.string(),
  therapyType: z.string(),
});

export const SessionCreate = z.object({ ...SessionBase });

export const SessionUpdate = z.object({
  therapyType: z.string().nullable(),
  therapyDate: z.iso.datetime().nullable(),
  durationMinutes: z.int().gte(1).nullable(),
  diagnosis: z.string().nullable(),
  observations: z.string().nullable(),
  progress: z.string().nullable(),
  recommendations: z.string().nullable(),
})

export const SessionResponse = SessionBase.extend({
  id: z.uuid(),
  createdAt: z.date().transform((d) => d.toISOString()),
});
