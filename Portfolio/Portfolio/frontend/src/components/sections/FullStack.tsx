import { motion } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, slideUp } from "@/lib/animations"
import { Globe, Database, Server, Layers } from "lucide-react"

const skills = [
  {
    icon: Globe,
    title: "Frontend",
    description: "React, TypeScript, responsive design with premium UI and motion.",
  },
  {
    icon: Server,
    title: "Backend",
    description: "Django, DRF, RESTful APIs, authentication and authorization.",
  },
  {
    icon: Database,
    title: "Database",
    description: "PostgreSQL, query optimization, schema design, migrations.",
  },
  {
    icon: Layers,
    title: "Architecture",
    description: "Microservices, Docker, CI/CD, cloud deployment strategies.",
  },
]

export function FullStack() {
  return (
    <Section id="fullstack">
      <Container size="lg">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            FULL STACK
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            End-to-end
            <br />
            <span className="text-accent">development</span>
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.map((skill, i) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.title}
                variants={slideUp}
                custom={i}
                className="group relative overflow-hidden rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-6 transition-all duration-500 hover:border-[#26262e]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#9ca3b8]/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <Icon className="relative mb-4 h-6 w-6 text-accent" />
                <h3 className="relative mb-2 text-base font-semibold">{skill.title}</h3>
                <p className="relative text-sm leading-relaxed text-muted-foreground">
                  {skill.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 rounded-xl border border-[#26262e]/20 bg-[#0f0f14]/20 p-6 text-center md:p-8"
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            From database schema design to pixel-perfect UI, I handle the full stack
            with a focus on performance, scalability, and clean architecture.
          </p>
        </motion.div>
      </Container>
    </Section>
  )
}
