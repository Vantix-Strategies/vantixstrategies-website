import type { Metadata } from "next";

export const metadata: Metadata = {
  // Re-declare the template so nested capability pages keep the brand suffix.
  title: {
    default: "Capabilities",
    template: "%s | Vantix Strategies",
  },
  description:
    "Custom AI orchestration, enterprise data engineering, and organizational modernization.",
  alternates: { canonical: "/capabilities" },
  openGraph: {
    title: "Capabilities | Vantix Strategies",
    description:
      "AI and data engineering in your environment, plus modernization through AI enablement.",
    url: "/capabilities",
    images: ["/opengraph-image.png"],
  },
};

export default function CapabilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
