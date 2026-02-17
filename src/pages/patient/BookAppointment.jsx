import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card'
import Input from '../../components/Input'
import Select from '../../components/Select'
import Button from '../../components/Button'
import { hospitals, departments, timeSlots } from '../../data/mockData'
import { appointmentsApi } from '../../services/api'

export default function BookAppointment() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    age: '',
    phone: '',
    hospital: '',
    department: '',
    timeSlot: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const filteredDepartments = form.hospital
    ? departments.filter((d) => d.hospitalId === parseInt(form.hospital))
    : departments

  const validate = () => {
    const next = {}
    if (!form.name?.trim()) next.name = 'Name is required'
    if (!form.age) next.age = 'Age is required'
    else if (isNaN(form.age) || form.age < 1 || form.age > 150) next.age = 'Enter a valid age'
    if (!form.phone?.trim()) next.phone = 'Phone is required'
    if (!form.hospital) next.hospital = 'Select a hospital'
    if (!form.department) next.department = 'Select a department'
    if (!form.timeSlot) next.timeSlot = 'Select a time slot'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    const hospitalName = hospitals.find((h) => String(h.id) === form.hospital)?.name || form.hospital
    const departmentName = departments.find((d) => String(d.id) === form.department)?.name || form.department
    setLoading(true)
    try {
      const res = await appointmentsApi.create({
        name: form.name.trim(),
        age: Number(form.age),
        phone: form.phone.trim(),
        hospital: hospitalName,
        department: departmentName,
        timeSlot: form.timeSlot,
      })
      if (res.success && res.data) {
        setSubmitted(true)
        setTimeout(() => navigate('/patient'), 2000)
      } else {
        setApiError(res.message || 'Failed to book appointment')
      }
    } catch (err) {
      setApiError(err.message || 'Failed to book appointment')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto animate-scale-in">
        <Card>
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Appointment Booked!</h2>
            <p className="text-slate-600 mt-3 font-medium">We'll send you a confirmation shortly.</p>
            <p className="text-sm text-slate-500 mt-6 font-medium">Redirecting to dashboard...</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Book Appointment</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Schedule your visit at a convenient time</p>
      </div>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
          />
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              label="Age"
              type="number"
              placeholder="35"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              error={errors.age}
            />
            <Input
              label="Phone"
              placeholder="+1 234 567 8900"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              error={errors.phone}
            />
          </div>
          <Select
            label="Hospital"
            options={hospitals}
            value={form.hospital}
            onChange={(e) => setForm({ ...form, hospital: e.target.value, department: '' })}
            error={errors.hospital}
          />
          <Select
            label="Department"
            options={filteredDepartments}
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            error={errors.department}
          />
          <Select
            label="Time Slot"
            options={timeSlots.map((t) => ({ id: t, name: t }))}
            value={form.timeSlot}
            onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
            error={errors.timeSlot}
          />
          {apiError && <p className="text-sm font-medium text-rose-600">{apiError}</p>}
          <Button type="submit" className="w-full sm:w-auto" size="lg" disabled={loading}>
            {loading ? 'Booking...' : 'Book Appointment'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
