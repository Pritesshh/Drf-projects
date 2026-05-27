import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function GigCard({ gig, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
    >
      <Link
        to={`/gigs/${gig.id}`}
        className="card group block cursor-pointer"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-mono text-sm font-semibold text-zinc-100 transition-colors group-hover:text-zinc-50">
              {gig.title}
            </h3>
            <p className="mt-2 text-xs text-zinc-500 line-clamp-2">{gig.description}</p>
          </div>
          <span className="shrink-0 font-mono text-sm font-medium text-zinc-100">
            ${gig.budget}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-xs text-zinc-500">{gig.client_name}</span>
          <span className="text-zinc-700">/</span>
          <div className="flex flex-wrap gap-1.5">
            {gig.skills_required?.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-zinc-800 bg-zinc-900/50 px-2 py-0.5 text-[10px] font-medium text-zinc-400"
              >
                {skill}
              </span>
            ))}
          </div>
          <span className={`ml-auto rounded-md px-2 py-0.5 text-[10px] font-medium ${
            gig.status === 'open'
              ? 'bg-emerald-500/10 text-emerald-400'
              : gig.status === 'in_progress'
              ? 'bg-blue-500/10 text-blue-400'
              : 'bg-zinc-800/50 text-zinc-500'
          }`}>
            {gig.status.replace('_', ' ')}
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
