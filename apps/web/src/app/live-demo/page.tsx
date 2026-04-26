import type { Metadata } from "next";
import type { JSX } from "react";
import { LiveDemo } from "@/components/features/live-demo/live-demo";

export const metadata: Metadata = {
  title: "Wrivo · Live-Demo",
  description: "Eine 90-Sekunden-Tour durch Wrivo — Brand Voice, Prompt, Streaming.",
};

export default function LiveDemoPage(): JSX.Element {
  return <LiveDemo />;
}
