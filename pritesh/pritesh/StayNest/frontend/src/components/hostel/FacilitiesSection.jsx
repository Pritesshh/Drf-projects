import { motion } from 'framer-motion'
import {
  Wifi, Snowflake, Dumbbell, Utensils, Shield, Tv,
  BookOpen, Wind, ParkingCircle, BugPlay, Users, Coffee,
  Smartphone, Music, Gamepad2
} from 'lucide-react'
import { staggerContainer, staggerItem } from '@/lib/animations'

const facilitiesData = [
  {
    title: 'Connectivity', items: [
      { icon: Wifi, label: 'High-speed WiFi', desc: '100 Mbps fiber connection' },
      { icon: Smartphone, label: 'Mobile Signal', desc: 'Strong coverage all networks' },
    ],
  },
  {
    title: 'Climate Control', items: [
      { icon: Snowflake, label: 'Air Conditioning', desc: 'Individual AC units' },
      { icon: Wind, label: 'Ceiling Fans', desc: 'In all rooms' },
    ],
  },
  {
    title: 'Food & Dining', items: [
      { icon: Utensils, label: 'Meals Included', desc: 'Breakfast, lunch & dinner' },
      { icon: Coffee, label: 'Tea & Coffee', desc: 'Complimentary throughout the day' },
    ],
  },
  {
    title: 'Fitness & Recreation', items: [
      { icon: Dumbbell, label: 'Modern Gym', desc: 'Cardio & weights' },
      { icon: Gamepad2, label: 'Game Room', desc: 'Table tennis, carrom & more' },
      { icon: Music, label: 'Music Room', desc: 'Instruments & speakers' },
    ],
  },
  {
    title: 'Safety & Security', items: [
      { icon: Shield, label: '24/7 Security', desc: 'CCTV & guards' },
      { icon: ParkingCircle, label: 'Secure Parking', desc: 'For residents & visitors' },
      { icon: BugPlay, label: 'Power Backup', desc: 'Full building backup' },
    ],
  },
  {
    title: 'Common Areas', items: [
      { icon: Tv, label: 'TV Lounge', desc: 'Large screen with OTT' },
      { icon: BookOpen, label: 'Study Room', desc: 'Silent zone for study' },
      { icon: Users, label: 'Community Events', desc: 'Regular meetups & parties' },
    ],
  },
]

export default function FacilitiesSection() {
  return (
    <section>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Facilities</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Everything included</h2>
        </div>
      </div>

      <motion.div
        variants={staggerContainer(0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {facilitiesData.map((group) => (
          <motion.div
            key={group.title}
            variants={staggerItem}
            className="card-base rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-beige-50 mb-4 pb-3 border-b border-beige-50/5">
              {group.title}
            </h3>
            <div className="space-y-3">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-beige-500/8 border border-beige-500/15 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-beige-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-beige-100">{item.label}</p>
                      <p className="text-xs text-charcoal-500">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
