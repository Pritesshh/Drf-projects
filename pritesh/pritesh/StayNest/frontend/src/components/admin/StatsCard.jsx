import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function StatsCard({ icon: Icon, label, value, trend, trendUp = true, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ y: -3 }}
      className="card-base rounded-2xl p-6 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-2xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center">
          <Icon size={22} className="text-beige-400" />
        </div>
        {trend && (
          <div className={cn(
            'flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full',
            trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
          )}>
            {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trend}
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-beige-50 mb-1">{value}</p>
      <p className="text-sm text-charcoal-500">{label}</p>
    </motion.div>
  )
}
