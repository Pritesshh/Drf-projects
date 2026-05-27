import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight } from 'lucide-react'

export default function DataTable({
  columns,
  data,
  onSearch,
  searchPlaceholder = 'Search...',
  actions,
  pageSize = 10,
}) {
  const [page, setPage] = useState(0)
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const totalPages = Math.ceil(data.length / pageSize)
  const paginated = data.slice(page * pageSize, (page + 1) * pageSize)

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(0)
  }

  return (
    <div className="card-base rounded-2xl overflow-hidden">
      {onSearch && (
        <div className="p-4 border-b border-beige-50/5">
          <div className="relative max-w-xs">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-500" />
            <input
              type="text"
              onChange={(e) => { onSearch(e.target.value); setPage(0) }}
              placeholder={searchPlaceholder}
              className="w-full bg-charcoal-800/80 border border-beige-50/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-beige-50 placeholder:text-charcoal-500 focus:outline-none focus:border-cyan-400/30 transition-all"
            />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-beige-50/5 bg-charcoal-900/30">
              {columns.map((col) => {
                const isSorted = sortKey === col.key
                return (
                  <th
                    key={col.key}
                    className={cn(
                      'text-left text-xs font-medium text-charcoal-500 uppercase tracking-wider px-4 py-4',
                      col.className
                    )}
                  >
                    <button
                      onClick={() => col.sortable !== false && handleSort(col.key)}
                      className={cn(
                        'flex items-center gap-2 transition-colors',
                        col.sortable !== false ? 'hover:text-beige-300' : 'cursor-default'
                      )}
                    >
                      {col.label}
                      {isSorted && (
                        sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                      )}
                    </button>
                  </th>
                )
              })}
              {actions && (
                <th className="px-4 py-4 text-right text-xs font-medium text-charcoal-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {paginated.map((row, i) => {
                const isEven = (page * pageSize + i) % 2 === 0
                return (
                  <motion.tr
                    key={row.id || i}
                    layout
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2, delay: i * 0.015 }}
                    className={cn(
                      'border-b border-beige-50/5 transition-colors',
                      isEven ? 'bg-transparent' : 'bg-beige-50/[0.015]',
                      'hover:bg-beige-50/[0.03]'
                    )}
                  >
                    {columns.map((col) => (
                      <td key={col.key} className={cn('px-4 py-4 text-sm', col.cellClass)}>
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                    {actions && (
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">{actions(row)}</div>
                      </td>
                    )}
                  </motion.tr>
                )
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {data.length === 0 && (
        <div className="text-center py-16 text-charcoal-500 text-sm">No data found</div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-beige-50/5">
          <p className="text-xs text-charcoal-500">
            Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, data.length)} of {data.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="p-1.5 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={15} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const start = Math.max(0, Math.min(page - 2, totalPages - 5))
              const p = start + i
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-8 h-8 rounded-lg text-xs font-medium transition-all',
                    p === page
                      ? 'bg-beige-500/10 text-beige-300 border border-beige-500/20'
                      : 'text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5'
                  )}
                >
                  {p + 1}
                </button>
              )
            })}
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="p-1.5 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
