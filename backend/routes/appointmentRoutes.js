/**
 * Appointment routes - Patient UI only.
 * Base path: /api/appointments
 */

import express from 'express';
import {
  bookAppointment,
  getAppointmentsByPatient,
  getQueue,
} from '../controllers/appointmentController.js';

const router = express.Router();

router.post('/', bookAppointment);
router.get('/queue', getQueue);
router.get('/:patientId', getAppointmentsByPatient);

export default router;
