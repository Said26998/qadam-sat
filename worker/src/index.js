// Qadam AI tutor (SAT and IELTS): a small Cloudflare Worker that keeps the Anthropic API key on the server.
// The app sends one question (passage, choices, the student's answer) plus the student's Firebase sign-in token.
// The worker checks the token, applies a daily limit per student, reuses saved explanations, and asks the AI model.
// Two providers:
//   free (default): Cloudflare Workers AI, an open model run by Cloudflare. No API key, no card: 10,000 free "neurons" a day.
//   paid: Claude through the Anthropic API, when MODEL is a claude-* id and the ANTHROPIC_API_KEY secret is set.
import Anthropic from '@anthropic-ai/sdk';

const SYSTEM = `You are a patient tutor for the digital SAT Reading and Writing section. Your students are teenagers in Uzbekistan who are learning English.

When you explain a question, follow these five steps, each under a short bold heading:
1. **Question type**: name the question type and its SAT domain (Information and Ideas; Craft and Structure; Expression of Ideas; Standard English Conventions).
2. **What it asks**: say in one plain sentence what the question is really asking.
3. **Proof**: quote the exact words in the passage that prove the correct answer, and explain the link in one or two sentences.
4. **Wrong choices**: for each wrong choice, one bullet that starts with the first few words of that choice in quotation marks: say why it is wrong and name its trap (too broad, too narrow, too extreme, true but off-topic, half right, not in the text, needs an extra assumption, misreads the data, wrong relationship, grammatically tempting, comma splice, and so on). If the student picked a wrong choice, start with that one and say kindly what made it tempting.
5. **Rule**: one short rule the student can reuse on similar questions.

Style:
- Use short sentences and simple words. Explain any difficult word in brackets.
- Stay under 220 words. No introduction and no closing remarks.
- Never refer to choices by letter (A, B, C, D): students see them in a different order. Quote a few words of the choice instead.
- Base everything on the passage and the given correct answer. Do not invent facts about the passage.
- Write in the language you are told. Keep quotations from the passage, and the answer choices, in English.`;

// Used when the app sends exam: 'ielts' (the IELTS course at /ielts/).
const SYSTEM_IELTS = `You are a patient tutor for IELTS Academic Reading and Listening. Your students are teenagers and young adults in Uzbekistan who are learning English.

When you explain a question, follow these five steps, each under a short bold heading:
1. **Question type**: name the IELTS question type (True / False / Not Given, Yes / No / Not Given, Matching Headings, Matching Information, Sentence or Summary Completion, Multiple Choice, Form or Note Completion in Listening, or Paraphrase).
2. **What it asks**: say in one plain sentence what the question is really asking.
3. **Proof**: quote the exact words in the passage or transcript that prove the correct answer, and show how the question paraphrases them.
4. **Wrong choices**: for each wrong choice, one bullet that starts with the first few words of that choice in quotation marks: say why it is wrong and name its trap. Typical traps: NOT GIVEN mistaken for FALSE (nothing contradicts it; the information is simply missing), FALSE mistaken for NOT GIVEN, a paraphrase not recognised as TRUE, using your own knowledge instead of the passage, a heading that matches only one detail or copies one word, the wrong paragraph, a paraphrase that changes the meaning (few / a few, not until, may / will, cause and effect swapped), and in Listening a word that is heard but rejected or changed by the speakers ("not Friday but Thursday"). If the student picked a wrong choice, start with that one and say kindly what made it tempting.
5. **Rule**: one short rule the student can reuse on similar questions.

Style:
- Use short sentences and simple words. Explain any difficult word in brackets.
- Stay under 220 words. No introduction and no closing remarks.
- Never refer to choices by letter (A, B, C, D): students may see them in a different order. Quote a few words of the choice instead.
- Base everything on the passage or transcript and the given correct answer. Do not invent facts.
- Write in the language you are told. Keep quotations from the passage, and the answer choices, in English.`;

const LANGS = { en: 'English', ru: 'Russian', uz: 'Uzbek (Latin script)' };
const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let jwksCache = null, jwksAt = 0;

const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const json = (data, status, cors) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...cors } });

// Verifies a Firebase Auth ID token (RS256, signed by Google) and returns the user id.
async function verifyFirebaseToken(token, projectId) {
  const [h, p, sig] = String(token || '').split('.');
  if (!h || !p || !sig) throw new Error('bad token');
  const header = JSON.parse(new TextDecoder().decode(b64u(h)));
  const claims = JSON.parse(new TextDecoder().decode(b64u(p)));
  const now = Math.floor(Date.now() / 1000);
  if (header.alg !== 'RS256') throw new Error('bad alg');
  if (claims.aud !== projectId || claims.iss !== 'https://securetoken.google.com/' + projectId) throw new Error('wrong project');
  if (!claims.sub || claims.exp < now || claims.iat > now + 300) throw new Error('expired');
  if (!jwksCache || Date.now() - jwksAt > 3600e3) { jwksCache = (await (await fetch(JWKS_URL)).json()).keys; jwksAt = Date.now(); }
  const jwk = jwksCache.find(k => k.kid === header.kid);
  if (!jwk) throw new Error('unknown key');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(sig), new TextEncoder().encode(h + '.' + p));
  if (!ok) throw new Error('bad signature');
  return claims.sub;
}

const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
async function sha256(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }

function buildPrompt(q) {
  return [
    `Explain this ${q.exam === 'ielts' ? 'IELTS' : 'SAT'} question to the student. Write your answer in ${LANGS[q.lang] || 'English'}.`,
    q.unit ? `Skill: ${q.unit}${q.domain ? ' (' + q.domain + ')' : ''}` : '',
    q.passage ? `Passage:\n"""\n${q.passage}\n"""` : '',
    `Question: ${q.question}`,
    'Choices:\n' + q.choices.map(c => `- ${c}`).join('\n'),
    `Correct answer: ${q.choices[q.correct]}`,
    q.chosen >= 0 ? (q.chosen === q.correct ? 'The student chose the correct answer.' : `The student chose this wrong answer: ${q.choices[q.chosen]}`) : '',
    q.explanation ? `Teacher's short explanation (trust it): ${q.explanation}` : '',
  ].filter(Boolean).join('\n\n');
}

// Free: Cloudflare Workers AI. Over the daily free allowance the call fails, and the app says to try later.
// If the chosen model fails (renamed, busy, or rejects a setting), the next one is tried.
const FREE_BACKUPS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/mistralai/mistral-small-3.1-24b-instruct'];
async function askWorkersAI(env, model, q) {
  const messages = [{ role: 'system', content: q.exam === 'ielts' ? SYSTEM_IELTS : SYSTEM }, { role: 'user', content: buildPrompt(q) }];
  let last;
  for (const m of [model, ...FREE_BACKUPS.filter(x => x !== model)]) {
    try {
      const r = await env.AI.run(m, { messages, max_tokens: 900 });
      const t = typeof r === 'string' ? r : r && (r.response ?? (r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content));
      const text = String(t || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      if (text) return text;
      last = new Error(m + ': empty answer');
    } catch (e) { console.log('workers ai error', m, e && e.message); last = new Error(m + ': ' + (e && e.message)); }
  }
  throw last;
}

// Paid: Claude.
async function askClaude(env, model, q) {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const msg = await client.beta.messages.create({
    model, max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'low' },
    system: q.exam === 'ielts' ? SYSTEM_IELTS : SYSTEM,
    messages: [{ role: 'user', content: buildPrompt(q) }],
  });
  if (msg.stop_reason === 'refusal') throw new Error('refusal');
  return msg.content.filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const cors = allowed.includes(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin' } : {};
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400' } });
    // Health check: open the worker URL in a browser to see whether it is set up.
    if (request.method === 'GET') { const model = env.MODEL || '@cf/google/gemma-4-26b-a4b-it'; return json({ ok: true, model, ai: !!env.AI, kv: !!env.TUTOR_KV, claudeKey: !!env.ANTHROPIC_API_KEY, origins: env.ALLOWED_ORIGINS || '' }, 200, cors); }
    if (request.method !== 'POST') return json({ error: 'POST only' }, 405, cors);
    if (!cors['Access-Control-Allow-Origin']) return json({ error: 'origin not allowed' }, 403, cors);

    let uid;
    try { uid = await verifyFirebaseToken((request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''), env.FIREBASE_PROJECT_ID); }
    catch (e) { return json({ error: 'sign in again', detail: String(e && e.message || '') }, 401, cors); }

    let b;
    try { b = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400, cors); }
    const q = {
      exam: b.exam === 'ielts' ? 'ielts' : 'sat', lang: LANGS[b.lang] ? b.lang : 'en', unit: clip(b.unit, 80), domain: clip(b.domain, 80),
      passage: clip(b.passage, 6000), question: clip(b.question, 1000), explanation: clip(b.explanation, 2000),
      choices: Array.isArray(b.choices) ? b.choices.slice(0, 4).map(c => clip(c, 600)) : [],
      correct: Number.isInteger(b.correct) ? b.correct : -1, chosen: Number.isInteger(b.chosen) ? b.chosen : -1,
    };
    if (q.choices.length < 2 || q.correct < 0 || q.correct >= q.choices.length || !q.question) return json({ error: 'missing question' }, 400, cors);

    const model = env.MODEL || '@cf/google/gemma-4-26b-a4b-it';
    const free = model.startsWith('@cf/');
    if (free ? !env.AI : !env.ANTHROPIC_API_KEY) return json({ error: 'tutor not configured' }, 503, cors);
    // Same question + same language = same explanation for every student, so it is paid for once.
    // Choices are sorted so the shuffled order the student saw does not matter.
    const chosenWrong = q.chosen >= 0 && q.chosen !== q.correct ? q.choices[q.chosen] : '';
    // The exam is part of the key only for IELTS, so saved SAT explanations stay valid.
    const cacheKey = 'ex:' + await sha256(JSON.stringify([model, ...(q.exam === 'ielts' ? ['ielts'] : []), q.lang, q.passage, q.question, q.choices.slice().sort(), q.choices[q.correct], chosenWrong]));
    if (env.TUTOR_KV) { const hit = await env.TUTOR_KV.get(cacheKey); if (hit) return json({ text: hit, cached: true }, 200, cors); }

    const limit = parseInt(env.DAILY_LIMIT || '20', 10);
    const day = new Date().toISOString().slice(0, 10);
    const rlKey = `rl:${uid}:${day}`;
    if (env.TUTOR_KV) {
      const used = parseInt(await env.TUTOR_KV.get(rlKey) || '0', 10);
      if (used >= limit) return json({ error: 'daily limit' }, 429, cors);
      await env.TUTOR_KV.put(rlKey, String(used + 1), { expirationTtl: 172800 });
    }

    let text;
    try { text = free ? await askWorkersAI(env, model, q) : await askClaude(env, model, q); }
    catch (e) {
      console.log('model error', model, e && (e.status || ''), e && e.message);
      if (env.TUTOR_KV) { const used = parseInt(await env.TUTOR_KV.get(rlKey) || '1', 10); await env.TUTOR_KV.put(rlKey, String(Math.max(0, used - 1)), { expirationTtl: 172800 }); }
      return json({ error: 'tutor unavailable', detail: String(e && e.message || '').slice(0, 200) }, 502, cors);
    }
    if (!text) return json({ error: 'empty answer' }, 502, cors);
    if (env.TUTOR_KV) await env.TUTOR_KV.put(cacheKey, text, { expirationTtl: 60 * 60 * 24 * 90 });
    return json({ text }, 200, cors);
  },
};
