"use client";

import { motion } from "framer-motion";

function Node({
  title,
  sub,
  tone = "default",
}: {
  title: string;
  sub?: string;
  tone?: "default" | "dark" | "accent";
}) {
  const base =
    tone === "accent"
      ? "bg-cream text-ink"
      : tone === "dark"
      ? "bg-ink-3 text-cream"
      : "bg-ink-2 text-cream";
  return (
    <div className={`${base} hairline border rounded-2xl px-5 py-4 min-w-[180px]`}>
      <div className="text-[14px] font-medium leading-tight">{title}</div>
      {sub && (
        <div
          className={`mt-1 label text-[10px] ${
            tone === "accent" ? "text-ink/60" : "text-cream-mute"
          }`}
        >
          {sub}
        </div>
      )}
    </div>
  );
}

function ArrowDown() {
  return (
    <div className="flex justify-center py-2">
      <svg width="14" height="26" viewBox="0 0 14 26" fill="none">
        <path
          d="M7 0v22m0 0l-5-5m5 5l5-5"
          stroke="rgba(239,235,224,0.25)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Architecture() {
  return (
    <section id="docs" className="relative py-32 border-t hairline">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start mb-14">
          <div>
            <span className="label">§ 10 · very high-level design</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream">
              banx owns the{" "}
              <span className="font-serif-italic text-lime">truth.</span>
            </h2>
          </div>
          <div className="text-cream-dim text-[16px] leading-[1.65] pt-4 space-y-4">
            <p>
              clients never talk directly to providers. providers never define banx product logic.
              banx owns the state that actually matters: <span className="text-cream">ledger, policy, workflow, audit, and reconciliation</span>.
            </p>
            <p>
              visible balances are fast projections from the journal, not the journal itself.
              refunds, disputes, and chargebacks resolve against banx records — not against a provider&apos;s opinion.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[28px] bg-ink-2 hairline border p-8 lg:p-12 overflow-hidden"
        >
          <div className="absolute inset-0 grid-floor opacity-40 pointer-events-none" />

          <div className="relative grid gap-8">
            {/* top row — clients */}
            <div>
              <div className="label mb-4">user-facing layers</div>
              <div className="grid md:grid-cols-3 gap-3">
                <Node title="human app" sub="mobile-first" />
                <Node title="agent layer" sub="api · sdk · cli" />
                <Node title="ops layer" sub="internal review" />
              </div>
            </div>

            <ArrowDown />

            {/* middle — banx */}
            <div>
              <div className="label mb-4 text-lime">banx control plane</div>
              <div className="grid md:grid-cols-5 gap-3">
                <Node title="apis" sub="operator · agent · partner" tone="dark" />
                <Node title="policy engine" sub="limits · approvals · freeze" tone="accent" />
                <Node title="workflow engine" sub="durable · replay-safe" tone="dark" />
                <Node title="ledger" sub="source of truth" tone="accent" />
                <Node title="audit + notify" sub="activity · alerts" tone="dark" />
              </div>
            </div>

            <ArrowDown />

            {/* bottom — providers */}
            <div>
              <div className="label mb-4">provider adapters</div>
              <div className="grid md:grid-cols-4 gap-3">
                <Node title="custody" sub="stablecoin wallets" />
                <Node title="card issuer" sub="scheme · 3ds · acs" />
                <Node title="kyc / aml" sub="identity · sanctions" />
                <Node title="on/off-ramp" sub="fiat · payout rails" />
              </div>
            </div>
          </div>

          <div className="relative mt-10 pt-8 border-t hairline grid md:grid-cols-3 gap-6 text-[13px]">
            <div>
              <span className="label">principle 01</span>
              <div className="mt-2 text-cream">clients never talk to providers directly.</div>
            </div>
            <div>
              <span className="label">principle 02</span>
              <div className="mt-2 text-cream">providers never define banx product logic.</div>
            </div>
            <div>
              <span className="label">principle 03</span>
              <div className="mt-2 text-cream">banx owns ledger, policy, workflow, audit, and reconciliation.</div>
            </div>
          </div>
        </motion.div>

        {/* hard questions */}
        <div className="mt-20 grid lg:grid-cols-[1fr_1.2fr] gap-14">
          <div>
            <span className="label">§ 11 · why it&apos;s built this way</span>
            <h3 className="display mt-5 text-[32px] text-cream leading-tight">
              trust comes from being able to answer{" "}
              <span className="font-serif-italic text-lime">hard questions.</span>
            </h3>
          </div>
          <div className="space-y-3">
            {[
              "why was this payment approved?",
              "why was that one blocked?",
              "where is the money right now?",
              "what changed after a refund or dispute?",
            ].map((q) => (
              <div key={q} className="flex items-center gap-4 p-5 rounded-2xl bg-ink-2 hairline border">
                <span className="text-lime text-[22px] font-serif-italic leading-none">?</span>
                <span className="text-cream text-[16px]">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
