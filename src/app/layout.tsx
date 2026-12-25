import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/Layout/LayoutShell";

const fontSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const fontDisplay = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bridge — Your next move, before it becomes urgent",
    template: "%s | Bridge",
  },
  description:
    "A stage-aware roadmap for international students navigating admissions, F-1 arrival, enrollment, and CPT/OPT career timing.",
};

export const viewport: Viewport = {
  themeColor: "#f4f8ff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.className} ${fontSans.variable} ${fontDisplay.variable} bg-cream text-midnight_text antialiased`}
      >
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
