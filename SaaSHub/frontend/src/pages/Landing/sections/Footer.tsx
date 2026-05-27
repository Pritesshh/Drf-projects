import { cn } from '@/lib/utils'

const footerColumns = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'Help Center', 'Community', 'Status', 'Security'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Cookies', 'Licenses'],
  },
]

const socialIcons = [
  { label: 'X', href: '#', gradient: 'from-graphite-600 to-graphite-500' },
  { label: 'in', href: '#', gradient: 'from-cyber-600 to-cyber-500' },
  { label: 'GH', href: '#', gradient: 'from-nebula-600 to-nebula-500' },
  { label: 'DI', href: '#', gradient: 'from-emerald-600 to-emerald-500' },
]

export function Footer() {
  return (
    <footer className="bg-midnight-950">
      {/* Gradient top border */}
      <div className="h-px bg-gradient-to-r from-cyber-500/30 via-emerald-500/30 to-cyber-500/30" />

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Column 1: Logo + description + social */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyber-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyber-500/20">
                <span className="text-[10px] font-bold text-white">S</span>
              </div>
              <span className="text-base font-semibold bg-gradient-to-r from-cyber-300 to-emerald-300 bg-clip-text text-transparent">
                SaaSHub
              </span>
            </div>
            <p className="text-sm text-graphite-500 leading-relaxed mb-6">
              Enterprise-grade project management platform built for high-performance engineering teams.
            </p>
            <div className="flex items-center gap-2">
              {socialIcons.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className={cn(
                    'w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-[9px] font-bold text-white/70 hover:text-white transition-all duration-200',
                    s.gradient,
                    'hover:scale-105 hover:shadow-lg'
                  )}
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-graphite-300 uppercase tracking-wider mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-graphite-500 hover:text-cyber-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-graphite-800/60 via-graphite-800/40 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-graphite-500">
            &copy; 2026 SaaSHub. All rights reserved.
          </p>
          <p className="text-xs text-graphite-600 font-medium">
            Built for high-performance teams
          </p>
        </div>
      </div>
    </footer>
  )
}
