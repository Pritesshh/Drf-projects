import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    text: "Pritesh delivered a complex ML pipeline ahead of schedule. His understanding of both the engineering and data science sides is rare and valuable.",
    author: "Sarah Chen",
    role: "CTO, TechCorp",
  },
  {
    text: "Working with Pritesh was seamless. He translated our vague requirements into a polished full-stack application that exceeded expectations.",
    author: "James Rodriguez",
    role: "Product Manager, Digital Agency",
  },
  {
    text: "The Django + React application he built for us handles millions of requests daily. Performance and code quality are outstanding.",
    author: "Emily Watson",
    role: "VP Engineering, StartupXYZ",
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <Section id="testimonials">
      <Container size="md">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            TESTIMONIALS
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            What people
            <br />
            <span className="text-accent">say about me</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <div className="absolute -top-6 left-0 text-accent/20">
            <Quote className="h-12 w-12" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
              className="min-h-[200px]"
            >
              <p className="text-base leading-relaxed text-foreground/80 sm:text-lg md:text-xl">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="mt-8">
                <p className="text-sm font-semibold">{testimonials[current].author}</p>
                <p className="text-xs text-muted-foreground">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#26262e] text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 bg-accent/50"
                      : "w-1.5 bg-[#26262e]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#26262e] text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
