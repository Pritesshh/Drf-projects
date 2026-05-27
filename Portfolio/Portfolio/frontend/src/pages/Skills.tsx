import { motion } from "framer-motion"
import { Container } from "@/components/layout"
import { Navigation } from "@/components/layout"
import { Footer } from "@/components/sections"
import { Cursor, AnimatedGrid } from "@/components/ui"
import { InteractiveSkillCluster } from "@/components/ui/InteractiveSkillCluster"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"

const skillCategories = [
  {
    name: "Frontend",
    color: "78, 170, 230",
    skills: ["ReactJS", "Tailwind", "Framer Motion"],
  },
  {
    name: "Backend",
    color: "80, 200, 140",
    skills: ["Django", "DRF", "REST APIs", "Authentication"],
  },
  {
    name: "ML",
    color: "230, 160, 80",
    skills: ["TensorFlow", "Scikit Learn", "Pandas", "NumPy"],
  },
  {
    name: "Tools",
    color: "180, 140, 230",
    skills: ["Docker", "Git", "PostgreSQL"],
  },
]

export default function Skills() {
  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />
      <Navigation />
      <main className="relative">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />
        </div>

        <section className="relative flex min-h-[90vh] flex-col pt-24">
          <Container size="lg" className="flex-1">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mb-8 text-center md:mb-12"
            >
              <motion.p
                variants={fadeIn}
                className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
              >
                SKILLS
              </motion.p>
              <motion.h1
                variants={slideUp}
                className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Interactive
                <br />
                <span className="text-accent">skill universe</span>
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground"
              >
                Hover over nodes to explore. Watch them orbit their clusters — move your cursor to push them away.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
              className="relative mx-auto h-[400px] overflow-hidden rounded-2xl border border-[#26262e]/30 bg-[#0f0f14]/30 backdrop-blur-sm sm:h-[500px] lg:h-[600px]"
            >
              <InteractiveSkillCluster className="h-full w-full" />
            </motion.div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12 text-center md:mb-16"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                SKILL BREAKDOWN
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
                Every tool
                <br />
                <span className="text-accent">in detail</span>
              </h2>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              {skillCategories.map((category, ci) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.1, duration: 0.6 }}
                  className="group rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-6 transition-all duration-500 hover:border-[#26262e] md:p-8"
                  style={{
                    background: `linear-gradient(135deg, rgba(${category.color}, 0.03) 0%, rgba(15, 15, 20, 0.3) 100%)`,
                  }}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: `rgb(${category.color})` }}
                    />
                    <h3 className="text-base font-semibold md:text-lg">
                      {category.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, si) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.05, duration: 0.3 }}
                        className="group/skill relative overflow-hidden rounded-lg border border-[#26262e]/30 px-4 py-2.5 transition-all duration-300 hover:border-accent/20"
                      >
                        <div
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/skill:opacity-100"
                          style={{
                            background: `linear-gradient(135deg, rgba(${category.color}, 0.08) 0%, transparent 100%)`,
                          }}
                        />
                        <span className="relative text-sm text-muted-foreground transition-colors duration-300 group-hover/skill:text-foreground">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
