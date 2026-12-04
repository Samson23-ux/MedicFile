import { db } from "../prisma/db.js";
import { NotFoundError, ServerError } from "../core/errors.js";
import { SessionResponse } from "../schema/session.js";
import { parseSortField, resPayload } from "../util.js";

export const getSession = async (req, res) => {
  try {
    const session = await db.orm.public.Session.where({
      id: req.params.id ?? null,
    }).first();

    if (!session) {
      throw new NotFoundError(
        null,
        `Session not found with id ${req.params.id}`,
      );
    }

    res
      .status(200)
      .json(
        resPayload(
          SessionResponse.parse(session),
          "Session retrieved successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const getUserSession = async (req, res) => {
  try {
    const session = await db.orm.public.Session.where({
      patientId: req.user.id,
    }).first();

    if (!session) {
      throw new NotFoundError(null, `Session not found with id ${id}`);
    }

    res
      .status(200)
      .json(
        resPayload(
          SessionResponse.parse(session),
          "Session retrieved successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const getSessions = async (req, res) => {
  try {
    const filters = {};

    for (const [field, value] of Object.entries(req.q)) {
      if (field !== "limit" && field !== "page" && field !== "sort") {
        filters[field] = value;
      }
    }

    const offset = req.q.page * req.q.limit - req.q.limit;

    const sessions = await db.orm.public.Session.orderBy((s) =>
      parseSortField(s, req.q.sort),
    )
      .offset(offset)
      .limit(req.q.limit)
      .where(filters)
      .all();

    if (sessions.length < 1) {
      throw new NotFoundError(null, "Sessions not found");
    }

    const response = [];

    for (const s of sessions) {
      response.push(SessionResponse.parse(s));
    }

    res
      .status(200)
      .json(resPayload(response, "Sessions retrieved successfully"));
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const createSession = async (req, res) => {
  try {
    const patient = await db.orm.public.Patient.where({
      id: req.body.patientId,
    }).first();

    if (!patient) {
      throw new NotFoundError(
        null,
        `Patient not found with id ${req.body.patientId}`,
      );
    }

    req.body["doctorId"] = req.user.id;
    req.body.therapyDate = new Date(req.body.therapyDate);

    const session = await db.orm.public.Session.create(req.body);

    res
      .status(201)
      .json(
        resPayload(
          SessionResponse.parse(session),
          "Session created successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const updateSession = async (req, res) => {
  try {
    const updateData = {};
    for (const [field, value] of Object.entries(req.body)) {
      if (value) updateData[field] = value;
    }

    const session = await db.orm.public.Session.where({
      id: req.params.id ?? null,
    }).update(updateData);

    if (!session) {
      throw new NotFoundError(null, `Session not found with id ${req.params.id}`);
    }

    res
      .status(200)
      .json(
        resPayload(
          SessionResponse.parse(session),
          "Session updated successfully",
        ),
      );
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const deleteSession = async (req, res) => {
  try {
    const session = await db.orm.public.Session.where({
      id: req.params.id ?? null,
    }).delete();

    if (!session) {
      throw new NotFoundError(
        null,
        `Session not found with id ${req.params.id}`,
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
