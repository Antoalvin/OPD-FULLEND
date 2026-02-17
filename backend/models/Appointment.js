/**
 * Appointment model (active - used by Patient UI).
 * patientId (ref Patient), hospitalName, department, timeSlot, status, createdAt.
 */

import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Patient is required'],
    },
    hospitalName: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['waiting', 'confirmed', 'completed'],
      default: 'waiting',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default mongoose.model('Appointment', appointmentSchema);
