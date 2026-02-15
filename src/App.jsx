import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AuthLayout from './layouts/AuthLayout'
import DashboardLayout from './layouts/DashboardLayout'
import PatientDashboard from './pages/patient/PatientDashboard'
import BookAppointment from './pages/patient/BookAppointment'
import QueueStatus from './pages/patient/QueueStatus'
import PatientProfile from './pages/patient/PatientProfile'
import AdminDashboard from './pages/admin/AdminDashboard'
import QueueManagement from './pages/admin/QueueManagement'
import BedManagement from './pages/admin/BedManagement'
import Analytics from './pages/admin/Analytics'

const MOCK_PATIENT = { name: 'John Doe', role: 'Patient' }
const MOCK_ADMIN = { name: 'Admin User', role: 'admin' }

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<DashboardLayout mode="patient" user={MOCK_PATIENT} />}>
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/patient/book" element={<BookAppointment />} />
        <Route path="/patient/queue" element={<QueueStatus />} />
        <Route path="/patient/profile" element={<PatientProfile />} />
      </Route>

      <Route element={<DashboardLayout mode="admin" user={MOCK_ADMIN} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/queue" element={<QueueManagement />} />
        <Route path="/admin/beds" element={<BedManagement />} />
        <Route path="/admin/analytics" element={<Analytics />} />
      </Route>
    </Routes>
  )
}

export default App
