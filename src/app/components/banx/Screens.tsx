"use client";

import { motion } from "framer-motion";

/* ---------- shared mini ui ---------- */

function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="group relative rounded-[28px] bg-ink-2 hairline border p-6 min-h-[520px] overflow-hidden transition-all duration-500 hover:border-lime/30">
      <div className="absolute -top-24 -right-24 w-[260px] h-[260px] rounded-full opacity-0 group-hover:opacity-[0.07] blur-3xl transition-opacity duration-700" style={{ background: "radial-gradient(circle, #e8ff8b, transparent 60%)" }} />
      <div className="flex items-center justify-between mb-6">
        <span className="label">{label}</span>
        <span className="w-8 h-1 rounded-full bg-cream/15" />
      </div>
      {children}
    </div>
  );
}

/* ---------- individual screens ---------- */

function ScreenHome() {
  return (
    <PhoneFrame label="01 · home">
      <div className="flex flex-col gap-5">
        <div>
          <span className="label text-[10px]">total balance</span>
          <div className="display text-[42px] text-cream mt-1">$18,426.50</div>
          <span className="label text-[10px]">USDC · 24/7 available</span>
        </div>

        <div className="flex gap-2 flex-wrap">
          {["add", "move", "convert", "policy"].map((a) => (
            <span key={a} className="chip">{a}</span>
          ))}
        </div>

        <div className="rounded-xl bg-ink hairline border p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="label">active agents · 4</span>
            <span className="text-lime label">all live</span>
          </div>
          <div className="space-y-2">
            {[
              { n: "scout-03", r: "$2,480", c: "bg-lime" },
              { n: "buyer-01", r: "$840", c: "bg-amber" },
              { n: "ops-02", r: "$5,200", c: "bg-violet" },
              { n: "infra-04", r: "$9,906.50", c: "bg-teal" },
            ].map((a) => (
              <div key={a.n} className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full ${a.c}`} />
                <span className="flex-1 text-[13px] text-cream">{a.n}</span>
                <span className="font-mono text-[12px] text-cream-dim">{a.r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ScreenFunding() {
  return (
    <PhoneFrame label="02 · funding">
      <div className="flex flex-col gap-5">
        <div>
          <span className="label">available</span>
          <div className="display text-[36px] text-cream mt-1">$12,426.50</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-cream-dim text-[12px]">+ $6,000 pending settle</span>
            <span className="w-1 h-1 rounded-full bg-cream-mute" />
            <span className="text-amber text-[12px]">clears 14:02</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "wire", v: "ach / swift" },
            { k: "card", v: "debit top-up" },
            { k: "crypto", v: "usdc · usdt" },
            { k: "payroll", v: "split direct deposit" },
          ].map((m) => (
            <div key={m.k} className="p-3 rounded-xl bg-ink hairline border">
              <span className="text-[13px] text-cream">{m.k}</span>
              <div className="label text-[9px] mt-1">{m.v}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-ink hairline border p-4">
          <div className="label mb-3">in-flight</div>
          <div className="space-y-2.5 text-[12px]">
            {[
              { l: "wire · chase ****8821", r: "+ $6,000.00", s: "clearing" },
              { l: "usdc · base → banx", r: "+ $1,200.00", s: "confirmed" },
              { l: "payroll split · gusto", r: "+ $2,000.00", s: "recurring" },
            ].map((r) => (
              <div key={r.l} className="flex justify-between items-center">
                <span className="text-cream-dim">{r.l}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-cream">{r.r}</span>
                  <span className="label text-[8px] text-lime">{r.s}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ScreenAgent() {
  return (
    <PhoneFrame label="03 · agent detail">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-lime to-amber" />
          <div>
            <div className="text-cream text-[15px]">scout-03</div>
            <div className="label text-[10px]">research · openai · since feb 14</div>
          </div>
          <span className="ml-auto chip text-lime border-lime/40">active</span>
        </div>
        <div className="rounded-xl bg-ink hairline border p-4">
          <div className="flex justify-between">
            <div>
              <span className="label">balance</span>
              <div className="display text-[26px] text-cream mt-1">$2,480.00</div>
            </div>
            <div className="text-right">
              <span className="label">this week</span>
              <div className="text-cream mt-1">$184 / $500</div>
              <div className="mt-1 w-24 h-1 rounded-full bg-ink-4 overflow-hidden">
                <div className="h-full w-[37%] bg-lime" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="label mb-2">rules in effect</div>
          <div className="flex flex-wrap gap-1.5">
            {["≤ $200/tx", "$500/week", "software · saas", "no new payees", "3ds required"].map((t) => (
              <span key={t} className="chip text-[10px] py-1 px-2">{t}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className="py-3 rounded-xl bg-ink hairline border text-cream text-[12px]">edit policy</button>
          <button className="py-3 rounded-xl bg-rose/15 text-rose text-[12px] border border-rose/30">
            freeze agent
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ScreenPolicy() {
  return (
    <PhoneFrame label="04 · policy editor">
      <div className="flex flex-col gap-4">
        <div className="label">scout-03 · rules</div>
        {[
          { k: "per-transaction", v: "$200.00", dot: "bg-lime" },
          { k: "daily limit", v: "$300.00", dot: "bg-lime" },
          { k: "weekly limit", v: "$500.00", dot: "bg-lime" },
          { k: "monthly limit", v: "$2,000.00", dot: "bg-lime" },
        ].map((r) => (
          <div key={r.k} className="flex items-center justify-between p-3 rounded-xl bg-ink hairline border">
            <div className="flex items-center gap-3">
              <span className={`w-1.5 h-1.5 rounded-full ${r.dot}`} />
              <span className="text-[13px] text-cream">{r.k}</span>
            </div>
            <span className="font-mono text-[13px] text-cream">{r.v}</span>
          </div>
        ))}
        <div className="p-3 rounded-xl bg-ink hairline border">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-cream">allowed categories</span>
            <span className="label text-[9px]">4 of 18</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {["software", "compute", "data apis", "ai tools"].map((c) => (
              <span key={c} className="chip text-[10px] py-1 px-2">{c}</span>
            ))}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-amber/10 border border-amber/30">
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l6 11H1L7 1z" stroke="#f5a623" strokeWidth="1.5" strokeLinejoin="round"/></svg>
            <span className="text-[12px] text-amber">new payees require human approval</span>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ScreenApproval() {
  return (
    <PhoneFrame label="05 · approval center">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="label">waiting on you</div>
            <div className="display text-[28px] text-cream mt-1">3 requests</div>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber/15 text-amber grid place-items-center ring-pulse">
            <span className="font-mono text-[13px]">0:28</span>
          </div>
        </div>

        <div className="rounded-xl bg-ink hairline border p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] text-cream">scout-03 · vercel</span>
            <span className="font-mono text-[14px] text-cream">$182.00</span>
          </div>
          <div className="flex items-center gap-2 label text-[10px]">
            <span>new amount · above $100 rule</span>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 py-2 rounded-lg bg-lime text-ink text-[12px] font-medium">approve</button>
            <button className="flex-1 py-2 rounded-lg bg-ink-3 text-cream text-[12px]">decline</button>
          </div>
        </div>

        <div className="rounded-xl bg-ink hairline border p-4 opacity-70">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-cream">buyer-01 · new payee</span>
            <span className="font-mono text-[13px] text-cream">$1,240.00</span>
          </div>
          <div className="label text-[10px] mt-1">step-up required · 3ds</div>
        </div>
        <div className="rounded-xl bg-ink hairline border p-4 opacity-60">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-cream">ops-02 · aws</span>
            <span className="font-mono text-[13px] text-cream">$720.00</span>
          </div>
          <div className="label text-[10px] mt-1">recurring · category ok</div>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ScreenAlerts() {
  return (
    <PhoneFrame label="06 · alerts">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="label">activity · last 24h</span>
          <span className="label text-lime">live</span>
        </div>
        {[
          { t: "2m", l: "declined · buyer-01 tried stripe.com", c: "bg-rose", d: "merchant not in whitelist" },
          { t: "14m", l: "frozen · ops-02 by you", c: "bg-amber", d: "manual kill switch · 0.4s" },
          { t: "42m", l: "approved · scout-03 · $38 openai", c: "bg-lime", d: "within weekly · auto-approved" },
          { t: "1h", l: "anomaly · 3x velocity spike", c: "bg-amber", d: "infra-04 · queued for review" },
          { t: "3h", l: "new beneficiary · pending review", c: "bg-violet", d: "first-time payee · step-up" },
        ].map((a) => (
          <div key={a.t + a.l} className="flex gap-3 p-3 rounded-xl bg-ink hairline border">
            <div className="flex flex-col items-center">
              <span className="label text-[10px]">{a.t}</span>
              <span className={`mt-1 w-1.5 h-1.5 rounded-full ${a.c}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-cream truncate">{a.l}</div>
              <div className="label text-[9px] mt-0.5">{a.d}</div>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

function ScreenMarketplace() {
  return (
    <PhoneFrame label="07 · marketplace">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="label">strobenet · discover</div>
          <span className="chip text-[10px] py-1 px-2">pay with banx</span>
        </div>
        <div className="display text-[24px] text-cream leading-tight">
          agents ready to hire,<br />
          <span className="font-serif-italic text-lime">paid from banx.</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { n: "ResearchOps", d: "market intel", g: "from-lime to-amber" },
            { n: "BuyerPro", d: "procurement", g: "from-rose to-violet" },
            { n: "DevHire", d: "contractors", g: "from-violet to-teal" },
            { n: "Payroll.ai", d: "payouts", g: "from-teal to-lime" },
          ].map((a) => (
            <div key={a.n} className="p-3 rounded-xl bg-ink hairline border">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${a.g}`} />
              <div className="mt-2 text-[12px] text-cream">{a.n}</div>
              <div className="label text-[9px]">{a.d}</div>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-xl bg-ink hairline border flex items-center justify-between">
          <div>
            <div className="text-[12px] text-cream">ResearchOps</div>
            <div className="label text-[9px]">7d trial · $49/mo</div>
          </div>
          <button className="px-3 py-1.5 rounded-full bg-lime text-ink text-[11px] font-medium">
            hire &amp; pay
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}

const SCREENS = [
  ScreenHome,
  ScreenFunding,
  ScreenAgent,
  ScreenPolicy,
  ScreenApproval,
  ScreenAlerts,
  ScreenMarketplace,
];

export default function Screens() {
  return (
    <section id="policy" className="relative py-32 border-t hairline">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="label">§ 06 · the human app</span>
            <h2 className="display mt-5 text-[46px] sm:text-[58px] text-cream max-w-[780px]">
              seven screens. one control tower.<br />
              <span className="font-serif-italic text-cream-dim">everything a human needs to stay in charge.</span>
            </h2>
          </div>
          <span className="chip">ios · android · web</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCREENS.map((S, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className={i === 6 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <S />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
