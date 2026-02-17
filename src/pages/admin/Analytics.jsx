import { useState, useEffect } from 'react'
import Card from '../../components/Card'
import ChartPlaceholder from '../../components/ChartPlaceholder'
import Badge from '../../components/Badge'
import { appointmentsApi, bedsApi } from '../../services/api'

export default function Analytics() {
  const [metrics, setMetrics] = useState([
    { label: 'Total Patients', value: '—', change: '—', trend: 'up' },
    { label: 'Avg Wait Time', value: '—', change: '—', trend: 'down' },
    { label: 'Occupancy Rate', value: '—', change: '—', trend: 'up' },
    { label: 'Completed Today', value: '—', change: '—', trend: 'up' },
  ])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([appointmentsApi.getAll(), bedsApi.getAll()])
      .then(([apptsRes, bedsRes]) => {
        const appts = apptsRes.success ? apptsRes.data : []
        const beds = bedsRes.success ? bedsRes.data : []
        const totalBeds = beds.length
        const availableBeds = beds.filter((b) => b.isAvailable).length
        const occupancy = totalBeds > 0 ? Math.round(((totalBeds - availableBeds) / totalBeds) * 100) : 0
        const completed = appts.filter((a) => a.status === 'completed').length
        setMetrics([
          { label: 'Total Patients', value: String(appts.length), change: '—', trend: 'up' },
          { label: 'Avg Wait Time', value: '—', change: '—', trend: 'down' },
          { label: 'Occupancy Rate', value: `${occupancy}%`, change: '—', trend: 'up' },
          { label: 'Completed Today', value: String(completed), change: '—', trend: 'up' },
        ])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analytics</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Performance metrics and insights</p>
      </div>

      {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
      {loading && <p className="text-slate-600 font-medium">Loading metrics...</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m) => (
          <Card key={m.label} hover>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{m.label}</p>
            <div className="flex items-baseline gap-3 mt-2">
              <p className="text-2xl font-bold text-slate-900 tracking-tight">{m.value}</p>
              <Badge variant={m.trend === 'up' ? 'success' : 'warning'}>{m.change}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Appointments Over Time</h3>
          <ChartPlaceholder title="Appointments trend" height={300} />
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Average Wait Time by Department</h3>
          <ChartPlaceholder title="Wait time by department" height={300} />
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Patient Demographics</h3>
          <ChartPlaceholder title="Age distribution" height={250} />
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Peak Hours</h3>
          <ChartPlaceholder title="Visit frequency by hour" height={250} />
        </Card>
      </div>
    </div>
  )
}
