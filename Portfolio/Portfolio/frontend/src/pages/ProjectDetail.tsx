import { motion } from "framer-motion"
import { useParams, Link } from "react-router-dom"
import { Container } from "@/components/layout"
import { Navigation } from "@/components/layout"
import { Footer } from "@/components/sections"
import { Cursor, AnimatedGrid } from "@/components/ui"
import { ProjectPreview } from "@/components/ui/ProjectPreview"
import { projects } from "@/data/projects"
import {
  staggerContainer,
  slideUp,
  fadeIn,
} from "@/lib/animations"
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Server,
  Database,
  Layers,
  ExternalLink,
  Calendar,
} from "lucide-react"

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Project not found</p>
          <Link
            to="/projects"
            className="mt-4 inline-flex text-sm text-accent hover:underline"
          >
            Back to projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />
      <Navigation />
      <main className="relative">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />
        </div>

        <section className="relative pt-24 md:pt-32">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to projects
              </Link>
            </motion.div>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.span
                  variants={fadeIn}
                  className="inline-block rounded-full border border-[#26262e] px-3 py-1 text-[11px] text-muted-foreground"
                >
                  {project.category}
                </motion.span>

                <motion.h1
                  variants={slideUp}
                  className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl"
                >
                  {project.title}
                </motion.h1>

                <motion.p
                  variants={fadeIn}
                  className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {project.description}
                </motion.p>

                <motion.div variants={fadeIn} className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-foreground/90"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#26262e] px-5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
                  >
                    <GithubIcon />
                    Source Code
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.div>

                <motion.div
                  variants={fadeIn}
                  className="mt-6 flex items-center gap-4 text-xs text-muted-foreground"
                >
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.year}
                  </span>
                  <span className="h-3 w-px bg-[#26262e]" />
                  <span>{project.techStack.length} technologies</span>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative h-64 overflow-hidden rounded-xl border border-[#26262e]/30 sm:h-80 lg:h-full min-h-[300px]"
              >
                <ProjectPreview
                  gradient={project.gradient}
                  accentColor={project.accentColor}
                  title={project.title}
                  className="h-full w-full"
                />
              </motion.div>
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                  Tech <span className="text-accent">Stack</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#26262e]/50 bg-[#0f0f14]/40 px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-accent/30 hover:text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-5"
              >
                <Layers className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="mb-1 text-sm font-semibold">Architecture</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {project.architecture}
                  </p>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center md:mb-14"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                API LAYER
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Backend <span className="text-accent">Endpoints</span>
              </h2>
            </motion.div>

            <div className="overflow-hidden rounded-xl border border-[#26262e]/30">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#26262e]/30 bg-[#0f0f14]/40">
                      <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground">
                        Endpoint
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground">
                        Method
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.backendApis.map((api) => (
                      <tr
                        key={api.endpoint}
                        className="border-b border-[#26262e]/20 transition-colors duration-200 hover:bg-[#0f0f14]/30"
                      >
                        <td className="px-5 py-3.5 font-mono text-xs text-accent">
                          {api.endpoint}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                            {api.method}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-muted-foreground">
                          {api.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                  Database <span className="text-accent">Schema</span>
                </h2>
                <div className="rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-5 md:p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Database className="h-4 w-4 text-accent" />
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      PostgreSQL
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.databaseSchema}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                  Deployment <span className="text-accent">Process</span>
                </h2>
                <div className="rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-5 md:p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Server className="h-4 w-4 text-accent" />
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Production
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.deployment}
                  </p>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center md:mb-14"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                CHALLENGES
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Problems I <span className="text-accent">solved</span>
              </h2>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.challenges.map((challenge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/20 p-5 transition-all duration-500 hover:border-[#26262e] md:p-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-[#26262e] text-xs text-muted-foreground">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {challenge}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center md:mb-14"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                FEATURES
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Everything it <span className="text-accent">does</span>
              </h2>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="flex items-start gap-3 rounded-lg border border-[#26262e]/20 bg-[#0f0f14]/20 p-4 transition-all duration-300 hover:border-[#26262e]/40"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent/60" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <section className="relative py-20 md:py-28">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center md:mb-14"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                SCREENSHOTS
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Visual <span className="text-accent">preview</span>
              </h2>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: project.screenshots }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-[#26262e]/30"
                  whileHover={{ scale: 1.02 }}
                >
                  <ProjectPreview
                    gradient={project.gradient}
                    accentColor={project.accentColor}
                    title={`${project.title} — Screen ${i + 1}`}
                    className="h-full w-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#07070b]/60 backdrop-blur-sm">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <section className="relative py-16 md:py-24">
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-[#26262e]/30 bg-gradient-to-b from-[#0f0f14]/60 to-[#0f0f14]/20 p-8 text-center md:p-12"
            >
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Want to see the code?
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                The full source code is available on GitHub. Feel free to explore, fork, or contribute.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-foreground/90"
                >
                  <GithubIcon />
                  View on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#26262e] px-5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
