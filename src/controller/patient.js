import { db } from "../prisma/db.js";
import {
  EntityExistsError,
  ServerError,
  NotFoundError,
} from "../core/errors.js";
import { PatientResponse, PatientQueryParams } from "../schema/patient.js";
import { resPayload, parseSortField } from "../util.js";

export const createPatient = async (req, res) => {
  try {
    const createdPatients = await db.orm.public.Patient.createAll([req.body], {
      onConflict: "skip",
      conflictOn: ["email"],
    });

    if (createdPatients.length < 1) {
      throw new EntityExistsError(
        null,
        `Patient already exists with email ${req.body.email}`,
      );
    }

    res
      .status(201)
      .json(
        resPayload(
          PatientResponse.parse(createdPatients[0]),
          "Patient created successfully",
        ),
      );
  } catch (error) {
    if (error instanceof EntityExistsError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const getPatients = async (req, res) => {
  try {
    const filters = {};

    for (const [field, value] of Object.entries(req.q)) {
      if (field !== "limit" && field !== "page" && field !== "sort") {
        filters[field] = value;
      }
    }

    const offset = req.q.page * req.q.limit - req.q.limit;

    const patients = await db.orm.public.Patient.where(filters)
      .orderBy((p) => parseSortField(p, req.q.sort))
      .offset(offset)
      .limit(req.q.limit)
      .where(filters)
      .all();

    if (patients.length < 1) {
      throw new NotFoundError(null, "Patients not found");
    }

    const response = [];

    for (const p of patients) {
      response.push(PatientResponse.parse(p));
    }

    res
      .status(200)
      .json(resPayload(response, "Patients retrieved successfully"));
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const getPatient = async (req, res) => {
  try {
    const patient = await db.orm.public.Patient.where({
      id: req.params.id ?? null,
    }).first();

    if (!patient) {
      throw new NotFoundError(
        null,
        `Patient not found with id ${req.params.id}`,
      );
    }

    res
      .status(200)
      .json(
        resPayload(
          PatientResponse.parse(patient),
          "Patient retrieved successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const updatePatient = async (req, res) => {
  try {
    const updateData = {};

    for (const [field, value] of Object.entries(req.body)) {
      if (value) updateData[field] = value;
    }

    const patient = await db.orm.public.Patient.where({
      id: req.params.id,
    }).update(updateData);

    if (!patient) {
      throw new NotFoundError(
        null,
        `Patient not found with id ${req.params.id}`,
      );
    }

    res
      .status(200)
      .json(
        resPayload(
          PatientResponse.parse(patient),
          "Patient updated successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const deletePatient = async (req, res) => {
  try {
    const patient = await db.orm.public.Patient.where({
      id: req.params.id,
    }).delete();

    if (!patient) {
      throw new NotFoundError(
        null,
        `Patient not found with id ${req.params.id}`,
      );
    }

    res.status(204).json();
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};
