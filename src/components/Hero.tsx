import Image from "next/image";
import { ArrowRight, CheckCircle2, LockKeyhole, Network } from "lucide-react";

const trustSignals = ["Protocol-aware", "College demo ready", "Deployment-focused"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-6 sm:pb-28">
      <div className="absolute inset-0 -z-10 soft-grid opacity-60" aria-hidden="true" />
      <nav
        className="section-shell flex items-center justify-between py-5"
        aria-label="Primary navigation"
      >
        <a href="#top" className="flex items-center gap-3" aria-label="VPN Insight home">
          <span className="grid size-10 place-items-center rounded-lg bg-brand-300 text-brand-950">
            <LockKeyhole className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold text-white">VPN Insight</span>
        </a>
        <div className="hidden items-center gap-6 text-sm text-ink-300 md:flex">
          <a className="transition hover:text-white" href="#types">
            Types
          </a>
          <a className="transition hover:text-white" href="#protocols">
            Protocols
          </a>
          <a className="transition hover:text-white" href="#recommendation">
            Recommendation
          </a>
        </div>
        <a
          href="#recommendation"
          className="rounded-lg border border-brand-300/30 px-4 py-2 text-sm font-semibold text-brand-300 transition hover:border-brand-300 hover:bg-brand-300/10"
        >
          Start
        </a>
      </nav>

      <div
        id="top"
        className="section-shell grid items-center gap-12 pt-12 lg:grid-cols-[1fr_0.92fr] lg:pt-20"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-300/20 bg-white/5 px-3 py-2 text-sm text-ink-300">
            <CheckCircle2 className="size-4 text-brand-300" aria-hidden="true" />
            Choose the right VPN before deployment mistakes happen
          </div>
          <h1 className="mt-7 text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            VPN Insight
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-medium leading-8 text-ink-100">
            Interactive VPN Comparison and Recommendation System
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink-300 sm:text-lg">
            Understand Remote Access, Site-to-Site, Intranet, and Extranet VPNs.
            Compare protocols, simulate network flows, and get a practical
            recommendation for your scenario.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#recommendation"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-300 px-5 py-3 font-semibold text-brand-950 transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2 focus:ring-offset-brand-950"
            >
              Get a recommendation
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/5 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-300/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2 focus:ring-offset-brand-950"
            >
              Compare VPNs
              <Network className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Trust signals">
            {trustSignals.map((signal) => (
              <li
                key={signal}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-ink-300"
              >
                {signal}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-brand-300/10 blur-3xl" aria-hidden="true" />
          <div className="glass-card relative overflow-hidden rounded-2xl">
            <Image
              src="/vpn-network-hero.png"
              alt="Encrypted VPN network connecting devices, offices, cloud nodes, and a central secure gateway"
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/10 bg-brand-950/72 p-4 backdrop-blur-md">
              <p className="text-sm font-semibold text-white">Live decision support</p>
              <p className="mt-1 text-sm leading-6 text-ink-300">
                Map user needs to VPN architecture, protocol choice, and security tradeoffs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
