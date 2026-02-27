"use client"

import { User, Code, Zap, Target } from "lucide-react"

const highlights = [
  { icon: Code, label: "Clean Code", desc: "Scalable & maintainable" },
  { icon: Zap, label: "Performance", desc: "Optimized experiences" },
  { icon: Target, label: "User-Centric", desc: "Design-first approach" },
  { icon: User, label: "Collaborative", desc: "Team-oriented mindset" },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Me
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Text content */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Passionate about building{" "}
              <span className="text-primary">modern web experiences</span>
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground">
              I&apos;m Md. Rishad Chowdhury Fahad, a Computer Science graduate
              passionate about UI design and modern web development. I focus on
              building responsive, user-centric interfaces that combine
              creativity with performance.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I enjoy transforming ideas into clean, functional digital
              experiences using modern frontend technologies. My goal is to grow
              into an expert frontend engineer and contribute to impactful global
              products.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { value: "2+", label: "Projects Built" },
                { value: "2025", label: "BSc Graduate" },
                { value: "100%", label: "Passion Driven" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight cards */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-5 text-center transition-all hover:border-primary/40 hover:bg-primary/5 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                  <Icon size={22} className="text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {label}
                </span>
                <span className="text-xs text-muted-foreground">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
