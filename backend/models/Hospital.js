/**
 * Hospital model (future-ready - for Hospital/Admin UI later).
 * name, location, departments, createdAt.
 * Do not connect frontend yet.
 */

import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    departments: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default mongoose.model('Hospital', hospitalSchema);
