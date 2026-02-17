import { useState, useEffect, useCallback } from 'react'
import Card from '../../components/Card'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Button from '../../components/Button'
import { bedsApi } from '../../services/api'

const statusVariant = {
  available: 'success',
  occupied: 'primary',
  maintenance: 'warning',
}

function formatBed(bed, index) {
  return {
    id: bed._id,
    _id: bed._id,
    number: bed.number != null ? String(bed.number) : `B${index + 1}`,
    type: bed.type || '—',
    hospital: bed.hospital,
    status: bed.isAvailable === true ? 'available' : 'occupied',
    isAvailable: bed.isAvailable,
  }
}

export default function BedManagement() {
  const [beds, setBeds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [togglingId, setTogglingId] = useState(null)

  const fetchBeds = useCallback(() => {
    setError('')
    bedsApi
      .getAll()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) {
          setBeds(res.data.map((b, i) => formatBed(b, i)))
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    fetchBeds()
  }, [fetchBeds])

  const handleToggle = (row) => {
    setTogglingId(row._id)
    bedsApi
      .updateAvailability(row._id, !row.isAvailable)
      .then((res) => {
        if (res.success) fetchBeds()
      })
      .catch((err) => setError(err.message))
      .finally(() => setTogglingId(null))
  }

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
      key: 'hospital',
      label: 'Hospital',
      render: (row) => row.hospital || '—',
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <Button
          size="sm"
          variant={row.status === 'available' ? 'secondary' : 'ghost'}
          onClick={() => handleToggle(row)}
          disabled={togglingId === row._id}
        >
          {togglingId === row._id ? 'Updating...' : row.status === 'available' ? 'Assign' : 'Toggle'}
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
        {error && <p className="text-sm font-medium text-rose-600 mb-4">{error}</p>}
        {loading ? (
          <p className="py-8 text-slate-600 font-medium">Loading beds...</p>
        ) : (
          <Table columns={columns} data={beds} />
        )}
      </Card>
    </div>
  )
}
