import { Box, KeyRound, Library, Search, Upload } from "lucide-react";
import { IconBox, Section } from "./ui";

const SOURCES = [
  { icon: Library, title: "Model catalog", text: "Pick from a curated list of tested models. Each one shows its size, the GPU it needs, its licence and a recommended setup." },
  { icon: Search, title: "Hugging Face", text: "Paste a model ID from Hugging Face, the largest public registry of open-weight models, and we look up its size and the GPU it needs." },
  { icon: KeyRound, title: "Private and gated models", text: "Add your Hugging Face access token as a secret to use gated or private models. Accept the model's licence on Hugging Face first." },
  { icon: Upload, title: "Your own weights", text: "Upload custom or fine-tuned weights, or point to your own storage bucket." },
];

const SERVERS = [
  ["vLLM", "For production serving with many users. High throughput on GPUs and an OpenAI-compatible API."],
  ["Ollama", "For a simple, quick setup and smaller workloads."],
  ["Your own image", "Bring any model server as a container image."],
];

/** Model sources and runtime templates, shown on the AI model hosting solution page. */
export function ModelSources() {
  return (
    <Section eyebrow="Model sources" title="Where your model comes from." intro="A model is a set of weights. A model server loads it onto the GPU and serves an API. Choose both when you deploy.">
      <div className="grid gap-5 md:grid-cols-2">
        {SOURCES.map((s) => (
          <div key={s.title} className="card flex gap-4">
            <IconBox icon={s.icon} />
            <div>
              <h3 className="text-[19px] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1 text-[15px] text-dim">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 border-t border-line pt-8">
        <p className="eyebrow flex items-center gap-2"><Box size={16} aria-hidden /> Model server templates</p>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {SERVERS.map(([t, d]) => (
            <div key={t} className="card">
              <h3 className="text-[19px] font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[14px] text-dim">
          Model licences differ and some restrict commercial use, so each model shows its licence before you deploy. Model sources and templates are planned and are being built with our pilot teams.
        </p>
      </div>
    </Section>
  );
}
