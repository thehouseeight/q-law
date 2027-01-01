import { FormEvent, useEffect, useRef, useState } from "react";
import { requestLegalAdvice } from "../../services/geminiClient";
import { AiStatusBanner } from "./AiStatusBanner";

type ChatMessage = {
  id: string;
  role: "user" | "model";
  text: string;
};

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "model",
  text: "Identity verified. I am Ninja AI. My protocols are initialized for automated lawsuits, multidisciplinary legal analysis, and global compliance checks. How may I assist you today?",
};

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!input.trim() || busy) return;
    const userText = input.trim();
    const userMsg: ChatMessage = { id: String(Date.now()), role: "user", text: userText };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBusy(true);
    try {
      const history = messages.map((item) => ({ role: item.role, text: item.text }));
      const text = await requestLegalAdvice(history, userText);
      setMessages((prev) => [...prev, { id: String(Date.now() + 1), role: "model", text }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: "model",
          text: error instanceof Error ? error.message : "Connection to Legal Neural Net interrupted. Please retry.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col px-6 py-10">
      <AiStatusBanner />
      <div className="flex min-h-[70vh] flex-col border border-line bg-matte">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h1 className="font-mono text-sm tracking-[0.18em]">NINJA AI LAWYER</h1>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">Ninja AI channel</p>
          </div>
          <button type="button" className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute" onClick={() => setMessages([WELCOME])}>
            Reset
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] border px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "border-teal/40 bg-navy" : "border-line bg-void/70"}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form onSubmit={onSubmit} className="border-t border-line p-4">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Query the Legal Matrix..."
            disabled={busy}
            className="form-input mb-3 min-h-[80px]"
          />
          <button type="submit" className="btn-primary" disabled={busy || !input.trim()}>
            {busy ? "Transmitting…" : "Send"}
          </button>
          <p className="mt-3 text-center font-mono text-[10px] text-mute">
            AI-generated legal content may require human verification. Quantum Law Institute.
          </p>
        </form>
      </div>
    </div>
  );
}
