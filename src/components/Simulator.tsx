"use client";

import { useState } from "react";
import { ArrowRight, Router, Server, ShieldCheck } from "lucide-react";
import { vpnTypes } from "@/data/content";

export function Simulator() {
  const [selected, setSelected] = useState(vpnTypes[0]);

  return (
    <section id="simulator" className="py-20 sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-300">
            Interactive network simulator
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold text-white sm:text-4xl">
            Switch VPN types and watch the simplified traffic flow change.
          </h2>
          <p className="mt-5 leading-8 text-ink-300">
            The simulator reduces each architecture to four clear steps so users can
            explain who connects, where encryption starts, and which private resource
            is protected.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {vpnTypes.map((type) => {
              const Icon = type.icon;
              const active = selected.name === type.name;

              return (
                <button
                  key={type.name}
                  type="button"
                  onClick={() => setSelected(type)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-brand-300 bg-brand-300/12 text-white"
                      : "border-white/10 bg-white/[0.035] text-ink-300 hover:border-brand-300/40 hover:bg-white/[0.06]"
                  }`}
                  aria-pressed={active}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-5 text-brand-300" aria-hidden="true" />
                    <span className="font-semibold">{type.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-card overflow-hidden rounded-2xl p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold text-white">{selected.name}</h3>
              <p className="mt-2 text-sm text-ink-300">{selected.short}</p>
            </div>
            <span className="rounded-full bg-brand-300/12 px-3 py-1 text-sm font-semibold text-brand-300">
              Encrypted path
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {selected.flow.map((step, index) => {
              const icons = [Router, ShieldCheck, ArrowRight, Server];
              const Icon = icons[index] ?? Server;

              return (
                <div key={step} className="relative">
                  <div className="min-h-36 rounded-xl border border-white/10 bg-brand-900/72 p-4">
                    <span className="grid size-11 place-items-center rounded-lg bg-brand-300/14 text-brand-300">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-sm font-semibold text-white">{step}</p>
                    <p className="mt-2 text-xs leading-5 text-ink-500">Step {index + 1}</p>
                  </div>
                  {index < selected.flow.length - 1 ? (
                    <div
                      className="hidden md:block absolute left-[calc(100%-0.25rem)] top-1/2 h-px w-5 bg-brand-300/70"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-brand-300/20 bg-brand-300/8 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
              What this means
            </p>
            <p className="mt-3 leading-7 text-ink-300">{selected.useCase}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
