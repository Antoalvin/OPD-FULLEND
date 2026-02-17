/**
 * Patient controller - Patient UI only.
 * POST /patients, GET /patients/:id
 * Response: { success: true, data } or { success: false, message }
 */

import Patient from '../models/Patient.js';

/**
 * POST /patients - Create patient
 */
export const createPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /patients/:id - Fetch patient by id
 */
export const getPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }
    res.json({
      success: true,
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};
