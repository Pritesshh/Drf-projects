import { Navigation } from "@/components/layout"
import {
  Hero,
  AnimatedIntro,
  TechStack,
  FeaturedProjects,
  ExperienceTimeline,
  MLEngineer,
  FullStack,
  SkillsVisualization,
  Testimonials,
  ContactCTA,
  Footer,
} from "@/components/sections"
import { Cursor, AnimatedGrid } from "@/components/ui"

export default function Home() {
  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />

      <Navigation />
      <Hero />
      <AnimatedIntro />
      <TechStack />
      <FeaturedProjects />
      <ExperienceTimeline />
      <MLEngineer />
      <FullStack />
      <SkillsVisualization />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </>
  )
}
