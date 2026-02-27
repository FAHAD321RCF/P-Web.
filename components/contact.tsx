"use client"

import { useState, type FormEvent } from "react"
import { Mail, Github, Linkedin, Send, CheckCircle } from "lucide-react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #34d399 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Get in Touch
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-primary/50 to-transparent" />
        </div>
        <p className="mx-auto mb-16 max-w-xl text-center text-muted-foreground">
          Open to junior developer roles, freelance work, and remote
          opportunities. Let&apos;s create something great together.
        </p>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">
              Let&apos;s connect and{" "}
              <span className="text-primary">build something</span>
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground">
              Whether you have a project in mind, a role that might be a good
              fit, or just want to say hello, I&apos;d love to hear from you.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "rcffahad1018@gmail.com",
                  href: "mailto:rcffahad1018@gmail.com",
                },
                {
                  icon: Github,
                  label: "github.com/FAHAD321RCF",
                  href: "https://github.com/FAHAD321RCF",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn Profile",
                  href: "https://www.linkedin.com/in/md-rishad-c-56b02b265",
                },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:bg-primary/5"
                >
                  <div className="rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-primary">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-border bg-card p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <CheckCircle size={32} className="text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground">
                  Message Sent!
                </h4>
                <p className="text-sm text-muted-foreground">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25 hover:brightness-110"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
