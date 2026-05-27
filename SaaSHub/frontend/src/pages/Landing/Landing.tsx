import { useEffect } from 'react'
import { Navigation } from './sections/Navigation'
import { Hero } from './sections/Hero'
import { TrustedBy } from './sections/TrustedBy'
import { Features } from './sections/Features'
import { Workflow } from './sections/Workflow'
import { ProductivityStatement } from './sections/ProductivityStatement'
import { AnalyticsShowcase } from './sections/AnalyticsShowcase'
import { TeamCollaboration } from './sections/TeamCollaboration'
import { Testimonials } from './sections/Testimonials'
import { Pricing } from './sections/Pricing'
import { FAQ } from './sections/FAQ'
import { Footer } from './sections/Footer'

export default function Landing() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-midnight-950 font-display">
      <Navigation />
      <Hero />
      <TrustedBy />
      <Features />
      <Workflow />
      <ProductivityStatement />
      <AnalyticsShowcase />
      <TeamCollaboration />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  )
}
