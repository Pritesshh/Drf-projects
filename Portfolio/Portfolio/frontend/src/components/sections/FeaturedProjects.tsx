import { Container, Section } from "@/components/layout"
import { BentoGrid, BentoCard } from "@/components/ui"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "AI Analytics Dashboard",
    category: "ML / Full Stack",
    description: "Real-time analytics platform with predictive modeling, interactive visualizations, and automated reporting.",
    tags: ["Python", "React", "TensorFlow", "Django"],
    colSpan: 2 as const,
    highlight: true,
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description: "Scalable marketplace with recommendation engine and payment integration.",
    tags: ["Django", "DRF", "PostgreSQL", "React"],
    colSpan: 1 as const,
  },
  {
    title: "ML Pipeline Orchestrator",
    category: "ML Engineer",
    description: "Automated ML pipeline for model training, evaluation, and deployment with monitoring.",
    tags: ["Python", "Scikit Learn", "Docker", "TensorFlow"],
    colSpan: 1 as const,
  },
  {
    title: "Real-Time Chat System",
    category: "Full Stack",
    description: "WebSocket-powered messaging platform with presence detection and message queuing.",
    tags: ["Django", "DRF", "React", "Docker"],
    colSpan: 1 as const,
  },
  {
    title: "Computer Vision API",
    category: "ML Engineer",
    description: "RESTful API for image classification and object detection using deep learning models.",
    tags: ["Python", "TensorFlow", "DRF", "Docker"],
    colSpan: 1 as const,
  },
  {
    title: "Portfolio CMS",
    category: "Full Stack",
    description: "Headless CMS with dynamic content management and optimized media delivery.",
    tags: ["Django", "DRF", "React", "PostgreSQL"],
    colSpan: 2 as const,
  },
]

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <Container size="lg">
        <div className="mb-12 md:mb-16">
          <p className="mb-4 text-xs font-medium tracking-[0.25em] text-muted-foreground sm:text-sm">
            FEATURED WORK
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
            Projects I&apos;ve
            <br />
            <span className="text-accent">built with care</span>
          </h2>
        </div>

        <BentoGrid>
          {projects.map((project) => (
            <BentoCard
              key={project.title}
              colSpan={project.colSpan}
              highlight={project.highlight}
              className="group cursor-pointer"
            >
              <div className="flex h-full flex-col">
                <div className="mb-4 flex items-start justify-between">
                  <span className="rounded-full border border-[#26262e] px-3 py-1 text-[11px] text-muted-foreground">
                    {project.category}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em] md:text-xl">
                  {project.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#191920] px-2 py-1 text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          ))}
        </BentoGrid>
      </Container>
    </Section>
  )
}
