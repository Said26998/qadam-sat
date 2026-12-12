# Qadam AI tutor for SAT and IELTS (optional)

The app already has a free **built-in tutor**: after any question, students tap **Explain step by step** and get the
question type, what it asks, the proof in the passage, why each wrong choice is wrong (with its trap name), and a rule
to remember, in English, Russian, or Uzbek. It runs on the phone, with no server and no cost.

This folder adds an optional **Ask the AI tutor** button, which asks an AI model for a fuller explanation in the
student's language. The button stays hidden until you finish the steps below.

## IELTS

The same worker serves both courses. The IELTS course sends `exam: 'ielts'`, and the worker then uses an IELTS tutor
prompt (True / False / Not Given, headings, listening traps and so on). If you already deployed the worker before the
IELTS course was added, redeploy it once from this folder with `npx wrangler deploy` so it picks up the IELTS prompt.
Until then, IELTS questions still get an AI explanation, written as if for an SAT question.

## How it works

- A small Cloudflare Worker runs the AI. Everything here fits Cloudflare's **free plan**: no card, no API key.
- By default it uses **Cloudflare Workers AI** (Google's open model Gemma 4). The free plan includes 10,000
  "neurons" a day, which is roughly 300 explanations a day. It resets at 05:00 Tashkent time (00:00 UTC).
  If the class uses them all, the button says to try again later; nothing is charged.
- Only signed-in Qadam students can use it: the worker checks each request's Firebase sign-in token.
- Each student gets `DAILY_LIMIT` AI explanations a day (10 by default).
- Every explanation is saved (Cloudflare KV). The next student who asks about the same question, with the same wrong
  answer and language, gets the saved copy instantly, and it does not use the free allowance.

## Choosing the model (`MODEL` in wrangler.toml)

| `MODEL` | Cost | Free explanations a day |
|---|---|---|
| `@cf/google/gemma-4-26b-a4b-it` (default) | free | about 300 |
| `@cf/openai/gpt-oss-120b` | free | about 80, stronger reasoning |
| `claude-haiku-5-5` | about $0.0005 each | paid, needs an Anthropic API key |
| `claude-opus-5-5` | about $0.02 each | paid, best quality, needs an Anthropic API key |

Free open models are weaker than Claude, especially in Uzbek. Check a few answers before telling students to rely on it.
For a Claude model, also run `npx wrangler secret put ANTHROPIC_API_KEY` and set a spend limit in the Anthropic Console.

## Setup (about 10 minutes, once, free)

1. Create a free Cloudflare account: https://dash.cloudflare.com/sign-up (no card needed).
2. On a computer with Node.js installed, in this `worker` folder:
   ```
   npm install
   npx wrangler login
   npx wrangler kv namespace create TUTOR_KV
   ```
   Copy the `id` it prints into `wrangler.toml`, replacing `PASTE_KV_ID_HERE`.
3. Deploy:
   ```
   npx wrangler deploy
   ```
   It prints a URL such as `https://qadam-tutor.<your-name>.workers.dev`.
4. Paste that URL into `config.js` at the repository root as `tutorUrl: "https://..."`, commit, and push.
   The **Ask the AI tutor** button appears inside the tutor panel.

If the app is served from another address (for example a custom domain), add it to `ALLOWED_ORIGINS` in
`wrangler.toml` and deploy again.

To turn the AI tutor off, set `tutorUrl: ""` in `config.js`. The built-in tutor keeps working.
