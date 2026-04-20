"use client";

import { motion } from "framer-motion";

function PaymentCard() {
  return (
    <div className="relative w-[340px] h-[210px] rounded-[22px] overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] card-glow">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 140% at 100% 0%, #3a3a45 0%, #1a1a1e 40%, #0b0b0d 80%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-overlay opacity-60"
        style={{
          background:
            "linear-gradient(135deg, rgba(232,255,139,0.3) 0%, transparent 40%, rgba(139,123,255,0.2) 100%)",
        }}
      />
      <div className="relative h-full p-5 flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="label text-[9px] tracking-[0.22em]">banx · agent card</span>
            <span className="text-cream/90 text-[13px] font-mono">scout-03</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-8 h-5 rounded-[3px] bg-gradient-to-br from-amber to-[#c48218]" />
            <span className="w-5 h-5 rounded-full bg-rose/80 -ml-3" />
            <span className="w-5 h-5 rounded-full bg-lime -ml-2.5" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="font-mono text-[15px] text-cream/95 tracking-[0.18em]">
            4024 · 0088 · ···· · 2817
          </div>
          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              <span className="label text-[9px]">balance</span>
              <span className="text-cream text-[17px] font-medium">$2,480.00 <span className="text-cream-mute text-[11px] font-normal">USDC</span></span>
            </div>
            <div className="flex flex-col items-end">
              <span className="label text-[9px]">policy</span>
              <span className="text-lime text-[11px] font-mono">ok · within limits</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApprovalChip() {
  return (
    <div className="glass rounded-2xl p-3 pr-5 flex items-center gap-3 min-w-[280px]">
      <div className="w-9 h-9 rounded-full bg-ink-3 grid place-items-center ring-pulse">
        <span className="w-2 h-2 rounded-full bg-lime" />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="label text-[9px]">approval request · 0:14</span>
        <span className="text-[13px] text-cream">scout-03 wants <span className="text-lime">$182.00</span> at Vercel</span>
      </div>
    </div>
  );
}

function TxRow({
  merchant,
  agent,
  amount,
  status,
  icon,
}: {
  merchant: string;
  agent: string;
  amount: string;
  status: "approved" | "queued" | "blocked";
  icon: string;
}) {
  const statusColor =
    status === "approved" ? "text-lime" : status === "queued" ? "text-amber" : "text-rose";
  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="w-9 h-9 rounded-full bg-ink-3 hairline border grid place-items-center text-sm">
        {icon}
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-[13px] text-cream truncate">{merchant}</span>
        <span className="label text-[9px] tracking-[0.18em]">{agent}</span>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-[13px] text-cream font-mono">{amount}</span>
        <span className={`label text-[9px] tracking-[0.18em] ${statusColor}`}>{status}</span>
      </div>
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="relative w-[300px] h-[610px] rounded-[44px] p-2 bg-gradient-to-b from-ink-4 to-ink-2 shadow-[0_60px_140px_-30px_rgba(0,0,0,0.9)]">
      <div className="absolute inset-0 rounded-[44px] border border-white/5" />
      <div className="relative w-full h-full rounded-[36px] overflow-hidden bg-ink">
        {/* status bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-mono text-cream-dim">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <span>●●●●</span>
            <span>5G</span>
            <span className="w-5 h-2 rounded-sm border border-cream-dim/40 relative">
              <span className="absolute left-0 top-0 bottom-0 w-[80%] bg-cream-dim/80 rounded-[1px]" />
            </span>
          </div>
        </div>
        {/* header */}
        <div className="px-6 pt-2 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-lime to-amber" />
            <div className="flex flex-col">
              <span className="label text-[9px]">personal</span>
              <span className="text-[12px] text-cream">mohnish</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="chip text-[9px] py-1 px-2">4 agents</span>
          </div>
        </div>
        {/* balance */}
        <div className="px-6">
          <span className="label text-[10px]">total balance</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="display text-[44px] text-cream">$18,426</span>
            <span className="text-cream-mute text-[18px]">.50</span>
          </div>
          <span className="label text-[9px] mt-1 block">USDC · available</span>
        </div>
        {/* actions */}
        <div className="px-6 mt-5 grid grid-cols-4 gap-2">
          {["add", "move", "policy", "freeze"].map((a, i) => (
            <div key={a} className="flex flex-col items-center gap-1.5">
              <div className={`w-12 h-12 rounded-2xl grid place-items-center ${
                i === 3 ? "bg-rose/15 text-rose" : "bg-ink-3 text-cream"
              } hairline border`}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  {i === 0 && <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
                  {i === 1 && <path d="M3 6h8m0 0L8 3m3 3L8 9M13 10H5m0 0l3-3m-3 3l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
                  {i === 2 && <path d="M4 3h8v10l-4-2-4 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>}
                  {i === 3 && <rect x="4" y="7" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>}
                </svg>
              </div>
              <span className="text-[10px] text-cream-dim">{a}</span>
            </div>
          ))}
        </div>
        {/* agents */}
        <div className="px-6 mt-6">
          <div className="flex items-center justify-between">
            <span className="label text-[10px]">agents</span>
            <span className="label text-[10px] text-lime">all active</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {[
              { n: "scout-03", r: "$2,480", s: "research", c: "bg-lime" },
              { n: "buyer-01", r: "$840", s: "purchases", c: "bg-amber" },
              { n: "ops-02", r: "$5,200", s: "infra", c: "bg-violet" },
            ].map((a) => (
              <div key={a.n} className="flex items-center gap-3 p-2.5 rounded-xl bg-ink-2 hairline border">
                <div className={`w-7 h-7 rounded-full ${a.c}`} />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-[12px] text-cream">{a.n}</span>
                  <span className="text-[10px] text-cream-mute">{a.s}</span>
                </div>
                <span className="font-mono text-[12px] text-cream">{a.r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-10 lg:pt-16">
      <div className="noise-overlay" />
      <div
        className="absolute -top-40 -right-20 w-[720px] h-[720px] rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #e8ff8b 0%, transparent 60%)" }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[640px] h-[640px] rounded-full opacity-[0.05] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b7bff 0%, transparent 60%)" }}
      />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* top strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="chip">
            <span className="chip-dot" />
            v1 · private preview
          </span>
          <span className="label hidden sm:inline">backed by operators from stripe, revolut, anthropic</span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          {/* left: headline */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="display text-[64px] sm:text-[84px] lg:text-[104px] text-cream"
            >
              banking for<br />
              humans{" "}
              <span className="font-serif-italic text-lime align-baseline">
                &amp; ai agents.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 max-w-[560px] text-[17px] leading-[1.5] text-cream-dim"
            >
              one stablecoin account. a sub-account for every agent. rules you write,
              spending you approve, and a kill switch that works in under a second.
              it should feel like checking your amex dashboard — except every card
              belongs to an ai agent instead of an employee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#access" className="btn-primary">
                request access
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#docs" className="btn-ghost">
                read the docs
              </a>
              <div className="hidden md:flex items-center gap-2 ml-3 label">
                <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                soc 2 · kyc · aml in v1
              </div>
            </motion.div>

            {/* inline stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-16 grid grid-cols-3 gap-8 max-w-[520px] border-t hairline pt-8"
            >
              {[
                { k: "48ms", v: "p95 policy check" },
                { k: "<1s", v: "kill switch" },
                { k: "24/7", v: "settlement" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="display text-[28px] text-cream">{s.k}</div>
                  <div className="label mt-1">{s.v}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* right: card + phone */}
          <div className="relative h-[640px] hidden lg:block">
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -10 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute top-14 -left-6 float-y"
            >
              <PaymentCard />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute right-0 top-0"
            >
              <PhonePreview />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="absolute -left-4 bottom-10"
            >
              <ApprovalChip />
            </motion.div>
          </div>
        </div>

        {/* mental model strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28 border-y hairline py-10"
        >
          <div className="grid md:grid-cols-3 gap-y-6 md:gap-6">
            {[
              { k: "humans", v: "are the parents." },
              { k: "agents", v: "are the teens." },
              { k: "banx", v: "is the house rules." },
            ].map((row, i) => (
              <div key={row.k} className={`flex items-baseline gap-4 ${i !== 0 ? "md:border-l hairline md:pl-6" : ""}`}>
                <span className="label">0{i + 1}</span>
                <div>
                  <div className="text-cream display text-[32px]">
                    {row.k}
                  </div>
                  <div className="font-serif-italic text-cream-dim text-[22px] leading-tight">
                    {row.v}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { TxRow };
