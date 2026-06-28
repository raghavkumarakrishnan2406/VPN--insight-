import { dashboardRows } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Dashboard() {
  return (
    <section id="dashboard" className="bg-white/[0.025] py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Comparison dashboard"
          title="Score VPN options by the factors that affect real deployments."
          copy="Use this dashboard to compare security posture, performance expectations, cost, scalability, complexity, and ideal users in one scan-friendly view."
        />
        <div className="mt-12 grid gap-4">
          {dashboardRows.map((row) => (
            <article
              key={row.label}
              className="grid gap-4 rounded-xl border border-white/10 bg-brand-950/52 p-5 transition hover:border-brand-300/30 md:grid-cols-[1.1fr_repeat(5,0.8fr)_1.4fr]"
            >
              <div>
                <p className="text-sm text-ink-500">VPN model</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{row.label}</h3>
              </div>
              <Metric label="Security" value={row.security} />
              <Metric label="Speed" value={row.speed} />
              <Metric label="Cost" value={row.cost} />
              <Metric label="Scalability" value={row.scalability} />
              <Metric label="Complexity" value={row.complexity} />
              <Metric label="Ideal users" value={row.idealUsers} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-ink-300">{value}</p>
    </div>
  );
}
