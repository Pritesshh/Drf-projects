import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container, Section } from "@/components/layout"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"

const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
    color: "from-sky-400/20 to-blue-500/10",
    border: "border-sky-500/20",
  },
  {
    category: "Frameworks",
    skills: ["Django", "DRF", "React", "Next.js", "TensorFlow"],
    color: "from-emerald-400/20 to-green-500/10",
    border: "border-emerald-500/20",
  },
  {
    category: "Tools",
    skills: ["Docker", "Git", "PostgreSQL", "Redis", "Linux"],
    color: "from-violet-400/20 to-purple-500/10",
    border: "border-violet-500/20",
  },
  {
    category: "ML / Data",
    skills: ["Scikit Learn", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
    color: "from-amber-400/20 to-orange-500/10",
    border: "border-amber-500/20",
  },
]

export function SkillsVisualization() {
  const [activeGroup, setActiveGroup] = useState<number | null>(null)

  return (
    <Section id="skills">
      <Container size="lg">
        <div className="mb-12 md:mb-16">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            SKILLS
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            Interactive
            <br />
            <span className="text-accent">skill matrix</span>
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              variants={slideUp}
              onMouseEnter={() => setActiveGroup(gi)}
              onMouseLeave={() => setActiveGroup(null)}
              className={`group relative overflow-hidden rounded-xl border bg-gradient-to-b p-4 transition-all duration-500 sm:p-5 ${
                activeGroup === gi
                  ? `${group.border} shadow-[0_0_30px_rgba(156,163,184,0.06)]`
                  : "border-[#26262e]/30"
              } ${group.color}`}
            >
              <h3 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:text-sm">
                {group.category}
              </h3>
              <div className="space-y-2">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill}
                    className="relative overflow-hidden rounded-md bg-[#0f0f14]/60 px-2.5 py-1.5 sm:px-3"
                    animate={{
                      opacity: activeGroup === null || activeGroup === gi ? 1 : 0.3,
                      x: activeGroup === gi ? 4 : 0,
                    }}
                    transition={{ delay: si * 0.05, duration: 0.3 }}
                  >
                    <div
                      className={`absolute inset-0 opacity-0 transition-opacity duration-300 ${
                        activeGroup === gi ? "opacity-100" : ""
                      }`}
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(156,163,184,0.05) 0%, transparent 100%)",
                      }}
                    />
                    <span className="relative text-xs text-muted-foreground transition-colors duration-300 group-hover:text-foreground sm:text-sm">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>

              <AnimatePresence>
                {activeGroup === gi && (
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    exit={{ width: "0%" }}
                    transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                    className="absolute bottom-0 left-0 h-[2px] bg-accent/30"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeIn}
          className="mt-8 text-center text-xs text-muted-foreground"
        >
          Hover over a category to focus — skills light up on interaction
        </motion.p>
      </Container>
    </Section>
  )
}
