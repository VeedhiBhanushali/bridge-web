"use client";

import { useState, useMemo } from "react";
import { BarChart3, Code2, FlaskConical, Scissors } from "lucide-react";

type TabId = "scope" | "funnel" | "power";

// Standard normal inverse CDF (Abramowitz & Stegun approximation) for power math
function normInv(p: number): number {
  const a1 = -39.6968302866538, a2 = 220.946098424521, a3 = -275.928510446969;
  const a4 = 138.357751867269, a5 = -30.6647980661472, a6 = 2.50662827745924;
  const b1 = -54.4760987982241, b2 = 161.585836858041, b3 = -155.698979859887;
  const b4 = 66.8013118877197, b5 = -13.2806815528857;
  const c1 = -0.00778489400243029, c2 = -0.322396458041136, c3 = -2.40075827716184;
  const c4 = -2.54973253934373, c5 = 4.37466414146497, c6 = 2.93816398269878;
  const d1 = 0.00778469570904146, d2 = 0.32246712907004, d3 = 2.445134137143;
  const d4 = 3.75440866190742;
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
      ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }
  if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q /
      (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
    ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
}

// Standard normal CDF (Abramowitz & Stegun)
function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const prob =
    d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - prob : prob;
}

const COHORT_SQL = `-- Onboarding completion & 30-day weekly retention (PostgreSQL / Supabase)
WITH onboarding_cohort AS (
  SELECT
    u.user_id,
    u.onboarding_variant,
    DATE_TRUNC('week', u.created_at) AS cohort_week,
    BOOL_OR(e.event_name = 'stage_selected')         AS reached_stage,
    BOOL_OR(e.event_name = 'first_task_completed')   AS reached_first_action,
    BOOL_OR(e.event_name = 'onboarding_completed')   AS completed_onboarding
  FROM bridge_users u
  LEFT JOIN product_events e ON e.user_id = u.user_id
  WHERE u.campus = 'SJSU'
  GROUP BY 1, 2, 3
)
SELECT
  onboarding_variant,
  COUNT(*)                                                    AS students,
  SUM(completed_onboarding::int)                              AS completed,
  ROUND(100.0 * AVG(completed_onboarding::int), 1)            AS completion_pct
FROM onboarding_cohort
GROUP BY 1
ORDER BY 1;`;

export default function ResearchAnalytics() {
  const [tab, setTab] = useState<TabId>("scope");
  const [showSql, setShowSql] = useState(false);

  // Power calculator interactive sliders
  const [baselinePct, setBaselinePct] = useState(58);
  const [liftPp, setLiftPp] = useState(20);
  const [powerPct, setPowerPct] = useState(80);

  const powerMath = useMemo(() => {
    const p1 = baselinePct / 100;
    const p2 = Math.min(0.97, (baselinePct + liftPp) / 100);
    const delta = Math.max(0.02, p2 - p1);
    const pBar = (p1 + p2) / 2;
    const zAlpha = normInv(0.975); // two-sided alpha = 0.05
    const zBeta = normInv(powerPct / 100);

    const num =
      zAlpha * Math.sqrt(2 * pBar * (1 - pBar)) +
      zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
    const nPerArm = Math.ceil((num / delta) ** 2);

    // Achieved power at n=12 per arm (our actual SJSU beta usability cohort)
    const seNull = Math.sqrt((2 * pBar * (1 - pBar)) / 12);
    const seAlt = Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / 12);
    const achievedPower =
      1 - normCdf((zAlpha * seNull - delta) / Math.max(seAlt, 1e-6));

    return {
      p2Pct: Math.round(p2 * 100),
      nPerArm,
      totalN: nPerArm * 2,
      achievedPowerPct: Math.round(Math.max(0, Math.min(1, achievedPower)) * 100),
    };
  }, [baselinePct, liftPp, powerPct]);

  return (
    <div className="rounded-[30px] bg-[#111113] p-6 text-white sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#64B5FF]">
            Evidence, funnel &amp; experimental rigor
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            300+ student surveys · 60 interviews · honest small-n usability teardown
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1 text-xs font-semibold">
          {(
            [
              ["scope", "Scope cut", Scissors],
              ["funnel", "Beta funnel", BarChart3],
              ["power", "Power calc", FlaskConical],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                tab === id
                  ? "bg-[#0A84FF] text-white"
                  : "text-[#B6B6BB] hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "scope" && (
        <div className="mt-6 divide-y divide-white/10">
          {[
            [
              "Social discovery cut",
              "Early prototypes included campus event feeds and social networking tabs. Across 60 interviews, students already had Discord, WhatsApp, and Instagram for social life — the social feed diluted onboarding and hid urgent compliance steps.",
            ],
            [
              "Resource library -> stage sequencing",
              "Replacing static links with a four-stage roadmap (Applying -> Admitted -> Studying -> Career & CPT/OPT) focuses every session on the next consequential action.",
            ],
            [
              "Generic reminders -> dependency timing",
              "Every milestone explains what it unlocks and what breaks if missed (for example, SEVIS I-901 before F-1 interview, or Fall internship windows closing 9 months before Summer).",
            ],
          ].map(([title, copy]) => (
            <div key={title} className="py-5 first:pt-0 last:pb-0">
              <p className="font-display text-lg font-semibold text-white">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B6B6BB]">{copy}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "funnel" && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                V1 · Social-first intake (n = 12)
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-white">
                58.3% <span className="text-sm font-normal text-[#A1A1AA]">(7/12)</span>
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Dropped during optional interest/community setup before seeing a stage plan.
              </p>
            </div>

            <div className="rounded-2xl border border-[#0A84FF]/40 bg-[#0A84FF]/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64B5FF]">
                V2 · Stage-sequenced roadmap (n = 12)
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-white">
                83.3% <span className="text-sm font-normal text-[#93C5FD]">(10/12)</span>
              </p>
              <p className="mt-1 text-xs text-[#D0E6FF]">
                +25.0 pp directional completion gain after removing social discovery from onboarding.
              </p>
            </div>
          </div>

          {/* Step funnel bars */}
          <div className="space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-semibold text-white">
              SJSU Beta Usability Cohort Funnel (V2, n = 12)
            </p>
            {[
              ["Opened onboarding & selected stage", "12 / 12", 100],
              ["Reviewed first hard-deadline milestone", "11 / 12", 92],
              ["Completed stage setup & saved checklist", "10 / 12", 83],
            ].map(([label, frac, width]) => (
              <div key={String(label)} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#D4D4D8]">{label}</span>
                  <span className="font-mono text-[#64B5FF]">{frac}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0A84FF]"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Honest statistical note */}
          <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100">
            <strong className="font-semibold text-amber-200">
              Statistical integrity note (Fisher&apos;s exact p = 0.371):
            </strong>{" "}
            With <code className="rounded bg-black/30 px-1 py-0.5">n = 24</code> total beta students
            (12 per cohort), this +25 pp shift is <strong>not</strong> statistically significant at{" "}
            <code className="rounded bg-black/30 px-1 py-0.5">α = 0.05</code>. We treat it strictly as
            directional usability evidence — confirming a +20 pp lift from 58.3% at 80% power requires{" "}
            <strong>n = 84/arm (168 students)</strong> in our Fall SJSU intake roll-out.
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowSql((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64B5FF] hover:underline"
            >
              <Code2 className="h-3.5 w-3.5" />
              {showSql ? "Hide PostgreSQL funnel query" : "Inspect PostgreSQL funnel query"}
            </button>
            {showSql && (
              <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-[11px] leading-relaxed text-[#D0E6FF]">
                {COHORT_SQL}
              </pre>
            )}
          </div>
        </div>
      )}

      {tab === "power" && (
        <div className="mt-6 space-y-5">
          <p className="text-xs leading-relaxed text-[#B6B6BB]">
            Two-proportion power calculation (two-sided <code className="text-white">α = 0.05</code>)
            sizing our next SJSU cohort experiment before claiming causal A/B lift.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#A1A1AA]">Baseline</span>
                <span className="font-mono font-semibold text-white">{baselinePct}%</span>
              </div>
              <input
                type="range"
                min={35}
                max={75}
                value={baselinePct}
                onChange={(e) => setBaselinePct(Number(e.target.value))}
                className="mt-2 w-full accent-[#0A84FF]"
              />
            </label>

            <label className="block rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#A1A1AA]">Target MDE lift</span>
                <span className="font-mono font-semibold text-[#64B5FF]">+{liftPp} pp</span>
              </div>
              <input
                type="range"
                min={10}
                max={30}
                value={liftPp}
                onChange={(e) => setLiftPp(Number(e.target.value))}
                className="mt-2 w-full accent-[#0A84FF]"
              />
            </label>

            <label className="block rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#A1A1AA]">Target power</span>
                <span className="font-mono font-semibold text-white">{powerPct}%</span>
              </div>
              <input
                type="range"
                min={70}
                max={95}
                step={5}
                value={powerPct}
                onChange={(e) => setPowerPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#0A84FF]"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#0A84FF]/35 bg-[#0A84FF]/10 p-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#64B5FF]">
                Required per arm
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {powerMath.nPerArm}
              </p>
              <p className="mt-0.5 text-[11px] text-[#D0E6FF]">
                {baselinePct}% -&gt; {powerMath.p2Pct}%
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                Total sample needed
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {powerMath.totalN}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A1A1AA]">50/50 split</p>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-amber-200">
                Power at n = 12/arm
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-amber-200">
                {powerMath.achievedPowerPct}%
              </p>
              <p className="mt-0.5 text-[11px] text-amber-100/80">
                Why beta stays usability-scoped
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
