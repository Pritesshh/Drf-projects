import { motion } from 'framer-motion'
import { Wifi, Dumbbell, Utensils, Shield, Tv, BookOpen } from 'lucide-react'
import SectionLabel from '@/components/shared/SectionLabel'

const facilities = [
  { icon: Wifi, title: 'High-Speed WiFi', desc: 'Dedicated fiber connection in every room' },
  { icon: Dumbbell, title: 'Modern Gym', desc: 'Fully equipped fitness center' },
  { icon: Utensils, title: 'Healthy Meals', desc: 'Nutritious home-cooked meals included' },
  { icon: Shield, title: '24/7 Security', desc: 'CCTV, guards, and secure access' },
  { icon: Tv, title: 'Common Room', desc: 'Entertainment and socializing space' },
  { icon: BookOpen, title: 'Study Areas', desc: 'Quiet zones for focused work' },
]

const bentoGrid = [
  { span: 'md:col-span-2 md:row-span-2', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800', title: 'Modern Living Spaces', desc: 'Designed for comfort, productivity, and social connection.' },
  { span: 'md:col-span-1 md:row-span-1', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600', title: 'Premium Amenities', desc: 'From high-speed WiFi to fully-equipped gyms.' },
  { span: 'md:col-span-1 md:row-span-1', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600', title: 'Flexible Stays', desc: 'Short-term or long-term, we have you covered.' },
  { span: 'md:col-span-1 md:row-span-1', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600', title: 'Safety First', desc: '24/7 security, CCTV, and secure access systems.' },
  { span: 'md:col-span-1 md:row-span-1', image: 'https://images.unsplash.com/photo-1598928506311-c55ez3f0e9e8?w=600', title: 'Community Events', desc: 'Regular events to foster connections and growth.' },
]

export default function FacilitiesShowcase() {
  return (
    <section className="relative section-gap">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-beige-500/3 rounded-full blur-[200px]" />

      <div className="max-container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-14"
        >
          <SectionLabel>Why StayNest</SectionLabel>
          <h2 className="section-title mb-4">Built for modern living</h2>
          <p className="section-subtitle">
            We&apos;re redefining hostel living with premium spaces, vibrant communities,
            and unparalleled convenience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {facilities.map((facility, i) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.25, 1, 0.5, 1] }}
              className="card-base rounded-2xl p-8 card-hover"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-beige-500/10 to-beige-600/5 border border-beige-500/20 flex items-center justify-center mb-5 group-hover:border-beige-500/30 transition-all">
                <facility.icon size={24} className="text-beige-400" />
              </div>
              <h3 className="text-xl font-semibold text-beige-50 mb-3">{facility.title}</h3>
              <p className="text-charcoal-400 leading-relaxed">{facility.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4">
          {bentoGrid.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.25, 1, 0.5, 1] }}
              className={`relative rounded-3xl overflow-hidden group card-base ${item.span}`}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-bold text-beige-50 mb-1.5">{item.title}</h3>
                <p className="text-beige-300 text-sm md:text-base">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
