import { handleGeminiRequest } from "./gemini-handler.mjs";

export async function handler(event) {
  return handleGeminiRequest({
    httpMethod: event.httpMethod,
    body: event.body,
  });
}
