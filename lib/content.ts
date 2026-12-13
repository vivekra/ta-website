// Detail-page copy for each solution and each platform capability.
// Only describes what the products are designed to do (early access). No prices, numbers or customer claims.

export type Detail = {
  slug: string;
  title: string;
  lead: string;
  get: [string, string][]; // [heading, text]
  steps: [string, string][];
  products: ("arimalite" | "arimarun" | "arimapods")[];
};

export const SOLUTION_DETAILS: Detail[] = [
  {
    slug: "models",
    title: "AI model hosting",
    lead: "Serve open-weight and custom models behind a production API, on the compute you choose.",
    get: [
      ["GPU and CPU serving", "Run models on GPU or CPU targets depending on size and latency needs."],
      ["API your apps can call", "OpenAI-compatible endpoints so existing clients and SDKs keep working."],
      ["Scale with demand", "Add replicas under load and scale down, including to zero, when idle."],
      ["Your choice of location", "Run on a public cloud, a partner cloud such as DigitalQ, your Kubernetes cluster or your own servers."],
    ],
    steps: [["Pick a model", "Choose an open-weight or custom model and the resources it needs."], ["Choose compute", "Select where it should run."], ["Call the endpoint", "Use the endpoint from your app and watch usage from one place."]],
    products: ["arimarun", "arimapods"],
  },
  {
    slug: "agents",
    title: "AI agents and voice",
    lead: "Run chat and voice assistants as always-on, managed services instead of scripts on a laptop.",
    get: [
      ["Always-on services", "Keep agents running, restarted and updated without manual work."],
      ["Secrets and configuration", "Store keys and settings per agent, kept out of your code."],
      ["Scale for peak hours", "Add capacity when conversations spike and release it afterwards."],
      ["Logs and metrics", "See what each agent is doing and how it is performing."],
    ],
    steps: [["Package the agent", "Bring a container or model-backed agent."], ["Deploy", "Release it to the target you picked."], ["Operate", "Roll out new versions and roll back if something breaks."]],
    products: ["arimalite", "arimarun"],
  },
  {
    slug: "private",
    title: "Private AI",
    lead: "Keep models and data inside infrastructure you control, with the same simple deployment experience.",
    get: [
      ["Your environment", "Deploy into your own cloud account, Kubernetes cluster or servers."],
      ["Data stays with you", "Prompts and outputs stay in the environment you choose."],
      ["Access control", "Limit who can deploy, view and change each workload."],
      ["Private networking", "Keep endpoints on private networks when you need to."],
    ],
    steps: [["Connect your environment", "Link your cluster or run the TechArima agent on your server."], ["Deploy privately", "Release the model or agent inside it."], ["Govern", "Track versions and changes in one place."]],
    products: ["arimalite"],
  },
  {
    slug: "apps",
    title: "Apps and SaaS",
    lead: "Ship web apps and APIs from a container image or Git repository without managing clusters.",
    get: [
      ["Docker in, service out", "Deploy any container that listens on a port."],
      ["HTTPS and domains", "Automatic certificates and your own custom domains."],
      ["Autoscaling", "Scale with traffic and scale to zero when there is none."],
      ["Safe releases", "Revisions, instant rollback and traffic splitting."],
    ],
    steps: [["Point to your code", "Give a container image or a Git repository."], ["Deploy", "Get a secure URL for the new revision."], ["Release safely", "Split traffic, then roll forward or back."]],
    products: ["arimarun"],
  },
  {
    slug: "platform-teams",
    title: "Platform teams",
    lead: "Give developers self-service deployments on your own Kubernetes, with guardrails you control.",
    get: [
      ["Attach your cluster", "Use existing Kubernetes clusters instead of starting over."],
      ["Self-service deploys", "Developers release services without filing tickets."],
      ["Consistent rollouts", "The same revision and rollback flow for every team."],
      ["Guardrails", "Access control and managed secrets across teams."],
    ],
    steps: [["Connect the cluster", "Register your Kubernetes cluster."], ["Set the rules", "Decide who can deploy where."], ["Let teams ship", "Developers deploy; you keep visibility."]],
    products: ["arimarun", "arimalite"],
  },
  {
    slug: "startups",
    title: "Startups and SMEs",
    lead: "Production-grade deployment without hiring a full infrastructure team.",
    get: [
      ["No cluster to run", "Skip the setup and upkeep of Kubernetes."],
      ["Start small", "Scale to zero while you are early and grow when traffic does."],
      ["AI and apps together", "Deploy your models and your product from the same place."],
      ["Talk to a person", "Our team and ArimaAI can help you choose a setup."],
    ],
    steps: [["Tell us what you build", "Describe your product and traffic."], ["Deploy", "Release your first service or model."], ["Grow", "Add environments, targets and teams as you need them."]],
    products: ["arimarun", "arimalite"],
  },
];

export const SUITE_DETAILS: Detail[] = [
  {
    slug: "deploy",
    title: "Deploy",
    lead: "Release from a container image, Git repository or model registry with one command.",
    get: [
      ["One flow for everything", "Models, agents and apps share the same deploy flow."],
      ["Git and image sources", "Deploy from a repository or a prebuilt container."],
      ["Revisions", "Every release is an immutable revision you can return to."],
      ["Any target", "Choose where each release runs."],
    ],
    steps: [["Choose a source", "Image, Git repo or model."], ["Pick a target", "Cloud, cluster or server."], ["Release", "Get a live URL or endpoint."]],
    products: ["arimalite", "arimarun"],
  },
  {
    slug: "serve",
    title: "Serve",
    lead: "GPU and CPU inference endpoints with OpenAI-compatible APIs.",
    get: [
      ["Inference endpoints", "Turn a model into a stable API."],
      ["OpenAI-compatible", "Keep your existing client code."],
      ["GPU or CPU", "Match hardware to the model."],
      ["Warm or cold", "Keep replicas ready or scale to zero."],
    ],
    steps: [["Select a model", "Open-weight or custom."], ["Allocate compute", "GPU or CPU resources."], ["Serve", "Call the endpoint from your app."]],
    products: ["arimalite"],
  },
  {
    slug: "scale",
    title: "Scale",
    lead: "Autoscale with demand, scale to zero and schedule GPUs efficiently.",
    get: [
      ["Autoscaling", "Add and remove replicas as load changes."],
      ["Scale to zero", "Idle services stop consuming compute."],
      ["GPU scheduling", "Place model workloads on available GPUs."],
      ["Limits", "Set minimum and maximum replicas per service."],
    ],
    steps: [["Set limits", "Choose minimum and maximum replicas."], ["Traffic arrives", "The platform adds capacity."], ["Traffic drops", "Capacity is released."]],
    products: ["arimarun", "arimalite"],
  },
  {
    slug: "connect",
    title: "Connect",
    lead: "Target public clouds such as AWS and Google Cloud, partner clouds such as DigitalQ, your Kubernetes cluster or your own servers. No single provider is required.",
    get: [
      ["Public clouds", "AWS, Google Cloud and other providers."],
      ["Partner clouds", "Cloud and GPU compute from alliance providers such as DigitalQ."],
      ["Your cluster", "Attach an existing Kubernetes cluster."],
      ["Your servers", "Bring your own server with a lightweight agent."],
    ],
    steps: [["Add a target", "Link an account, cluster or server."], ["Deploy to it", "Choose the target per release."], ["Move later", "Redeploy elsewhere without rewriting anything."]],
    products: ["arimalite", "arimarun"],
  },
  {
    slug: "observe",
    title: "Observe",
    lead: "Logs, metrics, latency and cost in one view.",
    get: [
      ["Logs", "Read service and model logs in one place."],
      ["Metrics", "Track requests, errors and resource use."],
      ["Latency", "See how fast endpoints respond."],
      ["Cost", "Understand what each workload consumes."],
    ],
    steps: [["Deploy", "Services report automatically."], ["Watch", "Open the dashboard."], ["Act", "Scale, roll back or fix."]],
    products: ["arimalite", "arimarun"],
  },
  {
    slug: "secure",
    title: "Secure and govern",
    lead: "Secrets, private networking, access control, versions and rollbacks.",
    get: [
      ["Secrets", "Keep keys and credentials out of code."],
      ["Private networking", "Limit exposure to the networks you choose."],
      ["Access control", "Decide who can deploy and change what."],
      ["Versions and rollbacks", "Track every change and return to a good state."],
    ],
    steps: [["Define access", "Set roles and permissions."], ["Store secrets", "Inject them at runtime."], ["Audit and roll back", "Review changes and revert."]],
    products: ["arimalite", "arimarun"],
  },
];
