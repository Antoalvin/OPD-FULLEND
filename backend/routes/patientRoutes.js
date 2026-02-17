/**
 * Patient routes - Patient UI only.
 * Base path: /api/patients
 */

import express from 'express';
import { createPatient, getPatient } from '../controllers/patientController.js';

const router = express.Router();

router.post('/', createPatient);
router.get('/:id', getPatient);

export default router;
