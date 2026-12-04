import { errPayload } from "../util.js";

export const errorHandler = (err, req, res, next) => {
  res
    .status(err.status ?? 500)
    .json(
      errPayload(
        err.code ?? "INTERNAL_ERROR",
        err.message ?? "Internal Server Error",
        err.details ?? {},
      ),
    );
  next();
};
