import { Building2, Cloud, Cpu, KeyRound, Layers, Lock, Network, ScrollText, ServerCog, ShieldCheck, Users } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { HeroBlock, HonestyNote, RoadmapStrip, StatusTag, type Status } from "./shared";

/** Sample 4: enterprise trust. Architecture, control plane vs data plane, security controls and a compatibility matrix. */
const LAYERS = [
  ["Developer portal, CLI and API", "Git repos · container images · model sources"],
  ["ArimaLite control plane", "Deployment API · orchestration · projects · access control · policy"],
  ["Runtime layer", "Container runtime · Kubernetes integration · scheduling · autoscaling"],
  ["Workloads", "ArimaRun: apps and containers   ·   ArimaPods: GPU and AI workloads"],
  ["Infrastructure targets", "Your servers · public clouds · partner clouds · private Kubernetes · GPU servers"],
];

const CONTROLS: { icon: typeof Lock; area: string; what: string; s: Status }[] = [
  { icon: Network, area: "Connectivity", what: "The agent on your server connects out over an encrypted WebSocket. No inbound ports to open.", s: "Early access" },
  { icon: Lock, area: "Encryption in transit", what: "TLS on every public endpoint, with certificates issued and renewed automatically.", s: "Early access" },
  { icon: KeyRound, area: "Secrets", what: "Environment secrets per service, injected at deploy time. Vault and cloud KMS integration is planned.", s: "Early access" },
  { icon: Users, area: "Identity and access", what: "SSO with OIDC and SAML, role-based access per organization, project and environment.", s: "Planned" },
  { icon: Layers, area: "Isolation", what: "Separate projects and namespaces per tenant, with network policies between workloads.", s: "Planned" },
  { icon: ShieldCheck, area: "Supply chain", what: "Image and model scanning, SBOMs and signature checks before deploy.", s: "Planned" },
  { icon: ScrollText, area: "Audit and approvals", what: "Tamper-evident audit log, approval gates and protected production environments.", s: "Planned" },
];

const MATRIX: [string, string, Status][] = [
  ["Linux server (Ubuntu, Debian) with Docker", "Apps and models via the ArimaLite agent", "Early access"],
  ["Managed capacity run by us", "Apps, containers and models", "Early access"],
  ["NVIDIA GPU server you own", "Model serving with vLLM or Ollama", "Early access"],
  ["Your Kubernetes cluster (kubeadm, EKS, GKE)", "Apps and models in isolated namespaces", "Planned"],
  ["AWS and Google Cloud accounts", "Provisioned targets and GPUs", "Planned"],
];

export function Hero4() {
  return (
    <HeroBlock
      eyebrow="Built for teams that need control"
      title={<>Deploy AI. Anywhere. <span className="text-brand-text">Securely.</span></>}
      text="ArimaLite is a self-service control plane for applications and AI models that keeps workloads and data in the infrastructure you choose. Here is exactly how it works, and what is ready today."
      aside={
        <div className="grid gap-3">
          {[[Building2, "Your workloads stay on your infrastructure"], [Network, "Outbound-only connection from your servers"], [ShieldCheck, "Every capability labelled, nothing overstated"]].map(([I, t]) => {
            const Icon = I as typeof Lock;
            return <div key={t as string} className="card flex items-center gap-4 !p-5"><IconBox icon={Icon} /><span className="font-semibold">{t as string}</span></div>;
          })}
        </div>
      }
    />
  );
}

export function Sample4() {
  return (
    <>
      <Hero4 />

      <Section eyebrow="Architecture" title="How the pieces fit." intro="The control plane runs centrally. The data plane, where your apps and models actually run, sits in the environment you choose.">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ol className="grid gap-2">
            {LAYERS.map(([t, d], i) => (
              <li key={t} className={`rounded-[4px] border p-5 ${i === 1 ? "border-brand bg-panel" : "border-line"}`}>
                <p className="text-[16px] font-semibold">{t}</p>
                <p className="mt-1 text-[14px] text-dim">{d}</p>
              </li>
            ))}
          </ol>
          <div className="card">
            <h3 className="text-[19px] font-semibold">Control plane vs data plane</h3>
            <dl className="mt-4 space-y-4 text-[15px]">
              <div><dt className="font-semibold">Runs centrally (ArimaLite)</dt><dd className="text-dim">Portal, deployment API, project and user records, deployment history.</dd></div>
              <div><dt className="font-semibold">Runs with you (data plane)</dt><dd className="text-dim">Your containers, models, model weights and request traffic.</dd></div>
              <div><dt className="font-semibold">How they talk</dt><dd className="text-dim">A lightweight agent opens an outbound encrypted connection to the control plane. If the control plane is unreachable, running workloads keep serving.</dd></div>
            </dl>
          </div>
        </div>
      </Section>

      <Section eyebrow="Security and governance" title="Controls, with their real status." intro="Security should be shown in the product, not promised in marketing. This is where each control stands.">
        <div className="overflow-hidden rounded-[4px] border border-line">
          {CONTROLS.map((c) => (
            <div key={c.area} className="grid items-start gap-3 border-b border-line p-5 last:border-0 md:grid-cols-[220px_1fr_auto]">
              <span className="flex items-center gap-3 font-semibold"><c.icon size={18} className="text-brand-text" aria-hidden />{c.area}</span>
              <span className="text-[15px] text-dim">{c.what}</span>
              <span className="justify-self-start"><StatusTag s={c.s} /></span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-dim">We do not hold SOC 2, ISO 27001 or PCI DSS certification today. A security overview, shared-responsibility model and vulnerability disclosure contact will be published before general availability.</p>
      </Section>

      <Section eyebrow="Compatibility" title="Where you can deploy today.">
        <div className="overflow-hidden rounded-[4px] border border-line">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-panel text-[12px] uppercase tracking-wider text-dim">
              <tr><th className="p-4">Target</th><th className="p-4">What runs there</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody>
              {MATRIX.map(([t, w, s]) => (
                <tr key={t} className="border-t border-line"><td className="p-4 font-medium">{t}</td><td className="p-4 text-dim">{w}</td><td className="p-4"><StatusTag s={s} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-[14px] text-dim">
          <span className="flex items-center gap-2"><ServerCog size={16} aria-hidden /> No single cloud provider required</span>
          <span className="flex items-center gap-2"><Cpu size={16} aria-hidden /> Supported GPU models and versions listed per pilot</span>
          <span className="flex items-center gap-2"><Cloud size={16} aria-hidden /> Move between targets without rewriting deployments</span>
        </div>
      </Section>

      <RoadmapStrip />
      <CtaBand pilot title="Review the architecture with our engineers." text="Book a technical session. We will walk through isolation, connectivity and secrets for your environment, then scope a pilot." />
      <HonestyNote />
    </>
  );
}
