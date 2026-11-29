import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import {
  type BriefInput,
  type BudgetBand,
  type CopyReport,
  type PromptInput,
  buildBrief,
  buildReplies,
  forgePrompt,
  scoreCopy,
} from "../lib/ai-desk";
import { startDrafter } from "../lib/on-device-drafter";

type Tab = "brief" | "reply" | "prompt" | "copy" | "device";

const TABS: { id: Tab; label: string }[] = [
  { id: "brief", label: "Brief" },
  { id: "reply", label: "Reply" },
  { id: "prompt", label: "Prompt" },
  { id: "copy", label: "Clarity" },
  { id: "device", label: "On-device" },
];

const INSTRUCTIONS = [
  "Make it shorter and concrete.",
  "Make the tone warmer, still professional.",
  "Turn this into three bullets a client can forward.",
  "Lead with the ask. Move background to the end.",
];

const emptyBrief = (): BriefInput => ({
  clientName: "",
  company: "",
  goal: "",
  audience: "",
  deadline: "",
  budget: "",
  notes: "",
});

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-sm text-inherit outline-none focus:border-indigo-400";

const AiDesk: React.FC = () => {
  const [tab, setTab] = useState<Tab>("brief");
  const [brief, setBrief] = useState<BriefInput>(emptyBrief);
  const [promptInput, setPromptInput] = useState<PromptInput>({
    role: "",
    task: "",
    context: "",
    format: "",
    constraints: "",
  });
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState("");
  const [deviceText, setDeviceText] = useState("");
  const [instruction, setInstruction] = useState(INSTRUCTIONS[0]);
  const [deviceStatus, setDeviceStatus] = useState("Not loaded. The model downloads only if you ask.");
  const [deviceProgress, setDeviceProgress] = useState<number | null>(null);
  const [deviceResult, setDeviceResult] = useState("");
  const [deviceBusy, setDeviceBusy] = useState(false);

  const briefText = useMemo(() => buildBrief(brief), [brief]);
  const replies = useMemo(() => buildReplies(brief), [brief]);
  const forged = useMemo(() => forgePrompt(promptInput), [promptInput]);
  const report = useMemo(() => scoreCopy(draft), [draft]);

  const markCopied = (id: string, ok: boolean) => {
    setCopied(ok ? id : "");
    if (ok) window.setTimeout(() => setCopied(""), 1600);
  };

  const runDevice = (mode: "load" | "generate") => {
    setDeviceBusy(true);
    setDeviceResult("");
    const handle = startDrafter((event) => {
      if (event.type === "progress") {
        setDeviceProgress(event.pct);
        setDeviceStatus(`Downloading ${event.file} · ${event.pct}%`);
      } else if (event.type === "status") {
        setDeviceStatus(event.file ? `${event.status} · ${event.file}` : event.status);
      } else if (event.type === "ready") {
        setDeviceProgress(100);
        setDeviceStatus("Model ready in this browser.");
        if (mode === "load") {
          setDeviceBusy(false);
          handle.dispose();
        }
      } else if (event.type === "result") {
        setDeviceResult(event.text);
        setDeviceStatus("Draft ready. It never left this device.");
        setDeviceBusy(false);
        handle.dispose();
      } else if (event.type === "error") {
        setDeviceStatus(event.message);
        setDeviceBusy(false);
        handle.dispose();
      }
    });
    if (mode === "load") handle.load();
    else handle.generate(deviceText || briefText, instruction);
  };

  return (
    <div className="container mx-auto px-4 pb-24 pt-28">
      <SEO
        title="AI Desk — free tools for clients | Sourav Sarker"
        description="Write a project brief, a reply, a reusable prompt, and a clarity score in the browser. Optional on-device rewrite. No API key and no per-use fee."
        url="https://my-personal-blog-ivory.vercel.app/tools"
        keywords="free AI tools, project brief, prompt builder, readability, on-device model"
      />

      <header className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.18em] text-indigo-300">Free for visitors</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">AI Desk</h1>
        <p className="mt-4 text-base leading-relaxed text-gray-300">
          Tools for people who want to hire, brief, or write with Sourav. The brief, reply, prompt,
          and clarity score run instantly on this page. The optional rewrite downloads a small model
          into your browser and does not call a paid API.
        </p>
      </header>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="AI Desk tools">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`h-11 shrink-0 rounded-full px-4 text-sm ${
              tab === item.id ? "bg-indigo-500 text-white" : "bg-white/5 text-gray-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "brief" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <BriefForm value={brief} onChange={setBrief} />
          <Output
            title="Brief"
            body={briefText}
            copied={copied === "brief"}
            onCopy={() => copyText(briefText).then((ok) => markCopied("brief", ok))}
          />
        </section>
      )}

      {tab === "reply" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm text-gray-300">
              Uses the brief fields. Fill those in first if this reads as a placeholder.
            </p>
            <Output
              title="Email"
              body={replies.email}
              copied={copied === "email"}
              onCopy={() => copyText(replies.email).then((ok) => markCopied("email", ok))}
            />
          </div>
          <Output
            title="WhatsApp"
            body={replies.whatsapp}
            copied={copied === "whatsapp"}
            onCopy={() => copyText(replies.whatsapp).then((ok) => markCopied("whatsapp", ok))}
          />
        </section>
      )}

      {tab === "prompt" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <PromptForm value={promptInput} onChange={setPromptInput} />
          <div className="space-y-4">
            <Output
              title="Prompt you can paste anywhere"
              body={forged.prompt}
              copied={copied === "prompt"}
              onCopy={() => copyText(forged.prompt).then((ok) => markCopied("prompt", ok))}
            />
            <ul className="space-y-2 text-sm text-gray-300">
              {forged.gaps.length === 0 ? (
                <li>The prompt has a role, a task, context, a format, and a limit.</li>
              ) : (
                forged.gaps.map((gap) => <li key={gap}>{gap}</li>)
              )}
            </ul>
          </div>
        </section>
      )}

      {tab === "copy" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <label className="block text-sm">
            Paste copy
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={14}
              className={`${fieldClass} mt-2`}
              placeholder="A homepage paragraph, an email, or a proposal."
            />
          </label>
          <CopyPanel report={report} />
        </section>
      )}

      {tab === "device" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-gray-300">
              SmolLM2 135M runs here, quantized, and is cached by the browser. First load is roughly
              100MB. Phones without WebGPU fall back to slower WASM. Nothing is sent to Sourav’s server.
            </p>
            <label className="block text-sm">
              Instruction
              <select
                value={instruction}
                onChange={(event) => setInstruction(event.target.value)}
                className={`${fieldClass} mt-2`}
              >
                {INSTRUCTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              Text
              <textarea
                value={deviceText}
                onChange={(event) => setDeviceText(event.target.value)}
                rows={10}
                className={`${fieldClass} mt-2`}
                placeholder="Leave empty to rewrite the brief from the first tab."
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={deviceBusy}
                onClick={() => runDevice("load")}
                className="h-11 rounded-full bg-white/10 px-4 text-sm disabled:opacity-50"
              >
                Load model
              </button>
              <button
                type="button"
                disabled={deviceBusy}
                onClick={() => runDevice("generate")}
                className="h-11 rounded-full bg-indigo-500 px-4 text-sm text-white disabled:opacity-50"
              >
                {deviceBusy ? "Working…" : "Rewrite on this device"}
              </button>
            </div>
            <p className="text-sm text-gray-400" role="status">
              {deviceStatus}
            </p>
            {deviceProgress !== null && (
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-indigo-400" style={{ width: `${deviceProgress}%` }} />
              </div>
            )}
          </div>
          <Output
            title="On-device draft"
            body={deviceResult || "The rewrite will show up here."}
            copied={copied === "device"}
            onCopy={() => copyText(deviceResult).then((ok) => markCopied("device", ok))}
          />
        </section>
      )}

      <p className="mx-auto mt-12 max-w-3xl text-sm text-gray-400">
        Ready to talk about the real project?{" "}
        <Link to="/#contact" className="text-indigo-300 underline">
          Use the contact form
        </Link>
        . Messages still go through EmailJS, and are saved on this device until Supabase keys are added.
      </p>
    </div>
  );
};

function BriefForm({ value, onChange }: { value: BriefInput; onChange: (next: BriefInput) => void }) {
  const set = (key: keyof BriefInput) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    onChange({ ...value, [key]: event.target.value });

  return (
    <div className="grid gap-3">
      <label className="text-sm">
        Your name
        <input value={value.clientName} onChange={set("clientName")} className={`${fieldClass} mt-1`} />
      </label>
      <label className="text-sm">
        Company
        <input value={value.company} onChange={set("company")} className={`${fieldClass} mt-1`} />
      </label>
      <label className="text-sm">
        Goal
        <textarea value={value.goal} onChange={set("goal")} rows={3} className={`${fieldClass} mt-1`} />
      </label>
      <label className="text-sm">
        Audience
        <input value={value.audience} onChange={set("audience")} className={`${fieldClass} mt-1`} />
      </label>
      <label className="text-sm">
        Deadline
        <input value={value.deadline} onChange={set("deadline")} className={`${fieldClass} mt-1`} />
      </label>
      <label className="text-sm">
        Budget band
        <select
          value={value.budget}
          onChange={(event) => onChange({ ...value, budget: event.target.value as BudgetBand })}
          className={`${fieldClass} mt-1`}
        >
          <option value="">Not stated</option>
          <option value="exploring">Still exploring</option>
          <option value="under-2k">Under USD 2,000</option>
          <option value="2-8k">USD 2,000–8,000</option>
          <option value="8k-plus">USD 8,000 or more</option>
        </select>
      </label>
      <label className="text-sm">
        Constraints
        <textarea value={value.notes} onChange={set("notes")} rows={3} className={`${fieldClass} mt-1`} />
      </label>
    </div>
  );
}

function PromptForm({ value, onChange }: { value: PromptInput; onChange: (next: PromptInput) => void }) {
  const set = (key: keyof PromptInput) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [key]: event.target.value });
  return (
    <div className="grid gap-3">
      {(
        [
          ["role", "Role", "a careful editor"],
          ["task", "Task", "rewrite this proposal so the ask is in the first sentence"],
          ["context", "Context", "the reader is a founder who will skim on a phone"],
          ["format", "Format", "one subject line and four short paragraphs"],
          ["constraints", "Constraints", "under 160 words, no invented metrics"],
        ] as const
      ).map(([key, label, placeholder]) => (
        <label key={key} className="text-sm">
          {label}
          {key === "task" || key === "context" || key === "constraints" ? (
            <textarea
              value={value[key]}
              onChange={set(key)}
              rows={3}
              placeholder={placeholder}
              className={`${fieldClass} mt-1`}
            />
          ) : (
            <input
              value={value[key]}
              onChange={set(key)}
              placeholder={placeholder}
              className={`${fieldClass} mt-1`}
            />
          )}
        </label>
      ))}
    </div>
  );
}

function Output({
  title,
  body,
  onCopy,
  copied,
}: {
  title: string;
  body: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div className="glassmorphism rounded-2xl p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button type="button" onClick={onCopy} className="h-10 rounded-full bg-white/10 px-3 text-sm">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-100">{body}</pre>
    </div>
  );
}

function CopyPanel({ report }: { report: CopyReport }) {
  return (
    <div className="glassmorphism rounded-2xl p-5 text-sm leading-relaxed">
      <h2 className="text-lg font-semibold">Clarity</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Words" value={String(report.words)} />
        <Stat label="Sentences" value={String(report.sentences)} />
        <Stat label="Words / sentence" value={String(report.avgSentence)} />
        <Stat label="Reading ease" value={report.readingEase === null ? "—" : `${report.readingEase} · ${report.grade}`} />
      </dl>
      <p className="mt-4 text-gray-300">
        Filler flagged: {report.fillers.length ? report.fillers.join(", ") : "none"}
      </p>
      {report.longSentences.length > 0 && (
        <div className="mt-3">
          <p className="text-gray-300">Long sentences</p>
          <ul className="mt-2 space-y-2">
            {report.longSentences.map((sentence) => (
              <li key={sentence}>{sentence}</li>
            ))}
          </ul>
        </div>
      )}
      <ul className="mt-4 space-y-2">
        {report.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-400">{label}</dt>
      <dd className="mt-1 text-base">{value}</dd>
    </div>
  );
}

export default AiDesk;
