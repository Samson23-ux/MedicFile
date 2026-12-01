import * as z from "zod";

const PatientBase = z.object({
  firstName: z.string(),
  lastName: z.string(),
  age: z.number().gte(1),
  nationality: z.string(),
});

export const PatientCreate = z.object({ email: z.email(), ...PatientBase });

export const PatientUpdate = z.object({
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  age: z.number().gte(1).nullable(),
  nationality: z.string().nullable(),
});

export const PatientResponse = PatientBase.extend({
  id: z.uuid(),
  userId: z.uuid(),
  updatedAt: z
    .date()
    .transform((d) => d.toISOString())
    .nullable(),
  createdAt: z.date().transform((d) => d.toISOString()),
});

export const PatientQueryParams = z.object({
  nationality: z.string().nullable(),
  limit: z.coerce.number().gte(1).default(10),
  page: z.coerce.number().gte(1).default(1),
});
