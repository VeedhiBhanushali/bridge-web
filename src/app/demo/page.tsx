import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import InteractiveRoadmap from "@/components/Home/experience/InteractiveRoadmap";
import ResearchAnalytics from "@/components/Home/experience/ResearchAnalytics";

export const metadata: Metadata = {
  title: "Interactive Roadmap Preview",
  description:
    "Explore Bridge's stage-sequenced international student roadmap, dependency alerts, Bri stage assistant, and onboarding funnel power analysis.",
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#F5FAFF] pb-20 pt-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A84FF] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to overview
            </Link>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-[#111113] sm:text-5xl">
              Bridge Interactive Roadmap
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[#63636A]">
              Switch between Applying, Admitted, Studying, and Career (CPT/OPT),
              toggle Undergrad vs. Grad requirements, check off milestones, and
              query Bri without creating an account.
            </p>
          </div>
        </div>

        <InteractiveRoadmap />

        <div className="mt-12">
          <ResearchAnalytics />
        </div>
      </div>
    </div>
  );
}
