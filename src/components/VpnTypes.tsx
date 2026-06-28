import { vpnTypes } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function VpnTypes() {
  return (
    <section id="types" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="VPN types"
          title="Four VPN architectures explained through use cases, benefits, and tradeoffs."
          copy="VPN decisions usually fail when every option is treated as the same tunnel. VPN Insight separates the architecture choices so users can match the network model to the real requirement."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {vpnTypes.map((type) => {
            const Icon = type.icon;

            return (
              <article key={type.name} className="glass-card rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-300 text-brand-950">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{type.name}</h3>
                    <p className="mt-2 text-brand-300">{type.short}</p>
                  </div>
                </div>
                <p className="mt-5 leading-7 text-ink-300">{type.useCase}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
                      Benefits
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-300">
                      {type.benefits.map((benefit) => (
                        <li key={benefit}>+ {benefit}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-warm-300">
                      Drawbacks
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-300">
                      {type.drawbacks.map((drawback) => (
                        <li key={drawback}>- {drawback}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
