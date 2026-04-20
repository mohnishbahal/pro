"use client";

import { motion } from "framer-motion";

const V1_SHIPS = [
  "custodial stablecoin account with one user balance",
  "funding in + governed money movement out",
  "agent sub-accounts with configurable controls",
  "card-based spending where partners are ready",
  "approval flows, alerts, anomaly flags, kill switch",
  "activity history + support-ready audit trails",
  "mobile-first human experience (ios · android)",
  "api + sdk experience for agents and developers",
  "internal ops tooling: review · support · reconciliation",
  "strobenet payment touch-points (pay with banx)",
];

const NOT_BANX = [
  "a generic crypto wallet",
  "a trading app",
  "an agent builder",
  "a loose set of payment integrations",
  "a system that lets agents move money without human-defined boundaries",
];

export default function V1() {
  return (
    <section id="api" className="relative py-32 border-t hairline bg-ink-2">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* v1 */}
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
          <div>
            <span className="label">§ 12 · what ships in v1</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream">
              not{" "}
              <span className="font-serif-italic text-cream-dim">everything.</span>
              <br />
              the smallest complete product that proves the wedge.
            </h2>
            <div className="mt-10 p-6 rounded-[22px] bg-cream text-ink">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/60">
                the v1 promise
              </span>
              <div className="display mt-3 text-[30px] leading-tight">
                a user can safely let an agent transact with real money —{" "}
                <span className="font-serif-italic">and still feel in control.</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-2">
            {V1_SHIPS.map((l, i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.04 + Math.floor(i / 2) * 0.04 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-ink hairline border"
              >
                <span className="mt-1 w-4 h-4 rounded-full bg-lime/15 grid place-items-center flex-none">
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                    <path d="M1.5 4.5l2 2 4-4.5" stroke="#e8ff8b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="text-[14px] text-cream leading-[1.45]">{l}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* not banx */}
        <div className="mt-32 pt-16 border-t hairline">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <div>
              <span className="label">§ 13 · what banx is not</span>
              <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream">
                focus is the{" "}
                <span className="font-serif-italic text-rose">strategy.</span>
              </h2>
            </div>
            <span className="chip text-rose border-rose/30">subtract to win</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-2">
            {NOT_BANX.map((n, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative p-6 rounded-[18px] bg-ink hairline border min-h-[160px]"
              >
                <span className="label">no. {String(i + 1).padStart(2, "0")}</span>
                <div className="mt-4 text-cream text-[14px] leading-[1.5] line-through decoration-rose/70 decoration-[1.5px]">
                  {n}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
