import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'

const footerSections = [
  {
    title: 'Discover',
    links: [
      { label: 'Bangalore', to: '/hostels?city=Bangalore' },
      { label: 'Mumbai', to: '/hostels?city=Mumbai' },
      { label: 'Delhi', to: '/hostels?city=Delhi' },
      { label: 'Chennai', to: '/hostels?city=Chennai' },
      { label: 'All Cities', to: '/hostels' },
    ],
  },
  {
    title: 'For Hostels',
    links: [
      { label: 'List Your Property', to: '/list-property' },
      { label: 'Partner With Us', to: '/partner' },
      { label: 'Hostel Management', to: '/management' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'Safety', to: '/safety' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-cream-50/5 bg-night-950">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 pt-20 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cream-400 to-cream-600 flex items-center justify-center shadow-lg shadow-cream-500/20">
                <Building2 size={18} className="text-night-950" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-cream-50">Stay</span>
                <span className="text-cream-400">Nest</span>
              </span>
            </Link>
            <p className="text-cream-500 text-sm leading-relaxed mb-6 max-w-xs">
              India&apos;s premier platform for discovering premium hostel and co-living accommodations.
            </p>
            <div className="flex gap-3">
              {['X', 'I', 'L', 'F'].map((letter) => (
                <div
                  key={letter}
                  className="w-9 h-9 rounded-xl bg-cream-50/5 border border-cream-50/10 flex items-center justify-center text-cream-500 text-xs hover:bg-cream-500/10 hover:text-cream-300 hover:border-cream-500/20 transition-all cursor-pointer"
                >
                  {letter}
                </div>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-cream-50 font-semibold text-sm mb-5 tracking-wide">{section.title}</h4>
              <ul className="space-y-3.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-cream-500 hover:text-cream-300 text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-cream-50/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream-600 text-sm">
            &copy; {new Date().getFullYear()} StayNest. All rights reserved.
          </p>
          <p className="text-cream-600 text-xs tracking-wide">
            Made with care for better living.
          </p>
        </div>
      </div>
    </footer>
  )
}
