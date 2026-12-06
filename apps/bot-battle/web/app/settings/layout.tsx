import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "API Key Settings",
  description:
    "Configure and store your OpenAI, Anthropic, Google, and other provider API keys locally in this browser for BotBattle runs.",
  alternates: { canonical: "/settings" },
  robots: { index: false, follow: true },
};

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return children;
}
