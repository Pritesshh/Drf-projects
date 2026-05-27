import { motion } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, fadeIn, slideUp } from "@/lib/animations"
import { ArrowRight } from "lucide-react"

export function ContactCTA() {
  return (
    <Section id="contact" divider={false} className="py-20 md:py-28">
      <Container size="md">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative overflow-hidden rounded-2xl border border-[#26262e]/30 bg-gradient-to-b from-[#0f0f14]/60 to-[#0f0f14]/30 p-8 text-center md:p-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />

          <motion.p
            variants={fadeIn}
            className="relative mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
          >
            GET IN TOUCH
          </motion.p>

          <motion.h2
            variants={slideUp}
            className="relative text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Have a project
            <br />
            <span className="text-accent">in mind?</span>
          </motion.h2>

          <motion.p
            variants={fadeIn}
            className="relative mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            Whether it&apos;s an ML pipeline, a full-stack application, or
            something in between — let&apos;s talk.
          </motion.p>

          <motion.div variants={fadeIn} className="relative mt-8">
            <a
              href="mailto:pritesh@example.com"
              className="group relative inline-flex h-12 items-center gap-2 rounded-lg bg-foreground px-8 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-foreground/90"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}
