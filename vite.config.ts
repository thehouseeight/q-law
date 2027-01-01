import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { handleGeminiRequest } from "./netlify/functions/gemini-handler.mjs";

function geminiDevApi(): Plugin {
  return {
    name: "gemini-dev-api",
    configureServer(server) {
      server.middlewares.use("/.netlify/functions/gemini", async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const chunk of req) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        const body = Buffer.concat(chunks).toString("utf8");
        const result = await handleGeminiRequest({
          httpMethod: req.method || "GET",
          body,
        });
        res.statusCode = result.statusCode;
        for (const [key, value] of Object.entries(result.headers || {})) {
          res.setHeader(key, String(value));
        }
        res.end(result.body);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  if (env.GEMINI_MODEL) process.env.GEMINI_MODEL = env.GEMINI_MODEL;
  if (env.GEMINI_PRO_MODEL) process.env.GEMINI_PRO_MODEL = env.GEMINI_PRO_MODEL;

  return {
    plugins: [react(), tailwindcss(), geminiDevApi()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== "true",
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
  };
});
