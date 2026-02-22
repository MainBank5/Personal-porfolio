"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const technologies = [
  "Docker / Kubernetes",
  "Terraform / Ansible",
  "AWS / GCP / Azure",
  "Python / Go / Node.js",
  "PostgreSQL / Redis",
  "GitHub Actions / Jenkins",
  "Prometheus / Grafana",
  "Linux / Bash",
]

export function About() {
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
      id="about"
      ref={ref}
      className={`py-24 px-6 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">01.</span>
          <h2 className="text-2xl font-bold text-foreground">About Me</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3 space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              I'm a DevOps engineer who started as a backend developer, giving me a unique perspective
              on both the systems that run code and the code that runs on systems. My journey began
              writing APIs and microservices, and evolved into a passion for the infrastructure
              that keeps everything running smoothly.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Today, I specialize in designing and implementing CI/CD pipelines,
              container orchestration, cloud architecture, and infrastructure as code.
              I believe in the philosophy that <span className="text-primary">everything should be automated,
              monitored, and reproducible</span>.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              When I'm not automating deployments or debugging distributed systems,
              you can find me contributing to open-source tooling, Photography, Video editing, 
              or experimenting with new cloud-native technologies.
            </p>
            <p className="mt-6 text-muted-foreground">
              Here are some technologies I work with daily:
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {technologies.map((tech) => (
                <li key={tech} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-primary font-mono text-xs">{">"}</span>
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex justify-center">
              <div className="group relative">
              <div className="relative z-10 overflow-hidden rounded-lg h-64 w-64 bg-secondary">
                <Image
                  src="/assets/portfolio-image.jpg"
                  alt="Profile photo"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 rounded-lg bg-primary/10 transition-opacity group-hover:opacity-0" />
              </div>
              <div className="absolute -bottom-3 -right-3 z-0 h-64 w-64 rounded-lg border-2 border-primary transition-all group-hover:-bottom-4 group-hover:-right-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
