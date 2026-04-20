"use client";

import { motion } from "framer-motion";
import { useState } from "react";

function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="access" className="relative py-32 border-t hairline overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-[0.06] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #e8ff8b, transparent 60%)" }}
      />
      <div className="noise-overlay" />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="label">§ 14 · the ask</span>
          <h2 className="display mt-6 text-[56px] sm:text-[88px] lg:text-[112px] text-cream leading-[0.95]">
            give your agents a{" "}
            <span className="font-serif-italic text-lime">wallet,</span><br />
            not a keychain.
          </h2>
          <p className="mt-8 max-w-[620px] mx-auto text-cream-dim text-[17px] leading-[1.55]">
            banx is onboarding the first cohort of operators running ai agents that
            actually spend. request access and we&apos;ll get in touch.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setSubmitted(true);
            }}
            className="mt-12 max-w-[560px] mx-auto flex flex-col sm:flex-row items-center gap-2 p-2 bg-ink-2 hairline border rounded-full"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="flex-1 w-full bg-transparent px-5 py-3 text-[15px] text-cream placeholder:text-cream-mute outline-none"
            />
            <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
              {submitted ? "on the list ✓" : "request access"}
            </button>
          </form>

          <div className="mt-10 flex items-center justify-center gap-8 flex-wrap label">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lime" />
              v1 in private preview
            </span>
            <span>kyc · aml · soc 2</span>
            <span>stablecoin custody · mpc</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BanxWordmark() {
  return (
    <div className="relative w-full overflow-hidden select-none pt-20 pb-10">
      <div
        className="display text-center leading-none text-[22vw] tracking-[-0.06em] font-serif-italic"
        style={{ color: "rgba(239, 235, 224, 0.08)" }}
      >
        banx
      </div>
    </div>
  );
}

function Footer() {
  const cols = [
    {
      t: "product",
      l: ["human app", "agent api", "policy engine", "ledger", "ops tooling"],
    },
    {
      t: "company",
      l: ["manifesto", "team", "careers", "press", "contact"],
    },
    {
      t: "developers",
      l: ["docs", "quickstart", "sdk", "webhooks", "status"],
    },
    {
      t: "legal",
      l: ["privacy", "terms", "kyc disclosure", "risk", "licensing"],
    },
  ];

  return (
    <footer className="relative border-t hairline bg-ink">
      <BanxWordmark />
      <div className="rule-lime" />
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-16 pb-10">
        <div className="grid md:grid-cols-[1.2fr_3fr] gap-12">
          <div>
            <div className="display text-[28px] text-cream">banx</div>
            <p className="mt-4 text-cream-dim text-[14px] leading-[1.55] max-w-[280px]">
              banking for humans and ai agents. built for the moment agents stop
              recommending and start transacting.
            </p>
            <div className="mt-6 flex items-center gap-2 label">
              <span className="w-2 h-2 rounded-full bg-lime" />
              all systems operational
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.t}>
                <div className="label mb-4">{c.t}</div>
                <ul className="space-y-2.5">
                  {c.l.map((l) => (
                    <li key={l}>
                      <a
                        href={`#${l.replace(/\s/g, "-")}`}
                        className="text-cream-dim text-[13px] hover:text-lime transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 pt-6 border-t hairline flex items-center justify-between flex-wrap gap-4 label">
          <span>© 2026 banx labs · new york · singapore</span>
          <span>stablecoin services via regulated partners. not a bank.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Finale() {
  return (
    <>
      <CTA />
      <Footer />
    </>
  );
}
