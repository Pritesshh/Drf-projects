import { motion } from "framer-motion"
import { Container } from "@/components/layout"
import { Navigation } from "@/components/layout"
import { Footer } from "@/components/sections"
import { Cursor, AnimatedGrid } from "@/components/ui"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"
import { cn } from "@/lib/utils"

const journey = [
  {
    year: "2020",
    title: "First Steps",
    description: "Discovered Python and fell in love with programming. Built first CLI tools and web scrapers.",
    side: "left" as const,
  },
  {
    year: "2021",
    title: "Web Foundations",
    description: "Learned Django and React. Built my first full-stack application — a task management platform.",
    side: "right" as const,
  },
  {
    year: "2022",
    title: "Deepening the Stack",
    description: "Mastered DRF, PostgreSQL, and RESTful design. Started contributing to open-source projects.",
    side: "left" as const,
  },
  {
    year: "2023",
    title: "ML Discovery",
    description: "Entered machine learning with TensorFlow and Scikit Learn. Built predictive models for real datasets.",
    side: "right" as const,
  },
  {
    year: "2024",
    title: "Full Stack + ML",
    description: "Bridged the gap — delivering production ML systems wrapped in polished full-stack applications.",
    side: "left" as const,
  },
]

const philosophyItems = [
  {
    title: "Simplicity over complexity",
    desc: "The best solutions are often the simplest. Clean code, clear architecture, intentional design.",
  },
  {
    title: "Motion with purpose",
    desc: "Every animation should serve the experience — guiding attention, providing feedback, creating delight.",
  },
  {
    title: "Data-driven decisions",
    desc: "Whether it's UI design or model tuning, let evidence guide the way. Measure, iterate, improve.",
  },
]

const learningMilestones = [
  {
    year: "Early 2020",
    title: "Python Basics",
    desc: "Variables, loops, functions — the foundation was laid.",
  },
  {
    year: "Mid 2020",
    title: "Django Fundamentals",
    desc: "Models, views, templates — the MVC pattern clicked.",
  },
  {
    year: "Early 2021",
    title: "React & Modern JS",
    desc: "Components, hooks, state management — frontend unlocked.",
  },
  {
    year: "Late 2021",
    title: "REST APIs & DRF",
    desc: "Serializers, viewsets, authentication — backend mastery.",
  },
  {
    year: "2022",
    title: "PostgreSQL Deep Dive",
    desc: "Query optimization, indexing, migrations — database expertise.",
  },
  {
    year: "2023",
    title: "Machine Learning",
    desc: "TensorFlow, Scikit Learn — from data to deployed models.",
  },
  {
    year: "2024",
    title: "Production ML Systems",
    desc: "MLOps, Docker, CI/CD for ML — bridging engineering and data science.",
  },
]

export default function About() {
  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />
      <Navigation />
      <main className="relative">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />
        </div>

        {/* Intro */}
        <section className="relative flex min-h-[80vh] items-center pt-24">
          <Container size="md">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="text-center"
            >
              <motion.p
                variants={fadeIn}
                className="mb-6 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
              >
                ABOUT ME
              </motion.p>
              <motion.h1
                variants={slideUp}
                className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                A developer who
                <br />
                <span className="text-accent">builds with purpose</span>
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
              >
                I&apos;m Pritesh Sahare — a Python Full Stack Developer and ML Engineer
                based in India. My work lives at the intersection of engineered
                systems and intelligent data, where every project is an
                opportunity to create something meaningful.
              </motion.p>
            </motion.div>
          </Container>
        </section>

        {/* My Journey */}
        <section className="relative py-24 md:py-32">
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                MY JOURNEY
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
                How I got
                <br />
                <span className="text-accent">here</span>
              </h2>
            </motion.div>

            <div className="relative">
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-px bg-gradient-to-b from-accent/20 via-[#26262e] to-transparent" />

              <div className="space-y-20">
                {journey.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                    className={cn(
                      "relative flex items-start gap-8",
                      item.side === "left" ? "md:flex-row" : "md:flex-row-reverse",
                    )}
                  >
                    <div className={cn(
                      "flex-1",
                      item.side === "left" ? "md:text-right" : "md:text-left",
                    )}>
                      <div className={cn(
                        "md:max-w-md",
                        item.side === "left" ? "md:ml-auto" : "",
                      )}>
                        <span className="inline-block rounded-full border border-accent/20 px-3 py-1 text-xs text-accent">
                          {item.year}
                        </span>
                        <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex-shrink-0">
                      <motion.div
                        whileInView={{ scale: [0, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="flex h-3 w-3 items-center justify-center"
                      >
                        <span className="h-3 w-3 rounded-full border border-accent/50 bg-background" />
                      </motion.div>
                    </div>

                    <div className="hidden flex-1 md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Why Full Stack + ML */}
        <section className="relative py-24 md:py-32">
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                WHY THIS COMBINATION
              </p>
              <h2 className="mb-8 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
                Full Stack <span className="text-muted-foreground/40">+</span>{" "}
                <span className="text-accent">Machine Learning</span>
              </h2>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-6 md:p-8"
              >
                <h3 className="mb-4 text-lg font-semibold">The Builder</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Full-stack development gives me the power to create complete
                  systems from scratch. I design the database, build the APIs,
                  craft the frontend, and deploy the application. Every layer
                  is an opportunity to optimize, and I love owning the entire
                  pipeline.
                </p>
                <div className="mt-6 flex gap-2 text-xs text-accent">
                  <span className="rounded-md bg-accent/10 px-2 py-1">Django</span>
                  <span className="rounded-md bg-accent/10 px-2 py-1">React</span>
                  <span className="rounded-md bg-accent/10 px-2 py-1">PostgreSQL</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/30 p-6 md:p-8"
              >
                <h3 className="mb-4 text-lg font-semibold">The Scientist</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Machine learning adds intelligence to the systems I build.
                  From predictive analytics to computer vision, I transform
                  raw data into actionable insights. The real magic happens
                  when ML models are seamlessly integrated into production
                  applications that people actually use.
                </p>
                <div className="mt-6 flex gap-2 text-xs text-accent">
                  <span className="rounded-md bg-accent/10 px-2 py-1">TensorFlow</span>
                  <span className="rounded-md bg-accent/10 px-2 py-1">Scikit Learn</span>
                  <span className="rounded-md bg-accent/10 px-2 py-1">Docker</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mx-auto mt-10 max-w-2xl rounded-xl border border-accent/10 bg-accent/[0.02] p-6 text-center md:p-8"
            >
              <p className="text-sm leading-relaxed text-muted-foreground">
                &ldquo;Full Stack development ensures the product works. ML ensures it&apos;s smart.
                Together, they create systems that are both functional and intelligent.&rdquo;
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Philosophy */}
        <section className="relative py-24 md:py-32">
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                PHILOSOPHY
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
                What drives
                <br />
                <span className="text-accent">my work</span>
              </h2>
            </motion.div>

            <div className="space-y-8">
              {philosophyItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/20 p-6 transition-all duration-500 hover:border-[#26262e] md:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-accent/20 text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="mb-2 text-base font-semibold md:text-lg">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Learning Timeline */}
        <section className="relative py-24 md:py-32">
          <Container size="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                LEARNING TIMELINE
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
                Never stop
                <br />
                <span className="text-accent">growing</span>
              </h2>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {learningMilestones.map((milestone, i) => (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="group relative overflow-hidden rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/20 p-5 transition-all duration-500 hover:border-[#26262e]"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#9ca3b8]/[0.02] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="relative text-xs text-accent">{milestone.year}</span>
                  <h3 className="relative mt-2 text-sm font-semibold">{milestone.title}</h3>
                  <p className="relative mt-1 text-xs leading-relaxed text-muted-foreground">
                    {milestone.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Vision */}
        <section className="relative py-24 md:py-32">
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-2xl border border-[#26262e]/30 bg-gradient-to-b from-[#0f0f14]/60 to-[#0f0f14]/20 p-8 text-center md:p-16"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(156,163,184,0.05)_0%,transparent_60%)]" />
              <p className="relative mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
                VISION
              </p>
              <h2 className="relative text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
                Building the
                <br />
                <span className="text-accent">future, one project at a time</span>
              </h2>
              <p className="relative mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                I believe technology should be both powerful and beautiful.
                My goal is to create systems that are intelligent, intuitive,
                and a pleasure to use — whether it&apos;s a dashboard, an API,
                or a machine learning model.
              </p>
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}


