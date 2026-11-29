export type BudgetBand = "" | "exploring" | "under-2k" | "2-8k" | "8k-plus";

export type BriefInput = {
  clientName: string;
  company: string;
  goal: string;
  audience: string;
  deadline: string;
  budget: BudgetBand;
  notes: string;
};

export type PromptInput = {
  role: string;
  task: string;
  context: string;
  format: string;
  constraints: string;
};

export type CopyReport = {
  words: number;
  sentences: number;
  avgSentence: number;
  syllables: number;
  readingEase: number | null;
  grade: string;
  fillers: string[];
  longSentences: string[];
  notes: string[];
};

const FILLERS = [
  "just",
  "really",
  "very",
  "basically",
  "actually",
  "literally",
  "simply",
  "in order to",
  "it is important to note",
  "as you know",
];

const BUDGET_LABEL: Record<BudgetBand, string> = {
  "": "Not stated",
  exploring: "Still exploring",
  "under-2k": "Under USD 2,000",
  "2-8k": "USD 2,000–8,000",
  "8k-plus": "USD 8,000 or more",
};

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function orFallback(value: string, fallback: string): string {
  const next = clean(value);
  return next || fallback;
}

export function budgetLabel(band: BudgetBand): string {
  return BUDGET_LABEL[band];
}

export function buildBrief(input: BriefInput): string {
  const name = orFallback(input.clientName, "the client");
  const company = clean(input.company);
  const who = company ? `${name} (${company})` : name;
  const goal = orFallback(input.goal, "a web project with Sourav Sarker");
  const audience = orFallback(input.audience, "the people who will use the result");
  const deadline = orFallback(input.deadline, "flexible");
  const notes = clean(input.notes);

  const lines = [
    `# Project brief`,
    ``,
    `Prepared for a conversation with Sourav Sarker.`,
    ``,
    `- Client: ${who}`,
    `- Goal: ${goal}`,
    `- Audience: ${audience}`,
    `- Deadline: ${deadline}`,
    `- Budget band: ${budgetLabel(input.budget)}`,
  ];
  if (notes) {
    lines.push(`- Constraints and notes: ${notes}`);
  }
  lines.push(
    ``,
    `## What “done” means`,
    ``,
    `A first version that a visitor can open, understand, and act on — without placeholder copy standing in for the real offer.`,
    ``,
    `## Suggested first reply`,
    ``,
    `Confirm the goal, name what is out of scope, and propose one concrete next step (a short call or a written estimate).`,
  );
  return lines.join("\n");
}

export function buildReplies(input: BriefInput): { email: string; whatsapp: string } {
  const name = orFallback(input.clientName, "there");
  const goal = orFallback(input.goal, "the project we discussed");
  const deadline = clean(input.deadline);
  const budget = input.budget ? ` Budget band: ${budgetLabel(input.budget)}.` : "";
  const notes = clean(input.notes);
  const when = deadline ? ` Timing: ${deadline}.` : "";
  const extra = notes ? ` Notes: ${notes}` : "";

  const email = [
    `Subject: ${goal}`,
    ``,
    `Hello Sourav,`,
    ``,
    `I'm ${name}. I'd like help with this: ${goal}.`,
    ``,
    `Who it's for: ${orFallback(input.audience, "I'll confirm on a call.")}`,
    `${when}${budget}${extra}`.trim(),
    ``,
    `Could you reply with what you'd need from me to give a realistic scope?`,
    ``,
    `Thank you,`,
    name,
  ]
    .filter((line, index, all) => !(line === "" && all[index - 1] === ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  const whatsapp = `Hi Sourav, I'm ${name}. I need help with: ${goal}.${when}${budget} Can you tell me the next step?`;

  return { email, whatsapp: clean(whatsapp) };
}

export function forgePrompt(input: PromptInput): { prompt: string; gaps: string[] } {
  const role = orFallback(input.role, "a careful product writer");
  const task = orFallback(input.task, "rewrite the draft so a client can act on it");
  const context = orFallback(input.context, "No extra context was provided.");
  const format = orFallback(input.format, "short paragraphs a non-expert can read aloud");
  const constraints = orFallback(
    input.constraints,
    "Do not invent facts, prices, or testimonials. If something is missing, say so.",
  );

  const gaps: string[] = [];
  if (clean(input.task).length < 12) gaps.push("The task is very short. Name the verb and the result.");
  if (!clean(input.context)) gaps.push("Add context: who this is for, and what they already know.");
  if (!clean(input.format)) gaps.push("Say what the answer should look like (email, bullets, headline).");
  if (!clean(input.constraints)) gaps.push("Add a limit: length, tone, or “do not invent numbers”.");

  const prompt = [
    `You are ${role}.`,
    ``,
    `Task: ${task}`,
    ``,
    `Context: ${context}`,
    ``,
    `Output format: ${format}`,
    ``,
    `Constraints: ${constraints}`,
    ``,
    `If the input is missing a fact you would need, ask one question instead of guessing.`,
  ].join("\n");

  return { prompt, gaps };
}

function syllablesIn(word: string): number {
  const cleaned = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!cleaned) return 0;
  if (cleaned.length <= 3) return 1;
  const stripped = cleaned
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "");
  const groups = stripped.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function scoreCopy(raw: string): CopyReport {
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text) {
    return {
      words: 0,
      sentences: 0,
      avgSentence: 0,
      syllables: 0,
      readingEase: null,
      grade: "Empty",
      fillers: [],
      longSentences: [],
      notes: ["Paste a paragraph to score it. Nothing leaves this browser."],
    };
  }

  const words = text.split(/\s+/).filter(Boolean);
  const sentences = sentencesOf(text);
  const sentenceCount = Math.max(1, sentences.length);
  const syllables = words.reduce((sum, word) => sum + syllablesIn(word), 0);
  const avgSentence = Math.round((words.length / sentenceCount) * 10) / 10;
  const readingEase =
    Math.round((206.835 - 1.015 * (words.length / sentenceCount) - 84.6 * (syllables / words.length)) * 10) /
    10;

  let grade = "Standard";
  if (readingEase >= 70) grade = "Easy";
  else if (readingEase >= 50) grade = "Plain";
  else if (readingEase >= 30) grade = "Dense";
  else grade = "Hard";

  const lower = text.toLowerCase();
  const fillers = FILLERS.filter((phrase) => {
    if (phrase.includes(" ")) return lower.includes(phrase);
    return new RegExp(`\\b${phrase}\\b`, "i").test(text);
  });

  const longSentences = sentences.filter((sentence) => sentence.split(/\s+/).length > 28).slice(0, 3);

  const notes: string[] = [];
  if (avgSentence > 22) notes.push("Sentences are long. Split any line you would not say in one breath.");
  if (fillers.length) notes.push("Cut the flagged filler words. The sentence usually works without them.");
  if (readingEase < 50) notes.push("A client skimming on a phone will struggle. Lead with the ask, then the detail.");
  if (!notes.length) notes.push("This is readable. Check that every claim is something you can stand behind.");

  return {
    words: words.length,
    sentences: sentences.length,
    avgSentence,
    syllables,
    readingEase,
    grade,
    fillers,
    longSentences,
    notes,
  };
}
