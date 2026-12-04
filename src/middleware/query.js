import * as z from "zod";
import { RequestValidationError } from "../core/errors.js";

export const queryParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);

  if (!result.success) {
    throw new RequestValidationError(
      null,
      "Validation failed",
      z.flattenError(result.error),
    );
  }

  req.q = result.data;
  next();
};
