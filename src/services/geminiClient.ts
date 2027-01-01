export type GeminiStatus = {
  configured: boolean;
};

const ENDPOINT = "/.netlify/functions/gemini";

export async function getGeminiStatus(): Promise<GeminiStatus> {
  try {
    const response = await fetch(ENDPOINT);
    if (!response.ok) return { configured: false };
    return (await response.json()) as GeminiStatus;
  } catch {
    return { configured: false };
  }
}

async function postGemini(payload: Record<string, unknown>): Promise<string> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as { text?: string; error?: string };
  if (!response.ok) {
    throw new Error(
      data.error ||
        "Ninja AI is unavailable. If this is a new deploy, set GEMINI_API_KEY in Netlify environment variables.",
    );
  }
  return data.text || "";
}

export function requestLegalAdvice(history: { role: string; text: string }[], message: string) {
  return postGemini({ action: "chat", history, message });
}

export function requestLawsuitDraft(input: {
  plaintiff: string;
  defendant: string;
  jurisdiction: string;
  claimDetails: string;
}) {
  return postGemini({ action: "lawsuit", ...input });
}

export function requestFinancialAnalysis(scenario: string) {
  return postGemini({ action: "financial", scenario });
}
