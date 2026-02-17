import { useState, useEffect } from 'react'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import Button from '../../components/Button'
import NotificationPanel from '../../components/NotificationPanel'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { appointmentsApi } from '../../services/api'

export default function PatientDashboard() {
  const { user } = useAuth()
  const [queueSize, setQueueSize] = useState(0)
  const [nextAppointment, setNextAppointment] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    appointmentsApi.getQueue().then((res) => {
      if (res.success && Array.isArray(res.data)) {
        setQueueSize(res.data.length)
        setNextAppointment(res.data[0] || null)
      }
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const displayName = user?.name ?? 'Patient'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Dashboard</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Overview of your appointments and queue status</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card hover>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Welcome, {displayName}</h2>
                <p className="text-slate-600 mt-2 leading-relaxed">
                  {nextAppointment ? 'You have an upcoming appointment today.' : 'Book an appointment to get started.'}
                </p>
              </div>
              <Link to="/patient/book">
                <Button>Book Appointment</Button>
              </Link>
            </div>
          </Card>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card hover>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Appointment Status</h3>
              {loading ? (
                <p className="text-slate-600 font-medium">Loading...</p>
              ) : nextAppointment ? (
                <>
                  <p className="text-2xl font-bold text-slate-900 tracking-tight">Confirmed</p>
                  <p className="text-slate-600 mt-2 font-medium">{nextAppointment.department} • {nextAppointment.timeSlot}</p>
                  <Badge variant="success" className="mt-4">Upcoming</Badge>
                </>
              ) : (
                <>
                  <p className="text-2xl font-bold text-slate-900 tracking-tight">None</p>
                  <p className="text-slate-600 mt-2 font-medium">Book an appointment to see status</p>
                </>
              )}
            </Card>
            <Card hover>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Queue Size</h3>
              <p className="text-2xl font-bold text-teal-600 tracking-tight">#{queueSize}</p>
              <p className="text-slate-600 mt-2 font-medium">Waiting in queue</p>
              <Link to="/patient/queue">
                <Button variant="outline" size="sm" className="mt-4">View Queue</Button>
              </Link>
            </Card>
          </div>

          <Card>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Estimated Waiting Time</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 tracking-tight">~25 min</span>
              <span className="text-slate-600 font-medium">until your turn</span>
            </div>
            <div className="mt-6 h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full transition-all duration-700 ease-out"
                style={{ width: '66%' }}
              />
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <NotificationPanel />
          </Card>
        </div>
      </div>
    </div>
  )
}
