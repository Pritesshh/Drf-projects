import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const hasHalf = rating - full >= 0.25 && rating - full < 0.75
  const empty = 5 - full - (hasHalf ? 1 : 0)
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: full }, (_, i) => (
        <svg key={i} className="h-3 w-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {hasHalf && (
        <svg className="h-3 w-3 text-amber-400" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          <path fill="none" stroke="currentColor" strokeWidth="1" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      {Array.from({ length: empty }, (_, i) => (
        <svg key={i} className="h-3 w-3 text-zinc-700" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name, image, size = 'md' }) {
  const sizes = { sm: 'h-10 w-10 text-sm', md: 'h-12 w-12 text-base', lg: 'h-16 w-16 text-lg' }
  const initial = (name || '?')[0].toUpperCase()
  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`${sizes[size]} shrink-0 rounded-full object-cover ring-1 ring-white/5`}
      />
    )
  }
  return (
    <div className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 font-mono font-medium text-zinc-200 ring-1 ring-white/5`}>
      {initial}
    </div>
  )
}

export default function FreelancerCard({ freelancer: f, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
    >
      <Link
        to={`/freelancers/${f.id}`}
        className="group relative block rounded-xl border border-zinc-800/60 bg-zinc-900/60 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700/60 hover:bg-zinc-900/80 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.03)]"
      >
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-zinc-800/0 via-zinc-800/0 to-zinc-900/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative z-10">
          <div className="flex items-start gap-3.5">
            <Avatar name={f.full_name || f.username} image={f.profile_image} />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate font-mono text-sm font-semibold text-zinc-200 transition-colors group-hover:text-zinc-100">
                    {f.full_name || f.username}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">@{f.username}</p>
                </div>
                <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-zinc-100">
                  {f.hourly_rate ? `$${parseFloat(f.hourly_rate).toFixed(0)}/hr` : '—'}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={parseFloat(f.rating) || 0} />
                <span className="text-xs tabular-nums text-zinc-600">{parseFloat(f.rating).toFixed(1)}</span>
              </div>
            </div>
          </div>
          {f.bio && (
            <p className="mt-3 text-xs leading-relaxed text-zinc-500 line-clamp-2">
              {f.bio}
            </p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[10px] font-medium capitalize text-zinc-400">
              {f.role || 'freelancer'}
            </span>
            {f.is_verified && (
              <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified
              </span>
            )}
          </div>
          {f.skills?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {f.skills.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-zinc-800 bg-zinc-900/50 px-2 py-0.5 text-[10px] font-medium text-zinc-500 transition-colors group-hover:border-zinc-700/50 group-hover:text-zinc-400"
                >
                  {s}
                </span>
              ))}
              {f.skills.length > 3 && (
                <span className="text-[10px] tabular-nums text-zinc-700">+{f.skills.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
