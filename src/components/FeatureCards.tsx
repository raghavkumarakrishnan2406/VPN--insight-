import type { LucideIcon } from "lucide-react";

export type FeatureCard = {
  icon: LucideIcon;
  title: string;
  copy: string;
};

type FeatureCardsProps = {
  items: FeatureCard[];
};

export function FeatureCards({ items }: FeatureCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="glass-card rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-300/40"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-brand-300/12 text-brand-300">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 leading-7 text-ink-300">{item.copy}</p>
          </article>
        );
      })}
    </div>
  );
}
