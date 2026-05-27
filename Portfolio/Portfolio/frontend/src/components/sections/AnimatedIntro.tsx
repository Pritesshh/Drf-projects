import { motion } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, fadeIn } from "@/lib/animations"

const statements = [
  "I build products that live at the intersection of design and engineering.",
  "Every pixel, every interaction—crafted with intention.",
  "From ML pipelines to responsive UIs, I bridge the gap.",
]

export function AnimatedIntro() {
  return (
    <Section id="intro" divider={false} className="py-16 md:py-24">
      <Container size="md">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8 text-center"
        >
          {statements.map((text, i) => (
            <motion.p
              key={i}
              variants={fadeIn}
              className="text-lg leading-relaxed text-muted-foreground md:text-2xl md:leading-relaxed"
            >
              {text}
            </motion.p>
          ))}

          <motion.div
            variants={fadeIn}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent/30" />
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Scroll to explore
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent/30" />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}
