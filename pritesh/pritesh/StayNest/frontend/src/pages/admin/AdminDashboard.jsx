import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Home, Users, CalendarCheck, DollarSign, TrendingUp, ArrowUpRight, Building2, Activity } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import StatsCard from '@/components/admin/StatsCard'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { adminService } from '@/services/adminService'

const stats = [
  { icon: Home, label: 'Total Hostels', value: '24', trend: '+12%', trendUp: true },
  { icon: Users, label: 'Active Users', value: '1,482', trend: '+8%', trendUp: true },
  { icon: CalendarCheck, label: 'Bookings', value: '342', trend: '+23%', trendUp: true },
  { icon: DollarSign, label: 'Revenue', value: '₹48.2L', trend: '+18%', trendUp: true },
]

const recentActivity = [
  { action: 'New booking', user: 'Rahul K.', hostel: 'Zolo Haus Baker Street', time: '2 min ago', icon: CalendarCheck },
  { action: 'New registration', user: 'Priya S.', hostel: null, time: '15 min ago', icon: Users },
  { action: 'Booking confirmed', user: 'Amit J.', hostel: 'Stanza Living Sector 14', time: '1 hour ago', icon: TrendingUp },
  { action: 'Hostel added', user: 'Admin', hostel: 'Elite Living GK II', time: '3 hours ago', icon: Home },
  { action: 'Review submitted', user: 'Neha P.', hostel: 'CoHo Powai', time: '5 hours ago', icon: Activity },
]

const monthlyData = [
  { month: 'Jan', bookings: 28, revenue: 420000 },
  { month: 'Feb', bookings: 35, revenue: 525000 },
  { month: 'Mar', bookings: 42, revenue: 630000 },
  { month: 'Apr', bookings: 38, revenue: 570000 },
  { month: 'May', bookings: 52, revenue: 780000 },
  { month: 'Jun', bookings: 48, revenue: 720000 },
  { month: 'Jul', bookings: 55, revenue: 825000 },
  { month: 'Aug', bookings: 60, revenue: 900000 },
  { month: 'Sep', bookings: 58, revenue: 870000 },
  { month: 'Oct', bookings: 65, revenue: 975000 },
  { month: 'Nov', bookings: 70, revenue: 1050000 },
  { month: 'Dec', bookings: 75, revenue: 1125000 },
]

const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue))
const maxBookings = Math.max(...monthlyData.map((d) => d.bookings))

function formatCurrency(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`
  return `₹${n}`
}

export default function AdminDashboard() {
  return (
    <PageTransition>
      <motion.div
        variants={staggerContainer(0.05)}
        initial="hidden"
        animate="visible"
      >
        {/* Stats */}
        <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat, i) => (
            <StatsCard key={stat.label} {...stat} index={i} />
          ))}
        </motion.div>

        {/* Charts Row */}
        <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="card-base rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Revenue</p>
                <h3 className="text-lg font-semibold text-beige-50 mt-1">Monthly revenue</h3>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10">
                <ArrowUpRight size={12} /> +18%
              </div>
            </div>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((d, i) => {
                const heightPct = (d.revenue / maxRevenue) * 100
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5 group relative">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${heightPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.03, ease: [0.25, 1, 0.5, 1] }}
                      className="w-full rounded-lg bg-gradient-to-t from-beige-500/60 to-beige-400/40 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-beige-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded-lg bg-charcoal-800 border border-beige-50/10 text-xs text-beige-50 whitespace-nowrap">
                      {formatCurrency(d.revenue)}
                    </div>
                    <span className="text-[10px] text-charcoal-500 mt-1">{d.month}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bookings Chart */}
          <div className="card-base rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Bookings</p>
                <h3 className="text-lg font-semibold text-beige-50 mt-1">Monthly bookings</h3>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10">
                <ArrowUpRight size={12} /> +23%
              </div>
            </div>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((d, i) => {
                const heightPct = (d.bookings / maxBookings) * 100
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5 group relative">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${heightPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.03, ease: [0.25, 1, 0.5, 1] }}
                      className="w-full rounded-lg bg-gradient-to-t from-cyan-500/50 to-cyan-400/30 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded-lg bg-charcoal-800 border border-beige-50/10 text-xs text-beige-50 whitespace-nowrap">
                      {d.bookings}
                    </div>
                    <span className="text-[10px] text-charcoal-500 mt-1">{d.month}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom Row */}
        <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="card-base rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-beige-50 mb-6 flex items-center gap-2">
              <Activity size={18} className="text-beige-400" />
              Recent Activity
            </h3>
            <div className="space-y-1">
              {recentActivity.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-start gap-3.5 px-3 py-3 rounded-xl hover:bg-beige-50/[0.02] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-beige-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-beige-50">
                        <span className="font-medium">{item.action}</span>
                        {item.user && <span className="text-charcoal-400"> by {item.user}</span>}
                      </p>
                      {item.hostel && (
                        <p className="text-xs text-charcoal-500 mt-0.5">{item.hostel}</p>
                      )}
                    </div>
                    <span className="text-xs text-charcoal-600 flex-shrink-0">{item.time}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Quick Overview */}
          <div className="card-base rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-beige-50 mb-6 flex items-center gap-2">
              <Building2 size={18} className="text-beige-400" />
              Quick Overview
            </h3>
            <div className="space-y-5">
              {[
                { label: 'Pending bookings', value: '18', color: 'text-beige-400', pct: 45 },
                { label: 'Available hostels', value: '20', color: 'text-emerald-400', pct: 83 },
                { label: 'Fully booked', value: '4', color: 'text-beige-500', pct: 17 },
                { label: 'New this month', value: '6', color: 'text-cyan-400', pct: 25 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-charcoal-400 text-sm">{item.label}</span>
                    <span className={`text-lg font-bold ${item.color}`}>{item.value}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-charcoal-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                      className={`h-full rounded-full ${item.color.replace('text-', 'bg-')}/60`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </PageTransition>
  )
}
