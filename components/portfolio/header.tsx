"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-mono text-sm font-semibold tracking-wider text-primary">
          {'<DevOps />'}
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="font-mono text-xs text-primary">
                  {`0${i + 1}.`}
                </span>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://docs.google.com/document/d/1iz2ZF1mJxwQU03gjtg3Gd1_1DFcUA11OnKS0PVBx1t8/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-primary px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/10"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-foreground md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-background/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="font-mono text-xs text-primary">
                    {`0${i + 1}. `}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://docs.google.com/document/d/1iz2ZF1mJxwQU03gjtg3Gd1_1DFcUA11OnKS0PVBx1t8/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-primary px-6 py-2 text-sm text-primary transition-colors hover:bg-primary/10"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
