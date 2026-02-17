/**
 * Bed model (future-ready - for Hospital/Admin UI later).
 * hospitalId (ref Hospital), type, totalBeds, availableBeds, updatedAt.
 * Do not connect frontend yet.
 */

import mongoose from 'mongoose';

const bedSchema = new mongoose.Schema(
  {
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: [true, 'Hospital is required'],
    },
    type: {
      type: String,
      required: [true, 'Bed type is required'],
      enum: ['ICU', 'General', 'Emergency'],
    },
    totalBeds: {
      type: Number,
      required: [true, 'Total beds is required'],
      min: 0,
    },
    availableBeds: {
      type: Number,
      required: [true, 'Available beds is required'],
      min: 0,
    },
  },
  {
    timestamps: true,
    updatedAt: true,
    versionKey: false,
  }
);

export default mongoose.model('Bed', bedSchema);
