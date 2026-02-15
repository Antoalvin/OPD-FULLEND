import { useState } from 'react'
import Card from '../../components/Card'
import Input from '../../components/Input'
import Button from '../../components/Button'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import { appointments, hospitals, departments } from '../../data/mockData'

const MOCK_USER = { name: 'John Doe', age: 35, phone: '+1 234 567 8900', email: 'john@example.com' }

export default function PatientProfile() {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(MOCK_USER)

  const appointmentHistory = appointments.map((a) => {
    const hospital = hospitals.find((h) => h.id === a.hospitalId)
    const dept = departments.find((d) => d.id === a.departmentId)
    return {
      id: a.id,
      date: a.date,
      time: a.time,
      hospital: hospital?.name,
      department: dept?.name,
      status: a.status,
    }
  })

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
        <Table columns={columns} data={appointmentHistory} />
      </Card>
    </div>
  )
}
