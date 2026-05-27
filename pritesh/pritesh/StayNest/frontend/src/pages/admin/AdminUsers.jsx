import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, UserX, Shield, Calendar, Mail } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import DataTable from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { adminService } from '@/services/adminService'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    adminService.listUsers({ search }).then(({ data }) => {
      setUsers(data.results || data)
    }).catch(() => {})
  }, [search])

  const columns = [
    { key: 'username', label: 'User', render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center text-beige-300 text-xs font-semibold shrink-0">
          {(row.first_name || row.username)?.[0]?.toUpperCase() || 'U'}
        </div>
        <div>
          <p className="text-sm font-medium text-beige-50">{row.first_name || row.username}</p>
          <p className="text-xs text-charcoal-500 flex items-center gap-1 mt-0.5">
            <Mail size={10} /> {row.email}
          </p>
        </div>
      </div>
    )},
    { key: 'username', label: 'Username', cellClass: 'text-charcoal-400 text-sm' },
    { key: 'is_active', label: 'Status', sortable: true, render: (row) => (
      <Badge variant={row.is_active ? 'success' : 'danger'} className="text-[11px] px-2.5 py-0.5">
        {row.is_active ? 'Active' : 'Inactive'}
      </Badge>
    )},
    { key: 'is_staff', label: 'Role', render: (row) => (
      <Badge variant={row.is_staff ? 'premium' : 'default'} className="text-[11px] px-2.5 py-0.5">
        <span className="flex items-center gap-1">
          {row.is_staff && <Shield size={10} />}
          {row.is_staff ? 'Admin' : 'User'}
        </span>
      </Badge>
    )},
    { key: 'date_joined', label: 'Joined', sortable: true, render: (row) => (
      <span className="text-charcoal-400 text-sm flex items-center gap-1.5">
        <Calendar size={12} />
        {row.date_joined ? new Date(row.date_joined).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'}
      </span>
    )},
  ]

  const actions = (row) => (
    <button
      onClick={() => adminService.toggleUserStatus(row.id).then(() => {
        setUsers((prev) => prev.map((u) => u.id === row.id ? { ...u, is_active: !u.is_active } : u))
      })}
      className={`p-2 rounded-lg transition-all ${
        row.is_active
          ? 'text-red-400 hover:text-red-300 hover:bg-red-500/5'
          : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/5'
      }`}
    >
      {row.is_active ? <UserX size={16} /> : <UserCheck size={16} />}
    </button>
  )

  return (
    <PageTransition>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <DataTable
          columns={columns}
          data={users}
          onSearch={setSearch}
          searchPlaceholder="Search users..."
          actions={actions}
        />
      </motion.div>
    </PageTransition>
  )
}
