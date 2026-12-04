import express from "express";
import {
  authenticateToken,
  requireRoles,
  currentUser,
} from "../middleware/authentication.js";
import {
  createPatient,
  getPatient,
  getPatients,
  updatePatient,
  deletePatient,
} from "../controller/patient.js";
import {
  PatientCreate,
  PatientQueryParams,
  PatientUpdate,
} from "../schema/patient.js";
import { validateBody } from "../middleware/validation.js";
import { queryParams } from "../middleware/query.js";

const router = express.Router();

router.post(
  "/patients",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  validateBody(PatientCreate),
  createPatient,
);

router.get(
  "/patients",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  queryParams(PatientQueryParams),
  getPatients,
);

router.get(
  "/patients/:id",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  getPatient,
);

router.patch(
  "/patients/:id",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  validateBody(PatientUpdate),
  updatePatient,
);

router.delete(
  "/patients/:id",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  deletePatient,
);

export default router;
