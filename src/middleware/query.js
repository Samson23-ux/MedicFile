import * as z from "zod";
import { RequestValidationError } from "../core/errors.js";

export const queryParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    throw new RequestValidationError(
      null,
      "Validation failed",
      z.flattenError(result.error),
    );
  }

  req.query = result.data;
  next();
};
