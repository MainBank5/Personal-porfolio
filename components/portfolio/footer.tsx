import { Github, Linkedin, Twitter } from "lucide-react"

const socials = [
  { label: "GitHub", href: "https://github.com/MainBank5", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
]

export function Footer() {
  return (
    <footer className="py-8 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Mobile socials */}
        <div className="mb-6 flex justify-center gap-6 md:hidden">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={s.label}
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-center font-mono text-xs text-muted-foreground">
          Designed & Built with care
        </p>
      </div>
    </footer>
  )
}
