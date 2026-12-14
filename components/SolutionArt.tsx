/**
 * Artwork for the solution pages. Transparent background and theme variables (--art-*), so in light mode it sits on the white page and in dark mode on the navy page. One layout, per-solution content: who calls in (left), the
 * TechArima hub (centre), what runs (right), and where it runs (footer). No invented numbers.
 */
type Side = { t: string; s: string };
type Scene = {
  aria: string;
  leftLabel: string;
  left: Side[];
  hub: { t: string; s: string; f: [string, string, string] };
  rightLabel: string;
  right: Side[];
  footLabel: string;
  chips: [string, string, string];
};

const SCENES: Record<string, Scene> = {
  models: {
    aria: "Apps call one endpoint on ArimaRun, which serves models on GPU and CPU across public clouds, partner clouds and your own servers",
    leftLabel: "YOUR APPS", left: [{ t: "Web app", s: "POST /v1/chat" }, { t: "Mobile app", s: "POST /v1/chat" }, { t: "Agent", s: "POST /v1/chat" }],
    hub: { t: "One endpoint", s: "OpenAI-compatible", f: ["Route", "Scale", "Observe"] },
    rightLabel: "MODELS", right: [{ t: "Open-weight model", s: "GPU replicas, autoscaled" }, { t: "Custom model", s: "GPU replicas, autoscaled" }, { t: "Small model", s: "CPU replicas, autoscaled" }],
    footLabel: "RUNS ON COMPUTE YOU CHOOSE", chips: ["Cloud", "Partner cloud", "Your servers"],
  },
  agents: {
    aria: "Callers reach always-on voice, chat and workflow agents that ArimaRun runs and restarts as managed services",
    leftLabel: "YOUR CALLERS", left: [{ t: "Phone", s: "live voice call" }, { t: "Web chat", s: "site visitors" }, { t: "Your app", s: "API request" }],
    hub: { t: "Always on", s: "Managed agent runtime", f: ["Run", "Restart", "Observe"] },
    rightLabel: "AGENTS", right: [{ t: "Voice agent", s: "answers in real time" }, { t: "Chat agent", s: "answers in your tone" }, { t: "Workflow agent", s: "hands work to tools" }],
    footLabel: "RUNS ON COMPUTE YOU CHOOSE", chips: ["Cloud", "Partner cloud", "Your servers"],
  },
  private: {
    aria: "Your people and apps reach private models and data that ArimaLite deploys inside your own cloud account, cluster or servers",
    leftLabel: "YOUR PEOPLE", left: [{ t: "Employees", s: "signed-in access" }, { t: "Internal app", s: "private network" }, { t: "Partner", s: "limited access" }],
    hub: { t: "Private boundary", s: "Inside your environment", f: ["Access", "Isolate", "Audit"] },
    rightLabel: "INSIDE THE BOUNDARY", right: [{ t: "Private model", s: "prompts stay with you" }, { t: "Your data", s: "never leaves your side" }, { t: "Private agent", s: "runs in your network" }],
    footLabel: "DEPLOYED INSIDE", chips: ["Your cloud", "Your cluster", "Your servers"],
  },
  apps: {
    aria: "Users reach web apps, APIs and workers that ArimaRun builds, deploys and scales without you managing a cluster",
    leftLabel: "YOUR USERS", left: [{ t: "Browser", s: "web traffic" }, { t: "Mobile app", s: "API traffic" }, { t: "Partner API", s: "service calls" }],
    hub: { t: "ArimaRun", s: "Containers, no cluster", f: ["Build", "Deploy", "Scale"] },
    rightLabel: "YOUR PRODUCT", right: [{ t: "Web app", s: "scales with traffic" }, { t: "API service", s: "scales to zero when idle" }, { t: "Background worker", s: "runs jobs on demand" }],
    footLabel: "RUNS ON", chips: ["AWS", "Google Cloud", "Partner clouds"],
  },
  "platform-teams": {
    aria: "Several teams deploy through one platform with shared policy and access, into dev, staging and production environments",
    leftLabel: "YOUR TEAMS", left: [{ t: "Team A", s: "self-serve deploys" }, { t: "Team B", s: "self-serve deploys" }, { t: "Team C", s: "self-serve deploys" }],
    hub: { t: "One platform", s: "Shared guardrails", f: ["Policy", "Access", "Observe"] },
    rightLabel: "ENVIRONMENTS", right: [{ t: "Development", s: "fast, open iteration" }, { t: "Staging", s: "checked before release" }, { t: "Production", s: "versioned and governed" }],
    footLabel: "ACROSS YOUR INFRASTRUCTURE", chips: ["Clusters", "Clouds", "Servers"],
  },
  startups: {
    aria: "A product grows from prototype to launch on ArimaRun, starting small and scaling to zero when idle",
    leftLabel: "YOUR PRODUCT", left: [{ t: "Prototype", s: "ship in minutes" }, { t: "First users", s: "start small" }, { t: "Launch", s: "grow with demand" }],
    hub: { t: "ArimaRun", s: "Start small, grow later", f: ["Deploy", "Scale", "Support"] },
    rightLabel: "WHAT YOU SKIP", right: [{ t: "No cluster setup", s: "no Kubernetes upkeep" }, { t: "No idle waste", s: "scale to zero when quiet" }, { t: "No going alone", s: "our team helps you pick" }],
    footLabel: "RUNS ON", chips: ["Cloud", "Partner cloud", "Your servers"],
  },
};

export const SOLUTION_ART_SLUGS = Object.keys(SCENES);

export function SolutionArt({ slug, className = "" }: { slug: string; className?: string }) {
  const sc = SCENES[slug];
  if (!sc) return null;
  const rows = [64, 164, 264];
  const label = { fontSize: 10.5, fontWeight: 600, letterSpacing: 1.4, fill: "rgb(var(--art-dim))" } as const;
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label={sc.aria} xmlns="http://www.w3.org/2000/svg" fontFamily="var(--font-sans), sans-serif">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1="0" y1={20 + i * 52} x2="560" y2={20 + i * 52} stroke="rgb(var(--art-grid))" strokeOpacity="0.07" />)}

      <text x="24" y="34" {...label}>{sc.leftLabel}</text>
      <text x="228" y="34" {...label}>TECHARIMA</text>
      <text x="398" y="34" {...label}>{sc.rightLabel}</text>

      {rows.map((y, i) => (
        <g key={sc.left[i].t}>
          <rect x="24" y={y} width="112" height="52" rx="3" fill="rgb(var(--art-card))" stroke="rgb(var(--art-stroke))" />
          <rect x="36" y={y + 14} width="10" height="10" fill={i === 1 ? "var(--logo-red)" : "var(--logo-blue)"} />
          <text x="54" y={y + 23} fontSize="12" fontWeight="600" fill="rgb(var(--art-text))">{sc.left[i].t}</text>
          <text x="36" y={y + 41} fontSize="9.5" fill="rgb(var(--art-dim))">{sc.left[i].s}</text>
          <path d={`M136 ${y + 26} C 190 ${y + 26}, 190 176, 232 176`} fill="none" stroke={i === 1 ? "var(--logo-red)" : "var(--logo-blue)"} strokeWidth="1.6" strokeDasharray="5 5" />
        </g>
      ))}

      <rect x="232" y="100" width="130" height="152" rx="3" fill="#0b4a9e" stroke="#9cc9ff" strokeWidth="1.2" />
      <text x="297" y="128" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff">{sc.hub.t}</text>
      <text x="297" y="145" textAnchor="middle" fontSize="9.5" fill="#bcd7ff">{sc.hub.s}</text>
      {sc.hub.f.map((t, i) => (
        <g key={t}>
          <rect x="250" y={160 + i * 28} width="94" height="22" rx="2" fill="#07142e" stroke="#4d7fc7" strokeOpacity="0.7" />
          <circle cx="262" cy={171 + i * 28} r="3" fill="#4ade80" />
          <text x="272" y={175 + i * 28} fontSize="11" fill="#fff">{t}</text>
        </g>
      ))}

      {rows.map((y, i) => (
        <g key={sc.right[i].t}>
          <path d={`M362 176 C 380 176, 380 ${y + 26}, 398 ${y + 26}`} fill="none" stroke="var(--logo-blue)" strokeWidth="1.6" strokeDasharray="5 5" />
          <rect x="398" y={y} width="138" height="52" rx="3" fill="rgb(var(--art-card))" stroke="rgb(var(--art-stroke))" />
          <rect x="398" y={y} width="4" height="52" fill={i === 1 ? "rgb(var(--art-amber))" : "var(--logo-blue)"} />
          <text x="414" y={y + 22} fontSize="12" fontWeight="600" fill="rgb(var(--art-text))">{sc.right[i].t}</text>
          <text x="414" y={y + 40} fontSize="9.5" fill="rgb(var(--art-dim))">{sc.right[i].s}</text>
        </g>
      ))}

      <line x1="24" y1="352" x2="536" y2="352" stroke="rgb(var(--art-stroke))" />
      <text x="24" y="376" {...label}>{sc.footLabel}</text>
      {sc.chips.map((p, i) => (
        <g key={p} transform={`translate(${268 + i * 90} 362)`}>
          <rect width="82" height="26" rx="2" fill="rgb(var(--art-card))" stroke="rgb(var(--art-stroke))" />
          <text x="41" y="17" textAnchor="middle" fontSize="10.5" fill="rgb(var(--art-text))">{p}</text>
        </g>
      ))}
    </svg>
  );
}
