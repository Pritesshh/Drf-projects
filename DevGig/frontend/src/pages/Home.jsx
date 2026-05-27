import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { gigService } from '../api/gigs'
import { authService } from '../api/auth'

function Section({ children, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

function CategoryCard({ label, count, icon }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="card group cursor-pointer"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 text-lg">
        {icon}
      </div>
      <h3 className="font-mono text-sm font-semibold text-zinc-200 group-hover:text-zinc-100">{label}</h3>
      <p className="mt-1 text-xs text-zinc-600">{count} gigs</p>
    </motion.div>
  )
}

function StatCard({ value, label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="font-mono text-3xl font-bold text-zinc-100"
      >
        {value}
      </motion.div>
      <div className="mt-1 text-xs text-zinc-600">{label}</div>
    </div>
  )
}

const categories = [
  { label: 'Web Development', icon: '⚡', count: '2.4k' },
  { label: 'Design & Creative', icon: '🎨', count: '1.8k' },
  { label: 'Mobile Apps', icon: '📱', count: '1.2k' },
  { label: 'AI & ML', icon: '🧠', count: '890' },
  { label: 'Writing & Content', icon: '✍️', count: '1.5k' },
  { label: 'Marketing & SEO', icon: '📈', count: '1.1k' },
]

const features = [
  { title: 'Smart Matching', desc: 'Our algorithm connects you with the perfect freelancer or project based on skills and experience.' },
  { title: 'Secure Payments', desc: 'Funds are held securely and released automatically when work is approved.' },
  { title: 'Real-time Collaboration', desc: 'Built-in messaging and file sharing keep your projects moving forward.' },
]

export default function Home() {
  const navigate = useNavigate()
  const [gigs, setGigs] = useState([])
  const [freelancers, setFreelancers] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    gigService.list({ status: 'open' }).then((res) => setGigs(res.data.results?.slice(0, 3) || []))
    authService.getFreelancers().then((res) => setFreelancers(res.data?.slice(0, 4) || []))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/gigs?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-zinc-800/50">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-6 pb-32 pt-28 sm:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 px-3.5 py-1 text-xs text-zinc-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Trusted by 10,000+ freelancers
            </motion.div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
              Find work{' '}
              <span className="bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600 bg-clip-text text-transparent">
                that matters
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base">
              The platform where top freelancers and ambitious clients come together 
              to build amazing things.
            </p>
            <form onSubmit={handleSearch} className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2 backdrop-blur-sm transition-all focus-within:border-zinc-700 focus-within:ring-1 focus-within:ring-zinc-700">
              <svg className="h-4 w-4 shrink-0 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for skills, projects, or freelancers..."
                className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
              />
              <button type="submit" className="btn-primary shrink-0 text-xs">
                Search
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <StatCard value="10K+" label="Freelancers" />
          <StatCard value="5K+" label="Projects Completed" />
          <StatCard value="98%" label="Satisfaction Rate" />
          <StatCard value="$2M+" label="Paid to Freelancers" />
        </div>
      </Section>

      <Section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10">
          <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-zinc-500">
            Browse categories
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.label} {...cat} />
          ))}
        </div>
      </Section>

      {freelancers.length > 0 && (
        <Section className="border-t border-zinc-800/50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Featured freelancers
                </h2>
                <p className="mt-1.5 text-sm text-zinc-600">
                  Top talent ready to work on your next project
                </p>
              </div>
              <Link to="/gigs" className="btn-ghost shrink-0 text-xs">
                View all &rarr;
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {freelancers.map((f, i) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="card group cursor-pointer"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-sm font-medium text-zinc-200">
                    {(f.username || f.user?.username || '?')[0].toUpperCase()}
                  </div>
                  <h3 className="mt-4 font-mono text-sm font-semibold text-zinc-200 group-hover:text-zinc-100">
                    {f.username || f.user?.username}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600 line-clamp-2">{f.bio || 'No bio yet'}</p>
                  {f.skills?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {f.skills.slice(0, 3).map((s) => (
                        <span key={s} className="rounded-md border border-zinc-800 bg-zinc-900/50 px-2 py-0.5 text-[10px] text-zinc-500">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  {f.hourly_rate && (
                    <p className="mt-3 font-mono text-xs font-medium text-zinc-400">
                      ${f.hourly_rate}/hr
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50">
                <div className="h-2 w-2 rounded-full bg-zinc-400" />
              </div>
              <h3 className="font-mono text-sm font-semibold text-zinc-200">{f.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-zinc-800/50 px-6 py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Ready to start?
          </h2>
          <p className="mt-4 text-sm text-zinc-500">
            Join the platform that connects talented freelancers with great clients.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
            <Link to="/gigs" className="btn-outline">
              Browse Gigs
            </Link>
          </div>
        </div>
      </Section>
    </div>
  )
}
