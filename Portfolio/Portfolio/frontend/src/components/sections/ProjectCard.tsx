import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import type { Project } from "@/data/projects"
import { ProjectPreview } from "@/components/ui/ProjectPreview"
import { slideUp } from "@/lib/animations"
import { ArrowUpRight, ExternalLink } from "lucide-react"

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      variants={slideUp}
      layout
      className="group"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block"
      >
        <div className="relative overflow-hidden rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/40 transition-all duration-500 hover:border-[#26262e] hover:bg-[#0f0f14]/60">
          <div className="relative h-52 overflow-hidden sm:h-64 md:h-72">
            <ProjectPreview
              gradient={project.gradient}
              accentColor={project.accentColor}
              title={project.title}
              className="h-full w-full"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-transparent to-transparent" />

            <div className="absolute top-3 right-3 flex gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100">
              <span className="rounded-full border border-white/10 bg-[#07070b]/80 px-3 py-1 text-[11px] text-white/70 backdrop-blur-sm">
                {project.category}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 flex gap-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[#07070b]/80 px-2 py-0.5 text-[10px] text-white/60 backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="rounded-md bg-[#07070b]/80 px-2 py-0.5 text-[10px] text-white/60 backdrop-blur-sm">
                  +{project.techStack.length - 3}
                </span>
              )}
            </div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100"
              initial={false}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#07070b]/60 backdrop-blur-sm">
                <ArrowUpRight className="h-5 w-5 text-white" />
              </div>
            </motion.div>
          </div>

          <div className="p-5 md:p-6">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent">
                {project.title}
              </h3>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {project.shortDescription}
            </p>

            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#26262e] px-3 py-0.5 text-[11px] text-muted-foreground">
                {project.year}
              </span>

              <div className="flex gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[#26262e] text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
                  onClick={(e) => {
                    e.preventDefault()
                    window.open(project.githubUrl, "_blank")
                  }}
                >
                  <GithubIcon />
                </span>
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[#26262e] text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-foreground"
                  onClick={(e) => {
                    e.preventDefault()
                    window.open(project.liveUrl, "_blank")
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
