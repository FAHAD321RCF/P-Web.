"use client"

import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Pet Care Website",
    description:
      "A responsive pet-care themed website focused on clean layout and engaging UI for pet-related content.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://680520cee1fb3b571f036677--stellular-lokum-74837d.netlify.app/",
    github: "https://github.com/FAHAD321RCF/Cats-Meuuwww",
  },
  {
    title: "Architect Website",
    description:
      "A modern architecture-inspired website showcasing design-focused layouts and structured visual hierarchy.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://fahad321rcf.github.io/Architect-Website/",
    github: "https://github.com/FAHAD321RCF/Architect-Website",
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Featured Work
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>
        <p className="mx-auto mb-16 max-w-xl text-center text-muted-foreground">
          A selection of projects that showcase my skills and passion for
          frontend development.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
            >
              {/* Project number accent */}
              <div className="absolute right-6 top-6 text-6xl font-bold text-primary/5 transition-colors group-hover:text-primary/10">
                0{idx + 1}
              </div>

              <div className="relative p-8">
                {/* Terminal-style header */}
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#ef4444]" />
                  <div className="h-3 w-3 rounded-full bg-[#f59e0b]" />
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="ml-3 font-mono text-xs text-muted-foreground">
                    ~/projects/{project.title.toLowerCase().replace(/\s/g, "-")}
                  </span>
                </div>

                <h3 className="mb-3 text-2xl font-bold text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="mb-8 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25 hover:brightness-110"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground transition-all hover:border-primary/50 hover:text-primary"
                  >
                    <Github size={14} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
