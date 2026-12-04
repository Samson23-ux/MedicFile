import * as z from "zod";
import { QueryParams } from "./pagination.js";

const PatientBase = z.object({
  firstName: z.string(),
  lastName: z.string(),
  age: z.coerce.number().gte(1),
  nationality: z.string(),
});

export const PatientCreate = z.object({
  email: z.email(),
  ...PatientBase.shape,
});

export const PatientUpdate = z.object({
  firstName: z.string().nullish(),
  lastName: z.string().nullish(),
  age: z.coerce.number().gte(1).nullish(),
  nationality: z.string().nullish(),
});

export const PatientResponse = PatientBase.extend({
  id: z.uuid(),
  userId: z.uuid().nullable(),
  updatedAt: z
    .date()
    .transform((d) => d.toISOString())
    .nullable(),
  createdAt: z.date().transform((d) => d.toISOString()),
});

export const PatientQueryParams = QueryParams.extend({
  nationality: z.string().nullish(),
});
