/**
 * Appointment controller - Patient UI only.
 * POST /appointments (book), GET /appointments/:patientId (history), GET /appointments/queue (global queue).
 * Response: { success: true, data } or { success: false, message }
 */

import Appointment from '../models/Appointment.js';
import Patient from '../models/Patient.js';

/**
 * POST /appointments - Book appointment
 * Body: patientId, hospitalName, department, timeSlot [, status]
 */
export const bookAppointment = async (req, res, next) => {
  try {
    const { patientId, hospitalName, department, timeSlot, status } = req.body;
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }
    const appointment = await Appointment.create({
      patientId,
      hospitalName,
      department,
      timeSlot,
      status: status || 'waiting',
    });
    res.status(201).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /appointments/:patientId - Patient appointment history
 */
export const getAppointmentsByPatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const appointments = await Appointment.find({ patientId }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /appointments/queue - Global queue (temporary)
 * Returns appointments with status waiting, sorted by createdAt ascending.
 */
export const getQueue = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ status: 'waiting' })
      .sort({ createdAt: 1 })
      .populate('patientId', 'name age phone email');
    res.json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};
