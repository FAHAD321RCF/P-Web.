"use client"

import { Code2, Layout, Wrench, Layers } from "lucide-react"

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React", "Tailwind CSS"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Figma", "Firebase"],
  },
  {
    title: "Core Concepts",
    icon: Layers,
    skills: [
      "Responsive Design",
      "UI Development",
      "Component Architecture",
      "API Integration",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #34d399 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Skills & Tools
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map(({ title, icon: Icon, skills }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Glow on hover */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  {title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-all hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
