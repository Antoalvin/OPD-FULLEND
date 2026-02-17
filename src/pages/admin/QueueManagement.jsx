import { useState, useEffect } from 'react'
import Card from '../../components/Card'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Button from '../../components/Button'
import { appointmentsApi } from '../../services/api'

const statusVariant = {
  in_progress: 'success',
  waiting: 'primary',
  completed: 'default',
}

function formatQueueRow(appointment, index) {
  return {
    id: appointment._id,
    queueNumber: `Q${String(index + 1).padStart(3, '0')}`,
    name: appointment.name,
    department: appointment.department,
    status: appointment.status,
    waitTime: '—',
  }
}

export default function QueueManagement() {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    appointmentsApi
      .getQueue()
      .then((res) => {
        if (!cancelled && res.success && Array.isArray(res.data)) {
          setQueue(res.data.map((a, i) => formatQueueRow(a, i)))
        }
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [])

  const columns = [
    { key: 'queueNumber', label: 'Queue #' },
    { key: 'name', label: 'Patient' },
    { key: 'department', label: 'Department' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge variant={statusVariant[row.status] || 'default'}>{row.status.replace('_', ' ')}</Badge>,
    },
    { key: 'waitTime', label: 'Wait Time' },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="secondary">Call</Button>
          <Button size="sm" variant="ghost">Skip</Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Queue Management</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Manage patient queue and call order</p>
      </div>

      <Card>
        {error && <p className="text-sm font-medium text-rose-600 mb-4">{error}</p>}
        {loading ? (
          <p className="py-8 text-slate-600 font-medium">Loading queue...</p>
        ) : (
          <Table columns={columns} data={queue} />
        )}
      </Card>
    </div>
  )
}
