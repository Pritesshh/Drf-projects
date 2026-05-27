import { motion } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"

const experiences = [
  {
    title: "Senior ML Engineer",
    company: "Tech Corp",
    period: "2024 — Present",
    description: "Leading ML pipeline architecture and model deployment. Building scalable inference systems.",
  },
  {
    title: "Full Stack Developer",
    company: "Digital Agency",
    period: "2022 — 2024",
    description: "Developed end-to-end web applications with Django and React. Managed database architecture.",
  },
  {
    title: "Python Developer",
    company: "Startup XYZ",
    period: "2021 — 2022",
    description: "Built RESTful APIs and data processing pipelines. Integrated third-party services.",
  },
  {
    title: "Junior Developer",
    company: "Web Solutions",
    period: "2020 — 2021",
    description: "Frontend development with React. Maintained legacy Django applications.",
  },
]

export function ExperienceTimeline() {
  return (
    <Section id="experience">
      <Container size="lg">
        <div className="mb-12 md:mb-16">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            EXPERIENCE
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            Where I&apos;ve
            <br />
            <span className="text-accent">worked before</span>
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          <div className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-accent/20 via-[#26262e] to-transparent md:left-1/2 md:-translate-x-px" />

          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={exp.title}
                  variants={slideUp}
                  className={`relative flex items-start gap-8 md:gap-12 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex-1 ${
                      isLeft ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div className={`${!isLeft ? "md:pl-0" : "md:pr-0"} md:max-w-lg ${
                      isLeft ? "md:ml-auto" : ""
                    }`}>
                      <span className="text-xs text-muted-foreground">
                        {exp.period}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] md:text-xl">
                        {exp.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-accent">{exp.company}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      variants={fadeIn}
                      className="flex h-[15px] w-[15px] items-center justify-center"
                    >
                      <span className="h-[15px] w-[15px] rounded-full border border-accent/50 bg-background" />
                    </motion.div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
