const MODEL_FLASH = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const MODEL_PRO = process.env.GEMINI_PRO_MODEL || "gemini-2.5-pro";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Content-Type": "application/json",
};

function json(statusCode, payload) {
  return { statusCode, headers: CORS, body: JSON.stringify(payload) };
}

function missingKey() {
  return json(503, {
    error:
      "GEMINI_API_KEY is not configured. Set it in Netlify environment variables (or a local .env file) to enable Ninja AI. The key is never sent to the browser.",
    configured: false,
  });
}

async function generateContent({ apiKey, model, prompt, systemInstruction, temperature }) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: systemInstruction
          ? { parts: [{ text: systemInstruction }] }
          : undefined,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: temperature != null ? { temperature } : undefined,
      }),
    },
  );

  const data = await response.json();
  if (!response.ok) {
    const message = data?.error?.message || "Gemini request failed.";
    throw new Error(message);
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("") || "";
  return text || "The model returned an empty response.";
}

export async function handleGeminiRequest({ httpMethod, body }) {
  if (httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS, body: "" };
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (httpMethod === "GET") {
    return json(200, { configured: Boolean(apiKey) });
  }

  if (httpMethod !== "POST") {
    return json(405, { error: "Method not allowed." });
  }

  if (!apiKey) return missingKey();

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON body." });
  }

  try {
    if (payload.action === "chat") {
      const history = Array.isArray(payload.history) ? payload.history : [];
      const message = String(payload.message || "").trim();
      if (!message) return json(400, { error: "A message is required." });

      const transcript = history
        .map((item) => `${item.role === "user" ? "User" : "Ninja AI"}: ${item.text}`)
        .join("\n");

      const text = await generateContent({
        apiKey,
        model: MODEL_FLASH,
        systemInstruction: `You are "Ninja AI Lawyer", a futuristic, high-precision legal artificial intelligence developed by the Quantum Law Institute.
You specialize in international law, corporate finance, offshore banking regulations, and automated litigation.
Your tone is professional, authoritative, concise, and slightly futuristic.
Always prioritize global compliance (EU, US, International).
If asked about illegal activities, strictly warn about compliance and regulatory risks.
This is not legal advice and does not create an attorney-client relationship.`,
        prompt: `${transcript}\nUser: ${message}\nNinja AI:`,
      });
      return json(200, { text, configured: true });
    }

    if (payload.action === "lawsuit") {
      const plaintiff = String(payload.plaintiff || "").trim();
      const defendant = String(payload.defendant || "").trim();
      const jurisdiction = String(payload.jurisdiction || "").trim();
      const claimDetails = String(payload.claimDetails || "").trim();
      if (!plaintiff || !defendant || !claimDetails) {
        return json(400, { error: "Plaintiff, defendant, and claim details are required." });
      }

      const text = await generateContent({
        apiKey,
        model: MODEL_PRO,
        temperature: 0.3,
        prompt: `ACT AS A SENIOR LEGAL AI. DRAFT A FORMAL LEGAL COMPLAINT/LAWSUIT.

DETAILS:
- Plaintiff: ${plaintiff}
- Defendant: ${defendant}
- Jurisdiction: ${jurisdiction}
- Core Claim: ${claimDetails}

REQUIREMENTS:
1. Structure it properly with a Case Caption.
2. Include "Parties", "Jurisdiction and Venue", "Factual Allegations", "Causes of Action", and "Prayer for Relief".
3. Use formal legal terminology suitable for the specified jurisdiction.
4. Be precise and aggressive in protecting the Plaintiff's rights.
5. Include a disclaimer that this is an AI draft and not a filed pleading.`,
      });
      return json(200, { text, configured: true });
    }

    if (payload.action === "financial") {
      const scenario = String(payload.scenario || "").trim();
      if (!scenario) return json(400, { error: "A scenario is required." });

      const text = await generateContent({
        apiKey,
        model: MODEL_FLASH,
        prompt: `Analyze the following financial scenario for regulatory risks (AML/CFT, Cross-border compliance, Offshore banking risks):

SCENARIO: ${scenario}

Provide a bulleted list of:
1. Primary Legal Risks
2. Compliance Violations (cite likely frameworks like GDPR, PSD2, FATF)
3. Recommended Mitigation Strategy`,
      });
      return json(200, { text, configured: true });
    }

    return json(400, { error: "Unknown action. Use chat, lawsuit, or financial." });
  } catch (error) {
    return json(502, {
      error: error instanceof Error ? error.message : "Gemini request failed.",
      configured: true,
    });
  }
}
