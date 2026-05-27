import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, Clock, Building2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ContactSection({ hostel }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    // Simulate send
    await new Promise((r) => setTimeout(r, 1000))
    setSending(false)
    setSubmitted(true)
  }

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+91 1800 123 4567', href: 'tel:+9118001234567' },
    { icon: Mail, label: 'Email', value: 'hello@staynest.in', href: 'mailto:hello@staynest.in' },
    { icon: MapPin, label: 'Address', value: `${hostel.location}${hostel.city ? `, ${hostel.city}` : ''}${hostel.state ? `, ${hostel.state}` : ''}` },
    { icon: Clock, label: 'Office Hours', value: 'Mon – Sat, 9 AM – 7 PM' },
  ]

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Contact</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Get in touch</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Contact info cards */}
        <div className="lg:col-span-2 space-y-3">
          {contactInfo.map((info) => {
            const Icon = info.icon
            const content = (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-xl bg-charcoal-900/40 border border-beige-50/5 hover:bg-charcoal-900/60 hover:border-beige-50/10 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-beige-500/10 to-beige-600/5 border border-beige-500/15 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-beige-400" />
                </div>
                <div>
                  <p className="text-xs text-charcoal-500">{info.label}</p>
                  <p className="text-sm font-medium text-beige-50 mt-0.5">{info.value}</p>
                </div>
              </motion.div>
            )
            return info.href ? (
              <a key={info.label} href={info.href} className="block">
                {content}
              </a>
            ) : (
              <div key={info.label}>{content}</div>
            )
          })}

          <motion.a
            whileHover={{ scale: 1.01 }}
            href={`https://wa.me/9118001234567?text=Hi%20StayNest!%20I'm%20interested%20in%20${encodeURIComponent(hostel.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/10 transition-all"
          >
            <MessageCircle size={18} />
            <span className="text-sm font-medium">Chat on WhatsApp</span>
          </motion.a>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-base rounded-2xl p-6 md:p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-beige-50 mb-2">Message sent!</h3>
                <p className="text-charcoal-400 text-sm mb-6">We will get back to you within 24 hours.</p>
                <Button variant="secondary" size="sm" onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', message: '' }) }}>
                  Send another
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Name *</label>
                    <input
                      type="text" required
                      value={formData.name}
                      onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                      className="input-premium"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Email *</label>
                    <input
                      type="email" required
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      className="input-premium"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                    className="input-premium"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-xs text-charcoal-400 mb-1.5 font-medium">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    className="input-premium resize-none"
                    placeholder={`Hi, I'm interested in ${hostel.name}. Please share more details.`}
                  />
                </div>
                <Button type="submit" disabled={sending} className="w-full gap-2">
                  {sending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-charcoal-950/20 border-t-charcoal-950 rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send message
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
