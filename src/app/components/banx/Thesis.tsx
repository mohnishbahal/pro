"use client";

import { motion } from "framer-motion";

const BAD_OPTIONS = [
  {
    n: "01",
    title: "share a personal card",
    body: "hand an agent your amex and hope for the best. no scope, no audit, no off-switch that actually works.",
    vibe: "reckless",
  },
  {
    n: "02",
    title: "approve every click",
    body: "stay in the loop by killing the loop. the agent stops being useful the moment every action needs a tap.",
    vibe: "slow",
  },
  {
    n: "03",
    title: "stitch together crypto tools",
    body: "seed phrases, gas, rpc keys, multi-sig. fine for a founder. unusable for a customer.",
    vibe: "complex",
  },
];

export default function Thesis() {
  return (
    <section id="product" className="relative py-32 border-t hairline">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* thesis */}
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
          <div>
            <span className="label">§ 02 · the thesis</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream">
              agents are moving<br />
              from{" "}
              <span className="font-serif-italic text-cream-dim">assistant</span>{" "}
              to{" "}
              <span className="text-lime">actor.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-6 text-[17px] leading-[1.65] text-cream-dim pt-4">
            <p>
              today they search, compare, draft, recommend, and execute software
              tasks. the next unlock is obvious. they will <span className="text-cream">buy things</span>,
              pay for tools, hire services, move money, and — increasingly —
              transact with other agents.
            </p>
            <p>
              payment rails built for humans won&apos;t work cleanly for agents. the
              winner is the platform that makes agent payments{" "}
              <span className="text-cream">safe, governed, and legible</span>.
            </p>
            <p>
              before major marketplaces and banks support agent payments natively,
              banx is the control layer that makes agent commerce workable today.
            </p>
          </div>
        </div>

        {/* divider */}
        <div className="my-28 flex items-center gap-6">
          <span className="label whitespace-nowrap">§ 03 · the problem</span>
          <div className="flex-1 rule-lime" />
        </div>

        {/* problem */}
        <div>
          <h3 className="display text-[40px] sm:text-[52px] text-cream max-w-[880px]">
            current infra gives you three{" "}
            <span className="font-serif-italic text-rose">bad</span> options.
          </h3>

          <div className="mt-16 grid md:grid-cols-3 gap-4">
            {BAD_OPTIONS.map((opt, i) => (
              <motion.div
                key={opt.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative p-7 bg-ink-2 hairline border rounded-[22px] min-h-[280px] flex flex-col"
              >
                <div className="flex items-start justify-between mb-10">
                  <span className="label">{opt.n}</span>
                  <span className="chip text-rose border-rose/30">{opt.vibe}</span>
                </div>
                <h4 className="text-cream text-[22px] leading-tight font-medium">
                  {opt.title}
                </h4>
                <p className="mt-4 text-cream-dim text-[15px] leading-[1.55]">
                  {opt.body}
                </p>
                <div
                  className="absolute inset-x-7 bottom-5 h-px"
                  style={{ background: "linear-gradient(90deg, rgba(255,77,137,0.4), transparent)" }}
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-14 max-w-[780px]">
            <div className="flex gap-4">
              <span className="text-lime text-[44px] leading-none font-serif-italic">→</span>
              <p className="text-[22px] sm:text-[26px] leading-[1.35] text-cream">
                what users actually want is{" "}
                <span className="font-serif-italic text-lime">controlled autonomy</span>{" "}
                — let the agent act, keep the human in charge, make every decision visible, make risky actions easy to stop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
