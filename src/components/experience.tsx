const experiences = [
  {
    role: "Software Engineer III",
    company: "Wayfair",
    period: "May 2023 — Present",
    description:
      "Engineered an autonomous AI on-call support agent to automate triage and resolution workflows, drastically reducing manual intervention and time to resolution. Architecting a high-throughput asynchronous FedEx integration enhancing shipment execution scalability. Orchestrated a zero-downtime migration of two critical SQL databases to PostgreSQL.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "LangGraph"],
  },
  {
    role: "Software Development Engineer III",
    company: "Google",
    period: "Oct 2021 — May 2023",
    description:
      "Worked on the Files mobile app (Google Files). Designed a better solution for the hidden folder feature (3M DAU), making it more reliable and faster while browsing.",
    tags: ["Android", "Java", "Mobile"],
  },
  {
    role: "Software Engineer",
    company: "Amazon",
    period: "Mar 2020 — Sep 2021",
    description:
      "Implemented different offers for the Amazon Prime acquisition page resulting in ~3M new Prime members. Launched and integrated the Prime acquisition page on Kindle devices, improving availability for 4 EU locales.",
    tags: ["Java", "AWS", "Kindle"],
  },
  {
    role: "Software Engineer",
    company: "PayU",
    period: "Aug 2019 — Mar 2020",
    description:
      "Revamped three APIs — payment, autopay, and cancellation — for the LazyPay BNPL product, improving latency by 100ms and serving at peak around 400 TPS.",
    tags: ["Java", "Spring Boot", "Payments"],
  },
  {
    role: "Software Engineer",
    company: "Nissan Digital",
    period: "Dec 2018 — Jul 2019",
    description:
      "Developed a module for periodic data sync in a Spring Boot project named Direct Lending Platform (DLP) that served over 300 Nissan dealers.",
    tags: ["Java", "Spring Boot"],
  },
  {
    role: "Associate Software Engineer",
    company: "Harman International",
    period: "Aug 2017 — Oct 2018",
    description:
      "Development and enhancements in the audio layer of the infotainment system for Maruti Suzuki. Responsible for a RAM optimization POC that resulted in 11% decrease in RAM usage.",
    tags: ["C/C++", "Embedded", "Audio"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-12 text-2xl font-bold text-foreground">Experience</h3>

        <div className="space-y-8">
          {experiences.map((e) => (
            <div
              key={e.role + e.company}
              className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/30 hover:bg-surface-hover"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-foreground">
                    {e.role}{" "}
                    <span className="text-accent">@ {e.company}</span>
                  </h4>
                </div>
                <span className="font-mono text-sm text-muted">{e.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {e.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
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
