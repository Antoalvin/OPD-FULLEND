import Card from '../../components/Card'
import ChartPlaceholder from '../../components/ChartPlaceholder'
import Badge from '../../components/Badge'
import { analyticsMetrics } from '../../data/mockData'

export default function Analytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analytics</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Performance metrics and insights</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsMetrics.map((m) => (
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
