const writeups = [
  {
    title: "Designing Fault-Tolerant Distributed Systems",
    date: "Mar 2024",
    summary:
      "A deep dive into consensus algorithms, failure detection, and practical patterns for building systems that gracefully handle partial failures.",
    readTime: "12 min read",
    href: "#",
  },
  {
    title: "The Hidden Cost of Microservices",
    date: "Jan 2024",
    summary:
      "When monoliths make more sense, the operational overhead nobody warns you about, and how to decide what architecture fits your scale.",
    readTime: "8 min read",
    href: "#",
  },
  {
    title: "Optimizing PostgreSQL for High-Throughput Workloads",
    date: "Nov 2023",
    summary:
      "Practical tuning guide covering connection pooling, query optimization, indexing strategies, and vacuum configuration for write-heavy applications.",
    readTime: "15 min read",
    href: "#",
  },
];

export function Writeups() {
  return (
    <section id="writeups" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-12 text-2xl font-bold text-foreground">
          Technical Writeups
        </h3>

        <div className="space-y-6">
          {writeups.map((w) => (
            <a
              key={w.title}
              href={w.href}
              className="group block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/30 hover:bg-surface-hover"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                  {w.title}
                </h4>
                <div className="flex gap-4 font-mono text-xs text-muted">
                  <span>{w.date}</span>
                  <span>{w.readTime}</span>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {w.summary}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
