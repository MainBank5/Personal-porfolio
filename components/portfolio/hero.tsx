"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative flex min-h-screen items-center px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div
          className={`transition-all duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-5 font-mono text-sm text-primary md:text-base">
            Hi, my name is
          </p>
        </div>

        <div
          className={`transition-all delay-100 duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-7xl">
            Eliud Karuga.
          </h1>
        </div>

        <div
          className={`transition-all delay-200 duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-muted-foreground sm:text-4xl md:text-6xl">
            I build resilient infrastructure.
          </h2>
        </div>

        <div
          className={`transition-all delay-300 duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I'm a <span className="text-primary">DevOps Engineer</span> with a strong backend development background,
            specializing in cloud infrastructure, CI/CD pipelines, and building scalable distributed systems.
            Currently focused on automating everything and shipping reliable software at scale.
          </p>
        </div>

        <div
          className={`transition-all delay-[400ms] duration-700 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mt-10 flex items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded border border-primary px-7 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded bg-primary px-7 py-3 font-mono text-sm text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <a href="#about" className="group flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary" aria-label="Scroll to about section">
          <span className="text-xs font-mono">scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
