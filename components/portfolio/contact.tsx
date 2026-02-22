"use client"

import { useEffect, useRef, useState } from "react"
import { Mail } from "lucide-react"

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 px-6 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 font-mono text-sm text-primary">04. What's Next?</p>
        <h2 className="text-4xl font-bold text-foreground md:text-5xl">Get In Touch</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          I'm currently open to new opportunities and always interested in discussing
          DevOps challenges, infrastructure architecture, or potential collaborations.
          Whether you have a question or just want to say hi, feel free to reach out.
        </p>
        <a
          href="mailto:eliudkaruga97@gmail.com"
          className="mt-10 inline-flex items-center gap-2 rounded border border-primary px-8 py-4 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
        >
          <Mail className="h-4 w-4" />
          Say Hello
        </a>
      </div>
    </section>
  )
}
