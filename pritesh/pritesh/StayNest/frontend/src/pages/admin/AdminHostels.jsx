import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Eye, Edit2, Trash2, X, Search, Building2, MapPin, Star, Check, AlertTriangle } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import DataTable from '@/components/admin/DataTable'
import AdminHeader from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { adminService } from '@/services/adminService'
import { formatPrice } from '@/lib/utils'

export default function AdminHostels() {
  const [hostels, setHostels] = useState([])
  const [search, setSearch] = useState('')
  const [editingHostel, setEditingHostel] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    adminService.listHostels({ search }).then(({ data }) => {
      setHostels(data.results || data)
    }).catch(() => {})
  }, [search])

  const handleSave = async () => {
    if (!editingHostel) return
    setSaving(true)
    try {
      const { data } = await adminService.updateHostel(editingHostel.id, editingHostel)
      setHostels((prev) => prev.map((h) => h.id === data.id ? data : h))
      setEditingHostel(null)
    } catch {} finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    try {
      await adminService.deleteHostel(id)
      setHostels((prev) => prev.filter((h) => h.id !== id))
      setDeleteConfirm(null)
    } catch {}
  }

  const columns = [
    { key: 'name', label: 'Hostel', render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-charcoal-800 overflow-hidden flex-shrink-0 border border-beige-50/5">
          {row.images?.[0] ? (
            <img src={row.images[0]} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Building2 size={16} className="text-charcoal-600" />
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-beige-50">{row.name}</p>
          <p className="text-xs text-charcoal-500 flex items-center gap-1 mt-0.5">
            <MapPin size={10} /> {row.city}
          </p>
        </div>
      </div>
    )},
    { key: 'gender', label: 'Gender', render: (row) => (
      <Badge variant={row.gender === 'boys' ? 'info' : row.gender === 'girls' ? 'danger' : 'premium'} className="text-[11px] px-2.5 py-0.5">
        {row.gender || 'Co-Living'}
      </Badge>
    )},
    { key: 'starting_price', label: 'Price', render: (row) => (
      <span className="text-sm font-semibold text-beige-100">{formatPrice(row.starting_price)}</span>
    )},
    { key: 'rating', label: 'Rating', render: (row) => (
      <div className="flex items-center gap-1.5">
        <Star size={12} className="text-beige-400 fill-beige-400" />
        <span className="text-sm text-beige-50">{row.rating}</span>
        <span className="text-xs text-charcoal-500">({row.total_reviews})</span>
      </div>
    )},
    { key: 'is_active', label: 'Status', render: (row) => (
      <Badge variant={row.is_active ? 'success' : 'danger'} className="text-[11px] px-2.5 py-0.5">
        {row.is_active ? 'Active' : 'Inactive'}
      </Badge>
    )},
  ]

  const actions = (row) => (
    <>
      <button
        onClick={() => window.open(`/hostels/${row.slug}`, '_blank')}
        className="p-2 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 transition-all"
      >
        <Eye size={16} />
      </button>
      <button
        onClick={() => setEditingHostel({ ...row })}
        className="p-2 rounded-lg text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/5 transition-all"
      >
        <Edit2 size={16} />
      </button>
      <button
        onClick={() => setDeleteConfirm(row)}
        className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all"
      >
        <Trash2 size={16} />
      </button>
    </>
  )

  return (
    <PageTransition>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between mb-6">
          <div />
          <Button size="sm" className="gap-2">
            <Plus size={16} /> Add hostel
          </Button>
        </div>

        <DataTable
          columns={columns}
          data={hostels}
          onSearch={setSearch}
          searchPlaceholder="Search hostels..."
          actions={actions}
        />

        {/* Edit Modal */}
        <AnimatePresence>
          {editingHostel && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setEditingHostel(null)}
                className="fixed inset-0 bg-charcoal-950/60 backdrop-blur-sm z-50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="bg-charcoal-900 border border-beige-50/10 rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-deep">
                  <div className="flex items-center justify-between p-6 border-b border-beige-50/5">
                    <h2 className="text-lg font-semibold text-beige-50">Edit Hostel</h2>
                    <button onClick={() => setEditingHostel(null)} className="p-1.5 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 transition-all">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Name</label>
                      <input
                        type="text" value={editingHostel.name}
                        onChange={(e) => setEditingHostel((p) => ({ ...p, name: e.target.value }))}
                        className="input-premium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">City</label>
                        <input
                          type="text" value={editingHostel.city}
                          onChange={(e) => setEditingHostel((p) => ({ ...p, city: e.target.value }))}
                          className="input-premium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Price</label>
                        <input
                          type="number" value={editingHostel.starting_price}
                          onChange={(e) => setEditingHostel((p) => ({ ...p, starting_price: e.target.value }))}
                          className="input-premium"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Description</label>
                      <textarea
                        rows={3} value={editingHostel.short_description || ''}
                        onChange={(e) => setEditingHostel((p) => ({ ...p, short_description: e.target.value }))}
                        className="input-premium resize-none"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <div
                          onClick={() => setEditingHostel((p) => ({ ...p, is_active: !p.is_active }))}
                          className={`w-10 h-6 rounded-full transition-all duration-300 relative ${editingHostel.is_active ? 'bg-emerald-500' : 'bg-charcoal-700'}`}
                        >
                          <motion.div
                            animate={{ x: editingHostel.is_active ? 18 : 2 }}
                            className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
                          />
                        </div>
                        <span className="text-sm text-charcoal-300">Active</span>
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <div
                          onClick={() => setEditingHostel((p) => ({ ...p, is_featured: !p.is_featured }))}
                          className={`w-10 h-6 rounded-full transition-all duration-300 relative ${editingHostel.is_featured ? 'bg-beige-500' : 'bg-charcoal-700'}`}
                        >
                          <motion.div
                            animate={{ x: editingHostel.is_featured ? 18 : 2 }}
                            className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
                          />
                        </div>
                        <span className="text-sm text-charcoal-300">Featured</span>
                      </label>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-3 p-6 border-t border-beige-50/5">
                    <Button variant="ghost" onClick={() => setEditingHostel(null)}>Cancel</Button>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving ? 'Saving...' : 'Save changes'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Delete Confirm */}
        <AnimatePresence>
          {deleteConfirm && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDeleteConfirm(null)}
                className="fixed inset-0 bg-charcoal-950/60 backdrop-blur-sm z-50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="bg-charcoal-900 border border-beige-50/10 rounded-2xl w-full max-w-sm p-6 shadow-deep text-center">
                  <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={28} className="text-red-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-beige-50 mb-2">Delete hostel?</h3>
                  <p className="text-sm text-charcoal-400 mb-6">
                    Are you sure you want to delete <span className="text-beige-200 font-medium">{deleteConfirm.name}</span>? This action cannot be undone.
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
                    <Button
                      onClick={() => handleDelete(deleteConfirm.id)}
                      className="bg-red-500/10 text-red-300 border border-red-500/20 hover:bg-red-500/20"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </PageTransition>
  )
}
