import { testimonials } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Built for students, presenters, and early IT professionals."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="glass-card rounded-xl p-6">
              <blockquote className="leading-8 text-ink-300">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-brand-300">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
