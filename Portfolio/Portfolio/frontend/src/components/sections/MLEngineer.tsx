import { motion } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"
import { Brain, Network, BarChart3, Cog } from "lucide-react"

const skills = [
  {
    icon: Brain,
    title: "Deep Learning",
    description: "Neural networks, CNNs, RNNs, transformers model development and optimization.",
  },
  {
    icon: Network,
    title: "ML Pipelines",
    description: "End-to-end pipeline design from data ingestion to model deployment and monitoring.",
  },
  {
    icon: BarChart3,
    title: "Data Analysis",
    description: "Statistical analysis, feature engineering, dimensionality reduction techniques.",
  },
  {
    icon: Cog,
    title: "MLOps",
    description: "Model versioning, containerization with Docker, CI/CD for ML workflows.",
  },
]

export function MLEngineer() {
  return (
    <Section id="ml">
      <Container size="lg">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.p
              variants={fadeIn}
              className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
            >
              ML ENGINEER
            </motion.p>
            <motion.h2
              variants={slideUp}
              className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Turning data
              <br />
              <span className="text-accent">into intelligence</span>
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              Experienced in building production-ready ML systems that scale.
              From preprocessing terabytes of data to deploying models as
              microservices—I bridge the gap between research and production.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {skills.map((skill) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.title}
                  variants={slideUp}
                  className="group rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-5 transition-all duration-500 hover:border-[#26262e] hover:bg-[#0f0f14]/50"
                >
                  <Icon className="mb-3 h-5 w-5 text-accent" />
                  <h3 className="mb-1.5 text-sm font-semibold">{skill.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {skill.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
