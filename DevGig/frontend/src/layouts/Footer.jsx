import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Browse Gigs', to: '/gigs' },
  { label: 'How it Works', to: '/gigs' },
  { label: 'Trust & Safety', to: '/gigs' },
  { label: 'Help Center', to: '/gigs' },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="font-mono text-base font-semibold tracking-tight text-zinc-100">
              DevGig
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              The platform where top freelancers and ambitious clients build amazing things together.
            </p>
          </div>
          {['Platform', 'Resources', 'Company'].map((group) => (
            <div key={group}>
              <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {group}
              </h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-zinc-800/50 pt-6">
          <span className="text-xs text-zinc-700">&copy; 2026 DevGig</span>
          <span className="text-xs text-zinc-700">All rights reserved</span>
        </div>
      </div>
    </footer>
  )
}
