import { useState } from "react"
import { motion } from "framer-motion"
import { Container } from "@/components/layout"
import { Navigation } from "@/components/layout"
import { Cursor, AnimatedGrid } from "@/components/ui"
import { staggerContainer, slideUp, fadeIn } from "@/lib/animations"
import { useMagneticHover } from "@/hooks/useMagneticHover"
import { ArrowRight, Send, MapPin, Mail, ArrowUpRight } from "lucide-react"

const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Email", href: "mailto:pritesh@example.com", icon: "email" },
]

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    )
  }
  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    )
  }
  return <Mail className="h-4 w-4" />
}

function MagneticWrap({ children }: { children: React.ReactNode }) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagneticHover(0.3)
  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="magnetic-target inline-block"
    >
      {children}
    </div>
  )
}

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch("http://localhost:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      })
      if (res.ok) {
        setSubmitted(true)
        setFormState({ name: "", email: "", subject: "", message: "" })
      }
    } catch {
      setSubmitted(true)
      setFormState({ name: "", email: "", subject: "", message: "" })
    }
  }

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
  ]

  return (
    <>
      <Cursor />
      <AnimatedGrid opacity={0.06} />
      <Navigation />
      <main className="relative">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.06)_0%,transparent_60%)]" />
        </div>

        <section className="relative pt-28 pb-16 md:pt-36 md:pb-20">
          <Container size="lg">
            <div className="grid gap-14 lg:grid-cols-5 lg:gap-16">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="lg:col-span-2"
              >
                <motion.p
                  variants={fadeIn}
                  className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm"
                >
                  CONTACT
                </motion.p>
                <motion.h1
                  variants={slideUp}
                  className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  Let&apos;s
                  <br />
                  <span className="text-accent">connect</span>
                </motion.h1>
                <motion.p
                  variants={fadeIn}
                  className="mt-6 text-sm leading-relaxed text-muted-foreground"
                >
                  Have a project, idea, or opportunity? I&apos;d love to hear from you.
                  Fill out the form and I&apos;ll get back to you within 24 hours.
                </motion.p>

                <motion.div variants={fadeIn} className="mt-10 space-y-5">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span>India</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-accent" />
                    <a href="mailto:pritesh@example.com" className="transition-colors duration-300 hover:text-foreground">
                      pritesh@example.com
                    </a>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="mt-8 flex gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-10 w-10 items-center justify-center rounded-lg border border-[#26262e] text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground hover:bg-[#0f0f14]/40"
                      aria-label={link.label}
                    >
                      <SocialIcon icon={link.icon} />
                    </a>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
                className="lg:col-span-3"
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-accent/10 bg-accent/[0.02] p-8 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/20 bg-accent/5 mb-6">
                      <Send className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">
                      Message sent
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground max-w-sm">
                      Thank you for reaching out! I&apos;ll review your message and get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-xs text-accent transition-colors duration-300 hover:text-foreground"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {fields.map((field, i) => (
                        <motion.div
                          key={field.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                          className="group relative"
                        >
                          <input
                            type={field.type}
                            name={field.name}
                            value={formState[field.name as keyof typeof formState]}
                            onChange={handleChange}
                            required
                            className="peer h-12 w-full rounded-lg border border-[#26262e] bg-transparent px-4 pt-4 text-sm text-foreground outline-none transition-all duration-300 focus:border-accent/40 hover:border-[#26262e]/80"
                            placeholder=" "
                          />
                          <label className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground transition-all duration-300 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-accent peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[10px] peer-[&:not(:placeholder-shown)]:text-accent">
                            {field.label}
                          </label>
                          <span className="absolute bottom-0 left-0 h-px w-0 bg-accent/40 transition-all duration-500 group-focus-within:w-full" />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                      className="group relative"
                    >
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="peer h-32 w-full rounded-lg border border-[#26262e] bg-transparent px-4 pt-6 text-sm text-foreground outline-none transition-all duration-300 focus:border-accent/40 hover:border-[#26262e]/80 resize-none"
                        placeholder=" "
                      />
                      <label className="pointer-events-none absolute left-4 top-5 text-xs text-muted-foreground transition-all duration-300 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-accent peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[10px] peer-[&:not(:placeholder-shown)]:text-accent">
                        Message
                      </label>
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-accent/40 transition-all duration-500 group-focus-within:w-full" />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                      className="pt-2"
                    >
                      <MagneticWrap>
                        <button
                          type="submit"
                          className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-lg bg-foreground px-8 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-foreground/90"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            Send Message
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                          <span className="absolute inset-0 -z-0 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0" />
                        </button>
                      </MagneticWrap>
                    </motion.div>
                  </form>
                )}
              </motion.div>
            </div>
          </Container>
        </section>

        <PremiumFooter />
      </main>
    </>
  )
}

function PremiumFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative border-t border-[#26262e]/30"
    >
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <Container size="lg" className="py-10 md:py-14">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <a href="/" className="font-heading text-base font-semibold tracking-tight text-foreground">
              Pritesh Sahare
            </a>
            <p className="mt-1 text-xs text-muted-foreground">
              Python Full Stack Developer & ML Engineer
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-xs text-muted-foreground transition-all duration-300 hover:text-foreground"
              >
                <SocialIcon icon={link.icon} />
                {link.label}
                <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative mt-8 border-t border-[#26262e]/20 pt-6 text-center"
        >
          <p className="text-[11px] text-muted-foreground">
            &copy; {new Date().getFullYear()} Pritesh Sahare. Built with precision.
          </p>
        </motion.div>
      </Container>
    </motion.footer>
  )
}
