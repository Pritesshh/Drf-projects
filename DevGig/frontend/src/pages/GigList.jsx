import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gigService } from '../api/gigs'
import GigCard from '../components/ui/GigCard'

export default function GigList() {
  const [gigs, setGigs] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    gigService.list({ search }).then((res) => setGigs(res.data.results || []))
  }, [search])

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-8 flex items-center justify-between"
      >
        <h1 className="font-mono text-xl font-bold text-zinc-100">Browse Gigs</h1>
        <Link to="/gigs/new" className="btn-primary text-xs">Post a Gig</Link>
      </motion.div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search gigs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-md"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gigs.map((gig, i) => (
          <GigCard key={gig.id} gig={gig} index={i} />
        ))}
      </div>
      {gigs.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-22 text-center text-sm text-zinc-600"
        >
          No gigs found.
        </motion.p>
      )}
    </div>
  )
}
