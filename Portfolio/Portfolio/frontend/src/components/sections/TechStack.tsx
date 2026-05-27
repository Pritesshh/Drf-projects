import { Container, Section } from "@/components/layout"
import { TechOrbital } from "@/components/ui/TechOrbital"

const techItems = [
  { name: "ReactJS" },
  { name: "Django" },
  { name: "DRF" },
  { name: "PostgreSQL" },
  { name: "Python" },
  { name: "TensorFlow" },
  { name: "Scikit Learn" },
  { name: "Docker" },
]

export function TechStack() {
  return (
    <Section id="tech" className="py-20 md:py-28">
      <Container size="lg">
        <div className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            TECHNOLOGY
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            Tools I work
            <br />
            <span className="text-accent">with daily</span>
          </h2>
        </div>

        <div className="flex justify-center">
          <TechOrbital items={techItems} />
        </div>

        <div className="mt-20 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {techItems.map((item) => (
            <div
              key={item.name}
              className="group relative overflow-hidden rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/20 p-5 text-center transition-all duration-500 hover:border-[#26262e] hover:bg-[#0f0f14]/40 hover:-translate-y-0.5"
              style={{ transitionTimingFunction: "var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1))" }}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#9ca3b8]/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground sm:text-base">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
