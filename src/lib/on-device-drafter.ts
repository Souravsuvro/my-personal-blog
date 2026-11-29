export type DrafterEvent =
  | { type: "progress"; file: string; pct: number }
  | { type: "status"; status: string; file: string }
  | { type: "ready" }
  | { type: "result"; text: string }
  | { type: "error"; message: string };

export type DrafterHandle = {
  load: () => void;
  generate: (text: string, instruction: string) => void;
  dispose: () => void;
};

export function startDrafter(onEvent: (event: DrafterEvent) => void): DrafterHandle {
  const worker = new Worker("/ai/drafter.worker.js", { type: "module" });
  worker.onmessage = (event: MessageEvent<DrafterEvent>) => {
    if (event.data && typeof event.data.type === "string") onEvent(event.data);
  };
  worker.onerror = () => {
    onEvent({ type: "error", message: "The on-device worker failed to start." });
  };
  return {
    load: () => worker.postMessage({ type: "load" }),
    generate: (text, instruction) => worker.postMessage({ type: "generate", text, instruction }),
    dispose: () => worker.terminate(),
  };
}
