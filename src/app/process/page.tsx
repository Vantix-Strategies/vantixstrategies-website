import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How FDE Pods Work",
  description: "See how embedded engineering pods scope business problems, use a shared AI development lifecycle, and transfer proven work to an owning team.",
  alternates: { canonical: "/process" },
};

const phases = [
  {
    id: "discovery",
    title: "Discovery",
    description: "The FDE pod sits with the people doing the work to map the workflow, systems, data, and decisions. Together with the business owner, the pod defines the problem and measures how the workflow performs today. Discovery establishes who should own the work and whether building a solution is worthwhile.",
    deliverables: [
      "Current-state workflow, system, and data map",
      "Technical and AI readiness assessment",
      "Prioritized opportunities and an ownership recommendation",
      "Agreed scope, constraints, baseline, and success measures",
    ],
    ai: "Identify candidate workflows, available knowledge sources, and the evaluation and review requirements.",
    data: "Map sources, pipeline dependencies, data quality gaps, and access constraints.",
  },
  {
    id: "architecture-build",
    title: "Architecture & Build",
    description: "The pod prototypes quickly in your environment and puts working versions in front of stakeholders early and often. FDEs lead those conversations directly and use feedback to refine requirements and build the next revision. The shared AI-DLC speeds up implementation and testing while engineers review and verify the work.",
    deliverables: [
      "Working prototypes and a record of stakeholder feedback",
      "Architecture decisions and tested implementation in your repositories",
      "Automated tests and deployment configuration",
      "Staged rollout plan with release criteria and rollback steps",
    ],
    ai: "Build retrieval or agent workflows and test model behavior, guardrails, and human review points with stakeholders.",
    data: "Build pipelines, data models, and semantic layers with quality checks and lineage.",
  },
  {
    id: "deploy-production",
    title: "Deploy to Production",
    description: "The pod rolls out the system in stages, helps users adopt it, and watches how it behaves in real workflows. Stakeholder feedback and production measurements guide the next iterations. The pod and business owner review results against the discovery baseline.",
    deliverables: [
      "Monitored rollout with alerting and rollback procedures",
      "User onboarding and a process for triaging feedback",
      "Performance and adoption results against the baseline",
      "Updated runbooks and operating procedures",
    ],
    ai: "Monitor model behavior, evaluation results, exceptions, and escalation paths in live workflows.",
    data: "Monitor pipeline reliability, data freshness, and quality alerts against agreed service levels.",
  },
  {
    id: "handoff",
    title: "Handoff & Team Ownership",
    description: "The technology lives in your environment and belongs to your team from day one. The pod works with the named internal owners to verify they can operate, troubleshoot, and extend it, then transitions responsibility with the documentation and access they need.",
    deliverables: [
      "Named system owners and confirmed access to repositories and tooling",
      "Architecture documentation, runbooks, and escalation paths",
      "Training and a walkthrough of common operational tasks",
      "Prioritized follow-up work for the owning team",
    ],
    ai: "Hand over evaluation suites, model and prompt configuration, monitoring, and procedures for updating the workflow.",
    data: "Confirm ownership of pipelines and models and rehearse recovery, backfills, and quality issue triage.",
  },
];

export default function ProcessPage() {
  return (
    <div className="min-h-screen bg-zinc-950 pt-14 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <h1 className="text-5xl font-light tracking-tight sm:text-6xl">How FDE pods work</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300">
          A Forward Deployed Engineering (FDE) pod embeds where the business problem lives. Each FDE can move between discovery, product decisions, implementation, testing, and deployment as the work demands. An AI-driven software development lifecycle (AI-DLC) makes that range practical.
        </p>
        <aside className="mt-10 border border-zinc-700 bg-zinc-900 p-6">
          <h2 className="text-xl font-medium">The shared AI-DLC</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
            FDE, build, and operations teams use the same approved model access, secure data connections, reusable workflows, review standards, and deployment paths. AI supports implementation, testing, and documentation. Engineers own the decisions and verify the results.
          </p>
          <Link href="/decks/workforce-transformation-with-ai#/title" className="mt-5 inline-flex items-center gap-2 text-sm hover:underline">
            View the workforce transformation presentation <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </aside>

        <section aria-labelledby="engagement-timeline" className="mt-14">
          <h2 id="engagement-timeline" className="text-3xl font-light tracking-tight">Engagement timeline</h2>
          <ol className="mt-7 border-l border-zinc-700">
            {phases.map((phase, index) => (
              <li key={phase.id} id={phase.id} className="relative scroll-mt-20 pb-5 pl-5 last:pb-0 sm:pl-8">
                <span aria-hidden="true" className="absolute -left-[5px] top-8 size-[9px] rounded-full bg-zinc-300" />
                <div className="grid gap-6 border border-zinc-800 bg-zinc-900/60 p-5 sm:p-7 lg:grid-cols-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">Phase {index + 1}</p>
                    <h3 className="mt-2 text-xl font-medium">{phase.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{phase.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Deliverables</h4>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
                      {phase.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">By capability</h4>
                    <dl className="mt-3 space-y-4 text-sm leading-relaxed">
                      <div>
                        <dt><Link href="/capabilities/ai-orchestration" className="underline underline-offset-4">AI orchestration</Link></dt>
                        <dd className="mt-1 text-zinc-300">{phase.ai}</dd>
                      </div>
                      <div>
                        <dt><Link href="/capabilities/data-engineering" className="underline underline-offset-4">Data engineering</Link></dt>
                        <dd className="mt-1 text-zinc-300">{phase.data}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </section>
    </div>
  );
}
