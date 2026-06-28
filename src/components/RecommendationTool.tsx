"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  recommendationOptions,
  type RecommendationNeed,
} from "@/data/content";
import { SectionHeading } from "./SectionHeading";

const needs = Object.entries(recommendationOptions) as [
  RecommendationNeed,
  (typeof recommendationOptions)[RecommendationNeed],
][];

export function RecommendationTool() {
  const [selectedNeed, setSelectedNeed] = useState<RecommendationNeed>("remote-work");
  const recommendation = useMemo(
    () => recommendationOptions[selectedNeed],
    [selectedNeed],
  );

  return (
    <section id="recommendation" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Smart recommendation system"
          title="Choose a need and receive a practical VPN type and protocol recommendation."
          copy="The tool is intentionally transparent for a college project demonstration: every recommendation includes the scenario logic and the priorities to check before deployment."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {needs.map(([key, option]) => {
              const Icon = option.icon;
              const active = selectedNeed === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedNeed(key)}
                  className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-brand-300 bg-brand-300/12 text-white"
                      : "border-white/10 bg-white/[0.035] text-ink-300 hover:border-brand-300/40 hover:bg-white/[0.06]"
                  }`}
                  aria-pressed={active}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/7 text-brand-300 transition group-hover:bg-brand-300/16">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-lg bg-brand-300 text-brand-950">
                <Sparkles className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
                  Recommended path
                </p>
                <h3 className="text-2xl font-semibold text-white">{recommendation.label}</h3>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-brand-950/66 p-5">
                <p className="text-sm text-ink-500">VPN type</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {recommendation.type}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-brand-950/66 p-5">
                <p className="text-sm text-ink-500">Protocol</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {recommendation.protocol}
                </p>
              </div>
            </div>

            <p className="mt-6 leading-8 text-ink-300">{recommendation.reason}</p>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
                Deployment priorities
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {recommendation.priorities.map((priority) => (
                  <span
                    key={priority}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-ink-300"
                  >
                    <ArrowRight className="size-3.5 text-brand-300" aria-hidden="true" />
                    {priority}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
