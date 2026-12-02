import Anthropic from "@anthropic-ai/sdk";
import type { Plugin } from "vite";
import { PATHS, SYSTEM_PROMPT } from "./knowledge";

/*
 * Mango's local API: POST /api/mango on the Vite dev/preview server.
 * The Claude call happens here, on the server, so the API key never reaches
 * the browser. Credentials come from the environment (ANTHROPIC_API_KEY in
 * .env.local, or an `ant auth login` profile). With none, it answers 503 and
 * the widget falls back to its offline mode.
 *
 * GitHub Pages is static, so this endpoint exists only locally. Going live
 * needs a small serverless function (e.g. a Cloudflare Worker) running this code.
 */

type Turn = { role: "user" | "assistant"; content: string };

// Mango replies with JSON: what to say, and optionally a page to open.
const REPLY_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string", description: "What Mango says to the visitor." },
    navigate: {
      anyOf: [{ type: "string", enum: PATHS }, { type: "null" }],
      description: "A page path to open, or null.",
    },
  },
  required: ["reply", "navigate"],
  additionalProperties: false,
} as const;

let client: Anthropic | null = null;
const hasCredentials = () => !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE);

// very small per-IP rate limit: 20 messages a minute
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 20;
}

async function ask(history: Turn[]) {
  client ??= new Anthropic();
  const response = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 2000,
    // chat: short answers, low effort keeps it quick and cheap
    output_config: { effort: "low", format: { type: "json_schema", schema: REPLY_SCHEMA } },
    // if the model declines, the API re-runs the request on a suitable fallback model
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    // the system prompt (site content) is identical on every request, so cache it
    cache_control: { type: "ephemeral" },
    system: SYSTEM_PROMPT,
    messages: history,
  });
  if (response.stop_reason === "refusal") {
    return { reply: "Sorry, I can't help with that one. Is there anything about our services I can answer?", navigate: null };
  }
  const text = response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  const parsed = JSON.parse(text) as { reply: string; navigate: string | null };
  const navigate = parsed.navigate && PATHS.includes(parsed.navigate) ? parsed.navigate : null;
  return { reply: String(parsed.reply ?? ""), navigate };
}

export function mangoApi(): Plugin {
  const handler = (req: import("http").IncomingMessage, res: import("http").ServerResponse, next: () => void) => {
    if (req.url !== "/api/mango" || req.method !== "POST") return next();
    const send = (status: number, body: unknown) => {
      res.statusCode = status;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(body));
    };
    if (!hasCredentials()) return send(503, { error: "no-credentials" });
    if (limited(req.socket.remoteAddress ?? "?")) return send(429, { error: "slow-down" });

    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 20_000) req.destroy();
    });
    req.on("end", async () => {
      try {
        const body = JSON.parse(raw) as { messages?: Turn[] };
        // keep the last 12 turns, trim long messages, and make sure it starts with the visitor
        let history = (body.messages ?? [])
          .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
          .slice(-12)
          .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }));
        while (history.length && history[0].role !== "user") history = history.slice(1);
        if (!history.length || history[history.length - 1].role !== "user") return send(400, { error: "bad-request" });
        send(200, await ask(history));
      } catch (error) {
        if (error instanceof Anthropic.AuthenticationError) return send(503, { error: "no-credentials" });
        if (error instanceof Anthropic.RateLimitError) return send(429, { error: "slow-down" });
        if (error instanceof Anthropic.APIError) {
          console.error(`[mango] API error ${error.status}:`, error.message);
          return send(502, { error: "upstream" });
        }
        console.error("[mango]", error);
        send(500, { error: "failed" });
      }
    });
  };
  return {
    name: "mango-api",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}
