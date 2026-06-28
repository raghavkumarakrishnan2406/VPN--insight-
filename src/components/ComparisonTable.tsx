import { protocols } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function ProtocolComparison() {
  return (
    <section id="protocols" className="bg-white/[0.025] py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Protocol comparison"
          title="Compare VPN protocols by security, speed, stability, and deployment fit."
          copy="The fastest protocol is not automatically the safest choice. This table helps students and teams evaluate tradeoffs before committing to a VPN design."
        />
        <div className="mt-12 overflow-hidden rounded-xl border border-white/10">
          <div className="overflow-x-auto">
            <table className="min-w-[920px] w-full border-collapse text-left">
              <caption className="sr-only">
                Comparison of OpenVPN, WireGuard, IKEv2/IPsec, L2TP/IPsec, SSTP, and PPTP
              </caption>
              <thead className="bg-brand-700/60 text-sm uppercase tracking-[0.16em] text-brand-300">
                <tr>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Protocol
                  </th>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Security
                  </th>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Speed
                  </th>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Stability
                  </th>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Best for
                  </th>
                  <th className="px-5 py-4 font-semibold" scope="col">
                    Caution
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-brand-950/56">
                {protocols.map((protocol) => (
                  <tr key={protocol.name} className="transition hover:bg-white/[0.045]">
                    <th className="px-5 py-5 text-base font-semibold text-white" scope="row">
                      {protocol.name}
                    </th>
                    <td className="px-5 py-5 text-ink-300">{protocol.security}</td>
                    <td className="px-5 py-5 text-ink-300">{protocol.speed}</td>
                    <td className="px-5 py-5 text-ink-300">{protocol.stability}</td>
                    <td className="px-5 py-5 text-ink-300">{protocol.bestFor}</td>
                    <td className="px-5 py-5 text-ink-300">{protocol.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
