/**
 * Static reference data for forms (no backend APIs for these).
 * All other data is loaded from the backend via services/api.js.
 */

export const hospitals = [
  { id: 1, name: 'City General Hospital', address: '123 Main St' },
  { id: 2, name: 'Metro Medical Center', address: '456 Oak Ave' },
  { id: 3, name: 'Sunrise Healthcare', address: '789 Pine Rd' },
]

export const departments = [
  { id: 1, name: 'General Medicine', hospitalId: 1 },
  { id: 2, name: 'Cardiology', hospitalId: 1 },
  { id: 3, name: 'Orthopedics', hospitalId: 1 },
  { id: 4, name: 'Pediatrics', hospitalId: 1 },
  { id: 5, name: 'Dermatology', hospitalId: 2 },
  { id: 6, name: 'Neurology', hospitalId: 2 },
  { id: 7, name: 'Emergency', hospitalId: 3 },
]

export const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
]
