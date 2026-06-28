import { ArrowRight, ShieldCheck } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-2xl border border-brand-300/20 bg-brand-700 p-8 shadow-glow sm:p-12">
          <div className="absolute inset-0 soft-grid opacity-25" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-950/42 px-3 py-2 text-sm text-brand-300">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Educational decision support for safer VPN choices
              </div>
              <h2 className="mt-6 max-w-3xl text-balance text-3xl font-semibold text-white sm:text-5xl">
                Start comparing VPNs before architecture mistakes become expensive.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-ink-100">
                Explore types, compare protocols, simulate flows, and produce a
                recommendation you can defend in a project demo or planning discussion.
              </p>
            </div>
            <a
              href="#recommendation"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-brand-950 transition hover:-translate-y-0.5 hover:bg-brand-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-700"
            >
              Start comparing
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
