import { Metadata } from "next";
import BridgeExperience from "@/components/Home/experience";

export const metadata: Metadata = {
  title: "Bridge — Your next move, before it becomes urgent",
  description:
    "Bridge turns scattered immigration, enrollment, and recruiting rules into a stage-by-stage checklist for international students.",
};

export default function Home() {
  return <BridgeExperience />;
}
