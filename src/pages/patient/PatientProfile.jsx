import { useState, useEffect } from 'react'
import Card from '../../components/Card'
import Input from '../../components/Input'
import Button from '../../components/Button'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import { useAuth } from '../../context/AuthContext'
import { appointmentsApi } from '../../services/api'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString()
}

export default function PatientProfile() {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user?.name ?? '',
    age: user?.age ?? '',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
  })
  const [appointmentHistory, setAppointmentHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, name: user.name, email: user.email }))
  }, [user])

  useEffect(() => {
    appointmentsApi
      .getAll()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) {
          setAppointmentHistory(
            res.data.map((a) => ({
              id: a._id,
              date: formatDate(a.createdAt),
              time: a.timeSlot,
              hospital: a.hospital,
              department: a.department,
              status: a.status,
            }))
          )
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'hospital', label: 'Hospital' },
    { key: 'department', label: 'Department' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'completed' ? 'success' : 'primary'}>
          {row.status}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Profile</h1>
          <p className="text-slate-600 mt-2 text-base leading-relaxed">Manage your personal information</p>
        </div>
        <Button variant={editing ? 'primary' : 'outline'} onClick={() => setEditing(!editing)}>
          {editing ? 'Save' : 'Edit Profile'}
        </Button>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-slate-900 mb-6 tracking-tight">Personal Information</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            disabled={!editing}
          />
          <Input
            label="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            disabled={!editing}
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            disabled={!editing}
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            disabled={!editing}
          />
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-slate-900 mb-6 tracking-tight">Appointment History</h2>
        {error && <p className="text-sm font-medium text-rose-600 mb-4">{error}</p>}
        {loading ? (
          <p className="text-slate-600 font-medium">Loading...</p>
        ) : (
          <Table columns={columns} data={appointmentHistory} />
        )}
      </Card>
    </div>
  )
}
