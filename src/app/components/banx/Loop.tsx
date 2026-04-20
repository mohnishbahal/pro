"use client";

import { motion } from "framer-motion";

const STEPS = [
  { n: "01", k: "fund", v: "a human funds the banx account." },
  { n: "02", k: "create", v: "a sub-account is created for each agent." },
  { n: "03", k: "govern", v: "budgets, limits, and rules are set." },
  { n: "04", k: "request", v: "the agent asks banx to spend." },
  { n: "05", k: "evaluate", v: "policy engine checks the intent." },
  { n: "06", k: "resolve", v: "approve, decline, or ask the human." },
  { n: "07", k: "explain", v: "every action is logged in real time." },
];

export default function Loop() {
  return (
    <section className="relative py-32 border-t hairline bg-ink-2">
      <div className="absolute inset-0 grid-floor opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-16">
          <div>
            <span className="label">§ 04 · the banx loop</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream max-w-[780px]">
              give agents enough{" "}
              <span className="font-serif-italic text-lime">autonomy</span>{" "}
              to be useful — never enough to be scary.
            </h2>
          </div>
          <span className="chip">7 steps · one loop · always visible</span>
        </div>

        <div className="relative">
          {/* dotted path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block"
            viewBox="0 0 1200 540"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="lp" x1="0" x2="1">
                <stop offset="0" stopColor="#e8ff8b" stopOpacity="0.6" />
                <stop offset="1" stopColor="#e8ff8b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M60,80 C260,80 260,260 460,260 C660,260 660,80 860,80 C1060,80 1060,460 60,460 C-140,460 260,460 460,460"
              stroke="url(#lp)"
              strokeWidth="1.5"
              strokeDasharray="2 8"
              fill="none"
            />
          </svg>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`relative p-6 bg-ink hairline border rounded-[22px] ${
                  i === 4 ? "ring-1 ring-lime/40" : ""
                } ${i === 3 ? "lg:translate-y-6" : ""} ${i === 6 ? "lg:translate-y-10" : ""}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="label">{s.n}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      i === 4 ? "bg-lime" : i === 5 ? "bg-amber" : "bg-cream-mute/40"
                    }`}
                  />
                </div>
                <div className="display text-[26px] text-cream">{s.k}</div>
                <p className="mt-2 text-[14px] text-cream-dim leading-[1.5]">{s.v}</p>
              </motion.div>
            ))}
            {/* the loop closes */}
            <div className="hidden lg:flex p-6 bg-transparent border border-dashed hairline-strong rounded-[22px] flex-col justify-between translate-y-14">
              <span className="label text-lime">loop closes</span>
              <div className="font-serif-italic text-cream text-[22px] leading-tight">
                the human sees everything, and the agent keeps running.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
