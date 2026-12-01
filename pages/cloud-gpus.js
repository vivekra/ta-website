import Head from "next/head";
import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/solid";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Container from "../components/container";
import PopupWidget from "../components/popupWidget";

const CTA_URL = "https://cloud.techarima.com";

const products = [
  {
    name: "ArimaPods",
    tag: "Rent",
    title: "GPU pods on demand",
    body: "Pick a GPU, pick a container image, and get a running pod with SSH, Jupyter or an HTTP endpoint. Billed by usage, with no long-term commitment.",
    points: ["Spot (cheaper, interruptible) or Dedicated (SLA)", "Bring your own Docker image", "Persistent volumes"],
  },
  {
    name: "ArimaRun",
    tag: "Run",
    title: "Managed runtime for models and apps",
    body: "Deploy an LLM or a container and get an OpenAI-compatible endpoint. We place it on available capacity and handle restarts, so you ship the model, not the infrastructure.",
    points: ["Choose a model or bring a container", "Automatic restart on another node", "Pay for what is delivered"],
  },
  {
    name: "ArimaLite",
    tag: "Bring your own server",
    title: "Turn your server into a platform",
    body: "Install one agent on a VPS or GPU machine you already own. Deploy apps from Git with SSL, logs and backups, and optionally list spare GPU capacity to earn from it.",
    points: ["Works with the cheap server you already pay for", "Git deploy, SSL, monitoring", "Optional: rent out idle GPUs as a host"],
  },
];

// Indicative catalogue only. Prices are intentionally not published until set.
const gpuGroups = [
  {
    group: "80 GB and above",
    rows: [
      ["H200", "141 GB"],
      ["H100", "80 GB"],
      ["A100", "80 GB"],
    ],
  },
  {
    group: "48 GB",
    rows: [
      ["L40S", "48 GB"],
      ["RTX A6000", "48 GB"],
    ],
  },
  {
    group: "24 GB",
    rows: [
      ["RTX 4090", "24 GB"],
      ["RTX 3090", "24 GB"],
      ["L4", "24 GB"],
    ],
  },
];

const useCases = [
  ["LLM inference", "Serve open models behind an OpenAI-compatible endpoint."],
  ["Fine-tuning and training", "Run long jobs on dedicated GPUs with persistent storage."],
  ["Image and video generation", "Run diffusion workloads on consumer and workstation GPUs."],
  ["Learning and labs", "Low-cost spot GPUs for students, bootcamps and prototypes."],
];

const faqs = [
  [
    "What is the difference between ArimaPods, ArimaRun and ArimaLite?",
    "ArimaPods rents you a GPU container directly. ArimaRun runs a model or app for you on managed capacity and gives you an endpoint. ArimaLite lets you manage a server you already own, and optionally offer its GPUs to others.",
  ],
  [
    "What is Spot versus Dedicated?",
    "Spot capacity comes from individual and small providers. It is cheaper but can be reclaimed, so use it for development, batch work and non-sensitive data. Dedicated capacity comes from partner data centers with an uptime commitment and is meant for production.",
  ],
  [
    "Can I bring my own container?",
    "Yes. Any Linux container that supports GPU access can run on a pod.",
  ],
  [
    "Can I earn by renting out my own GPU?",
    "That is the Bring your own server option in ArimaLite. Hosts install an agent, pass a hardware check, and are paid for the time their machine is rented. Terms and payouts are published before hosting opens.",
  ],
  [
    "How is it billed?",
    "By usage. Rates per GPU are published when each tier opens. Early access users are told the rate before they deploy.",
  ],
  [
    "Is this live?",
    "ArimaPods, ArimaRun and ArimaLite are in early access. Request access and we will contact you as capacity opens.",
  ],
];

function PrimaryButton({ href, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener"
      className="px-8 py-4 text-lg font-medium text-center text-white bg-red-600 rounded-md">
      {children}
    </a>
  );
}

function SecondaryButton({ href, children }) {
  return (
    <a
      href={href}
      className="px-8 py-4 text-lg font-medium text-center text-[#00519d] border border-[#00519d] rounded-md dark:text-white dark:border-white">
      {children}
    </a>
  );
}

export default function CloudGpus() {
  return (
    <>
      <Head>
        <title>Cloud GPUs: ArimaPods, ArimaRun and ArimaLite | TechArima</title>
        <meta
          name="description"
          content="Rent GPU pods, run models on managed capacity, or bring your own server. ArimaPods, ArimaRun and ArimaLite from TechArima. Early access."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      {/* Hero */}
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest text-[#00519d] uppercase dark:text-sky-300">
            Cloud GPUs
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-gray-800 lg:text-6xl dark:text-white">
            Rent a GPU. Or bring your own server.
          </h1>
          <p className="py-5 text-xl leading-normal text-gray-500 xl:text-2xl dark:text-gray-300">
            One platform for GPU pods, managed model hosting, and a way to put your own hardware to work.
            Pay for usage, with no long-term commitment.
          </p>
          <div className="flex flex-col items-center justify-center space-y-3 sm:space-x-4 sm:space-y-0 sm:flex-row">
            <PrimaryButton href={CTA_URL}>Request early access</PrimaryButton>
            <SecondaryButton href="/contact">Talk to us</SecondaryButton>
          </div>
        </div>
      </Container>

      {/* Products */}
      <Container>
        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.name}
              className="p-8 bg-white border border-gray-200 rounded-xl dark:bg-trueGray-800 dark:border-trueGray-700">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-[#00519d] rounded-full">
                {p.tag}
              </span>
              <h2 className="mt-4 text-2xl font-bold text-gray-800 dark:text-white">{p.name}</h2>
              <h3 className="mt-1 text-lg font-medium text-gray-700 dark:text-gray-200">{p.title}</h3>
              <p className="mt-3 text-gray-500 dark:text-gray-300">{p.body}</p>
              <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300">
                {p.points.map((pt) => (
                  <li key={pt} className="flex">
                    <span className="mr-2 text-red-600">&#10003;</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* GPU catalogue */}
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest text-[#00519d] uppercase dark:text-sky-300">
            GPU catalogue
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-800 lg:text-4xl dark:text-white">
            Choose the GPU that fits the job.
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            Indicative models we plan to offer. Availability depends on supply, and rates are shared when you request access.
          </p>
        </div>
        <div className="max-w-3xl mx-auto mt-8 overflow-x-auto border border-gray-200 rounded-xl dark:border-trueGray-700">
          <table className="w-full text-left text-gray-700 dark:text-gray-200">
            <thead className="bg-gray-50 dark:bg-trueGray-800">
              <tr>
                <th className="px-5 py-3">GPU</th>
                <th className="px-5 py-3">VRAM</th>
                <th className="px-5 py-3">Spot</th>
                <th className="px-5 py-3">Dedicated</th>
              </tr>
            </thead>
            <tbody>
              {gpuGroups.map((g) => (
                <GroupRows key={g.group} group={g} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl mx-auto mt-3 text-sm text-center text-gray-500 dark:text-gray-400">
          Spot capacity can be reclaimed. Use Dedicated for production workloads.
        </p>
      </Container>

      {/* Use cases */}
      <Container>
        <h2 className="text-3xl font-bold text-center text-gray-800 lg:text-4xl dark:text-white">
          GPU cloud for every workload.
        </h2>
        <div className="grid gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map(([title, body]) => (
            <div key={title} className="p-6 bg-gray-50 rounded-xl dark:bg-trueGray-800">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
              <p className="mt-2 text-gray-500 dark:text-gray-300">{body}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Host */}
      <Container>
        <div className="p-8 text-white bg-[#00519d] rounded-xl lg:p-12">
          <h2 className="text-2xl font-medium lg:text-3xl">Have a server or GPU sitting idle?</h2>
          <p className="mt-2 text-lg text-white text-opacity-90">
            Bring your own server with ArimaLite. Install the agent, pass the hardware check, and list spare
            capacity for others to rent.
          </p>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener"
            className="inline-block px-8 py-3 mt-6 text-lg font-medium text-[#00519d] bg-white rounded-md">
            Become a host
          </a>
        </div>
      </Container>

      {/* FAQ */}
      <Container>
        <h2 className="text-3xl font-bold text-center text-gray-800 lg:text-4xl dark:text-white">
          Questions? Answers.
        </h2>
        <div className="w-full max-w-3xl p-2 mx-auto mt-6">
          {faqs.map(([q, a]) => (
            <div key={q} className="mb-4">
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex items-center justify-between w-full px-4 py-4 text-lg text-left text-gray-800 bg-gray-50 rounded-lg dark:bg-trueGray-800 dark:text-gray-200 focus:outline-none">
                      <span>{q}</span>
                      <ChevronUpIcon
                        className={`${open ? "transform rotate-180" : ""} w-5 h-5 text-[#00519d]`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-4 pt-4 pb-2 text-gray-500 dark:text-gray-300">
                      {a}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          ))}
        </div>
      </Container>

      {/* Closing CTA */}
      <Container>
        <div className="p-8 text-center text-white bg-[#00519d] rounded-xl lg:p-12">
          <h2 className="text-2xl font-medium lg:text-3xl">Start with the GPU you need.</h2>
          <p className="mt-2 text-lg text-white text-opacity-90">Early access is open. No minimums.</p>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener"
            className="inline-block px-8 py-3 mt-6 text-lg font-medium text-[#00519d] bg-white rounded-md">
            Request early access
          </a>
        </div>
      </Container>

      <Footer />
      <PopupWidget />
    </>
  );
}

function GroupRows({ group }) {
  return (
    <>
      <tr className="bg-gray-100 dark:bg-trueGray-900">
        <td colSpan={4} className="px-5 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
          {group.group}
        </td>
      </tr>
      {group.rows.map(([gpu, vram]) => (
        <tr key={gpu} className="border-t border-gray-100 dark:border-trueGray-700">
          <td className="px-5 py-3 font-medium">{gpu}</td>
          <td className="px-5 py-3">{vram}</td>
          <td className="px-5 py-3 text-gray-500 dark:text-gray-400">On request</td>
          <td className="px-5 py-3 text-gray-500 dark:text-gray-400">On request</td>
        </tr>
      ))}
    </>
  );
}
