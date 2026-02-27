"use client"

import { GraduationCap, Calendar, BookOpen } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Education
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>

        <div className="mx-auto max-w-3xl">
          {/* Timeline card */}
          <div className="relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
            {/* Timeline accent line */}
            <div className="absolute -left-px top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Icon */}
              <div className="flex-shrink-0 rounded-xl bg-primary/10 p-4">
                <GraduationCap size={32} className="text-primary" />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground">
                  BSc in Computer Science & Engineering
                </h3>
                <p className="mt-2 text-lg text-primary">
                  Daffodil International University
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} className="text-primary" />
                    <span>Graduation: 2025</span>
                  </div>
                  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen size={14} className="text-primary" />
                    <span>Frontend Specialization</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Developed a strong foundation in algorithms, data structures,
                  and software engineering principles. Specialized in frontend
                  development through practical projects and continuous learning
                  beyond the curriculum.
                </p>

                {/* Key areas */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Data Structures",
                    "Algorithms",
                    "Web Development",
                    "Software Engineering",
                    "Database Systems",
                    "Networking",
                  ].map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
