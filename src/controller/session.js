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
    if (typeof error === NotFoundError) {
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
    if (typeof error === NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const getSessions = async (req, res) => {
  try {
    const filters = {};

    for ([field, value] in req.query.entries()) {
      if (field !== "limit" && field !== "page" && field !== "sort") {
        filters[field] = value;
      }
    }

    const offset = req.query.page * req.query.limit - req.query.limit;

    const sessions = await db.orm.public.Session.orderBy((s) =>
      parseSortField(req.query.sort),
    )
      .offset(offset)
      .limit(req.query.limit)
      .all();

    if (!sessions) {
      throw new NotFoundError(null, "Sessions not found");
    }

    const response = [];

    for (s of sessions) {
      response.push(SessionResponse.parse(s));
    }

    res
      .status(200)
      .json(resPayload(response, "Sessions retrieved successfully"));
  } catch (error) {
    if (typeof error === NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

export const createSession = async (req, res) => {
  try {
    req.body["doctorId"] = req.user.id;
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
    throw new ServerError(null, "Internal server error");
  }
};

export const updateSession = async (req, res) => {
  try {
    const updateData = {};
    for (const [field, value] in req.body.entries()) {
      if (value !== null) {
        updateData[field] = value;
      }
    }

    const session = await db.orm.public.Session.where({
      id: req.params.id ?? null,
    }).update(updateData);

    if (!session) {
      throw new NotFoundError(null, `Session not found with id ${id}`);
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
    if (typeof error === NotFoundError) {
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
    if (typeof error === NotFoundError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};
