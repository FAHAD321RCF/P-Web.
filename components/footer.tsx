import { Github, Linkedin, Mail } from "lucide-react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/FAHAD321RCF",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/md-rishad-c-56b02b265",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:rcffahad1018@gmail.com",
    label: "Email",
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {"<"}
              <span className="text-primary">RF</span>
              {" />"}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">
              Md. Rishad Chowdhury Fahad
            </p>
          </div>

          {/* Quick nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            {new Date().getFullYear()} Md. Rishad Chowdhury Fahad. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
