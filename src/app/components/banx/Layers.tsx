"use client";

import { motion } from "framer-motion";

export default function Layers() {
  return (
    <section id="agents" className="relative py-32 border-t hairline">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mb-16">
          <span className="label">§ 05 · three layers, one truth</span>
          <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream max-w-[880px]">
            the human layer talks. the agent layer asks.<br />
            <span className="font-serif-italic text-cream-dim">banx decides.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* human layer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-[22px] bg-ink-2 hairline border min-h-[460px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="label">human layer</span>
              <span className="chip">mobile-first</span>
            </div>
            <h3 className="display text-[32px] text-cream">the banx app.</h3>
            <p className="mt-3 text-cream-dim text-[15px] leading-[1.55]">
              simple, safe, legible. no crypto jargon. one balance. clear agent-by-agent control.
            </p>
            <ul className="mt-8 space-y-3 text-[14px]">
              {[
                "fund the account",
                "create agent sub-accounts",
                "set budgets + rules",
                "approve exceptions",
                "freeze instantly",
              ].map((l) => (
                <li key={l} className="flex items-center gap-3 text-cream-dim">
                  <span className="w-1 h-1 rounded-full bg-cream-mute" />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8 border-t hairline">
              <div className="font-serif-italic text-cream text-[20px] leading-tight">
                &quot;my agent can spend safely inside limits i understand.&quot;
              </div>
            </div>
          </motion.div>

          {/* banx layer — featured */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative p-8 rounded-[22px] bg-cream text-ink min-h-[460px] flex flex-col card-glow overflow-hidden"
          >
            <div
              className="absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full opacity-20 blur-3xl"
              style={{ background: "radial-gradient(circle, #e8ff8b, transparent 60%)" }}
            />
            <div className="relative flex items-center justify-between mb-8">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/60">
                banx layer
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink text-cream text-[11px] font-mono tracking-[0.14em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                control plane
              </span>
            </div>
            <h3 className="display text-[32px]">the middle, doing the work.</h3>
            <p className="mt-3 text-ink/70 text-[15px] leading-[1.55]">
              policy engine, workflow, ledger, audit. the part nobody sees until a decision has to be explained.
            </p>
            <ul className="mt-8 space-y-3 text-[14px]">
              {[
                "evaluate policy in milliseconds",
                "orchestrate durable approvals",
                "issue scoped credentials",
                "write the ledger",
                "reconcile every provider",
                "produce the audit trail",
              ].map((l) => (
                <li key={l} className="flex items-center gap-3 text-ink/80">
                  <span className="w-4 h-4 rounded-full bg-ink grid place-items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8 border-t border-ink/15 relative">
              <div className="font-serif-italic text-ink text-[20px] leading-tight">
                &quot;banx is the source of truth, not a thin wrapper on a provider.&quot;
              </div>
            </div>
          </motion.div>

          {/* agent layer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-[22px] bg-ink-2 hairline border min-h-[460px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="label">agent layer</span>
              <span className="chip">api · sdk · cli</span>
            </div>
            <h3 className="display text-[32px] text-cream">developer-first.</h3>
            <p className="mt-3 text-cream-dim text-[15px] leading-[1.55]">
              deterministic and clear. clear permissions, clear outcomes, clear reasons when blocked.
            </p>
            <div className="mt-6 rounded-xl bg-ink hairline border p-4 font-mono text-[12px] leading-[1.65] text-cream-dim">
              <div>
                <span className="text-violet">POST</span>{" "}
                <span className="text-cream">/v1/spend</span>
              </div>
              <div className="mt-2 text-cream-mute">{"{"}</div>
              <div>  <span className="text-amber">&quot;amount&quot;</span>: <span className="text-lime">182.00</span>,</div>
              <div>  <span className="text-amber">&quot;merchant&quot;</span>: <span className="text-cream">&quot;vercel.com&quot;</span>,</div>
              <div>  <span className="text-amber">&quot;purpose&quot;</span>: <span className="text-cream">&quot;pro plan renewal&quot;</span></div>
              <div className="text-cream-mute">{"}"}</div>
              <div className="mt-3 text-cream-mute">→</div>
              <div><span className="text-lime">200 approved</span> · policy_ok · 34ms</div>
            </div>
            <div className="mt-auto pt-8 border-t hairline">
              <div className="font-serif-italic text-cream text-[20px] leading-tight">
                &quot;no guessing. no hidden failure. just outcomes.&quot;
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
