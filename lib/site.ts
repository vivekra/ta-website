import {
  Activity, Bot, Boxes, Cable, Code2, Library, Server, ShieldCheck, SlidersHorizontal, Cpu, Eye, Gauge, Layers, Lock, Rocket, Rows3, ServerCog, Sparkles, Zap, Building2, type LucideIcon,
} from "lucide-react";

/** ArimaLite console. Every ArimaLite deploy/launch button points here. */
export const CLOUD_URL = "https://cloud.techarima.com";

export const SITE = {
  name: "TechArima",
  url: "https://techarima.com",
  tagline: "Innovate the future",
  descriptor: "The AI-native, self-service control plane for deploying applications and AI models on Kubernetes, cloud and your own servers.",
  // TODO: confirm a real, monitored mailbox before launch.
  email: "hello@techarima.com",
};

export type Item = { href: string; title: string; text: string; icon: LucideIcon; tag?: string };

export const PRODUCTS: (Item & { kind: string; status: string })[] = [
  {
    href: "/arimalite", title: "ArimaLite", kind: "Control plane and developer portal", status: "Early access", icon: Layers,
    text: "One place to deploy and manage applications, AI models and the infrastructure they run on: our cloud, your Kubernetes cluster or your own servers. ArimaRun and ArimaPods run on it.",
  },
  {
    href: "/arimarun", title: "ArimaRun", kind: "Serverless containers", status: "Early access", icon: Boxes,
    text: "Bring a container image, pull from a Docker registry or start from our template registry. It runs as a standalone container that scales with traffic, including to zero.",
  },
  {
    href: "/arimapods", title: "ArimaPods", kind: "GPU infrastructure and AI workloads", status: "Coming soon", icon: Cpu,
    text: "Rent a GPU as a container you control, with SSH, Jupyter or an HTTP endpoint. Built for training, fine-tuning and always-on workloads.",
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
  { href: "/platform/connect", title: "Connect", icon: Cable, text: "Target public clouds, partner clouds such as DigitalQ, your Kubernetes cluster or your own servers." },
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

/**
 * AI deployment capabilities, shown on the home page.
 * status is what a prospect can rely on today. Keep it honest: "Early access" only for what pilots can use now,
 * "On the roadmap" for everything else. Confirm with the product team before changing a status.
 */
export type AiCap = { title: string; what: string; status: "Early access" | "On the roadmap"; icon: LucideIcon };
export const AI_CAPS: AiCap[] = [
  { title: "Model registry", icon: Library, status: "Early access", what: "Hugging Face models, private and gated models, and your own weights. OCI model artifacts are next." },
  { title: "Model serving", icon: Server, status: "Early access", what: "vLLM and Ollama templates, or bring your own model server image. TGI is next." },
  { title: "Inference API", icon: Code2, status: "Early access", what: "OpenAI-compatible endpoints, so existing SDKs and tools work unchanged." },
  { title: "Model scaling", icon: Gauge, status: "Early access", what: "Autoscaling with demand, and scale to zero when idle." },
  { title: "GPU management", icon: Cpu, status: "On the roadmap", what: "NVIDIA GPU allocation and monitoring across your servers, your cloud accounts and ours." },
  { title: "Model optimization", icon: SlidersHorizontal, status: "On the roadmap", what: "Quantization and request batching to fit more traffic on fewer GPUs." },
  { title: "AI monitoring", icon: Activity, status: "On the roadmap", what: "Tokens per second, time to first token, latency, GPU utilization and cost per model." },
  { title: "Model security", icon: ShieldCheck, status: "On the roadmap", what: "Model scanning before deploy, and access control on every endpoint." },
];

export const NAV_LINKS = [{ href: "/about", label: "Company" }];
export { Rows3 };
