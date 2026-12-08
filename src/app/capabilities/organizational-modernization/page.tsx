import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

const service = services[2];

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: service.href },
};

const workstreams = [
  {
    title: "Design smaller teams around outcomes",
    description: "Map where work stalls and define what each pod owns, who makes decisions, and which specialists it can draw on. Route ambiguous business problems to embedded FDE pods, defined work to build pods, and ongoing operations to the teams that run those systems.",
  },
  {
    title: "Put a shared AI lifecycle into daily work",
    description: "Establish how teams use AI from intake through implementation, testing, rollout, and operations. Bring approved workflows and secure access to relevant systems into the tools engineers already use. Define where human review, security checks, and evidence are required.",
  },
  {
    title: "Test the model on real work",
    description: "Start with one workflow and measure lead time, rework, quality, and adoption against a baseline. Use what the team learns to refine responsibilities, tooling, and standards before expanding to more teams.",
  },
];

export default function OrganizationalModernizationPage() {
  return (
    <div className="min-h-screen bg-zinc-950 pt-14 text-zinc-100">
      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <Link href="/services" className="text-sm text-zinc-100 hover:underline">All services</Link>
        <h1 className="mt-5 text-4xl font-light tracking-tight sm:text-6xl">Organizational modernization through AI</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          Organize delivery around small, accountable teams and give them a shared AI development lifecycle (AI-DLC).
        </p>
        <div className="my-12 divide-y divide-zinc-800 border-y border-zinc-800">
          {workstreams.map(({ title, description }) => (
            <section key={title} className="grid gap-3 py-7 sm:grid-cols-[1fr_1.6fr] sm:gap-8">
              <h2 className="text-xl font-medium">{title}</h2>
              <p className="leading-relaxed text-zinc-300">{description}</p>
            </section>
          ))}
        </div>
        <Link href="/about#contact" className="inline-flex items-center gap-3 bg-white px-5 py-3 text-sm font-medium text-zinc-950 hover:bg-zinc-200">
          Discuss an engagement <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>
    </div>
  );
}
