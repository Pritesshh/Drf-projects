import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gigService } from '../api/gigs'
import { useAuth } from '../context/AuthContext'

export default function GigDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [gig, setGig] = useState(null)
  const [showProposal, setShowProposal] = useState(false)
  const [proposal, setProposal] = useState({ cover_letter: '', bid_amount: '' })

  useEffect(() => {
    gigService.detail(id).then((res) => setGig(res.data))
  }, [id])

  const submitProposal = async (e) => {
    e.preventDefault()
    await gigService.submitProposal(id, proposal)
    setShowProposal(false)
    setProposal({ cover_letter: '', bid_amount: '' })
  }

  if (!gig) return null

  return (
    <div className="mx-auto max-w-3xl px-6 py-22">
      <motion.button
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="btn-ghost mb-6 text-xs"
      >
        &larr; Back
      </motion.button>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="card"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="font-mono text-xl font-bold text-zinc-100">{gig.title}</h1>
            <p className="mt-1 text-xs text-zinc-500">by {gig.client_name}</p>
          </div>
          <span className="font-mono text-lg font-semibold text-zinc-100">${gig.budget}</span>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-zinc-400">{gig.description}</p>
        {gig.skills_required?.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 font-mono text-xs font-semibold text-zinc-500 uppercase tracking-wider">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {gig.skills_required.map((skill) => (
                <span key={skill} className="rounded-md border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-xs font-medium text-zinc-400">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="mt-6">
          <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${
            gig.status === 'open' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800/50 text-zinc-500'
          }`}>
            {gig.status.replace('_', ' ')}
          </span>
        </div>
      </motion.div>
      {user && gig.status === 'open' && !showProposal && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-6"
        >
          <button onClick={() => setShowProposal(true)} className="btn-primary text-xs">
            Submit Proposal
          </button>
        </motion.div>
      )}
      {showProposal && (
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={submitProposal}
          className="mt-6 card space-y-4"
        >
          <h3 className="font-mono text-sm font-semibold text-zinc-100">Submit Proposal</h3>
          <div>
            <textarea
              placeholder="Cover letter"
              value={proposal.cover_letter}
              onChange={(e) => setProposal({ ...proposal, cover_letter: e.target.value })}
              className="input-field min-h-[120px] resize-y"
              required
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Bid amount ($)"
              value={proposal.bid_amount}
              onChange={(e) => setProposal({ ...proposal, bid_amount: e.target.value })}
              className="input-field"
              required
              min={1}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary text-xs">Send Proposal</button>
            <button type="button" onClick={() => setShowProposal(false)} className="btn-ghost text-xs">Cancel</button>
          </div>
        </motion.form>
      )}
    </div>
  )
}
