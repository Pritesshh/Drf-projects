import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Ban, Trash2, Shield, CheckCircle, XCircle, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/common/Toast'

interface AdminUser {
  id: number
  name: string
  email: string
  role: 'admin' | 'manager' | 'member' | 'viewer'
  status: 'online' | 'offline' | 'banned'
  joined: string
  lastActive: string
  projects: number
  tasks: number
  initials: string
  color: string
}

const mockUsers: AdminUser[] = [
  { id: 1, name: 'Alex Chen', email: 'alex@company.com', role: 'admin', status: 'online', joined: 'Jan 15, 2026', lastActive: 'Just now', projects: 5, tasks: 42, initials: 'AC', color: '#7c5cbf' },
  { id: 2, name: 'Sarah Kim', email: 'sarah@company.com', role: 'manager', status: 'online', joined: 'Feb 1, 2026', lastActive: '5 min ago', projects: 3, tasks: 28, initials: 'SK', color: '#06d6a0' },
  { id: 3, name: 'Marcus Lee', email: 'marcus@company.com', role: 'member', status: 'away' as any, joined: 'Mar 10, 2026', lastActive: '1 hr ago', projects: 2, tasks: 18, initials: 'ML', color: '#ffd166' },
  { id: 4, name: 'Emily Zhao', email: 'emily@company.com', role: 'member', status: 'online', joined: 'Mar 22, 2026', lastActive: '12 min ago', projects: 2, tasks: 22, initials: 'EZ', color: '#ef476f' },
  { id: 5, name: 'James Park', email: 'james@company.com', role: 'member', status: 'offline', joined: 'Apr 5, 2026', lastActive: '3 hr ago', projects: 1, tasks: 15, initials: 'JP', color: '#06b6d4' },
  { id: 6, name: 'Priya Patel', email: 'priya@company.com', role: 'manager', status: 'online', joined: 'Apr 18, 2026', lastActive: '2 min ago', projects: 4, tasks: 35, initials: 'PP', color: '#7c5cbf' },
  { id: 7, name: 'David Kim', email: 'david@company.com', role: 'member', status: 'offline', joined: 'May 1, 2026', lastActive: '1 day ago', projects: 1, tasks: 8, initials: 'DK', color: '#06d6a0' },
  { id: 8, name: 'Olivia Martinez', email: 'olivia@company.com', role: 'viewer', status: 'banned', joined: 'May 10, 2026', lastActive: '5 days ago', projects: 0, tasks: 0, initials: 'OM', color: '#ffd166' },
  { id: 9, name: 'Lucas Brown', email: 'lucas@company.com', role: 'member', status: 'online', joined: 'May 15, 2026', lastActive: '30 min ago', projects: 2, tasks: 11, initials: 'LB', color: '#ef476f' },
  { id: 10, name: 'Sophia Wilson', email: 'sophia@company.com', role: 'member', status: 'offline', joined: 'May 20, 2026', lastActive: '2 days ago', projects: 1, tasks: 5, initials: 'SW', color: '#06b6d4' },
]

const statusDots: Record<string, string> = {
  online: 'bg-aurora-400 shadow-[0_0_6px_#06d6a080]',
  away: 'bg-solar-400 shadow-[0_0_6px_#ffd16680]',
  offline: 'bg-graphite-600',
  banned: 'bg-magma-400',
}

const roleBadge: Record<string, string> = {
  admin: 'text-magma-400 bg-magma-500/10 border-magma-500/20',
  manager: 'text-solar-400 bg-solar-500/10 border-solar-500/20',
  member: 'text-nebula-400 bg-nebula-500/10 border-nebula-500/20',
  viewer: 'text-cyber-400 bg-cyber-500/10 border-cyber-500/20',
}

export function UserTable() {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState(mockUsers)

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleBan = (id: number) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: u.status === 'banned' ? 'offline' as any : 'banned' as any } : u))
    const user = users.find((u) => u.id === id)
    if (user?.status === 'banned') {
      toast.success('User unbanned successfully')
    } else {
      toast.success('User banned successfully')
    }
  }

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
    toast.success('User deleted successfully')
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-[12px]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {['User', 'Role', 'Status', 'Projects', 'Tasks', 'Joined', 'Actions'].map((h) => (
                <th key={h} className="text-left text-xs font-medium text-graphite-500 px-4 py-3.5 first:pl-6 last:pr-6">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="border-b border-white/[0.02] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-4 py-3.5 first:pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8 ring-2 ring-white/[0.06]">
                      <AvatarFallback className="text-[10px] font-bold" style={{ backgroundColor: `${user.color}20`, color: user.color }}>
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-graphite-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize', roleBadge[user.role])}>
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className={cn('w-1.5 h-1.5 rounded-full', statusDots[user.status === 'away' ? 'offline' : user.status])} />
                    <span className="text-sm text-graphite-400 capitalize">{user.status}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-sm text-graphite-300">{user.projects}</td>
                <td className="px-4 py-3.5 text-sm text-graphite-300">{user.tasks}</td>
                <td className="px-4 py-3.5 text-sm text-graphite-400">{user.joined}</td>
                <td className="px-4 py-3.5 last:pr-6">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleBan(user.id)}
                      className={cn(
                        'p-1.5 rounded-xl transition-all',
                        user.status === 'banned'
                          ? 'text-aurora-400 hover:bg-aurora-500/10'
                          : 'text-graphite-500 hover:text-magma-400 hover:bg-magma-500/10'
                      )}
                      title={user.status === 'banned' ? 'Unban user' : 'Ban user'}
                    >
                      {user.status === 'banned' ? <CheckCircle className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-1.5 rounded-xl text-graphite-500 hover:text-magma-400 hover:bg-magma-500/10 transition-all"
                      title="Delete user"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-graphite-500">No users found</div>
        )}
      </div>

      <p className="text-xs text-graphite-600">{filtered.length} of {users.length} users</p>
    </div>
  )
}
