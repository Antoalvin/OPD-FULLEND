import Card from '../../components/Card'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Button from '../../components/Button'
import { queuePatients } from '../../data/mockData'

const statusVariant = {
  in_progress: 'success',
  waiting: 'primary',
  completed: 'default',
}

export default function QueueManagement() {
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
        <Table columns={columns} data={queuePatients} />
      </Card>
    </div>
  )
}
