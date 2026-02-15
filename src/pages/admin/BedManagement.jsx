import Card from '../../components/Card'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Button from '../../components/Button'
import { beds } from '../../data/mockData'

const statusVariant = {
  available: 'success',
  occupied: 'primary',
  maintenance: 'warning',
}

export default function BedManagement() {
  const columns = [
    { key: 'number', label: 'Bed #' },
    {
      key: 'type',
      label: 'Type',
      render: (row) => <Badge variant="default">{row.type}</Badge>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge variant={statusVariant[row.status] || 'default'}>{row.status}</Badge>,
    },
    {
      key: 'patientId',
      label: 'Patient',
      render: (row) => row.patientId ? `#${row.patientId}` : '—',
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <Button size="sm" variant={row.status === 'available' ? 'secondary' : 'ghost'}>
          {row.status === 'available' ? 'Assign' : 'Toggle'}
        </Button>
      ),
    },
  ]

  const availableCount = beds.filter((b) => b.status === 'available').length
  const occupiedCount = beds.filter((b) => b.status === 'occupied').length
  const totalCount = beds.length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Bed Management</h1>
        <p className="text-slate-600 mt-2 text-base leading-relaxed">Manage bed availability and assignments</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <Card hover>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Beds</p>
          <p className="text-2xl font-bold text-slate-900 mt-2 tracking-tight">{totalCount}</p>
        </Card>
        <Card hover>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Available</p>
          <p className="text-2xl font-bold text-emerald-600 mt-2 tracking-tight">{availableCount}</p>
        </Card>
        <Card hover>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Occupied</p>
          <p className="text-2xl font-bold text-teal-600 mt-2 tracking-tight">{occupiedCount}</p>
        </Card>
      </div>

      <Card>
        <Table columns={columns} data={beds} />
      </Card>
    </div>
  )
}
