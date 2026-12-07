import type { Metadata } from "next";
import { CtaBand, Feature, IconBox, PageHero, Section } from "@/components/ui";
import { HORIZON, SUITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform: the AI deployment suite",
  description: "Deploy, serve, scale, connect, observe and secure AI models, agents and applications from one control plane.",
  alternates: { canonical: "/platform" },
};

export default function Platform() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title={<>One suite for the whole <span className="grad-text">deployment lifecycle.</span></>}
        text="ArimaLite is the control plane that ArimaRun and ArimaPods run on. Six capabilities cover everything from first release to day-two operations."
      />
      <section className="container-x pb-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SUITE.map((s) => (
            <Feature key={s.title} id={s.href.split("#")[1]} item={s} />
          ))}
        </div>
      </section>

      <Section id="future" eyebrow="Room for tomorrow" title="Designed to absorb what is next." intro="The control plane talks to compute through adapters. Supporting a new cloud, accelerator or runtime means adding an adapter, so your deployments and workflows stay the same.">
        <div className="grid gap-5 md:grid-cols-3">
          {HORIZON.map((h) => (
            <div key={h.title} className="card border-dashed">
              <IconBox icon={h.icon} />
              <h3 className="mt-5 text-[19px] font-semibold">{h.title}</h3>
              <p className="mt-2 text-[15px] text-dim">{h.text}</p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-dim">Exploring</p>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand title="See it on your workload." text="Tell us what you want to deploy and where it should run." />
    </>
  );
}
