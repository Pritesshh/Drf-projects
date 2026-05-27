import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { adminService } from '../api/admin'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = () => {
    setLoading(true)
    adminService.users().then((res) => setUsers(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchUsers() }, [])

  const handleBan = async (userId, isBanned) => {
    await adminService.banUser(userId, isBanned ? 'unban' : 'ban')
    fetchUsers()
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user?')) return
    await adminService.deleteUser(userId)
    setUsers((prev) => prev.filter((u) => u.id !== userId))
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="font-mono text-xl font-bold text-zinc-100">Manage Users</h1>
        <p className="mt-1.5 text-sm text-zinc-500">{users.length} registered users</p>
      </motion.div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-lg bg-zinc-900/50" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-800/50">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800/50 text-xs text-zinc-500">
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/30">
              {users.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-zinc-900/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-xs font-medium text-zinc-200">
                        {u.username[0].toUpperCase()}
                      </div>
                      <span className="font-medium text-zinc-200">{u.username}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-zinc-800/30 px-2 py-0.5 text-[10px] font-medium capitalize text-zinc-400">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${u.is_banned ? 'bg-red-950/30 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                      {u.is_banned ? 'Banned' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleBan(u.id, u.is_banned)}
                        className="rounded px-2.5 py-1 text-[10px] font-medium text-zinc-500 transition-all hover:bg-zinc-800/50 hover:text-zinc-300"
                      >
                        {u.is_banned ? 'Unban' : 'Ban'}
                      </button>
                      {!u.is_staff && (
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="rounded px-2.5 py-1 text-[10px] font-medium text-red-500 transition-all hover:bg-red-950/30"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p className="px-4 py-12 text-center text-xs text-zinc-600">No users found</p>}
        </div>
      )}
    </div>
  )
}
