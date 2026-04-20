"use client";

import { motion } from "framer-motion";

const CONTROLS = [
  { k: "limits", v: "per-tx · daily · weekly · monthly" },
  { k: "whitelists", v: "merchants · categories · destinations" },
  { k: "beneficiaries", v: "first-time payees require step-up" },
  { k: "thresholds", v: "larger payments need approval" },
  { k: "time", v: "expiry rules · business hours only" },
  { k: "velocity", v: "anomaly + frequency detection" },
  { k: "kill switch", v: "instant freeze · any agent · any account" },
];

const STABLECOIN_PILLARS = [
  { k: "programmable", v: "rules and workflows can sit around the money." },
  { k: "always-on", v: "24/7. no banking hours, no batch windows." },
  { k: "global by default", v: "built for internet-native commerce." },
  { k: "api-native", v: "easier for machine-to-machine transacting." },
  { k: "efficient at any size", v: "normal tickets or micro-payments." },
];

export default function Control() {
  return (
    <section className="relative py-32 border-t hairline bg-ink-2">
      <div className="absolute inset-0 grid-floor opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* control model */}
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-16 items-start">
          <div>
            <span className="label">§ 07 · the control model</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream">
              governed{" "}
              <span className="font-serif-italic text-lime">autonomy.</span>
            </h2>
            <p className="mt-6 text-cream-dim text-[16px] leading-[1.55] max-w-[480px]">
              banx is not trying to build fully autonomous finance. it is building autonomy
              with a clear set of rails the human picks, and a kill switch that works the
              moment they have second thoughts.
            </p>
            <div className="mt-10 p-6 rounded-[22px] bg-ink hairline border">
              <span className="label">analogy</span>
              <div className="mt-3 flex items-baseline gap-3 flex-wrap">
                <span className="display text-[28px] text-cream">parents</span>
                <span className="text-cream-mute">+</span>
                <span className="display text-[28px] text-cream">teens</span>
                <span className="text-cream-mute">+</span>
                <span className="display text-[28px] text-lime">house rules</span>
              </div>
              <p className="mt-4 text-cream-dim text-[14px] leading-[1.55]">
                teenagers drive, but you set the curfew, the credit limit, and the list of
                places they&apos;re allowed to stop.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CONTROLS.map((c, i) => (
              <motion.div
                key={c.k}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                className={`p-5 rounded-[18px] bg-ink hairline border ${i === 6 ? "sm:col-span-2 ring-1 ring-rose/30" : ""}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${i === 6 ? "bg-rose" : "bg-lime"}`} />
                  <span className="text-cream text-[14px]">{c.k}</span>
                </div>
                <div className="label text-[10px] tracking-[0.15em] text-cream-dim">
                  {c.v}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* stablecoins */}
        <div className="mt-32 pt-16 border-t hairline">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <span className="label">§ 08 · why stablecoins win</span>
              <h2 className="display mt-5 text-[40px] sm:text-[52px] text-cream max-w-[780px]">
                rails designed for{" "}
                <span className="font-serif-italic text-cream-dim">software</span>,
                not for branch banking.
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {STABLECOIN_PILLARS.map((p, i) => (
              <motion.div
                key={p.k}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="p-6 rounded-[22px] bg-ink hairline border min-h-[200px] flex flex-col justify-between"
              >
                <span className="label">0{i + 1}</span>
                <div>
                  <div className="text-cream text-[20px] font-medium leading-tight">{p.k}</div>
                  <div className="text-cream-dim text-[13px] leading-[1.5] mt-2">{p.v}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
