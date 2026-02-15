import Card from '../../components/Card'
import ChartPlaceholder from '../../components/ChartPlaceholder'
import { stats, activityFeed } from '../../data/mockData'

const statCards = [
  { label: 'Patients Today', value: stats.patientsToday, bgClass: 'bg-teal-100', textClass: 'text-teal-700' },
  { label: 'Queue Size', value: stats.queueSize, bgClass: 'bg-blue-100', textClass: 'text-blue-700' },
  { label: 'Bed Occupancy %', value: `${stats.bedOccupancy}%`, bgClass: 'bg-cyan-100', textClass: 'text-cyan-700' },
  { label: 'Available Beds', value: stats.availableBeds, bgClass: 'bg-emerald-100', textClass: 'text-emerald-700' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Overview of hospital operations</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.label} hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2 tracking-tight">{stat.value}</p>
              </div>
              <div className={`w-14 h-14 rounded-2xl ${stat.bgClass} flex items-center justify-center`}>
                <span className={`font-bold text-lg ${stat.textClass}`}>{String(stat.value)[0]}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Patient Flow (Last 7 Days)</h3>
            <ChartPlaceholder title="Patient flow chart" height={280} />
          </Card>
        </div>
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Activity Feed</h3>
          <ul className="space-y-4">
            {activityFeed.map((item) => (
              <li key={item.id} className="flex gap-4 text-sm group">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500 mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                <div>
                  <p className="font-semibold text-slate-900">{item.action}</p>
                  <p className="text-slate-500 mt-0.5 font-medium">{item.patient} • {item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Department Distribution</h3>
          <ChartPlaceholder title="Department distribution" height={200} />
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Bed Utilization</h3>
          <ChartPlaceholder title="Bed utilization chart" height={200} />
        </Card>
      </div>
    </div>
  )
}
