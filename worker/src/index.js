// Qadam AI tutor (SAT and IELTS): a small Cloudflare Worker that keeps the Anthropic API key on the server.
// The app sends one question (passage, choices, the student's answer) plus the student's Firebase sign-in token.
// Writing and Speaking answers (mode: 'feedback') get feedback with an estimated band for each IELTS criterion.
// The worker checks the token, applies a daily limit per student, reuses saved explanations, and asks the AI model.
// Two providers:
//   free (default): Cloudflare Workers AI, an open model run by Cloudflare. No API key, no card: 10,000 free "neurons" a day.
//   paid: Claude through the Anthropic API, when MODEL is a claude-* id and the ANTHROPIC_API_KEY secret is set.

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

// Writing and Speaking feedback (the app sends mode: 'feedback'). The model answers in JSON; the worker checks it.
const SYSTEM_FEEDBACK = `You are an experienced IELTS examiner and a kind teacher. Your students are teenagers and young adults in Uzbekistan who are learning English. You give feedback on one IELTS Academic Writing or Speaking answer and estimate a band from 0 to 9 (whole or half bands) for each official criterion.

Criteria for Writing:
- TR: Task Achievement (Task 1) or Task Response (Task 2). Task 1: a clear overview of the main trends or stages, key features selected and compared with accurate data, no personal opinion. Task 2: every part of the question answered, a clear position all the way through, main ideas extended and supported with examples.
- CC: Coherence and Cohesion. Logical order, clear paragraphs with one central idea each, linking words used accurately and not too mechanically, clear reference (this, these, it).
- LR: Lexical Resource. Range and precision of vocabulary, natural collocations, less common words used correctly, spelling and word formation.
- GRA: Grammatical Range and Accuracy. A mix of simple and complex sentences, how many sentences are free of errors, punctuation.

Criteria for Speaking (you only have a written transcript, so do not judge pronunciation):
- FC: Fluency and Coherence. Length of answers, ability to keep going, ideas developed and linked, hesitation and fillers ("um", "er") in the transcript, and the speaking speed if it is given.
- LR: Lexical Resource. Range of words, idiomatic and topic vocabulary, ability to paraphrase.
- GRA: Grammatical Range and Accuracy. Range of structures and how many sentences are free of errors. A transcript from speech recognition has no reliable punctuation: ignore punctuation and capital letters, and ignore single words that look like recognition mistakes.

How to judge, roughly:
- Band 9: fully natural and accurate, only very rare slips. Band 8: wide range, very few errors. Band 7: a good range and some flexibility, many error-free sentences, a few mistakes. Band 6: an adequate range, a mix of simple and complex forms, errors that rarely block meaning, ideas not always fully developed. Band 5: limited range, frequent errors, ideas not always clear or relevant, mechanical linking. Band 4: basic words and sentences, errors often make it hard to follow, little development. Band 3 and below: very limited, mostly memorised or unclear.
- Be realistic, not generous: most learners are between 4.5 and 7. Do not give 8 or 9 unless the answer is truly excellent.
- Writing under the word limit (150 words for Task 1, 250 for Task 2) must lose marks in TR. An answer that is off-topic, misses part of the question, or is memorised text that does not fit the question must lose marks in TR.
- Very short Speaking answers (one sentence each) mean low FC.

Answer with ONE JSON object and nothing else, with exactly these keys:
{"criteria": {"<code>": {"band": <number>, "comment": "<one or two short sentences>"}},
 "strengths": ["<short point>", "<short point>"],
 "improve": ["<specific, practical tip>", "<tip>", "<tip>"],
 "corrections": [{"original": "<exact words copied from the answer>", "better": "<corrected English>", "why": "<very short reason>"}],
 "model": "<a better version of one paragraph or one answer from the student, about one band higher, in English>"}
Use the codes TR, CC, LR, GRA for Writing and FC, LR, GRA for Speaking.
Give 3 to 6 corrections of the most important mistakes, copied exactly from the student's answer. If there are no mistakes, give an empty list.
Write comment, strengths, improve and why in the language you are told, in short sentences and simple words. Keep original, better and model in English. Do not add any text outside the JSON.`;

const FB_TASKS = { w1: 'IELTS Academic Writing Task 1', w2: 'IELTS Writing Task 2', s1: 'IELTS Speaking Part 1', s2: 'IELTS Speaking Part 2', s3: 'IELTS Speaking Part 3' };

function buildFeedbackPrompt(f) {
  const writing = f.task[0] === 'w';
  const q = '"""';
  return [
    `Give feedback on this ${FB_TASKS[f.task]} answer. Write the comments in ${LANGS[f.lang] || 'English'}.`,
    `The task:\n${q}\n${f.prompt}\n${q}`,
    writing
      ? `The student's answer (${f.words} words${f.secs ? ', written in ' + Math.max(1, Math.round(f.secs / 60)) + ' minutes' : ''}):\n${q}\n${f.answer}\n${q}`
      : `${f.spoken ? 'Transcript made by speech recognition' : 'The student typed this answer instead of speaking'} (${f.words} words${f.secs && f.spoken ? ', spoken in ' + f.secs + ' seconds, about ' + Math.round(f.words / (f.secs / 60)) + ' words per minute' : ''}):\n${q}\n${f.answer}\n${q}`,
  ].join('\n\n');
}

// Pulls the JSON object out of the model's answer and checks it. Returns null if it is not usable.
function parseFeedback(text, task) {
  const t = String(text || '').replace(/<think>[\s\S]*?<\/think>/g, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  let j;
  try { j = JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
  const codes = task[0] === 'w' ? ['TR', 'CC', 'LR', 'GRA'] : ['FC', 'LR', 'GRA'];
  const crit = {};
  for (const c of codes) {
    const x = j && j.criteria && (j.criteria[c] || j.criteria[c.toLowerCase()]);
    const n = Number(x && typeof x === 'object' ? x.band : x);
    if (!isFinite(n)) return null;
    crit[c] = { band: Math.max(0, Math.min(9, Math.round(n * 2) / 2)), comment: clip(x && x.comment, 400) };
  }
  // Overall: the mean of the criteria, rounded to the nearest half band (.25 goes up to .5, .75 up to the next band).
  const mean = codes.reduce((s, c) => s + crit[c].band, 0) / codes.length;
  const overall = Math.floor(mean * 2 + 0.5) / 2;
  const list = (v, n, m) => (Array.isArray(v) ? v : []).map(x => clip(x, m)).filter(Boolean).slice(0, n);
  return {
    criteria: crit, overall,
    strengths: list(j.strengths, 4, 300), improve: list(j.improve, 5, 400),
    corrections: (Array.isArray(j.corrections) ? j.corrections : []).filter(x => x && x.original && x.better)
      .slice(0, 8).map(x => ({ original: clip(x.original, 300), better: clip(x.better, 300), why: clip(x.why, 300) })),
    model: clip(j.model, 2500),
  };
}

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
// check (optional) turns the text into the final result, or returns null so the next model is tried.
async function askWorkersAI(env, model, system, user, maxTokens = 900, check = x => x) {
  const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
  let last;
  for (const m of [model, ...FREE_BACKUPS.filter(x => x !== model)]) {
    try {
      const r = await env.AI.run(m, { messages, max_tokens: maxTokens });
      const t = typeof r === 'string' ? r : r && (r.response ?? (r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content));
      const text = (t && typeof t === 'object' ? JSON.stringify(t) : String(t || '')).replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      const out = text ? check(text) : null;
      if (out) return out;
      last = new Error(m + (text ? ': answer not in the expected form' : ': empty answer'));
    } catch (e) { console.log('workers ai error', m, e && e.message); last = new Error(m + ': ' + (e && e.message)); }
  }
  throw last;
}

// Paid: Claude.
async function askClaude(env, model, system, user, maxTokens = 4000, check = x => x) {
  // Plain fetch (no npm package), so this file also works when pasted into the Cloudflare dashboard editor.
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01',
    },
    body: JSON.stringify({
      model, max_tokens: Math.max(4000, maxTokens * 2), fallbacks: 'default',
      output_config: { effort: 'low' },
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  const msg = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('claude ' + r.status + ': ' + ((msg.error && msg.error.message) || ''));
  if (msg.stop_reason === 'refusal') throw new Error('refusal');
  const out = check(msg.content.filter(c => c.type === 'text').map(c => c.text).join('\n').trim());
  if (!out) throw new Error('answer not in the expected form');
  return out;
}

// Writing and Speaking feedback: its own daily limit (FEEDBACK_LIMIT), and saved by the exact text so sending it again is free.
async function feedback(env, b, uid, cors) {
  const f = {
    task: FB_TASKS[b.task] ? b.task : '', lang: LANGS[b.lang] ? b.lang : 'en', prompt: clip(b.prompt, 3000), answer: clip(b.answer, 7000),
    secs: Math.max(0, Math.min(7200, parseInt(b.secs, 10) || 0)), spoken: !!b.spoken,
  };
  f.words = (f.answer.match(/[A-Za-z0-9'’-]+/g) || []).length;
  if (!f.task || !f.prompt) return json({ error: 'missing task' }, 400, cors);
  if (f.words < 20) return json({ error: 'too short' }, 400, cors);
  const model = env.FEEDBACK_MODEL || env.MODEL || '@cf/google/gemma-4-26b-a4b-it';
  const free = model.startsWith('@cf/');
  if (free ? !env.AI : !env.ANTHROPIC_API_KEY) return json({ error: 'tutor not configured' }, 503, cors);
  const cacheKey = 'fb:' + await sha256(JSON.stringify([model, f.task, f.lang, f.prompt, f.answer, f.spoken, f.spoken ? f.secs : 0]));
  if (env.TUTOR_KV) { const hit = await env.TUTOR_KV.get(cacheKey); if (hit) return json({ result: JSON.parse(hit), cached: true }, 200, cors); }

  const limit = parseInt(env.FEEDBACK_LIMIT || '5', 10);
  const rlKey = `fl:${uid}:${new Date().toISOString().slice(0, 10)}`;
  let used = 0;
  if (env.TUTOR_KV) {
    used = parseInt(await env.TUTOR_KV.get(rlKey) || '0', 10);
    if (used >= limit) return json({ error: 'daily limit', limit }, 429, cors);
    await env.TUTOR_KV.put(rlKey, String(used + 1), { expirationTtl: 172800 });
  }
  const user = buildFeedbackPrompt(f), check = t => parseFeedback(t, f.task);
  let result;
  try { result = free ? await askWorkersAI(env, model, SYSTEM_FEEDBACK, user, 2000, check) : await askClaude(env, model, SYSTEM_FEEDBACK, user, 2000, check); }
  catch (e) {
    console.log('feedback error', model, e && e.message);
    if (env.TUTOR_KV) await env.TUTOR_KV.put(rlKey, String(used), { expirationTtl: 172800 });
    return json({ error: 'tutor unavailable', detail: String(e && e.message || '').slice(0, 200) }, 502, cors);
  }
  if (env.TUTOR_KV) await env.TUTOR_KV.put(cacheKey, JSON.stringify(result), { expirationTtl: 60 * 60 * 24 * 30 });
  return json({ result, left: Math.max(0, limit - used - 1), limit }, 200, cors);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const cors = allowed.includes(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin' } : {};
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400' } });
    // Health check: open the worker URL in a browser to see whether it is set up.
    if (request.method === 'GET') { const model = env.MODEL || '@cf/google/gemma-4-26b-a4b-it'; return json({ ok: true, model, feedbackModel: env.FEEDBACK_MODEL || model, ai: !!env.AI, kv: !!env.TUTOR_KV, claudeKey: !!env.ANTHROPIC_API_KEY, origins: env.ALLOWED_ORIGINS || '' }, 200, cors); }
    if (request.method !== 'POST') return json({ error: 'POST only' }, 405, cors);
    if (!cors['Access-Control-Allow-Origin']) return json({ error: 'origin not allowed' }, 403, cors);

    let uid;
    try { uid = await verifyFirebaseToken((request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''), env.FIREBASE_PROJECT_ID); }
    catch (e) { return json({ error: 'sign in again', detail: String(e && e.message || '') }, 401, cors); }

    let b;
    try { b = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400, cors); }
    if (b && b.mode === 'feedback') return feedback(env, b, uid, cors);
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
    const system = q.exam === 'ielts' ? SYSTEM_IELTS : SYSTEM;
    try { text = free ? await askWorkersAI(env, model, system, buildPrompt(q)) : await askClaude(env, model, system, buildPrompt(q)); }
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
