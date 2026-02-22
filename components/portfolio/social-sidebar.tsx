import { Github, Linkedin, Twitter } from "lucide-react"

const socials = [
  { label: "GitHub", href: "https://github.com/MainBank5", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
]

export function SocialSidebar() {
  return (
    <>
      {/* Left sidebar - social icons */}
      <div className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-6 md:flex lg:left-10">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
            aria-label={s.label}
          >
            <s.icon className="h-5 w-5" />
          </a>
        ))}
        <div className="h-24 w-px bg-muted-foreground" />
      </div>

      {/* Right sidebar - email */}
      <div className="fixed bottom-0 right-6 z-40 hidden flex-col items-center gap-6 md:flex lg:right-10">
        <a
          href="mailto:eliudkaruga97@gmail.com"
          className="font-mono text-xs tracking-widest text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary [writing-mode:vertical-rl]"
        >
          eliudkaruga97@gmail.com
        </a>
        <div className="h-24 w-px bg-muted-foreground" />
      </div>
    </>
  )
}
