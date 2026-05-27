export default function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-beige-500/8 border border-beige-500/15 mb-6">
      {Icon && <Icon size={14} className="text-beige-400" />}
      <span className="text-beige-300 text-sm font-medium">{children}</span>
    </div>
  )
}
