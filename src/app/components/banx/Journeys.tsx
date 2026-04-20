"use client";

import { motion } from "framer-motion";

type Journey = {
  n: string;
  tag: string;
  title: string;
  moment: string;
  steps: string[];
  accent: "lime" | "rose" | "amber" | "violet" | "teal";
};

const JOURNEYS: Journey[] = [
  {
    n: "01",
    tag: "onboarding",
    title: "human sets up banx and connects the first agent.",
    moment: "my agent can now spend safely inside limits i understand.",
    steps: ["sign up", "kyc", "fund account", "connect agent", "set policy", "agent active"],
    accent: "lime",
  },
  {
    n: "02",
    tag: "everyday",
    title: "the agent makes an everyday purchase.",
    moment: "the human sees the receipt before the agent does.",
    steps: ["agent requests", "policy check", "within limits", "approve + execute", "log + notify"],
    accent: "teal",
  },
  {
    n: "03",
    tag: "boundary",
    title: "the agent hits a boundary.",
    moment: "banx never guesses — decline, queue, or step-up.",
    steps: ["agent requests", "policy check", "decline · or ·", "queue · or ·", "step-up human"],
    accent: "amber",
  },
  {
    n: "04",
    tag: "kill switch",
    title: "the human stops the agent.",
    moment: "one tap. uncommitted spend goes quiet.",
    steps: ["alert fires", "open agent detail", "tap freeze", "spend blocked", "review + retune"],
    accent: "rose",
  },
  {
    n: "05",
    tag: "commerce",
    title: "banx + strobenet: pay with banx.",
    moment: "strobenet owns discovery. banx owns payments.",
    steps: ["discover agent", "pay with banx", "policy check", "escrow or pay", "state stays in banx"],
    accent: "violet",
  },
];

const accentMap: Record<Journey["accent"], string> = {
  lime: "text-lime",
  rose: "text-rose",
  amber: "text-amber",
  violet: "text-violet",
  teal: "text-teal",
};

const accentBorder: Record<Journey["accent"], string> = {
  lime: "ring-lime/30",
  rose: "ring-rose/30",
  amber: "ring-amber/30",
  violet: "ring-violet/30",
  teal: "ring-teal/30",
};

const accentDot: Record<Journey["accent"], string> = {
  lime: "bg-lime",
  rose: "bg-rose",
  amber: "bg-amber",
  violet: "bg-violet",
  teal: "bg-teal",
};

export default function Journeys() {
  return (
    <section id="journeys" className="relative py-32 border-t hairline">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="label">§ 09 · core journeys</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream max-w-[820px]">
              five moments where banx is the{" "}
              <span className="font-serif-italic text-lime">adult in the room.</span>
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {JOURNEYS.map((j, i) => (
            <motion.div
              key={j.n}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative rounded-[22px] bg-ink-2 hairline border p-8 hover:bg-ink-3 transition-colors`}
            >
              <div className="grid lg:grid-cols-[200px_1fr_1.1fr] gap-8 items-start">
                <div>
                  <span className="label">{j.n}</span>
                  <div className={`mt-2 ${accentMap[j.accent]} label text-[10px]`}>{j.tag}</div>
                </div>
                <div>
                  <h3 className="display text-[28px] text-cream leading-tight">
                    {j.title}
                  </h3>
                  <p className="mt-4 font-serif-italic text-cream-dim text-[18px] leading-snug">
                    &quot;{j.moment}&quot;
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 items-start lg:justify-end">
                  {j.steps.map((s, idx) => (
                    <div key={s + idx} className="flex items-center gap-1.5">
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink hairline border text-[11px] text-cream-dim`}>
                        <span className={`w-1 h-1 rounded-full ${accentDot[j.accent]}`} />
                        {s}
                      </span>
                      {idx < j.steps.length - 1 && (
                        <span className="text-cream-mute text-[11px]">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className={`absolute inset-0 rounded-[22px] pointer-events-none opacity-0 group-hover:opacity-100 ring-1 ${accentBorder[j.accent]} transition-opacity`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
