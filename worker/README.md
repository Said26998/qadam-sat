# Qadam SAT AI tutor (optional)

The app already has a free **built-in tutor**: after any question, students tap **Explain step by step** and get the
question type, what it asks, the proof in the passage, why each wrong choice is wrong (with its trap name), and a rule
to remember, in English, Russian, or Uzbek. It runs on the phone, with no server and no cost.

This folder adds an optional **Ask the AI tutor** button, which asks Claude for a fuller explanation in the student's
language. The button stays hidden until you finish the steps below.

## How it works

- A small Cloudflare Worker (free plan) holds your Anthropic API key, so the key is never in the app.
- Only signed-in Qadam students can use it: the worker checks each request's Firebase sign-in token.
- Each student gets `DAILY_LIMIT` AI explanations a day (20 by default).
- Every explanation is saved (Cloudflare KV). The next student who asks about the same question, with the same wrong
  answer and language, gets the saved copy instantly and for free.

## Cost

You pay Anthropic per explanation that is not already saved. Rough figures, December 2026 prices:

| `MODEL` in wrangler.toml | One new explanation | 1,000 new explanations |
|---|---|---|
| `claude-opus-5-5` (default, best) | about $0.02 | about $20 |
| `claude-haiku-5-5` (cheapest) | about $0.0005 | about $0.50 |

Set a monthly spend limit in the Anthropic Console (Settings > Limits) so the bill can never surprise you.
Cloudflare's free plan covers 100,000 requests a day, far more than a class needs.

## Setup (about 15 minutes, once)

1. Create an Anthropic API key: https://console.anthropic.com > API keys. Add a little credit and a spend limit.
2. Create a free Cloudflare account: https://dash.cloudflare.com/sign-up
3. On your computer, in this `worker` folder:
   ```
   npm install
   npx wrangler login
   npx wrangler kv namespace create TUTOR_KV
   ```
   Copy the `id` it prints into `wrangler.toml`, replacing `PASTE_KV_ID_HERE`.
4. Store the key as a secret (it is typed in, never saved in a file):
   ```
   npx wrangler secret put ANTHROPIC_API_KEY
   ```
5. Deploy:
   ```
   npx wrangler deploy
   ```
   It prints a URL such as `https://qadam-tutor.<your-name>.workers.dev`.
6. Paste that URL into `config.js` at the repository root as `tutorUrl: "https://..."`, commit, and push.
   The **Ask the AI tutor** button appears inside the tutor panel.

If the app is served from another address (for example a custom domain), add it to `ALLOWED_ORIGINS` in
`wrangler.toml` and deploy again.

To turn the AI tutor off, set `tutorUrl: ""` in `config.js`. The built-in tutor keeps working.
