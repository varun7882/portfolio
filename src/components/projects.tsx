const projects = [
  {
    title: "AI On-Call Support Agent",
    description:
      "An autonomous agent that automates triage and resolution workflows for on-call incidents, using intelligent diagnostics based on business rules and historical patterns.",
    tags: ["Python", "LangGraph", "LLMs", "Kafka"],
    link: "#",
    github: "#",
  },
  {
    title: "High-Throughput Carrier Integration",
    description:
      "Asynchronous FedEx integration architecture designed for shipment execution at scale, improving carrier communication efficiency and system resilience.",
    tags: ["Java", "Spring Boot", "Kafka", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    title: "Prime Acquisition Platform",
    description:
      "Built and optimized the Amazon Prime acquisition page with dynamic offer strategies, contributing to ~3M new Prime member sign-ups across web and Kindle devices.",
    tags: ["Java", "AWS", "A/B Testing"],
    link: "#",
    github: "#",
  },
  {
    title: "Payment APIs Revamp",
    description:
      "Re-engineered payment, autopay, and cancellation APIs for a BNPL product, cutting latency by 100ms and handling peak loads of 400 TPS.",
    tags: ["Java", "Spring Boot", "Payments"],
    link: "#",
    github: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-12 text-2xl font-bold text-foreground">Projects</h3>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/30 hover:bg-surface-hover"
            >
              <div className="mb-4 flex items-center justify-between">
                <svg className="h-8 w-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <div className="flex gap-4">
                  <a href={p.github} className="text-muted transition-colors hover:text-foreground" aria-label="GitHub">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                  <a href={p.link} className="text-muted transition-colors hover:text-foreground" aria-label="External link">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                </div>
              </div>
              <h4 className="mb-2 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {p.title}
              </h4>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
