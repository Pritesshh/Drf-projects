import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: 'How do I make a booking?',
    a: 'Simply select your preferred room type from the pricing section, choose your duration, and confirm your booking. You will receive a confirmation email with all the details.',
  },
  {
    q: 'Can I visit the hostel before booking?',
    a: 'Yes, we encourage on-site visits. Please contact the property or reach out to our support team to schedule a tour at your convenience.',
  },
  {
    q: 'What is included in the monthly rent?',
    a: 'The monthly rent includes accommodation, WiFi, water, electricity (within reasonable limits), and access to all common areas. Meals may be included depending on the plan you choose.',
  },
  {
    q: 'Is there a security deposit?',
    a: 'Yes, a refundable security deposit is required at the time of booking. The deposit amount varies by room type and is fully refundable at check-out, subject to the property\'s terms.',
  },
  {
    q: 'Can I cancel my booking?',
    a: 'Cancellations made 7+ days before check-in are fully refundable. Cancellations within 7 days may incur charges. Please refer to our cancellation policy for details.',
  },
  {
    q: 'Are guests allowed to visit?',
    a: 'Guests are welcome in common areas during designated hours (9 AM to 9 PM). Overnight guests are not permitted without prior approval from management.',
  },
  {
    q: 'What if I need to extend my stay?',
    a: 'You can request an extension through your dashboard or by contacting reception. Extensions are subject to availability and may be confirmed up to 48 hours before your check-out date.',
  },
]

export default function FaqSection() {
  const [open, setOpen] = useState(null)

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Support</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Frequently asked questions</h2>
        </div>
      </div>

      <div className="space-y-2.5">
        {faqs.map((faq, i) => {
          const isOpen = open === i
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className={`rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? 'border-beige-500/20 bg-beige-500/5'
                  : 'border-beige-50/5 bg-charcoal-900/40 hover:border-beige-50/10'
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    isOpen ? 'bg-beige-500/10' : 'bg-charcoal-800'
                  }`}>
                    <HelpCircle size={14} className={isOpen ? 'text-beige-400' : 'text-charcoal-500'} />
                  </div>
                  <span className={`text-sm font-medium transition-colors ${
                    isOpen ? 'text-beige-50' : 'text-charcoal-300'
                  }`}>
                    {faq.q}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                >
                  <ChevronDown size={16} className={isOpen ? 'text-beige-400' : 'text-charcoal-500'} />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-charcoal-400 leading-relaxed px-5 pb-5 pl-[4.25rem]">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
