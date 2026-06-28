import { faqs } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  return (
    <section id="faq" className="bg-white/[0.025] py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Common VPN questions answered clearly."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-white/10 bg-brand-950/56 p-5 open:border-brand-300/35"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-white marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-brand-300 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 leading-7 text-ink-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
