"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

const experiences = [
  {
    period: "2023 — Present",
    role: "Senior DevOps Engineer",
    company: "Cloud Corp",
    url: "#",
    description:
      "Lead the platform engineering team, designing and maintaining multi-cloud infrastructure across AWS and GCP. Migrated legacy deployment pipelines to GitOps workflows, reducing deployment times by 60%. Implemented comprehensive monitoring with Prometheus and Grafana.",
    tags: ["Kubernetes", "Terraform", "AWS", "ArgoCD", "Prometheus"],
  },
  {
    period: "2021 — 2023",
    role: "DevOps Engineer",
    company: "ScaleUp Inc",
    url: "#",
    description:
      "Built and maintained CI/CD pipelines using GitHub Actions and Jenkins for 20+ microservices. Containerized backend applications and orchestrated deployments with Kubernetes. Reduced infrastructure costs by 40% through resource optimization and auto-scaling.",
    tags: ["Docker", "GitHub Actions", "Ansible", "PostgreSQL", "Redis"],
  },
  {
    period: "Oct 2024 — Jan 2026",
    role: "Lead Backend Engineer",
    company: "Creative Edge",
    url: "#",
    description:
      "Lead engineer for the company's flagship media platform built on a .NET microservice architecture with an Angular-based microfrontend. Designed, developed, and optimized multiple backend microservices ensuring high availability and scalable communication. Built new production features end-to-end across backend and frontend, supporting a platform with active paying users. Managed DevOps pipelines in Azure, including CI/CD workflows and environment configuration. Developed a second internal product (MVP) using NestJS and Next.js.",
    tags: [".NET", "Angular", "Azure", "NestJS", "Next.js", "CI/CD"],
  },
  {
    period: "Sep 2024 — Jan 2025",
    role: "Backend Engineer",
    company: "Laara Group",
    url: "#",
    description:
      "Built and optimized backend services with Node.js and NestJS, improving API performance and scalability for high-traffic use cases. Implemented Docker-based environments ensuring consistent deployments across development and production. Designed efficient PostgreSQL database structures and integrated security best practices including advanced authentication workflows and GCP-based access controls.",
    tags: ["Node.js", "NestJS", "Docker", "PostgreSQL", "GCP"],
  },
]

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 px-6 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">02.</span>
          <h2 className="text-2xl font-bold text-foreground">Experience</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="space-y-0">
          {experiences.map((exp) => (
            <a
              key={exp.role}
              href={exp.url}
              className="group flex flex-col gap-4 rounded-lg p-6 transition-all hover:bg-secondary/50 md:flex-row md:gap-8"
            >
              <div className="shrink-0 pt-1">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {exp.role}
                  <span className="text-primary">·</span>
                  <span className="text-primary">{exp.company}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100 text-primary" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
