import {
  Bot, Boxes, Cable, Cpu, Eye, Gauge, Layers, Lock, Rocket, Rows3, ServerCog, Sparkles, Zap, Building2, type LucideIcon,
} from "lucide-react";

/** ArimaLite console. Every ArimaLite deploy/launch button points here. */
export const CLOUD_URL = "https://cloud.techarima.com";

export const SITE = {
  name: "TechArima",
  url: "https://techarima.com",
  tagline: "Innovate the future",
  descriptor: "A future technology company building the platforms that put AI and applications into production.",
  // TODO: confirm a real, monitored mailbox before launch.
  email: "hello@techarima.com",
};

export type Item = { href: string; title: string; text: string; icon: LucideIcon; tag?: string };

export const PRODUCTS: (Item & { kind: string; status: string })[] = [
  {
    href: "/arimalite", title: "ArimaLite", kind: "AI Deployment Platform", status: "Early access", icon: Cpu,
    text: "Deploy AI models, agents and apps to GPU or CPU compute from one control plane, on your cloud, ours or your own servers.",
  },
  {
    href: "/arimarun", title: "ArimaRun", kind: "Managed Kubernetes and containers", status: "Early access", icon: Boxes,
    text: "Give it a container image or a Git repo and get a secure URL that scales with traffic. Cloud Run simplicity on Kubernetes you can own.",
  },
];

/** Room for tomorrow: directions we are exploring. Shown as "Exploring", never as shipped products. */
export const HORIZON: Item[] = [
  { href: "/platform#future", title: "Edge AI", text: "Run models close to where data is created.", icon: Zap },
  { href: "/platform#future", title: "Agent hub", text: "Publish, version and operate AI agents.", icon: Bot },
  { href: "/platform#future", title: "Confidential compute", text: "Protect models and data while they run.", icon: Lock },
];

export const SUITE: Item[] = [
  { href: "/platform/deploy", title: "Deploy", icon: Rocket, text: "Release from a container image, Git repo or model registry with one command." },
  { href: "/platform/serve", title: "Serve", icon: Cpu, text: "GPU and CPU inference endpoints with OpenAI-compatible APIs." },
  { href: "/platform/scale", title: "Scale", icon: Gauge, text: "Autoscale with demand, scale to zero and schedule GPUs efficiently." },
  { href: "/platform/connect", title: "Connect", icon: Cable, text: "Target DigitalQ, public clouds, your Kubernetes cluster or your own servers." },
  { href: "/platform/observe", title: "Observe", icon: Eye, text: "Logs, metrics, latency and cost in one view." },
  { href: "/platform/secure", title: "Secure and govern", icon: Lock, text: "Secrets, private networking, access control, versions and rollbacks." },
];

export const SOLUTIONS: Item[] = [
  { href: "/solutions/models", title: "AI model hosting", icon: Sparkles, text: "Serve open-weight and custom models behind a production API." },
  { href: "/solutions/agents", title: "AI agents and voice", icon: Bot, text: "Run chat and voice assistants as always-on managed services." },
  { href: "/solutions/private", title: "Private AI", icon: Lock, text: "Keep models and data inside infrastructure you control." },
  { href: "/solutions/apps", title: "Apps and SaaS", icon: Layers, text: "Ship web apps and APIs without managing clusters." },
  { href: "/solutions/platform-teams", title: "Platform teams", icon: ServerCog, text: "Give developers self-service deploys on your own Kubernetes." },
  { href: "/solutions/startups", title: "Startups and SMEs", icon: Building2, text: "Enterprise-grade deployment without an enterprise-size team." },
];

export const NAV_LINKS = [{ href: "/about", label: "Company" }];
export { Rows3 };
