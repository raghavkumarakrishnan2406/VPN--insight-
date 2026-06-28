import { LockKeyhole } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-5 text-sm text-ink-500 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-brand-300 text-brand-950">
            <LockKeyhole className="size-4" aria-hidden="true" />
          </span>
          <span className="font-semibold text-white">VPN Insight</span>
        </div>
        <p>
          Interactive VPN Comparison and Recommendation System for educational
          demonstrations.
        </p>
      </div>
    </footer>
  );
}
