import { useState, useEffect } from 'react'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import { appointmentsApi } from '../../services/api'

export default function QueueStatus() {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    appointmentsApi
      .getQueue()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setQueue(res.data)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const position = queue.length
  const totalAhead = Math.max(0, position - 1)
  const queueNumber = position > 0 ? `Q${String(position).padStart(3, '0')}` : '—'
  const estWait = position <= 1 ? '~5 min' : `~${Math.min(60, position * 10)} min`
  const status = 'waiting'

  if (loading) {
    return (
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Queue Status</h1>
        <p className="text-slate-600 mt-2 mb-8">Loading queue...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Queue Status</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Track your position in the queue</p>
      </div>

      {error && <p className="text-sm font-medium text-rose-600 mb-4">{error}</p>}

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
            <span className="font-semibold text-slate-900">{position} of {Math.max(position, queue.length)}</span>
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
