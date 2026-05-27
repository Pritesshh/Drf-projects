import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { freelancerService } from '../api/freelancers'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-3.5 w-3.5 ${i < full ? 'text-zinc-300' : 'text-zinc-700'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1.5 text-xs text-zinc-600">{rating}</span>
    </div>
  )
}

export default function FreelancerProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    freelancerService.detail(id).then((res) => setProfile(res.data))
  }, [id])

  if (!profile) return null

  return (
    <div className="mx-auto max-w-5xl px-6 py-22">
      <motion.button
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="btn-ghost mb-8 text-xs"
      >
        &larr; Back to freelancers
      </motion.button>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xl font-medium text-zinc-200">
                {profile.username[0].toUpperCase()}
              </div>
              <div>
                <h1 className="font-mono text-2xl font-bold text-zinc-100">{profile.username}</h1>
                <div className="mt-2">
                  <StarRating rating={profile.rating} />
                </div>
                {profile.hourly_rate && (
                  <p className="mt-2 font-mono text-sm font-medium text-zinc-400">
                    ${profile.hourly_rate}/hr
                  </p>
                )}
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mt-10"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">About</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {profile.bio || 'No bio yet.'}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-10"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills?.length > 0 ? profile.skills.map((s) => (
                <span key={s} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-400">
                  {s}
                </span>
              )) : (
                <span className="text-xs text-zinc-600">No skills listed</span>
              )}
            </div>
          </motion.div>
          {profile.portfolio_links?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-10"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">Portfolio</h2>
              <div className="mt-3 space-y-2">
                {profile.portfolio_links.map((link, i) => (
                  <a
                    key={i}
                    href={link.startsWith('http') ? link : `https://${link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/30 px-4 py-2.5 text-xs text-zinc-400 transition-all hover:border-zinc-700 hover:text-zinc-200"
                  >
                    <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {link.replace(/^https?:\/\//, '')}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="sticky top-24"
          >
            <div className="card space-y-4">
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-zinc-100">
                  {profile.hourly_rate ? `$${profile.hourly_rate}` : '—'}
                </p>
                <p className="text-xs text-zinc-600">per hour</p>
              </div>
              <div className="border-t border-zinc-800/50 pt-4 text-center text-xs text-zinc-600">
                <p>Member since {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
              </div>
              <button className="btn-primary w-full text-xs">
                Contact {profile.username}
              </button>
              <button className="btn-outline w-full text-xs">
                Save to favorites
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
