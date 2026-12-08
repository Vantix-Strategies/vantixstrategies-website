import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Value Calculator",
  description:
    "Estimate the annual value of AI orchestration, data engineering, and organizational modernization for your organization using benchmark and scenario assumptions.",
  alternates: { canonical: "/value-calculator" },
  openGraph: {
    title: "AI Value Calculator | Vantix Strategies",
    description:
      "Estimate the annual value of AI orchestration, data engineering, and organizational modernization using benchmark and scenario assumptions.",
    url: "/value-calculator",
    images: ["/opengraph-image.png"],
  },
};

export default function ValueCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
