/**
 * On-device drafter. The model stays in the visitor's browser.
 * Single-threaded WASM avoids cross-origin isolation headers that would
 * break Calendly, analytics, and the rest of the site.
 */
const MODEL_ID = "onnx-community/SmolLM2-135M-Instruct";

let generator = null;
let loading = null;

function post(message) {
  self.postMessage(message);
}

async function loadModel() {
  if (generator) return generator;
  if (loading) return loading;

  loading = (async () => {
    const { pipeline, env } = await import(
      "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1"
    );
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    if (env.backends?.onnx?.wasm) {
      env.backends.onnx.wasm.numThreads = 1;
    }

    const hasGpu = typeof navigator !== "undefined" && "gpu" in navigator;
    const device = hasGpu ? "webgpu" : "wasm";
    post({ type: "status", status: "download", file: device });

    try {
      generator = await pipeline("text-generation", MODEL_ID, {
        dtype: "q4",
        device,
        progress_callback: (update) => {
          if (update.status === "progress" && update.total) {
            post({
              type: "progress",
              file: update.file || "weights",
              pct: Math.min(100, Math.round((100 * update.loaded) / update.total)),
            });
          } else if (update.status) {
            post({ type: "status", status: update.status, file: update.file || "" });
          }
        },
      });
    } catch (gpuError) {
      if (device === "wasm") throw gpuError;
      post({ type: "status", status: "wasm-fallback", file: "" });
      generator = await pipeline("text-generation", MODEL_ID, {
        dtype: "q4",
        device: "wasm",
        progress_callback: (update) => {
          if (update.status === "progress" && update.total) {
            post({
              type: "progress",
              file: update.file || "weights",
              pct: Math.min(100, Math.round((100 * update.loaded) / update.total)),
            });
          }
        },
      });
    }

    post({ type: "ready" });
    return generator;
  })();

  try {
    return await loading;
  } catch (error) {
    loading = null;
    throw error;
  }
}

function readGenerated(result) {
  const item = Array.isArray(result) ? result[0] : result;
  const generated = item && item.generated_text;
  if (typeof generated === "string") return generated.trim();
  if (Array.isArray(generated)) {
    const assistant = [...generated].reverse().find((message) => message && message.role === "assistant");
    if (assistant && typeof assistant.content === "string") return assistant.content.trim();
  }
  return "";
}

self.onmessage = async (event) => {
  const data = event.data || {};
  try {
    if (data.type === "load") {
      await loadModel();
      return;
    }
    if (data.type !== "generate") return;

    const source = String(data.text || "").slice(0, 1200);
    const instruction = String(data.instruction || "Rewrite this so a client can act on it.");
    if (!source.trim()) {
      post({ type: "error", message: "Add some text first." });
      return;
    }

    const model = await loadModel();
    const result = await model(
      [
        {
          role: "system",
          content: "You rewrite text. Return only the rewrite. Do not add facts that were not in the source.",
        },
        { role: "user", content: `${instruction}\n\n${source}` },
      ],
      { max_new_tokens: 160, temperature: 0.3, do_sample: true, return_full_text: false },
    );
    const text = readGenerated(result);
    if (!text) {
      post({ type: "error", message: "The on-device model returned an empty draft. Try a shorter paragraph." });
      return;
    }
    post({ type: "result", text });
  } catch (error) {
    post({
      type: "error",
      message: error instanceof Error ? error.message : "The on-device model could not run in this browser.",
    });
  }
};
