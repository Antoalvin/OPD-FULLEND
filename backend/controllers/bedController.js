/**
 * Bed controller - handles bed operations.
 * Returns consistent { success, data } or { success: false, message } format.
 */

import Bed from '../models/Bed.js';

/**
 * GET /beds - Get all beds
 */
export const getAllBeds = async (req, res, next) => {
  try {
    const beds = await Bed.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: beds,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /beds/:id - Update isAvailable for a bed
 */
export const updateBedAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;

    const bed = await Bed.findByIdAndUpdate(
      id,
      { isAvailable: isAvailable !== undefined ? isAvailable : true },
      { new: true, runValidators: true }
    );

    if (!bed) {
      return res.status(404).json({
        success: false,
        message: 'Bed not found',
      });
    }

    res.json({
      success: true,
      data: bed,
    });
  } catch (error) {
    next(error);
  }
};
