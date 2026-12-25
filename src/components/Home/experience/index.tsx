"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  GraduationCap,
  MessageCircleMore,
  Scissors,
  Search,
  Users,
} from "lucide-react";
import InteractiveRoadmap from "./InteractiveRoadmap";
import ResearchAnalytics from "./ResearchAnalytics";

const RESEARCH_URL = "https://forms.gle/4mrGd4baYdK9hpvw8";

const journey = [
  { stage: "Applying", detail: "Tests, funding proof, scholarship cutoffs" },
  { stage: "Admitted", detail: "I-20, SEVIS I-901, F-1 visa, arrival" },
  { stage: "Studying", detail: "SEVIS check-in, full-time units, SSN" },
  { stage: "Career & CPT/OPT", detail: "Fall recruiting windows, CPT, OPT filing" },
];

const productSteps = [
  {
    image: "/images/bridge/student-portal.webp",
    imageAlt: "International students using a personalized stage-aware student portal",
    number: "01",
    title: "Bridge learns your stage",
    copy: "Onboarding captures your exact status and degree track (B.S. or M.S.) instead of dropping you into a generic resource dump.",
  },
  {
    image: "/images/bridge/student-checklist.webp",
    imageAlt: "Student checklist connecting mobile tasks with stage deadlines",
    number: "02",
    title: "Your week gets sequenced",
    copy: "Multi-year immigration, academic, and recruiting obligations collapse into a short weekly plan ordered by hard dependencies.",
  },
  {
    image: "/images/bridge/student-networking.webp",
    imageAlt: "International students planning internship and career milestones",
    number: "03",
    title: "Deadlines surface before they close",
    copy: "Irreversible windows — SEVIS I-901, F-1 full-time enrollment, Fall recruiting waves, and CPT lead times — show up while there is still time to act.",
  },
];

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.19em] text-[#0A84FF]">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-[#111113] sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {copy && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#6E6E73]">
          {copy}
        </p>
      )}
    </div>
  );
}

export default function BridgeExperience() {
  const reduceMotion = useReducedMotion();
  const visible = reduceMotion
    ? {}
    : {
        initial: { opacity: 1, y: 0 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
      };

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-[#F5FAFF] pb-14 pt-28 sm:pt-32 lg:min-h-[800px] lg:pb-0 lg:pt-28"
      >
        <div
          className="absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#DCEFFF] blur-[90px]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-8%] top-24 h-[520px] w-[520px] rounded-full bg-[#E5F4FF]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[8%] top-[18%] h-20 w-20 rounded-full bg-[#0A84FF]/10 blur-xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid min-h-[670px] max-w-[1240px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] xl:px-0">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-[650px] py-10 lg:py-16"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#CFE4F8] bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#35617F] shadow-[0_5px_16px_-10px_rgba(0,73,140,0.3)]">
              <span className="h-2 w-2 rounded-full bg-[#0A84FF]" />
              Built with international students
            </div>

            <h1 className="font-display text-[3.4rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#111113] sm:text-[4.6rem] lg:text-[4.8rem] xl:text-[5.25rem]">
              Your next move,
              <span className="block text-[#0A84FF]">
                before it becomes urgent.
              </span>
            </h1>

            <p className="mt-7 max-w-[600px] text-lg leading-relaxed text-[#63636A] sm:text-xl">
              Bridge turns scattered immigration, enrollment, and recruiting
              rules into a stage-by-stage checklist — telling international
              students what to do, when it matters, and what depends on it.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#demo"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0A84FF] px-6 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_-15px_rgba(10,132,255,0.85)] transition hover:-translate-y-0.5 hover:bg-[#0076E8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0A84FF]/20"
              >
                Try interactive roadmap
                <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={RESEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#D5DCE5] bg-white px-6 py-3.5 text-base font-semibold text-[#222226] transition hover:-translate-y-0.5 hover:border-[#AFC4D8]"
              >
                Help shape Bridge
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#73737A]">
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#0A84FF]" />
                300+ surveys &amp; 60 student interviews
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#0A84FF]" />
                Piloted at SJSU
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative flex h-[580px] items-end justify-center lg:h-[700px] lg:justify-end"
          >
            <div className="absolute bottom-16 right-0 h-[450px] w-[450px] rounded-full bg-white shadow-[0_30px_100px_-60px_rgba(0,90,180,0.45)] lg:h-[540px] lg:w-[540px]" />
            <Image
              src="/images/bridge/banner-image.webp"
              alt="Bridge mobile app home screen showing personal and career progress"
              width={1224}
              height={2047}
              priority
              className="relative z-10 h-[570px] w-auto object-contain drop-shadow-[0_32px_32px_rgba(20,40,60,0.16)] lg:h-[690px]"
            />
          </motion.div>
        </div>
      </section>

      <section
        className="border-y border-[#E6E8EB] bg-white"
        aria-label="Bridge foundations"
      >
        <div className="mx-auto grid max-w-[1240px] divide-y divide-[#E6E8EB] px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 xl:px-0">
          {[
            [
              MessageCircleMore,
              "300+ surveys · 60 interviews",
              "Research-led scope & prioritization",
            ],
            [
              GraduationCap,
              "Four-stage sequencing",
              "Applying through CPT/OPT career readiness",
            ],
            [
              Clock3,
              "Timing over information",
              "Surfacing irreversible windows early",
            ],
          ].map(([Icon, title, detail]) => {
            const IconComponent = Icon as typeof Clock3;
            return (
              <div
                key={String(title)}
                className="flex items-center gap-4 py-7 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF5FF] text-[#0A84FF]">
                  <IconComponent className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-[#1D1D1F]">
                    {String(title)}
                  </p>
                  <p className="mt-0.5 text-sm text-[#86868B]">
                    {String(detail)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="why-bridge" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
          <motion.div
            {...visible}
            className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
          >
            <SectionIntro
              eyebrow="The problem"
              title="Students do not lack information. They miss timing windows."
              copy="University portals, Reddit threads, WhatsApp groups, and PDFs already hold every rule. The failure mode is discovering a prerequisite after an irreversible deadline has passed."
            />
            <p className="max-w-xl text-2xl font-medium leading-snug tracking-[-0.025em] text-[#1D1D1F] lg:justify-self-end lg:text-3xl">
              “The answer existed” does not help after the Fall internship
              cycle, F-1 enrollment cutoff, or CPT filing window has closed.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Scattered",
                copy: "Critical visa, housing, and recruiting steps live across dozens of tabs and group chats.",
              },
              {
                icon: Clock3,
                title: "Late",
                copy: "Lead times (SEVIS I-901, ISSS CPT review, Fall recruiting waves) only become obvious once overdue.",
              },
              {
                icon: Users,
                title: "Unfiltered",
                copy: "Most campus checklists treat freshmen, transfer students, and M.S. candidates identically.",
              },
            ].map(({ icon: Icon, title, copy }, index) => (
              <motion.article
                key={title}
                {...visible}
                transition={{ delay: index * 0.08 }}
                className="rounded-[24px] border border-[#E6E8EB] bg-[#FAFAFA] p-7 sm:p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0A84FF] shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-7 font-display text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#73737A]">{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Roadmap Demo — no login required */}
      <section
        id="demo"
        className="border-y border-[#DCE5F1] bg-[#F2F8FF] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionIntro
              eyebrow="Interactive preview"
              title="Explore the stage-by-stage roadmap."
              copy="Switch stages, toggle B.S. vs. M.S. checklists, check off completed milestones, and query Bri — no account required."
            />
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A84FF] hover:underline"
            >
              Open standalone view
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <InteractiveRoadmap />
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
          <SectionIntro
            eyebrow="How it works"
            title="A calm surface powered by dependency sequencing."
            copy="Every task belongs to a concrete stage and carries its lead-time rationale so students act weeks early."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {productSteps.map(
              ({ image, imageAlt, number, title, copy }, index) => (
                <motion.article
                  key={number}
                  {...visible}
                  transition={{ delay: index * 0.08 }}
                  className="group overflow-hidden rounded-[26px] border border-[#E3E5E8] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#B8D9F7] hover:shadow-[0_24px_60px_-38px_rgba(0,100,200,0.45)]"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-[#F2F8FF]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      width={640}
                      height={427}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
                    />
                    <span className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-display text-xs font-bold tracking-[0.12em] text-[#0A84FF] shadow-sm backdrop-blur">
                      {number}
                    </span>
                  </div>
                  <div className="p-7 sm:p-8">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                      {title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-[#73737A]">
                      {copy}
                    </p>
                  </div>
                </motion.article>
              )
            )}
          </div>
        </div>
      </section>

      <section
        id="journey"
        className="border-y border-[#E6E8EB] bg-[#FAFAFA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
          <SectionIntro
            eyebrow="One continuous journey"
            title="Context that travels across all four stages."
            copy="Completed items carry forward automatically as a student transitions from admission to arrival, campus life, and internship authorization."
          />

          <div className="relative mt-12">
            <div className="absolute left-6 right-6 top-6 hidden h-0.5 bg-[#CFE8FF] lg:block" />
            <div className="grid gap-4 lg:grid-cols-4">
              {journey.map((item, index) => (
                <div key={item.stage} className="relative">
                  <div className="relative z-10 mb-6 hidden h-12 w-12 items-center justify-center rounded-full bg-[#0A84FF] font-display text-sm font-semibold text-white ring-8 ring-[#FAFAFA] lg:flex">
                    {index + 1}
                  </div>
                  <div className="rounded-[22px] border border-[#E1E3E6] bg-white p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0A84FF]">
                      {item.stage}
                    </p>
                    <p className="mt-3 font-display text-lg font-semibold text-[#1D1D1F]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scope Cut & Product Architecture — aligns 100% with "Cut social discovery" */}
      <section id="scope-cut" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center xl:px-0">
          <motion.div {...visible}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF1F0] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C4320A]">
              <Scissors className="h-3.5 w-3.5" />
              Key product decision
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-[#111113] sm:text-5xl">
              Why we cut social discovery.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#6E6E73]">
              Our initial mobile MVP included campus event feeds, interest tags,
              and social meetups. User interviews showed those surfaces competed
              directly with the core job and slowed first-session onboarding.
            </p>

            <div className="mt-8 space-y-4">
              {[
                [
                  "Cut: social feeds & community browsing",
                  "Students already use WhatsApp, Discord, and Instagram for social life — rebuilding a campus social graph added cold-start noise without solving missed deadlines.",
                ],
                [
                  "Kept & sharpened: stage-sequenced roadmap + Bri",
                  "Collapsed onboarding directly into stage + degree selection so students see their next critical deadline in under 60 seconds.",
                ],
              ].map(([heading, detail]) => (
                <div
                  key={heading}
                  className="rounded-2xl border border-[#E6E8EB] bg-[#FAFAFA] p-5"
                >
                  <p className="font-display text-base font-semibold text-[#111113]">
                    {heading}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...visible}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div className="overflow-hidden rounded-[26px] border border-[#E6E8EB] bg-[#F7FAFF] p-3 shadow-sm">
              <Image
                src="/images/bridge/img-timeline.webp"
                alt="Bridge mobile stage checklist overview"
                width={1200}
                height={1610}
                className="h-auto w-full rounded-[18px] object-contain"
              />
              <p className="mt-3 px-2 text-xs font-medium text-[#6E6E73]">
                Stage-sequenced timeline &amp; checklist core
              </p>
            </div>
            <div className="overflow-hidden rounded-[26px] border border-[#E6E8EB] bg-[#F7FAFF] p-3 shadow-sm">
              <Image
                src="/images/bridge/meet-bri-ai.webp"
                alt="Bri stage-aware assistant screen"
                width={828}
                height={1261}
                className="h-auto w-full rounded-[18px] object-contain"
              />
              <p className="mt-3 px-2 text-xs font-medium text-[#6E6E73]">
                Bri contextual Q&amp;A inside the checklist workflow
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research, Funnel Teardown & Statistical Power Calculator */}
      <section
        id="research"
        className="border-t border-[#E6E8EB] bg-[#FAFAFA] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start xl:px-0">
          <motion.div {...visible}>
            <p className="font-display text-[5rem] font-semibold leading-none tracking-[-0.07em] text-[#0A84FF] sm:text-[6.5rem]">
              300+
            </p>
            <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
              surveys &amp; 60 interviews
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-[#73737A]">
              Every product decision — including what we cut and how we scope
              our small-n SJSU beta usability cohort — is documented transparently.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
              <div className="rounded-2xl border border-[#E1E3E6] bg-white p-4">
                <p className="font-display text-2xl font-semibold text-[#111113]">
                  40+
                </p>
                <p className="mt-0.5 text-xs text-[#73737A]">
                  SJSU beta students onboarded
                </p>
              </div>
              <div className="rounded-2xl border border-[#E1E3E6] bg-white p-4">
                <p className="font-display text-2xl font-semibold text-[#111113]">
                  4 stages
                </p>
                <p className="mt-0.5 text-xs text-[#73737A]">
                  Applying to CPT/OPT
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div {...visible}>
            <ResearchAnalytics />
          </motion.div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[34px] bg-[#0A84FF] px-6 py-16 text-center text-white sm:px-10 sm:py-20">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-36 -right-16 h-80 w-80 rounded-full border-[46px] border-white/10" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
              Help shape the next cohort
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Built with students, not just for them.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              Share which immigration, academic, or internship deadline caught
              you off guard so we can sequence it earlier.
            </p>
            <Link
              href={RESEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-[#0A84FF] transition hover:-translate-y-0.5 hover:bg-[#F1F7FF]"
            >
              Help shape Bridge
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
