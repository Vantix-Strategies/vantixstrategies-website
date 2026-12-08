import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vantix Strategies is a Forward Deployed Engineering firm. We embed small engineering pods to build AI systems inside your environment.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Vantix Strategies",
    description:
      "A Forward Deployed Engineering firm that builds AI systems your team owns.",
    url: "/about",
    images: ["/opengraph-image.png"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
