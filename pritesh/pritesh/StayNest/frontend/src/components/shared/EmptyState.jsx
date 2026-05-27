import { motion } from 'framer-motion'
import { Inbox } from 'lucide-react'
import { Button } from '../ui/button'

export default function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 px-4"
    >
      <div className="w-20 h-20 rounded-3xl bg-beige-500/5 border border-beige-500/10 flex items-center justify-center mb-6">
        <Icon size={36} className="text-beige-400" />
      </div>
      <h3 className="text-2xl font-semibold text-beige-50 mb-2">{title}</h3>
      {description && (
        <p className="text-beige-400 text-center max-w-md mb-8">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick} className="gap-2">
          {action.icon}
          {action.label}
        </Button>
      )}
    </motion.div>
  )
}
