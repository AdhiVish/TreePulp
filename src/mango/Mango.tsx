import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { offlineAnswer } from "./offline";
import { PAGES } from "./knowledge";

/*
 * Mango — the site's chat assistant (bottom-right).
 * Asks the local /api/mango endpoint (Claude, answering from the site's own
 * content). If that isn't available it quietly uses the offline mode.
 * When an answer includes a page, Mango says so and takes the visitor there.
 */

type Msg = { role: "user" | "assistant"; content: string; page?: string };

const SUGGESTIONS = ["What do you do?", "How much does a website cost?", "Take me to the blog", "How do I get started?"];
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
// The AI endpoint only exists on the local dev/preview server. The live (static) site
// goes straight to the built-in quick answers, without a failed request first.
const AI_AVAILABLE = import.meta.env.DEV;

export function Mango() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: "Hi, I'm Mango 🥭 Ask me anything about TREE PULP & CO — or tell me where you want to go and I'll take you there." },
  ]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(!AI_AVAILABLE);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setText("");
    setBusy(true);
    let answer: { reply: string; navigate: string | null };
    try {
      if (offline) throw new Error("offline");
      const res = await fetch(`${base}/api/mango`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // the greeting is the widget's, not the model's: send only the real conversation
        body: JSON.stringify({ messages: next.slice(1).map(({ role, content }) => ({ role, content })) }),
      });
      if (res.status === 429) {
        answer = { reply: "You're quick! Give me a few seconds and ask again.", navigate: null };
      } else if (!res.ok) {
        throw new Error(String(res.status));
      } else {
        answer = await res.json();
      }
    } catch {
      setOffline(true);
      answer = offlineAnswer(q);
    }
    const page = answer.navigate && answer.navigate !== pathname ? answer.navigate : undefined;
    setMsgs((m) => [...m, { role: "assistant", content: answer.reply, page }]);
    setBusy(false);
    if (page) setTimeout(() => navigate(page), 1100);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };

  const pageName = (path: string) => PAGES.find((p) => p.path === path)?.name ?? path;

  return (
    <>
      <button type="button" className={`mango-fab ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close Mango" : "Chat with Mango"}>
        <span className="mango-orb" aria-hidden />
        <span className="mango-fab-label">{open ? "Close" : "Ask Mango"}</span>
      </button>

      <section className={`mango ${open ? "is-open" : ""}`} aria-label="Mango chat" aria-hidden={!open}>
        <header className="mango-head">
          <span className="mango-orb mango-orb--lg" aria-hidden />
          <div>
            <p className="mango-name">Mango</p>
            <p className="mango-status">{offline ? "Quick answers about TREE PULP" : "AI assistant · answers from this site"}</p>
          </div>
          <button type="button" className="mango-x" onClick={() => setOpen(false)} aria-label="Close" tabIndex={open ? 0 : -1}>
            ×
          </button>
        </header>

        <div ref={listRef} className="mango-list" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`mango-msg mango-msg--${m.role}`}>
              <p>{m.content}</p>
              {m.page && <span className="mango-go">↗ Opening {pageName(m.page)}…</span>}
            </div>
          ))}
          {busy && (
            <div className="mango-msg mango-msg--assistant mango-typing" aria-label="Mango is typing">
              <span />
              <span />
              <span />
            </div>
          )}
          {msgs.length === 1 && (
            <div className="mango-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => void ask(s)} tabIndex={open ? 0 : -1}>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form className="mango-form" onSubmit={submit}>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 500))}
            placeholder="Ask Mango anything…"
            aria-label="Your message"
            tabIndex={open ? 0 : -1}
          />
          <button type="submit" disabled={!text.trim() || busy} aria-label="Send" tabIndex={open ? 0 : -1}>
            ↑
          </button>
        </form>
      </section>
    </>
  );
}
