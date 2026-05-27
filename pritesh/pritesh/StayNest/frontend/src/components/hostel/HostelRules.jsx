import { motion } from 'framer-motion'
import {
  Clock, Users, Volume2, Cigarette, Wine,
  Dog, Key, AlertTriangle
} from 'lucide-react'
import { staggerContainer, staggerItem } from '@/lib/animations'

const defaultRules = [
  { icon: Clock, title: 'Check-in / Check-out', desc: 'Check-in from 12:00 PM. Check-out before 11:00 AM.' },
  { icon: Volume2, title: 'Quiet Hours', desc: 'Please maintain silence between 10:00 PM and 7:00 AM.' },
  { icon: Users, title: 'Visitors', desc: 'Visitors allowed only in common areas until 9:00 PM.' },
  { icon: Cigarette, title: 'Smoking', desc: 'Strictly no smoking inside the premises.' },
  { icon: Wine, title: 'Alcohol', desc: 'Consumption of alcohol is not permitted in common areas.' },
  { icon: Dog, title: 'Pets', desc: 'Pets are not allowed in the hostel premises.' },
  { icon: Key, title: 'Security', desc: 'Carry your ID card at all times. Register all guests.' },
]

export default function HostelRules({ rules: customRules }) {
  const rulesList = customRules ? [
    { icon: AlertTriangle, title: 'House Rules', desc: customRules },
    ...defaultRules,
  ] : defaultRules

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Policies</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">House rules</h2>
        </div>
      </div>

      <motion.div
        variants={staggerContainer(0.03)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {rulesList.map((rule) => {
          const Icon = rule.icon
          return (
            <motion.div
              key={rule.title}
              variants={staggerItem}
              className="flex items-start gap-3.5 p-4 rounded-xl bg-charcoal-900/40 border border-beige-50/5 hover:bg-charcoal-900/60 hover:border-beige-50/10 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={16} className="text-beige-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-beige-50 mb-1">{rule.title}</p>
                <p className="text-xs text-charcoal-400 leading-relaxed whitespace-pre-line">{rule.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
