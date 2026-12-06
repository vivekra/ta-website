import type { Metadata } from "next";
import { CtaBand, Feature, PageHero } from "@/components/ui";
import { SOLUTIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solutions",
  description: "AI model hosting, agents and voice, private AI, apps and SaaS, platform teams, and startups. Built on ArimaLite and ArimaRun.",
  alternates: { canonical: "/solutions" },
};

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>Start from the problem, <span className="grad-text">not the tool.</span></>}
        text="Each solution combines ArimaLite and ArimaRun in the way that fits the job."
      />
      <section className="container-x pb-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => <Feature key={s.title} id={s.href.split("#")[1]} item={s} />)}
        </div>
      </section>
      <CtaBand title="Not sure which fits?" text="Describe your workload and we will recommend a setup." />
    </>
  );
}
