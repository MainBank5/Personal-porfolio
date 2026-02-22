"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Folder } from "lucide-react"

const featuredProjects = [
  {
    title: "Cloud Infrastructure Platform",
    description:
      "A comprehensive IaC platform for provisioning and managing multi-cloud infrastructure. Supports AWS, GCP, and Azure with Terraform modules, automated testing, and drift detection. Includes a custom dashboard for real-time infrastructure visibility.",
    tags: ["Terraform", "Go", "AWS", "React", "Grafana"],
    github: "#",
    external: "#",
  },
  {
    title: "Kubernetes Deployment Orchestrator",
    description:
      "GitOps-based deployment tool that automates Kubernetes rollouts with canary analysis, automated rollbacks, and Slack notifications. Integrates with GitHub Actions and ArgoCD for seamless developer experience.",
    tags: ["Kubernetes", "Python", "ArgoCD", "Prometheus", "GitHub Actions"],
    github: "#",
    external: "#",
  },
  {
    title: "Distributed Log Aggregation Pipeline",
    description:
      "High-throughput log aggregation system processing 500K+ events/sec. Built with a microservice architecture using Go, Kafka, and Elasticsearch. Includes real-time alerting and custom dashboards for observability.",
    tags: ["Go", "Kafka", "Elasticsearch", "Docker", "Redis"],
    github: "#",
    external: "#",
  },
]

const otherProjects = [
  {
    title: "CI/CD Template Library",
    description:
      "Reusable GitHub Actions workflows and Jenkins pipelines for common build, test, and deploy patterns across multiple languages.",
    tags: ["GitHub Actions", "YAML", "Bash"],
    github: "#",
  },
  {
    title: "Container Security Scanner",
    description:
      "CLI tool that scans Docker images for vulnerabilities, checks for misconfigurations, and generates compliance reports.",
    tags: ["Python", "Docker", "Trivy"],
    github: "#",
  },
  {
    title: "Infrastructure Cost Analyzer",
    description:
      "Automated tool that analyzes cloud resource usage, identifies waste, and recommends rightsizing. Saved 35% on monthly cloud spend.",
    tags: ["Python", "AWS SDK", "Terraform"],
    github: "#",
  },
  {
    title: "Database Migration Manager",
    description:
      "Zero-downtime database migration tool supporting PostgreSQL and MySQL with automatic rollback and schema validation.",
    tags: ["Go", "PostgreSQL", "MySQL"],
    github: "#",
  },
  {
    title: "Ansible Playbook Collection",
    description:
      "Battle-tested Ansible roles for provisioning, hardening, and configuring Linux servers with full idempotency guarantees.",
    tags: ["Ansible", "Linux", "Bash"],
    github: "#",
  },
  {
    title: "API Gateway Monitor",
    description:
      "Real-time monitoring dashboard for API gateways with latency tracking, error rate analysis, and automated incident alerts.",
    tags: ["Node.js", "Prometheus", "Grafana"],
    github: "#",
    external: "#",
  },
]

export function Projects() {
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
      id="projects"
      ref={ref}
      className={`py-24 px-6 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">03.</span>
          <h2 className="text-2xl font-bold text-foreground">Projects</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-24">
          {featuredProjects.map((project, i) => (
            <div
              key={project.title}
              className={`relative grid items-center gap-4 md:grid-cols-12 ${
                i % 2 === 0 ? "" : "md:text-right"
              }`}
            >
              {/* Project image placeholder */}
              <div
                className={`rounded-lg bg-secondary/50 p-8 md:col-span-7 ${
                  i % 2 === 0 ? "md:col-start-1" : "md:col-start-6"
                } md:row-start-1`}
              >
                <div className="flex h-48 items-center justify-center rounded border border-border bg-background/50">
                  <div className="text-center">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 text-primary">
                      <Folder className="h-6 w-6" />
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">project preview</p>
                  </div>
                </div>
              </div>

              {/* Project content */}
              <div
                className={`md:col-span-6 ${
                  i % 2 === 0 ? "md:col-start-7" : "md:col-start-1"
                } md:row-start-1 z-10`}
              >
                <p className="mb-1 font-mono text-xs text-primary">Featured Project</p>
                <h3 className="mb-4 text-xl font-bold text-foreground">{project.title}</h3>
                <div className="rounded-lg bg-card p-5 shadow-lg">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <div
                  className={`mt-4 flex flex-wrap gap-3 ${
                    i % 2 === 0 ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className={`mt-3 flex items-center gap-4 ${
                    i % 2 === 0 ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      className="text-foreground transition-colors hover:text-primary"
                      aria-label={`View ${project.title} source on GitHub`}
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                  {project.external && (
                    <a
                      href={project.external}
                      className="text-foreground transition-colors hover:text-primary"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="mt-24">
          <h3 className="mb-8 text-center text-xl font-bold text-foreground">
            Other Noteworthy Projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <div
                key={project.title}
                className="group flex flex-col rounded-lg bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Folder className="h-10 w-10 text-primary" />
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        className="text-muted-foreground transition-colors hover:text-primary"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                    {"external" in project && project.external && (
                      <a
                        href={project.external as string}
                        className="text-muted-foreground transition-colors hover:text-primary"
                        aria-label={`View ${project.title} live`}
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
                <h4 className="mb-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h4>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
