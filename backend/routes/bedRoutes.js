/**
 * Bed routes - maps endpoints to controller actions.
 * Base path: /api/beds
 */

import express from 'express';
import { getAllBeds, updateBedAvailability } from '../controllers/bedController.js';

const router = express.Router();

router.get('/', getAllBeds);
router.patch('/:id', updateBedAvailability);

export default router;
