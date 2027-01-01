import { useEffect, useState } from "react";
import { getGeminiStatus } from "../../services/geminiClient";

export function AiStatusBanner() {
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    getGeminiStatus().then((status) => setConfigured(status.configured));
  }, []);

  if (configured !== false) return null;

  return (
    <div className="mb-6 border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-signal">
      Ninja AI is offline because <span className="font-mono">GEMINI_API_KEY</span> is not set on the
      server. Dashboards still work. Chat, lawsuit drafts, and financial analysis will show this
      message until the key is added in Netlify environment variables. The key is never shipped to
      the browser.
    </div>
  );
}
