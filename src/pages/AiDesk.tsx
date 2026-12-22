import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import {
  type BriefInput,
  type BudgetBand,
  type CopyReport,
  type PromptInput,
  type ServiceKind,
  EXAMPLE_BRIEF,
  SERVICE_OPTIONS,
  buildBrief,
  buildReplies,
  emptyBrief,
  forgePrompt,
  isBriefEmpty,
  scoreCopy,
  sketchScope,
} from "../lib/ai-desk";
import { startDrafter, type DrafterHandle } from "../lib/on-device-drafter";

type Tab = "brief" | "reply" | "scope" | "prompt" | "copy" | "device";

const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: "brief", label: "Brief", hint: "What you need" },
  { id: "reply", label: "Reply", hint: "Email & WhatsApp" },
  { id: "scope", label: "Scope", hint: "Phases & hours" },
  { id: "prompt", label: "Prompt", hint: "For any model" },
  { id: "copy", label: "Clarity", hint: "Score your text" },
  { id: "device", label: "On-device", hint: "Optional model" },
];

const INSTRUCTIONS = [
  "Make it shorter and concrete.",
  "Make the tone warmer, still professional.",
  "Turn this into three bullets a client can forward.",
  "Lead with the ask. Move background to the end.",
];

const STORAGE_KEY = "ai-desk-brief-v1";

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

function downloadText(filename: string, body: string) {
  const blob = new Blob([body], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400";

const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-200";
const mutedClass = "text-sm leading-relaxed text-slate-600 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none";

const AiDesk: React.FC = () => {
  const [tab, setTab] = useState<Tab>("brief");
  const [brief, setBrief] = useState<BriefInput>(() => {
    if (typeof window === "undefined") return emptyBrief();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyBrief();
      return { ...emptyBrief(), ...JSON.parse(raw) };
    } catch {
      return emptyBrief();
    }
  });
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
  const [deviceStatus, setDeviceStatus] = useState(
    "Model stays off until you ask. First download is ~100MB, then cached.",
  );
  const [deviceProgress, setDeviceProgress] = useState<number | null>(null);
  const [deviceResult, setDeviceResult] = useState("");
  const [deviceBusy, setDeviceBusy] = useState(false);
  const [deviceReady, setDeviceReady] = useState(false);
  const workerRef = useRef<DrafterHandle | null>(null);

  const briefText = useMemo(() => buildBrief(brief), [brief]);
  const replies = useMemo(() => buildReplies(brief), [brief]);
  const scope = useMemo(() => sketchScope(brief), [brief]);
  const forged = useMemo(() => forgePrompt(promptInput), [promptInput]);
  const report = useMemo(() => scoreCopy(draft), [draft]);
  const briefEmpty = isBriefEmpty(brief);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brief));
    } catch {
      /* private mode */
    }
  }, [brief]);

  useEffect(() => {
    return () => {
      workerRef.current?.dispose();
      workerRef.current = null;
    };
  }, []);

  const markCopied = (id: string, ok: boolean) => {
    setCopied(ok ? id : "");
    if (ok) window.setTimeout(() => setCopied(""), 1600);
  };

  const ensureWorker = () => {
    if (!workerRef.current) {
      workerRef.current = startDrafter((event) => {
        if (event.type === "progress") {
          setDeviceProgress(event.pct);
          setDeviceStatus(`Downloading ${event.file} · ${event.pct}%`);
        } else if (event.type === "status") {
          setDeviceStatus(event.file ? `${event.status} · ${event.file}` : event.status);
        } else if (event.type === "ready") {
          setDeviceProgress(100);
          setDeviceReady(true);
          setDeviceStatus("Model ready in this browser.");
          setDeviceBusy(false);
        } else if (event.type === "result") {
          setDeviceResult(event.text);
          setDeviceStatus("Draft ready. It never left this device.");
          setDeviceBusy(false);
        } else if (event.type === "error") {
          setDeviceStatus(event.message);
          setDeviceBusy(false);
        }
      });
    }
    return workerRef.current;
  };

  const runDevice = (mode: "load" | "generate") => {
    setDeviceBusy(true);
    if (mode === "generate") setDeviceResult("");
    const handle = ensureWorker();
    if (mode === "load") handle.load();
    else handle.generate(deviceText || briefText, instruction);
  };

  return (
    <div className="container mx-auto px-4 pb-24 pt-28">
      <SEO
        title="AI Desk — free tools for clients | Sourav Sarker"
        description="Write a project brief, reply, scope sketch, and prompt in the browser. Score copy for clarity. Optional on-device rewrite. No API key."
        url="https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app/tools"
        keywords="free AI tools, project brief, prompt builder, readability, on-device model, client intake"
      />

      <header className="mx-auto max-w-3xl text-center md:text-left">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Free · no API key · stays on this page
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
          AI Desk
        </h1>
        <p className={`mx-auto mt-4 max-w-2xl md:mx-0 ${mutedClass}`}>
          Built so clients can brief you in minutes instead of a week of back-and-forth. Fill a brief,
          copy a ready email or WhatsApp message, grab a scope sketch, and score your own copy —
          all in the browser.
        </p>
        <ol className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
          {["1. Fill the brief", "2. Copy reply or scope", "3. Send or book a call"].map((step) => (
            <li
              key={step}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {step}
            </li>
          ))}
        </ol>
      </header>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="AI Desk tools">
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex h-12 shrink-0 flex-col justify-center rounded-2xl px-4 text-left transition ${
                active
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              }`}
            >
              <span className="text-sm font-semibold leading-none">{item.label}</span>
              <span
                className={`mt-1 text-[11px] leading-none ${
                  active ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.hint}
              </span>
            </button>
          );
        })}
      </div>

      {tab === "brief" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBrief(EXAMPLE_BRIEF)}
                className="h-10 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:border-indigo-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-100"
              >
                Load example
              </button>
              <button
                type="button"
                onClick={() => setBrief(emptyBrief())}
                className="h-10 rounded-full px-4 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                Clear
              </button>
              <span className="self-center text-xs text-slate-500 dark:text-slate-400">Autosaved on this device</span>
            </div>
            <BriefForm value={brief} onChange={setBrief} />
          </div>
          <div className="lg:sticky lg:top-24">
            <Output
              title="Brief"
              body={briefText}
              empty={briefEmpty}
              emptyHint="Fill the form or load the example. The brief updates as you type."
              copied={copied === "brief"}
              onCopy={() => copyText(briefText).then((ok) => markCopied("brief", ok))}
              onDownload={() => downloadText("project-brief.md", briefText)}
            />
          </div>
        </section>
      )}

      {tab === "reply" && (
        <section className="mt-6 space-y-4">
          {briefEmpty && (
            <p className={`${cardClass} ${mutedClass}`}>
              The reply uses your brief. Switch to{" "}
              <button type="button" className="font-medium text-indigo-600 dark:text-indigo-300" onClick={() => setTab("brief")}>
                Brief
              </button>{" "}
              and load the example or fill a few fields first.
            </p>
          )}
          <div className="grid gap-6 lg:grid-cols-2">
            <Output
              title="Email"
              body={replies.email}
              copied={copied === "email"}
              onCopy={() => copyText(replies.email).then((ok) => markCopied("email", ok))}
            />
            <div className="space-y-3">
              <Output
                title="WhatsApp"
                body={replies.whatsapp}
                copied={copied === "whatsapp"}
                onCopy={() => copyText(replies.whatsapp).then((ok) => markCopied("whatsapp", ok))}
              />
              <a
                href={replies.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-5 text-sm font-medium text-white hover:bg-emerald-500"
              >
                Open in WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}

      {tab === "scope" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Scope sketch</h2>
            <p className={`mt-2 ${mutedClass}`}>
              A transparent starting point from the service and budget you chose — not a fixed quote.
              Sourav will confirm after reading the brief.
            </p>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phase 1</dt>
                <dd className="mt-1 text-sm text-slate-800 dark:text-slate-100">{scope.phase1}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phase 2</dt>
                <dd className="mt-1 text-sm text-slate-800 dark:text-slate-100">{scope.phase2}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phase 3</dt>
                <dd className="mt-1 text-sm text-slate-800 dark:text-slate-100">{scope.phase3}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Effort band</dt>
                <dd className="mt-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">{scope.hoursBand}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Assumption</dt>
                <dd className="mt-1 text-sm text-slate-800 dark:text-slate-100">{scope.assumption}</dd>
              </div>
            </dl>
          </div>
          <div className="space-y-4">
            <Output
              title="Scope as text"
              body={[`Service: ${brief.service || "not chosen"}`, `Budget: ${brief.budget || "not stated"}`, ``, `Phase 1 — ${scope.phase1}`, `Phase 2 — ${scope.phase2}`, `Phase 3 — ${scope.phase3}`, ``, `Effort: ${scope.hoursBand}`, `Assumption: ${scope.assumption}`].join("\n")}
              copied={copied === "scope"}
              onCopy={() =>
                copyText(
                  [`Phase 1 — ${scope.phase1}`, `Phase 2 — ${scope.phase2}`, `Phase 3 — ${scope.phase3}`, `Effort: ${scope.hoursBand}`, `Assumption: ${scope.assumption}`].join("\n"),
                ).then((ok) => markCopied("scope", ok))
              }
            />
            <p className={mutedClass}>
              Prefer a human review?{" "}
              <Link to="/#contact" className="font-medium text-indigo-600 underline dark:text-indigo-300">
                Send the brief via contact
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {tab === "prompt" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
          <PromptForm value={promptInput} onChange={setPromptInput} />
          <div className="space-y-4 lg:sticky lg:top-24">
            <Output
              title="Prompt you can paste anywhere"
              body={forged.prompt}
              copied={copied === "prompt"}
              onCopy={() => copyText(forged.prompt).then((ok) => markCopied("prompt", ok))}
            />
            <ul className={`space-y-2 ${mutedClass}`}>
              {forged.gaps.length === 0 ? (
                <li className="text-emerald-700 dark:text-emerald-300">Ready — role, task, context, format, and limit are set.</li>
              ) : (
                forged.gaps.map((gap) => (
                  <li key={gap} className="flex gap-2">
                    <span className="text-amber-600 dark:text-amber-300">·</span>
                    <span>{gap}</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>
      )}

      {tab === "copy" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
          <label className={labelClass}>
            Paste copy
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={14}
              className={`${fieldClass} mt-2`}
              placeholder="Homepage paragraph, email, or proposal section…"
            />
          </label>
          <CopyPanel report={report} />
        </section>
      )}

      {tab === "device" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <p className={mutedClass}>
              Optional. SmolLM2 135M runs in your browser (WebGPU when available, WASM otherwise).
              Nothing is sent to Sourav’s server. Prefer the Brief and Reply tabs if you only need intake.
            </p>
            <label className={labelClass}>
              Instruction
              <select value={instruction} onChange={(event) => setInstruction(event.target.value)} className={`${fieldClass} mt-2`}>
                {INSTRUCTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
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
                className="h-11 rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 disabled:opacity-50 dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                {deviceReady ? "Reload model" : "Load model"}
              </button>
              <button
                type="button"
                disabled={deviceBusy}
                onClick={() => runDevice("generate")}
                className="h-11 rounded-full bg-indigo-600 px-4 text-sm font-medium text-white disabled:opacity-50"
              >
                {deviceBusy ? "Working…" : "Rewrite on this device"}
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400" role="status">
              {deviceStatus}
            </p>
            {deviceProgress !== null && (
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <div className="h-full bg-indigo-500 transition-all" style={{ width: `${deviceProgress}%` }} />
              </div>
            )}
          </div>
          <Output
            title="On-device draft"
            body={deviceResult || "The rewrite will show up here."}
            empty={!deviceResult}
            emptyHint="Load the model once, then rewrite. Output stays on this device."
            copied={copied === "device"}
            onCopy={() => copyText(deviceResult).then((ok) => markCopied("device", ok))}
          />
        </section>
      )}

      <div className={`${cardClass} mx-auto mt-12 max-w-3xl`}>
        <p className="text-sm font-medium text-slate-900 dark:text-white">Done with the tools?</p>
        <p className={`mt-1 ${mutedClass}`}>
          Paste the brief into the contact form, or open the WhatsApp draft from the Reply tab. Faster intake means fewer discovery calls before a real estimate.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/#contact" className="inline-flex h-11 items-center justify-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white">
            Contact form
          </Link>
          <button
            type="button"
            onClick={() => setTab("reply")}
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 px-5 text-sm font-medium text-slate-800 dark:border-white/15 dark:text-slate-100"
          >
            Open Reply tab
          </button>
        </div>
      </div>
    </div>
  );
};

function BriefForm({ value, onChange }: { value: BriefInput; onChange: (next: BriefInput) => void }) {
  const set =
    (key: keyof BriefInput) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      onChange({ ...value, [key]: event.target.value });

  return (
    <div className="grid gap-4">
      <div>
        <p className={labelClass}>Service</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((opt) => {
            const active = value.service === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...value, service: opt.id as ServiceKind })}
                className={`h-10 rounded-full px-3 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
      <label className={labelClass}>
        Your name
        <input value={value.clientName} onChange={set("clientName")} placeholder="e.g. Amina Rahman" className={`${fieldClass} mt-1.5`} />
      </label>
      <label className={labelClass}>
        Company
        <input value={value.company} onChange={set("company")} placeholder="Optional" className={`${fieldClass} mt-1.5`} />
      </label>
      <label className={labelClass}>
        Goal
        <textarea value={value.goal} onChange={set("goal")} rows={3} placeholder="What should be true when this is done?" className={`${fieldClass} mt-1.5`} />
      </label>
      <label className={labelClass}>
        Audience
        <input value={value.audience} onChange={set("audience")} placeholder="Who will use or buy from the result?" className={`${fieldClass} mt-1.5`} />
      </label>
      <label className={labelClass}>
        Deadline
        <input value={value.deadline} onChange={set("deadline")} placeholder="e.g. Soft launch in 6 weeks" className={`${fieldClass} mt-1.5`} />
      </label>
      <label className={labelClass}>
        Budget band
        <select value={value.budget} onChange={(event) => onChange({ ...value, budget: event.target.value as BudgetBand })} className={`${fieldClass} mt-1.5`}>
          <option value="">Not stated</option>
          <option value="exploring">Still exploring</option>
          <option value="under-2k">Under USD 2,000</option>
          <option value="2-8k">USD 2,000–8,000</option>
          <option value="8k-plus">USD 8,000 or more</option>
        </select>
      </label>
      <label className={labelClass}>
        Constraints
        <textarea value={value.notes} onChange={set("notes")} rows={3} placeholder="Must-haves, must-nots, tech, languages…" className={`${fieldClass} mt-1.5`} />
      </label>
    </div>
  );
}

function PromptForm({ value, onChange }: { value: PromptInput; onChange: (next: PromptInput) => void }) {
  const set =
    (key: keyof PromptInput) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ ...value, [key]: event.target.value });
  return (
    <div className="grid gap-4">
      {(
        [
          ["role", "Role", "a careful editor"],
          ["task", "Task", "rewrite this proposal so the ask is in the first sentence"],
          ["context", "Context", "the reader is a founder who will skim on a phone"],
          ["format", "Format", "one subject line and four short paragraphs"],
          ["constraints", "Constraints", "under 160 words, no invented metrics"],
        ] as const
      ).map(([key, label, placeholder]) => (
        <label key={key} className={labelClass}>
          {label}
          {key === "task" || key === "context" || key === "constraints" ? (
            <textarea value={value[key]} onChange={set(key)} rows={3} placeholder={placeholder} className={`${fieldClass} mt-1.5`} />
          ) : (
            <input value={value[key]} onChange={set(key)} placeholder={placeholder} className={`${fieldClass} mt-1.5`} />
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
  onDownload,
  empty,
  emptyHint,
}: {
  title: string;
  body: string;
  onCopy: () => void;
  copied: boolean;
  onDownload?: () => void;
  empty?: boolean;
  emptyHint?: string;
}) {
  return (
    <div className={cardClass}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
        <div className="flex gap-2">
          {onDownload && (
            <button type="button" onClick={onDownload} className="h-10 rounded-full border border-slate-200 px-3 text-sm font-medium text-slate-700 dark:border-white/15 dark:text-slate-200">
              Download
            </button>
          )}
          <button type="button" onClick={onCopy} className="h-10 rounded-full bg-slate-900 px-3 text-sm font-medium text-white dark:bg-indigo-600">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      {empty && emptyHint ? (
        <p className={mutedClass}>{emptyHint}</p>
      ) : (
        <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-800 dark:text-slate-100">{body}</pre>
      )}
    </div>
  );
}

function CopyPanel({ report }: { report: CopyReport }) {
  return (
    <div className={`${cardClass} text-sm leading-relaxed`}>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Clarity</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Words" value={String(report.words)} />
        <Stat label="Sentences" value={String(report.sentences)} />
        <Stat label="Words / sentence" value={String(report.avgSentence)} />
        <Stat label="Reading ease" value={report.readingEase === null ? "—" : `${report.readingEase} · ${report.grade}`} />
      </dl>
      <p className={`mt-4 ${mutedClass}`}>Filler flagged: {report.fillers.length ? report.fillers.join(", ") : "none"}</p>
      {report.longSentences.length > 0 && (
        <div className="mt-3">
          <p className="font-medium text-slate-800 dark:text-slate-100">Long sentences</p>
          <ul className="mt-2 space-y-2 text-slate-700 dark:text-slate-200">
            {report.longSentences.map((sentence) => (
              <li key={sentence}>{sentence}</li>
            ))}
          </ul>
        </div>
      )}
      <ul className={`mt-4 space-y-2 ${mutedClass}`}>
        {report.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3 dark:bg-white/5">
      <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{value}</dd>
    </div>
  );
}

export default AiDesk;
