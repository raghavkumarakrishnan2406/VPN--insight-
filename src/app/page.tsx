import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/CTA";
import { Dashboard } from "@/components/Dashboard";
import { FAQ } from "@/components/FAQ";
import { FeatureCards } from "@/components/FeatureCards";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProtocolComparison } from "@/components/ComparisonTable";
import { RecommendationTool } from "@/components/RecommendationTool";
import { SectionHeading } from "@/components/SectionHeading";
import { Simulator } from "@/components/Simulator";
import { Testimonials } from "@/components/Testimonials";
import { VpnTypes } from "@/components/VpnTypes";
import {
  caseStudies,
  outcomes,
  processSteps,
  solutionCards,
  stats,
} from "@/data/content";

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="py-20 sm:py-28">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-warm-300">
              The problem
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold text-white sm:text-4xl">
              VPN choices become confusing when types, protocols, and use cases are mixed together.
            </h2>
            <p className="mt-5 leading-8 text-ink-300">
              Remote Access, Site-to-Site, Intranet, and Extranet VPNs solve
              different problems. Protocols like OpenVPN, WireGuard, IKEv2/IPsec,
              L2TP/IPsec, SSTP, and PPTP add another decision layer. Without a
              structured view, users often choose based on buzzwords instead of
              deployment fit.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Wrong architecture", "Legacy protocol risk", "Unclear tradeoffs"].map(
              (item) => (
                <div key={item} className="glass-card rounded-xl p-5">
                  <AlertTriangle className="size-6 text-warm-300" aria-hidden="true" />
                  <p className="mt-5 font-semibold text-white">{item}</p>
                  <p className="mt-3 text-sm leading-6 text-ink-300">
                    Avoid decisions that look simple during setup but become hard
                    to secure, scale, or explain later.
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-white/[0.025] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="The solution"
            title="VPN Insight combines comparison, simulation, and recommendation in one learning platform."
            copy="The experience is built for clear project demonstrations: users can explore concepts, test scenarios, and leave with a recommendation that connects to practical networking logic."
          />
          <div className="mt-12">
            <FeatureCards items={solutionCards} />
          </div>
        </div>
      </section>

      <VpnTypes />
      <ProtocolComparison />
      <Simulator />
      <Dashboard />
      <RecommendationTool />

      <section className="py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Benefits and outcomes"
            title="Move from memorizing VPN terms to making informed security choices."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((outcome) => {
              const Icon = outcome.icon;

              return (
                <article key={outcome.title} className="glass-card rounded-xl p-6">
                  <Icon className="size-7 text-brand-300" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-white">{outcome.title}</h3>
                  <p className="mt-3 leading-7 text-ink-300">{outcome.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-brand-700/36 py-12">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat} className="rounded-xl border border-brand-300/18 bg-brand-950/46 p-6 text-center">
              <p className="text-2xl font-semibold text-white">{stat}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Case studies"
            title="Example scenarios show how recommendation logic changes by context."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article key={study.title} className="glass-card rounded-xl p-6">
                <h3 className="text-2xl font-semibold text-white">{study.title}</h3>
                <p className="mt-4 leading-7 text-ink-300">{study.context}</p>
                <div className="mt-6 rounded-xl border border-brand-300/20 bg-brand-300/8 p-4">
                  <p className="flex items-start gap-3 leading-7 text-ink-100">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-brand-300" aria-hidden="true" />
                    {study.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-white/[0.025] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Process"
            title="A simple path from concept exploration to final recommendation."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-xl border border-white/10 bg-brand-950/56 p-6">
                <p className="text-sm font-semibold text-brand-300">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 leading-7 text-ink-300">{step.copy}</p>
                {index < processSteps.length - 1 ? (
                  <ArrowRight className="mt-6 hidden size-5 text-brand-300 md:block" aria-hidden="true" />
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
