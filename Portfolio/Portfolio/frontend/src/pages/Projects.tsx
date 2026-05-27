import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container } from "@/components/layout"
import { Navigation } from "@/components/layout"
import { Footer } from "@/components/sections"
import { Cursor, AnimatedGrid } from "@/components/ui"
import { ProjectCard } from "@/components/sections/ProjectCard"
import { projects, categories, type ProjectCategory } from "@/data/projects"
import { staggerContainer, fadeIn } from "@/lib/animations"
import { cn } from "@/lib/utils"

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">("All")

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />
      <Navigation />
      <main className="relative">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />
        </div>

        <section className="relative pt-28 pb-12 md:pt-36 md:pb-16">
          <Container size="lg">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mb-10 text-center md:mb-14"
            >
              <motion.p
                variants={fadeIn}
                className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
              >
                PORTFOLIO
              </motion.p>
              <motion.h1
                variants={fadeIn}
                className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Selected
                <br />
                <span className="text-accent">projects</span>
              </motion.h1>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="mb-10 flex flex-wrap justify-center gap-2 md:gap-3"
            >
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as ProjectCategory | "All")}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm",
                    activeCategory === cat
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {activeCategory === cat && (
                    <motion.span
                      layoutId="activeCategory"
                      className="absolute inset-0 rounded-full border border-accent/30 bg-accent/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((project, i) => (
                  <ProjectCard key={project.slug} project={project} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-sm text-muted-foreground">
                  No projects found in this category.
                </p>
              </div>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
