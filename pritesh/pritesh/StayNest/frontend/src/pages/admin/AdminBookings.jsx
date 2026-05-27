import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Calendar, CreditCard, Hash } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import DataTable from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { adminService } from '@/services/adminService'
import { formatPrice } from '@/lib/utils'
import { BOOKING_STATUS } from '@/lib/constants'

export default function AdminBookings() {
  const [bookings, setBookings] = useState([])
  const [search, setSearch] = useState('')

  const fetch = () => {
    adminService.listBookings({ search }).then(({ data }) => {
      setBookings(data.results || data)
    }).catch(() => {})
  }

  useEffect(() => { fetch() }, [search])

  const updateStatus = async (id, status) => {
    try {
      await adminService.updateBookingStatus(id, status)
      fetch()
    } catch {}
  }

  const columns = [
    { key: 'id', label: 'ID', render: (row) => (
      <span className="text-charcoal-400 font-mono text-sm flex items-center gap-1.5">
        <Hash size={12} />#{row.id}
      </span>
    )},
    { key: 'user', label: 'Guest', render: (row) => (
      <span className="text-sm font-medium text-beige-50">
        {row.user_name || row.user?.username || `User #${row.user}`}
      </span>
    )},
    { key: 'hostel_name', label: 'Hostel', cellClass: 'text-charcoal-300 text-sm' },
    { key: 'room_type', label: 'Room', cellClass: 'text-charcoal-400 text-sm' },
    { key: 'total_amount', label: 'Amount', sortable: true, render: (row) => (
      <span className="text-sm font-semibold text-beige-100 flex items-center gap-1.5">
        <CreditCard size={12} className="text-charcoal-500" />
        {formatPrice(row.total_amount)}
      </span>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (row) => {
      const s = BOOKING_STATUS[row.status] || BOOKING_STATUS.pending
      return <Badge variant={s.variant} className="text-[11px] px-2.5 py-0.5">{s.label}</Badge>
    }},
    { key: 'created_at', label: 'Date', sortable: true, render: (row) => (
      <span className="text-charcoal-400 text-sm flex items-center gap-1.5">
        <Calendar size={12} />
        {row.created_at ? new Date(row.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'}
      </span>
    )},
  ]

  const actions = (row) => (
    <div className="flex gap-1">
      {row.status === 'pending' && (
        <>
          <button
            onClick={() => updateStatus(row.id, 'confirmed')}
            className="p-2 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/5 transition-all"
            title="Confirm"
          >
            <Check size={16} />
          </button>
          <button
            onClick={() => updateStatus(row.id, 'cancelled')}
            className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all"
            title="Cancel"
          >
            <X size={16} />
          </button>
        </>
      )}
      {row.status === 'confirmed' && (
        <button
          onClick={() => updateStatus(row.id, 'completed')}
          className="px-3 py-1.5 rounded-lg text-xs bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-all font-medium"
        >
          Complete
        </button>
      )}
      {row.status === 'completed' && (
        <Badge variant="default" className="text-[11px] px-2.5 py-1 opacity-50">Done</Badge>
      )}
      {row.status === 'cancelled' && (
        <Badge variant="danger" className="text-[11px] px-2.5 py-1 opacity-50">Cancelled</Badge>
      )}
    </div>
  )

  return (
    <PageTransition>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <DataTable
          columns={columns}
          data={bookings}
          onSearch={setSearch}
          searchPlaceholder="Search bookings..."
          actions={actions}
        />
      </motion.div>
    </PageTransition>
  )
}
