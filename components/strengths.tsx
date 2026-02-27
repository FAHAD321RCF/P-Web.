"use client"

import { Shield, Palette, Lightbulb, GitBranch } from "lucide-react"

const strengths = [
  {
    icon: Shield,
    title: "Ethical Hacking Interest",
    description:
      "Fascinated by cybersecurity and ethical hacking, exploring how systems work under the hood to build more secure applications.",
  },
  {
    icon: Palette,
    title: "Creative UI Development",
    description:
      "Passionate about designing visually compelling and intuitive user interfaces that stand out and delight users.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Always exploring new technologies, frameworks, and best practices to stay ahead in the rapidly evolving web landscape.",
  },
  {
    icon: GitBranch,
    title: "Open Source Growth",
    description:
      "Committed to learning through open-source contributions and sharing knowledge with the developer community.",
  },
]

export function Strengths() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #34d399 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            What Drives Me
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {strengths.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Accent number */}
              <div className="absolute right-4 top-4 font-mono text-5xl font-bold text-primary/5 transition-colors group-hover:text-primary/10">
                0{idx + 1}
              </div>

              <div className="relative">
                <div className="mb-5 inline-flex rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-foreground">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
