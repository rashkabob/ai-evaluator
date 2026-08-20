var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json({ limit: "10mb" }));
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}
async function safeGenerateContent(ai, promptText) {
  const modelsToTry = ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-3.7-flash"];
  for (const model of modelsToTry) {
    try {
      const t0 = Date.now();
      const response = await ai.models.generateContent({
        model,
        contents: promptText
      });
      const latency = parseFloat(((Date.now() - t0) / 1e3).toFixed(1));
      const text = response.text?.trim() || "";
      if (text) {
        return { text, latency };
      }
    } catch (err) {
      continue;
    }
  }
  return null;
}
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: (/* @__PURE__ */ new Date()).toISOString() });
});
app.post("/api/convert-prompt", async (req, res) => {
  try {
    const { prompt, attachments = [] } = req.body;
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Prompt is required" });
    }
    const ai = getGeminiClient();
    if (ai) {
      const convertPromptText = `You are an expert prompt engineer specializing in migrating OpenAI prompts to AWS Bedrock Anthropic Claude formatted prompts.
Convert the following user prompt into an optimal Claude/Bedrock structured prompt. Use standard Anthropic best practices: XML tags like <instructions>, <context>, <documents>, and explicit output formatting. Keep it concise, natural, and directly actionable.

User Prompt:
${prompt}

${attachments.length > 0 ? `Attachments present: ${attachments.map((a) => a.name).join(", ")}` : ""}

Output ONLY the converted prompt text without extra conversational wrapper.`;
      const genResult = await safeGenerateContent(ai, convertPromptText);
      if (genResult && genResult.text) {
        return res.json({ convertedPrompt: genResult.text });
      }
    }
    let converted = `<instructions>
${prompt}
</instructions>`;
    if (attachments.length > 0) {
      converted = `<context>
Referenced Attachments: ${attachments.map((a) => a.name).join(", ")}
</context>

` + converted;
    }
    return res.json({ convertedPrompt: converted });
  } catch (error) {
    console.error("Error converting prompt:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});
app.post("/api/evaluate", async (req, res) => {
  try {
    const { prompt, convertedPrompt, openaiModel = "GPT-3.5", bedrockModel = "Sonnet 3.5" } = req.body;
    const ai = getGeminiClient();
    let openaiOutput = "";
    let bedrockOutput = "";
    let openaiLatency = 3.8;
    let bedrockLatency = 3.2;
    if (ai) {
      const promptOpenAI = `You are simulating the response style of OpenAI's ${openaiModel}. Respond directly and accurately to:
${prompt}`;
      const resOpenAI = await safeGenerateContent(ai, promptOpenAI);
      if (resOpenAI) {
        openaiOutput = resOpenAI.text;
        openaiLatency = resOpenAI.latency;
      }
      const promptBedrock = `You are simulating AWS Bedrock's Anthropic Claude (${bedrockModel}). Respond with Claude's signature structured and thoughtful tone to the prompt:
${convertedPrompt || prompt}`;
      const resBedrock = await safeGenerateContent(ai, promptBedrock);
      if (resBedrock) {
        bedrockOutput = resBedrock.text;
        bedrockLatency = resBedrock.latency;
      }
    }
    if (!openaiOutput) {
      openaiOutput = prompt.length > 80 ? `Here is the evaluation response based on your query with ${openaiModel}:

${prompt.slice(0, 120)}... Key details have been synthesized with standard OpenAI output formatting.` : `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam quis est varius fringilla. Pellentesque placerat vestibulum lorem sed porta.`;
      openaiLatency = openaiLatency || 3.8;
    }
    if (!bedrockOutput) {
      bedrockOutput = convertedPrompt && convertedPrompt.length > 80 ? `<response>
Processed via AWS Bedrock ${bedrockModel}:

${convertedPrompt.slice(0, 120)}...
Structured analysis and key takeaways mapped systematically.
</response>` : `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam quis est varius fringilla. Pellentesque placerat vestibulum lorem sed porta.`;
      bedrockLatency = bedrockLatency || 3.2;
    }
    const promptTokens = Math.max(12, Math.round(prompt.length / 4));
    const openaiTokens = promptTokens + Math.max(10, Math.round(openaiOutput.length / 4));
    const bedrockTokens = Math.max(14, Math.round((convertedPrompt || prompt).length / 4)) + Math.max(10, Math.round(bedrockOutput.length / 4));
    const openaiCost = openaiModel.includes("4") ? openaiTokens > 200 ? 12 : 6 : 6;
    const bedrockCost = bedrockModel.includes("Opus") ? 15 : bedrockModel.includes("Haiku") ? 2 : 6;
    const costDiff = parseFloat(((bedrockCost - openaiCost) / openaiCost * 100).toFixed(1));
    const latencyDiff = parseFloat(((bedrockLatency - openaiLatency) / openaiLatency * 100).toFixed(1));
    return res.json({
      openaiModel,
      bedrockModel,
      convertedPrompt: convertedPrompt || prompt,
      openaiOutput,
      bedrockOutput,
      timestamp: Date.now(),
      metrics: {
        openai: {
          cost: openaiCost,
          latencySeconds: openaiLatency,
          totalTokens: openaiTokens
        },
        bedrock: {
          cost: bedrockCost,
          latencySeconds: bedrockLatency,
          totalTokens: bedrockTokens,
          costDiffPercent: costDiff,
          latencyDiffPercent: latencyDiff
        }
      }
    });
  } catch (error) {
    console.error("Error evaluating models:", error);
    res.status(500).json({ error: error.message || "Evaluation error" });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Evaluator server running at http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
