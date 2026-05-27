import PageTransition from '@/components/shared/PageTransition'
import HeroSection from '@/components/home/HeroSection'
import FeaturedHostels from '@/components/home/FeaturedHostels'
import CityCategories from '@/components/home/CityCategories'
import FacilitiesShowcase from '@/components/home/FacilitiesShowcase'
import Testimonials from '@/components/home/Testimonials'
import CtaSection from '@/components/home/CtaSection'

export default function Home() {
  return (
    <PageTransition>
      <main>
        <HeroSection />
        <FeaturedHostels />
        <CityCategories />
        <FacilitiesShowcase />
        <Testimonials />
        <CtaSection />
      </main>
    </PageTransition>
  )
}
