# Q-LAW.US

Unified Quantum Law Institute site for [q-law.us](https://q-law.us).

## Develop

```bash
npm install
npm run dev
```

Optional: copy `.env.example` to `.env` and set `GEMINI_API_KEY` for local Ninja AI calls. The key is read only by the Vite dev middleware and Netlify Functions. It is never bundled into the browser.

## Build

```bash
npm run build
```

## Deploy (Netlify)

The owner deploys after review. This repo includes `netlify.toml` with:

- SPA fallback to `index.html`
- Functions directory `netlify/functions`

Set `GEMINI_API_KEY` in Netlify environment variables to enable Law Lab AI. Without it, the Law Lab still renders and shows a clear offline message.

Netlify Forms: the consultation form is named `consultation-request`. A static copy lives in `index.html` and `public/__forms.html` so Netlify can detect it in this SPA.

## Routes

See the pull request for the full route map.
