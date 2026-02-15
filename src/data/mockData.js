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

export const patients = [
  { id: 1, name: 'John Doe', age: 35, phone: '+1234567890', queuePosition: 3, status: 'waiting' },
  { id: 2, name: 'Jane Smith', age: 28, phone: '+1234567891', queuePosition: 1, status: 'in_progress' },
  { id: 3, name: 'Robert Johnson', age: 45, phone: '+1234567892', queuePosition: 2, status: 'waiting' },
  { id: 4, name: 'Emily Davis', age: 52, phone: '+1234567893', queuePosition: 4, status: 'waiting' },
  { id: 5, name: 'Michael Brown', age: 41, phone: '+1234567894', queuePosition: 5, status: 'completed' },
]

export const appointments = [
  { id: 1, patientId: 1, hospitalId: 1, departmentId: 1, date: '2025-02-15', time: '10:00 AM', status: 'confirmed' },
  { id: 2, patientId: 2, hospitalId: 1, departmentId: 2, date: '2025-02-14', time: '02:30 PM', status: 'completed' },
  { id: 3, patientId: 1, hospitalId: 2, departmentId: 5, date: '2025-02-10', time: '11:00 AM', status: 'completed' },
]

export const beds = [
  { id: 1, number: '101', type: 'General', status: 'occupied', patientId: 1 },
  { id: 2, number: '102', type: 'General', status: 'available' },
  { id: 3, number: '103', type: 'ICU', status: 'occupied', patientId: 2 },
  { id: 4, number: '104', type: 'ICU', status: 'available' },
  { id: 5, number: '201', type: 'Semi-Private', status: 'maintenance' },
  { id: 6, number: '202', type: 'Semi-Private', status: 'available' },
  { id: 7, number: '301', type: 'Private', status: 'occupied', patientId: 3 },
  { id: 8, number: '302', type: 'Private', status: 'available' },
]

export const queuePatients = [
  { id: 1, name: 'Jane Smith', queueNumber: 'Q001', department: 'Cardiology', status: 'in_progress', waitTime: '5 min' },
  { id: 2, name: 'Robert Johnson', queueNumber: 'Q002', department: 'Cardiology', status: 'waiting', waitTime: '15 min' },
  { id: 3, name: 'John Doe', queueNumber: 'Q003', department: 'General Medicine', status: 'waiting', waitTime: '25 min' },
  { id: 4, name: 'Emily Davis', queueNumber: 'Q004', department: 'General Medicine', status: 'waiting', waitTime: '35 min' },
]

export const activityFeed = [
  { id: 1, action: 'Patient checked in', patient: 'Jane Smith', time: '10:45 AM' },
  { id: 2, action: 'Bed 102 assigned', patient: 'Robert Johnson', time: '10:42 AM' },
  { id: 3, action: 'Appointment completed', patient: 'Michael Brown', time: '10:38 AM' },
  { id: 4, action: 'Queue update', patient: 'Q003', time: '10:35 AM' },
]

export const stats = {
  patientsToday: 47,
  queueSize: 12,
  bedOccupancy: 68,
  availableBeds: 24,
}

export const analyticsMetrics = [
  { label: 'Total Patients', value: '1,234', change: '+12%', trend: 'up' },
  { label: 'Avg Wait Time', value: '18 min', change: '-5%', trend: 'down' },
  { label: 'Occupancy Rate', value: '78%', change: '+3%', trend: 'up' },
  { label: 'Completed Today', value: '89', change: '+8%', trend: 'up' },
]
