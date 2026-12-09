import type { Metadata } from "next";
import Hero from "@/components/Hero";
import InsightsView from "@/components/InsightsView";

export const metadata: Metadata = { title: "Insights" };

export default function Insights() {
  return (
    <>
      <Hero
        eyebrow="Insights"
        lines={["Knowledge from the", <><em>field</em>.</>]}
        text="Case studies, articles, research and news from NovintiX engineers working in regulated industries."
      />
      <InsightsView />
    </>
  );
}
