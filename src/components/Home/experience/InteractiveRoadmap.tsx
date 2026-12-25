"use client";

import { useState, useMemo } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";

type StageId = "applying" | "admitted" | "studying" | "career";
type DegreeTrack = "UG" | "MS";

interface RoadmapTask {
  id: string;
  name: string;
  window: string;
  urgency: "irreversible" | "dependency" | "action";
  description: string;
  whyTimingMatters: string;
  dependsOn?: string;
  links?: Array<{ label: string; url: string }>;
  defaultDone?: boolean;
  tracks?: DegreeTrack[];
}

interface StageConfig {
  id: StageId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  tasks: RoadmapTask[];
  briPrompts: Array<{ q: string; a: string }>;
}

const STAGES: StageConfig[] = [
  {
    id: "applying",
    label: "1. Applying",
    shortLabel: "Applying",
    headline: "Admissions & financial readiness",
    summary:
      "Sequence tests, transcripts, and financial proof ahead of fixed U.S. university deadlines so I-20 issuance isn't delayed.",
    tasks: [
      {
        id: "app-shortlist",
        name: "Finalize target U.S. program shortlist",
        window: "10–12 mo before start",
        urgency: "action",
        description:
          "Compare STEM-OPT designation (CIP code), tuition, and application deadlines across target campuses.",
        whyTimingMatters:
          "STEM-designated programs add a 24-month OPT extension after graduation — verifying CIP code before applying avoids surprises later.",
        defaultDone: true,
      },
      {
        id: "app-tests",
        name: "Complete TOEFL/IELTS and SAT/ACT scores",
        window: "8–10 mo before start",
        urgency: "dependency",
        description:
          "Schedule English proficiency and required standardized exams early enough for official score reporting.",
        whyTimingMatters:
          "Official score delivery takes 2–4 weeks; missing the reporting cutoff invalidates otherwise complete applications.",
        tracks: ["UG"],
        defaultDone: true,
      },
      {
        id: "app-tests-ms",
        name: "Complete TOEFL/IELTS and GRE/GMAT scores",
        window: "8–10 mo before start",
        urgency: "dependency",
        description:
          "Confirm whether each department requires GRE/GMAT and schedule English proficiency exams with retake buffer.",
        whyTimingMatters:
          "Priority funding and graduate assistantship rounds close 4–8 weeks before general deadlines.",
        tracks: ["MS"],
        defaultDone: true,
      },
      {
        id: "app-finance",
        name: "Prepare bank statements & financial affidavit",
        window: "6–8 mo before start",
        urgency: "dependency",
        description:
          "Compile liquid funding proof covering one full year of estimated tuition and living expenses.",
        whyTimingMatters:
          "Universities cannot issue an I-20 without verified financial documentation, which directly gates your visa slot.",
      },
      {
        id: "app-transcripts",
        name: "Request official transcripts & LORs",
        window: "6–8 mo before start",
        urgency: "action",
        description:
          "Secure sealed transcripts (translated if needed) and at least two faculty or mentor recommendations.",
        whyTimingMatters:
          "Evaluators and registrars bottleneck in November–December; requesting 6 weeks early prevents late submissions.",
      },
      {
        id: "app-submit",
        name: "Submit applications & scholarship forms",
        window: "5–7 mo before start",
        urgency: "irreversible",
        description:
          "Submit university portals and merit scholarship applications (international students are ineligible for FAFSA).",
        whyTimingMatters:
          "Priority scholarship deadlines are hard cutoffs with no rolling extensions.",
        dependsOn: "Tests & transcripts",
      },
    ],
    briPrompts: [
      {
        q: "Why does STEM designation matter when picking a major?",
        a: "F-1 students get 12 months of standard post-completion OPT. Programs with a DHS STEM-designated CIP code qualify for an additional **24-month STEM OPT extension** (36 months total). Always verify the exact CIP code on the university's I-20 major list before enrolling.",
      },
      {
        q: "When do I need financial proof ready?",
        a: "Have liquid bank letters and sponsor affidavits prepared **before admission offers arrive** (Spring for Fall entry). Delays in submitting funding proof delay I-20 issuance, which pushes your F-1 visa interview into peak summer backlogs.",
      },
    ],
  },
  {
    id: "admitted",
    label: "2. Admitted",
    shortLabel: "Admitted",
    headline: "I-20, F-1 visa & pre-arrival sequence",
    summary:
      "Hard sequential dependencies between your I-20, SEVIS fee, embassy interview, immunizations, and arrival housing.",
    tasks: [
      {
        id: "admit-i20",
        name: "Verify I-20 details & program start date",
        window: "4–5 mo before start",
        urgency: "dependency",
        description:
          "Check exact passport spelling, major code, funding amounts, and earliest 30-day U.S. entry date on Form I-20.",
        whyTimingMatters:
          "Every downstream step (SEVIS I-901 payment, DS-160, and embassy interview) depends on your SEVIS ID from Form I-20.",
        defaultDone: true,
      },
      {
        id: "admit-sevis",
        name: "Pay SEVIS I-901 fee & save receipt",
        window: "At least 3 days before visa interview",
        urgency: "irreversible",
        description:
          "Pay the federal I-901 fee via FMJfee using the SEVIS ID printed on your I-20 and print the confirmation.",
        whyTimingMatters:
          "Consular officers verify I-901 payment at the window — forgetting it causes immediate interview delay.",
        dependsOn: "Form I-20",
        links: [{ label: "FMJfee I-901", url: "https://fmjfee.com/i901fee/index.html" }],
        defaultDone: true,
      },
      {
        id: "admit-visa",
        name: "Book & complete F-1 embassy interview",
        window: "90–120 days before start",
        urgency: "irreversible",
        description:
          "Submit DS-160 and schedule biometrics + consular interview with I-20, I-901 receipt, funding proof, and transcripts.",
        whyTimingMatters:
          "Embassy wait times spike in May–July; F-1 visas can be issued up to 365 days ahead, while U.S. entry opens 30 days prior to program start.",
        dependsOn: "SEVIS I-901",
        links: [
          {
            label: "U.S. Student Visa Guide",
            url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
          },
        ],
      },
      {
        id: "admit-imm",
        name: "Clear university immunization holds",
        window: "6–8 weeks before arrival",
        urgency: "dependency",
        description:
          "Upload MMR, Hepatitis B, Meningococcal, and TB screening records to the campus health portal.",
        whyTimingMatters:
          "Unresolved immunization holds block class registration right when core CS/Data Science sections fill up.",
        links: [
          {
            label: "SJSU Health Portal",
            url: "https://www.sjsu.edu/studenthealth/immunizations/",
          },
        ],
      },
      {
        id: "admit-housing",
        name: "Lock housing, U.S. banking & document folder",
        window: "3–6 weeks before arrival",
        urgency: "action",
        description:
          "Compare campus vs. transit-accessible leases, prepare physical carry-on folder (passport, visa, signed I-20, offer letter), and shortlist U.S. student checking.",
        whyTimingMatters:
          "Carry original immigration documents in hand luggage — never checked bags — for CBP inspection at port of entry.",
        links: [{ label: "SJSU Housing", url: "https://www.sjsu.edu/housing/" }],
      },
    ],
    briPrompts: [
      {
        q: "What order do I-20, SEVIS fee, and DS-160 happen in?",
        a: "Follow the strict chain: **1) Receive Form I-20** -> **2) Complete DS-160** using your SEVIS ID -> **3) Pay SEVIS I-901 fee** at least 3 business days before your appointment -> **4) Attend F-1 visa interview**. Paying SEVIS before verifying your I-20 spelling risks a transfer delay.",
      },
      {
        q: "How early can I fly into the U.S. on an F-1 visa?",
        a: "Initial F-1 students may enter the U.S. **up to 30 days before the program start date** listed on Form I-20 — not earlier. Plan temporary housing and mandatory ISSS check-in inside that 30-day window.",
      },
    ],
  },
  {
    id: "studying",
    label: "3. Studying",
    shortLabel: "Studying",
    headline: "First-semester compliance & academic footing",
    summary:
      "Protect F-1 status during the first 30 days on campus while setting up enrollment, advising, and early recruiting foundations.",
    tasks: [
      {
        id: "study-checkin",
        name: "Complete mandatory ISSS arrival check-in",
        window: "Within 15 days of arrival",
        urgency: "irreversible",
        description:
          "Submit passport, F-1 visa stamp, I-94 arrival record, and local U.S. address so your DSO activates your SEVIS record.",
        whyTimingMatters:
          "Failure to complete SEVIS check-in on time can terminate F-1 status automatically.",
        links: [{ label: "SJSU ISSS", url: "https://www.sjsu.edu/isss/" }],
        defaultDone: true,
      },
      {
        id: "study-enrollment",
        name: "Verify full-time F-1 unit load & online cap",
        window: "Before add/drop deadline",
        urgency: "irreversible",
        description:
          "Confirm minimum full-time units (12 units UG / 9 units MS) with no more than one online class counting toward the minimum.",
        whyTimingMatters:
          "Dropping below full-time without prior DSO Reduced Course Load authorization violates F-1 status.",
        links: [
          {
            label: "SJSU Registration",
            url: "https://www.sjsu.edu/registrar/registration/",
          },
        ],
        defaultDone: true,
      },
      {
        id: "study-portal",
        name: "Set up MySJSU, Tower ID & academic advisor plan",
        window: "Weeks 1–2",
        urgency: "action",
        description:
          "Map prerequisite chains across semesters and confirm which internship course satisfies departmental CPT credit.",
        whyTimingMatters:
          "Knowing which term your CPT internship unit unlocks keeps you eligible for Summer internships right after two full-time semesters.",
        links: [{ label: "MySJSU Portal", url: "https://my.sjsu.edu/" }],
      },
      {
        id: "study-ssn",
        name: "Check on-campus job & SSN eligibility",
        window: "Weeks 2–6",
        urgency: "action",
        description:
          "F-1 students can work up to 20 hrs/week on campus; an on-campus job offer enables an early Social Security Number application.",
        whyTimingMatters:
          "Getting an SSN early streamlines payroll onboarding and background checks for future off-campus CPT internships.",
        links: [
          {
            label: "SJSU Career Center",
            url: "https://www.sjsu.edu/careercenter/",
          },
        ],
      },
    ],
    briPrompts: [
      {
        q: "How many online classes can I take on an F-1 visa?",
        a: "Federal F-1 rules allow **at most 1 online/distance course (up to 3 credits)** to count toward your minimum full-time enrollment each term (12 units for undergrads, 9 for grad students). Always confirm before add/drop closes.",
      },
      {
        q: "Can I apply for an SSN in my first semester?",
        a: "Only after receiving a **written job offer** (such as an eligible on-campus role) and obtaining an ISSS endorsement letter. You cannot apply for an SSN solely for banking or housing.",
      },
    ],
  },
  {
    id: "career",
    label: "4. Career & CPT/OPT",
    shortLabel: "Career",
    headline: "Recruiting flash windows & work authorization",
    summary:
      "Align internship recruiting cycles (which open 9–10 months early) with mandatory SJSU ISSS CPT and USCIS OPT processing lead times.",
    tasks: [
      {
        id: "car-cycle",
        name: "Launch Summer internship applications in Aug–Oct",
        window: "9–10 mo before summer",
        urgency: "irreversible",
        description:
          "Prepare ATS-checked resume, live project demos, and referral outreach before flagship tech PM/SWE/DS windows close.",
        whyTimingMatters:
          "Many major Summer internship applications open in August and close within 2–4 weeks — waiting until Spring misses the primary hiring wave.",
        defaultDone: true,
      },
      {
        id: "car-cpt-elig",
        name: "Verify 1-academic-year F-1 CPT eligibility",
        window: "Before accepting off-campus offer",
        urgency: "dependency",
        description:
          "Confirm two consecutive full-time semesters completed in F-1 status and identify your department's CPT internship course.",
        whyTimingMatters:
          "Working even one day off-campus before your CPT-endorsed I-20 start date constitutes unauthorized employment.",
        links: [{ label: "SJSU ISSS CPT", url: "https://www.sjsu.edu/isss/employment/f1-employment/cpt/" }],
      },
      {
        id: "car-cpt-apply",
        name: "Submit offer letter & CPT request to ISSS",
        window: "At least 3–4 weeks before start date",
        urgency: "irreversible",
        description:
          "Upload offer letter (dates, hours, address, role duties) and faculty advisor approval; enroll in the required CPT unit.",
        whyTimingMatters:
          "ISSS processing takes 10–15 business days during peak Spring rush — late requests force internship start-date pushbacks.",
        dependsOn: "Offer letter + CPT course",
      },
      {
        id: "car-opt",
        name: "File post-completion OPT (Form I-765)",
        window: "90 days before graduation",
        urgency: "irreversible",
        description:
          "Request OPT I-20 recommendation from ISSS and submit Form I-765 online to USCIS within 30 days of I-20 signature.",
        whyTimingMatters:
          "USCIS EAD adjudication can take 2–3.5 months; filing at day T-90 protects your full-time post-grad start date.",
        links: [{ label: "SJSU ISSS OPT", url: "https://www.sjsu.edu/isss/employment/f1-employment/opt/" }],
      },
    ],
    briPrompts: [
      {
        q: "Can you guide me through the CPT application process at SJSU?",
        a: "At SJSU, CPT requires: **1) Eligibility** (usually 2 consecutive full-time semesters in F-1 status), **2) Offer letter** specifying exact start/end dates, hours/week, site address, and duties tied to your major, **3) Departmental internship course enrollment**, and **4) ISSS portal submission 3–4 weeks early**. Never start working until your updated CPT I-20 is in hand and its start date arrives.",
      },
      {
        q: "When is the earliest I can apply for post-completion OPT?",
        a: "You can submit Form I-765 to USCIS up to **90 days before your program completion date** (and no later than 60 days after). First request the OPT recommendation I-20 from ISSS — USCIS must receive your I-765 within **30 days** of that DSO signature.",
      },
    ],
  },
];

const URGENCY_STYLES: Record<
  RoadmapTask["urgency"],
  { label: string; badge: string }
> = {
  irreversible: {
    label: "Hard deadline",
    badge: "bg-[#FFF1F0] text-[#C4320A] border-[#FECDCA]",
  },
  dependency: {
    label: "Blocks next step",
    badge: "bg-[#FEF6E7] text-[#B54708] border-[#FEDF89]",
  },
  action: {
    label: "Stage milestone",
    badge: "bg-[#EDF5FF] text-[#0A66C2] border-[#C8E1FF]",
  },
};

export default function InteractiveRoadmap() {
  const [activeStageId, setActiveStageId] = useState<StageId>("career");
  const [degreeTrack, setDegreeTrack] = useState<DegreeTrack>("UG");
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const s of STAGES) {
      for (const t of s.tasks) {
        if (t.defaultDone) init[t.id] = true;
      }
    }
    return init;
  });
  const [selectedTaskId, setSelectedTaskId] = useState<string>("car-cpt-elig");
  const [briQuestion, setBriQuestion] = useState("");
  const [briHistory, setBriHistory] = useState<
    Array<{ role: "user" | "assistant"; text: string }>
  >([
    {
      role: "assistant",
      text: "Pick a stage on the left or ask a timing question below. I ground answers in stage dependencies and official university/federal milestones.",
    },
  ]);

  const activeStage = useMemo(
    () => STAGES.find((s) => s.id === activeStageId) || STAGES[0],
    [activeStageId]
  );

  const visibleTasks = useMemo(
    () =>
      activeStage.tasks.filter(
        (t) => !t.tracks || t.tracks.includes(degreeTrack)
      ),
    [activeStage, degreeTrack]
  );

  const selectedTask =
    visibleTasks.find((t) => t.id === selectedTaskId) || visibleTasks[0];

  const doneCount = visibleTasks.filter((t) => completed[t.id]).length;
  const pct = Math.round((doneCount / Math.max(visibleTasks.length, 1)) * 100);

  const handleStageSwitch = (stageId: StageId) => {
    setActiveStageId(stageId);
    const nextStage = STAGES.find((s) => s.id === stageId)!;
    const firstOpen =
      nextStage.tasks.find(
        (t) => (!t.tracks || t.tracks.includes(degreeTrack)) && !completed[t.id]
      ) || nextStage.tasks[0];
    setSelectedTaskId(firstOpen.id);
  };

  const toggleTask = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetProgress = () => {
    const init: Record<string, boolean> = {};
    for (const s of STAGES) {
      for (const t of s.tasks) {
        if (t.defaultDone) init[t.id] = true;
      }
    }
    setCompleted(init);
  };

  const answerQuestion = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const low = trimmed.toLowerCase();

    // Search across all stage preset answers first, then synthesize from matching tasks
    let answer = "";
    for (const stage of STAGES) {
      for (const p of stage.briPrompts) {
        if (p.q.toLowerCase() === low) {
          answer = p.a;
          break;
        }
      }
      if (answer) break;
    }

    if (!answer) {
      if (/(cpt|internship|offer)/.test(low)) {
        answer = STAGES[3].briPrompts[0].a;
      } else if (/(opt|i-765|ead|graduat)/.test(low)) {
        answer = STAGES[3].briPrompts[1].a;
      } else if (/(sevis|i-20|visa|ds-160|embassy)/.test(low)) {
        answer = STAGES[1].briPrompts[0].a;
      } else if (/(online|unit|credit|full-time|status)/.test(low)) {
        answer = STAGES[2].briPrompts[0].a;
      } else if (/(ssn|social security|on-campus)/.test(low)) {
        answer = STAGES[2].briPrompts[1].a;
      } else if (/(stem|major|cip|fund|bank)/.test(low)) {
        answer = STAGES[0].briPrompts[0].a;
      } else {
        const nextUp = visibleTasks.find((t) => !completed[t.id]) || visibleTasks[0];
        answer = `For the **${activeStage.shortLabel}** stage (${degreeTrack} track), your highest-priority uncompleted action is **${nextUp.name}** (${nextUp.window}). ${nextUp.whyTimingMatters}`;
      }
    }

    setBriHistory((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: answer },
    ]);
    setBriQuestion("");
  };

  return (
    <div className="rounded-[28px] border border-[#DCE5F1] bg-white shadow-[0_28px_80px_-48px_rgba(10,48,110,0.35)] overflow-hidden">
      {/* Top toolbar */}
      <div className="border-b border-[#E6ECF5] bg-[#F8FBFF] px-5 py-4 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {STAGES.map((stage) => {
              const active = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSwitch(stage.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-[#0A84FF] text-white shadow-[0_8px_20px_-10px_rgba(10,132,255,0.9)]"
                      : "bg-white text-[#46556E] border border-[#DCE5F1] hover:border-[#9EC9FA] hover:text-[#111113]"
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#DCE5F1] bg-white p-0.5 text-xs font-semibold">
              {(["UG", "MS"] as const).map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setDegreeTrack(track)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
                    degreeTrack === track
                      ? "bg-[#111113] text-white"
                      : "text-[#63636A] hover:text-[#111113]"
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {track === "UG" ? "B.S. Undergrad" : "M.S. Grad"}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={resetProgress}
              title="Reset sample checklist"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5F1] bg-white text-[#63636A] hover:text-[#111113]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main split workspace */}
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Stage Checklist */}
        <div className="p-5 sm:p-7 lg:border-r lg:border-[#E6ECF5]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0A84FF]">
                {activeStage.shortLabel} stage · {degreeTrack} track
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-[#111113]">
                {activeStage.headline}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                {activeStage.summary}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-display text-2xl font-semibold tabular-nums text-[#0A84FF]">
                {pct}%
              </p>
              <p className="text-xs text-[#73737A]">
                {doneCount}/{visibleTasks.length} complete
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EDF3FC]">
            <div
              className="h-full rounded-full bg-[#0A84FF] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Interactive task list */}
          <div className="mt-5 space-y-2.5">
            {visibleTasks.map((task) => {
              const isDone = !!completed[task.id];
              const isSelected = selectedTask?.id === task.id;
              const style = URGENCY_STYLES[task.urgency];
              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    isSelected
                      ? "border-[#0A84FF] bg-[#F5FAFF] shadow-[0_8px_24px_-18px_rgba(10,132,255,0.65)]"
                      : "border-[#E6ECF5] bg-white hover:border-[#BFD7F5]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTask(task.id);
                      }}
                      aria-label={`Mark ${task.name} ${isDone ? "incomplete" : "complete"}`}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        isDone
                          ? "border-[#0A84FF] bg-[#0A84FF] text-white"
                          : "border-[#C5D1E0] bg-white hover:border-[#0A84FF]"
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p
                          className={`text-sm font-semibold ${
                            isDone ? "text-[#86868B] line-through" : "text-[#111113]"
                          }`}
                        >
                          {task.name}
                        </p>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}
                        >
                          {style.label}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6E73]">
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="h-3.5 w-3.5 text-[#0A84FF]" />
                          {task.window}
                        </span>
                        {task.dependsOn && (
                          <span className="text-[#86868B]">
                            Requires: <strong className="font-medium text-[#46556E]">{task.dependsOn}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Dependency Detail + Ask Bri */}
        <div className="flex flex-col justify-between bg-[#FAFCFF] p-5 sm:p-7">
          {selectedTask && (
            <div className="rounded-2xl border border-[#DCE5F1] bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A84FF]">
                  Selected milestone
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#46556E]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0A84FF]" />
                  {selectedTask.window}
                </span>
              </div>

              <h4 className="mt-2 font-display text-lg font-semibold text-[#111113]">
                {selectedTask.name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#46556E]">
                {selectedTask.description}
              </p>

              <div className="mt-4 rounded-xl border border-[#FEDF89] bg-[#FFFAEB] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#B54708]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Why timing matters
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#7A2E0E]">
                  {selectedTask.whyTimingMatters}
                </p>
              </div>

              {selectedTask.links && selectedTask.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedTask.links.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5F1] bg-[#F8FBFF] px-3 py-1.5 text-xs font-semibold text-[#115FE4] hover:border-[#0A84FF]"
                    >
                      {lnk.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Ask Bri contextual assistant preview */}
          <div className="mt-5 flex flex-1 flex-col rounded-2xl border border-[#DCE5F1] bg-white p-4">
            <div className="flex items-center justify-between border-b border-[#EDF2F9] pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A84FF] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#111113]">Ask Bri · Stage Preview</p>
                  <p className="text-[11px] text-[#73737A]">Grounded in stage dependencies</p>
                </div>
              </div>
              <MessageSquare className="h-4 w-4 text-[#8B97AA]" />
            </div>

            <div className="mt-3 max-h-[200px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {briHistory.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "ml-6 bg-[#111113] text-white"
                      : "mr-4 bg-[#F2F7FE] text-[#273752]"
                  }`}
                >
                  {m.text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={idx}>{part.slice(2, -2)}</strong>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  )}
                </div>
              ))}
            </div>

            {/* Suggested stage questions */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeStage.briPrompts.map((p) => (
                <button
                  key={p.q}
                  type="button"
                  onClick={() => answerQuestion(p.q)}
                  className="rounded-full border border-[#DCE5F1] bg-[#F8FBFF] px-2.5 py-1 text-[11px] font-medium text-[#273752] hover:border-[#0A84FF] hover:text-[#0A84FF]"
                >
                  {p.q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                answerQuestion(briQuestion);
              }}
              className="mt-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={briQuestion}
                onChange={(e) => setBriQuestion(e.target.value)}
                placeholder="Ask about CPT, SEVIS, OPT, enrollment..."
                className="flex-1 rounded-xl border border-[#DCE5F1] bg-white px-3 py-2 text-xs text-[#111113] placeholder:text-[#8B97AA] outline-none focus:border-[#0A84FF]"
              />
              <button
                type="submit"
                disabled={!briQuestion.trim()}
                aria-label="Send question"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0A84FF] text-white disabled:opacity-35"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <p className="mt-2 text-[10px] text-[#8B97AA]">
              Educational guidance only — confirm visa/work authorization rules with your DSO.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
