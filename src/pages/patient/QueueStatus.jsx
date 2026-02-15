import Card from '../../components/Card'
import Badge from '../../components/Badge'

export default function QueueStatus() {
  const queueNumber = 'Q003'
  const position = 3
  const totalAhead = 2
  const estWait = '~25 min'
  const status = 'waiting'

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Queue Status</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Track your position in the queue</p>
      </div>

      <Card>
        <div className="text-center py-12">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Your Queue Number</p>
          <p className="text-5xl font-bold text-teal-600 mb-5 tracking-tight">{queueNumber}</p>
          <Badge variant={status === 'in_progress' ? 'success' : 'primary'}>
            {status === 'in_progress' ? 'In progress' : 'Waiting'}
          </Badge>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Progress</h3>
        <div className="space-y-5">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-slate-600">Position in queue</span>
            <span className="font-semibold text-slate-900">{position} of 5</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full transition-all duration-500"
              style={{ width: `${(position / 5) * 100}%` }}
            />
          </div>
          <p className="text-sm text-slate-600">{totalAhead} people ahead of you</p>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Estimated Wait Time</h3>
            <p className="text-2xl font-bold text-slate-900 mt-2 tracking-tight">{estWait}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center">
            <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Status Updates</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Checked in at 9:45 AM</span>
          </li>
          <li className="flex items-center gap-3 text-sm">
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            <span>Queue position assigned: Q003</span>
          </li>
          <li className="flex items-center gap-3 text-sm text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span>Estimated call time: 10:15 AM</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
