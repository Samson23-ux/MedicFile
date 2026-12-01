import { errPayload } from "../util.js";

export const errorHandler = (err, req, res, next) => {
  res.status(err.status).json(errPayload(err.code, err.msg));
  next();
};
