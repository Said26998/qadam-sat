/* Qadam SAT, IELTS and General English: sign-in gate and Firebase connection. Runs before the app starts.
   Both courses share one sign-in. IELTS data lives in collections prefixed with ielts_, General English in english_, so neither touches SAT progress. */
(function () {
  'use strict';
  const cfg = window.QADAM_CONFIG || {};
  const $ = id => document.getElementById(id);
  const PFX = window.QADAM_EXAM === 'ielts' ? 'ielts_' : window.QADAM_EXAM === 'english' ? 'english_' : '';
  // Progress carried over from the old address. Saved progress lives in each website's own browser storage, and the old
  // address (said26998.github.io/qadam-sat/) is a different website, so its forwarding page packs this browser's Qadam
  // progress into the link (#qadam-carry=..., after the #, so it never reaches any server). Unpack it here, keep it under
  // "qadam-rescue:<old key>", and put the address back as it was. The app compares it with the account's online progress
  // once the student has signed in (see connect() in app.html), and keeps whichever has more.
  window.QADAM_RESCUE = (async () => {
    const m = /(?:^#|&)qadam-carry=([^&]*)(?:&h=(.*))?$/.exec(location.hash);
    if (!m) return;
    try { history.replaceState(history.state, '', location.pathname + location.search + (m[2] ? decodeURIComponent(m[2]) : '')); } catch (e) {}
    try {
      const b64 = m[1].slice(2).replace(/-/g, '+').replace(/_/g, '/');
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const text = m[1][0] === 'z'
        ? await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
        : new TextDecoder().decode(bin);
      const got = JSON.parse(text) || {};
      for (const k in got) {
        if (!/^qadam-(sat|ielts|english)-v1-[\w-]+$|^qadam-ielts-ws-[\w-]+$/.test(k) || typeof got[k] !== 'string') continue;
        const rk = 'qadam-rescue:' + k;
        // Keep the newer copy if this browser was already carried over once before.
        let keep = false; try { keep = (JSON.parse(localStorage.getItem(rk) || '{}').updatedAt || 0) > (JSON.parse(got[k]).updatedAt || 0); } catch (e) {}
        if (!keep) try { localStorage.setItem(rk, got[k]); } catch (e) {}
      }
    } catch (e) {}
  })();
  // Fetch progress from the old address without the student doing anything. Browsers only let a website read its own storage,
  // so the page itself goes to the old address once and comes straight back through carry.html with what was saved there.
  // It goes only when the old address answers, and never once the student has touched the page. carry.html marks the check
  // as done; a trip that never came back is tried again after an hour, three times at most, so it cannot loop.
  // Skipped in the Android app (it would open the browser) and the iPhone home-screen app (its storage started empty).
  const QADAM_FETCH_OLD = async () => {
    const OLD = 'https://said26998.github.io/qadam-sat/', K = 'qadam-old-check';
    if (location.hostname !== 'qadam-sat.github.io' || Date.now() > Date.UTC(2027, 2, 1) || navigator.onLine === false) return;
    if (window.Capacitor || window.QADAM_NATIVE || navigator.standalone === true || /; wv\)/.test(navigator.userAgent)) return;
    if (/qadam-carry=/.test(location.hash) || window.top !== window) return;
    let tries = 0;
    try {
      const v = localStorage.getItem(K) || '';
      if (v === 'done' || Object.keys(localStorage).some(k => k.startsWith('qadam-rescue:'))) return;
      const m = /^(\d+):(\d+)$/.exec(v); if (m) { tries = +m[1]; if (tries >= 3 || Date.now() - m[2] < 36e5) return; }
    } catch (e) { return; }
    let touched = false; const evs = ['pointerdown', 'keydown', 'input'], mark = () => { touched = true; };
    evs.forEach(e => addEventListener(e, mark, true));
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 4000);
      const r = await fetch(OLD + 'carry.js', { cache: 'no-store', credentials: 'omit', signal: c.signal }); const js = r.ok ? await r.text() : ''; clearTimeout(t);
      if (touched || document.hidden || !js.includes('qadam-carry=')) return;
      const next = (tries + 1) + ':' + Date.now(); localStorage.setItem(K, next); if (localStorage.getItem(K) !== next) return;
      sessionStorage.setItem('qadam-old-back', location.pathname + location.search + location.hash);
      location.replace(OLD + 'carry.html');
    } catch (e) {} finally { evs.forEach(e => removeEventListener(e, mark, true)); }
  };
  QADAM_FETCH_OLD();
  const msg = (t, bad) => { const m = $('gMsg'); m.textContent = t || ''; m.className = 'gmsg' + (bad ? ' bad' : ''); };
  // sw.js opens the app from the offline copy straight away and looks for a newer version in the background. When it finds
  // one it says so here, and a small bar offers to reload (no surprise reload in the middle of a lesson).
  if ('serviceWorker' in navigator) try {
    navigator.serviceWorker.addEventListener('message', e => {
      if (!e.data || e.data.type !== 'qadam-updated' || $('updBar')) return;
      const b = document.createElement('div'); b.className = 'updbar'; b.id = 'updBar'; b.setAttribute('role', 'status');
      b.innerHTML = '<span>A new version of Qadam is ready.</span><button type="button">Update</button><button type="button" class="x2" aria-label="Later">\u00d7</button>';
      b.children[1].onclick = () => location.reload();
      b.children[2].onclick = () => b.remove();
      document.body.appendChild(b);
    });
    navigator.serviceWorker.startMessages();
  } catch (e) {}
  const configured = cfg.firebase && cfg.firebase.apiKey && !/^PASTE/.test(cfg.firebase.apiKey);
  if (!configured || !window.firebase) {
    $('gForm').hidden = true; $('gGoogle').hidden = true; $('gOr').hidden = true;
    msg(!configured ? 'This site is not connected to its database yet. The teacher needs to fill in config.js (see SETUP.md).' : 'Could not load the sign-in service. Check your internet connection and reload.', true);
    return;
  }
  firebase.initializeApp(cfg.firebase);
  const auth = firebase.auth();
  const fs = firebase.firestore();
  // No Firestore offline cache (enablePersistence): the app already keeps progress on the device in localStorage, and the
  // cache's start-up (an IndexedDB database shared between tabs) slowed every launch and is what stalled reads and the
  // teacher check when Qadam was open in more than one tab or course.

  const ERR = {
    'auth/invalid-credential': 'That email and password do not match. Try again or reset your password.',
    'auth/wrong-password': 'That email and password do not match. Try again or reset your password.',
    'auth/user-not-found': 'No account uses that email yet. Tap "Create an account".',
    'auth/email-already-in-use': 'An account already uses that email. Sign in instead.',
    'auth/weak-password': 'Use a password with at least 6 characters.',
    'auth/invalid-email': 'That email address does not look right.',
    'auth/missing-password': 'Enter your password.',
    'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.',
    'auth/network-request-failed': 'No internet connection. Connect and try again.',
    'auth/unauthorized-domain': 'This website address is not approved for sign-in yet. The teacher must add it in Firebase: Authentication > Settings > Authorized domains.',
    'auth/popup-closed-by-user': 'Sign-in window closed before finishing. Try again.',
  };
  // Students without an email sign up with a username. It is stored as a never-delivered address on the reserved example.com domain.
  const UDOM = '@example.com';
  const isUser = em => /^qadam\.[a-z0-9._-]+@example\.com$/.test(em || '');
  const toEmail = v => {
    if (v.includes('@')) return v;
    const u = v.toLowerCase();
    if (!/^[a-z0-9._-]{3,30}$/.test(u)) throw { code: 'qadam/bad-username' };
    return 'qadam.' + u + UDOM;
  };
  // Teacher tool: a second, separate sign-in connection creates or resets student logins without signing the teacher out.
  let adminAuth = null;
  const admin = () => {
    if (!adminAuth) { adminAuth = firebase.initializeApp(cfg.firebase, 'qadam-admin').auth(); adminAuth.setPersistence(firebase.auth.Auth.Persistence.NONE).catch(() => {}); }
    return adminAuth;
  };
  const uname = v => { const u = String(v || '').trim().toLowerCase(); if (!/^[a-z0-9._-]{3,30}$/.test(u)) throw { code: 'qadam/bad-username' }; return u; };
  const adminErr = e => { const m = (ERR[e && e.code] || (e && e.message) || 'Something went wrong.'); const x = new Error(m); x.code = e && e.code; return x; };
  window.QADAM_ADMIN = {
    create: async (username, pw, name) => {
      try { const a = admin(); const c = await a.createUserWithEmailAndPassword(toEmail(uname(username)), pw);
        if (name) await c.user.updateProfile({ displayName: name }); const id = c.user.uid; await a.signOut(); return id; }
      catch (e) { if (e && e.code === 'auth/email-already-in-use') throw adminErr({ message: 'That username is already taken. Choose another one.' }); throw adminErr(e); }
    },
    reset: async (username, oldPw, newPw) => {
      try { const a = admin(); const c = await a.signInWithEmailAndPassword(toEmail(uname(username)), oldPw); await c.user.updatePassword(newPw); await a.signOut(); }
      catch (e) { if (e && (e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password')) throw adminErr({ message: 'The saved password no longer works, so this login cannot be reset here.' }); throw adminErr(e); }
    },
  };
  ERR['qadam/bad-username'] = 'A username needs 3 to 30 letters, numbers, dots or dashes, with no spaces.';
  ERR['auth/user-not-found'] = 'No account uses that email or username yet. Tap "Create an account".';
  ERR['auth/invalid-credential'] = 'That email or username and password do not match. Try again.';
  ERR['auth/email-already-in-use'] = 'That email or username is already taken. Sign in, or choose another username.';
  const fail = e => { msg(ERR[e && e.code] || ('Sign-in failed: ' + ((e && e.message) || 'unknown error')), true); busy(false); };
  const busy = on => document.querySelectorAll('#gate button').forEach(b => b.disabled = on);

  let mode = 'in', signingUp = false;
  const setMode = m => { mode = m; $('gNameRow').hidden = m !== 'up'; $('gSubmit').textContent = m === 'up' ? 'Create account' : 'Sign in';
    $('gSwap').textContent = m === 'up' ? 'I already have an account' : 'Create an account'; $('gPw').autocomplete = m === 'up' ? 'new-password' : 'current-password'; msg(''); };
  $('gSwap').onclick = () => setMode(mode === 'up' ? 'in' : 'up');
  $('gGoogle').onclick = () => {
    busy(true); msg('');
    const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    auth.signInWithPopup(p).catch(e => (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') ? auth.signInWithRedirect(p) : fail(e));
  };
  $('gForm').onsubmit = e => {
    e.preventDefault(); busy(true); msg('');
    let em; try { em = toEmail($('gEmail').value.trim()); } catch (x) { fail(x); return; }
    const pw = $('gPw').value, nm = $('gName').value.trim();
    if (mode === 'up') {
      if (!nm) { msg('Enter your name so your teacher knows who you are.', true); busy(false); return; }
      signingUp = true;
      auth.createUserWithEmailAndPassword(em, pw).then(c => c.user.updateProfile({ displayName: nm }).then(() => isUser(em) ? null : c.user.sendEmailVerification().catch(() => {})).then(() => { signingUp = false; start(auth.currentUser); })).catch(e => { signingUp = false; fail(e); });
    } else auth.signInWithEmailAndPassword(em, pw).catch(fail);
  };
  $('gReset').onclick = () => {
    const em = $('gEmail').value.trim();
    if (!em) { msg('Type your email above first, then tap "Forgot password".', true); return; }
    if (!em.includes('@')) { msg('Accounts with a username cannot reset by email. Ask your teacher for help.', true); return; }
    auth.sendPasswordResetEmail(em).then(() => msg('Check your inbox for a link to set a new password.')).catch(fail);
  };
  auth.getRedirectResult().catch(fail);

  let started = false;
  function start(u) {
    if (started) return; started = true;
    window.QADAM_UID = u.uid;
    window.QADAM_PROFILE = { name: u.displayName || '', email: isUser(u.email) ? '' : (u.email || '') };
    if (isUser(u.email)) window.QADAM_PROFILE.username = u.email.slice(6, -UDOM.length);
    window.QADAM_VERIFIED = !!u.emailVerified || isUser(u.email);
    window.QADAM_VERIFY = () => u.sendEmailVerification();
    window.QADAM_ID_TOKEN = () => auth.currentUser ? auth.currentUser.getIdToken() : Promise.reject(new Error('signed out'));
    window.QADAM_SIGNOUT = () => auth.signOut().then(() => location.reload());
    // The teacher is whoever the database rules let read the whole class list; no email is stored in the site.
    // Refresh the sign-in token first so a just-verified email counts.
    // Only "permission-denied" means "not the teacher". Every step has a time limit, so a stalled connection can't leave
    // the check waiting forever. Other errors are retried; a teacher already confirmed on this device stays the teacher;
    // and if the check still can't reach the server it keeps trying in the background and shows the Class tab when it
    // gets through (window.QADAM_TEACHER_FOUND, set by the app). The database rules still guard every read.
    const TKEY = 'qadam-teacher';
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const limit = (p, ms) => Promise.race([p, wait(ms).then(() => { throw { code: 'timeout' }; })]);
    const known = () => { try { return localStorage.getItem(TKEY) === u.uid; } catch (e) { return false; } };
    // Asks the database directly over HTTPS (not through the Firestore library, whose offline cache can stall when the
    // app is open in several tabs or courses). The rules answer 200 for the teacher and 403 for everyone else.
    const TURL = 'https://firestore.googleapis.com/v1/projects/' + cfg.firebase.projectId + '/databases/(default)/documents/' + PFX + 'students?pageSize=1&mask.fieldPaths=updatedAt';
    const told = () => { try { if (window.QADAM_TEACHER_UPDATE) window.QADAM_TEACHER_UPDATE(); } catch (e) {} };
    const probe = async () => {
      const t = await limit(u.getIdToken(), 8000);
      let r; try { r = await limit(fetch(TURL, { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' }), 10000); }
      catch (e) { throw (e && e.code) ? e : { code: 'network' }; }
      if (r.status === 401 || r.status === 403) throw { code: 'permission-denied' };
      if (!r.ok) throw { code: 'http-' + r.status };
      window.QADAM_TEACHER_ERR = ''; try { localStorage.setItem(TKEY, u.uid); } catch (e) {} return true;
    };
    window.QADAM_TEACHER_ERR = undefined;
    const teacherCheck = limit(u.reload(), 6000).catch(() => {}).then(() => limit(u.getIdToken(true), 6000)).catch(() => {}).then(async () => {
      let code = 'unknown';
      for (let i = 0; i < 3; i++) {
        try { return await probe(); }
        catch (e) { code = (e && e.code) || 'unknown'; if (code === 'permission-denied') break; await wait(1500 * (i + 1)); }
      }
      if (code === 'permission-denied') { try { localStorage.removeItem(TKEY); } catch (e) {} window.QADAM_TEACHER_ERR = code; return false; }
      (async () => { for (let i = 0; i < 10; i++) { await wait(20000);
        try { await probe(); if (window.QADAM_TEACHER_FOUND) window.QADAM_TEACHER_FOUND(); return; }
        catch (e) { const c = (e && e.code) || 'unknown'; window.QADAM_TEACHER_ERR = c; told(); if (c === 'permission-denied') return; } } })();
      if (known()) { window.QADAM_TEACHER_ERR = ''; return true; }
      window.QADAM_TEACHER_ERR = code; return false;
    }).then(ok => { setTimeout(told, 0); return ok; });
    const clean = o => JSON.parse(JSON.stringify(o));
    const userNs = { isOwner: () => teacherCheck, id: async () => u.uid, profiles: async () => ({}) };
    // Every read and write goes through the Firestore library first. If the library stalls (its offline cache can hang,
    // and some networks block its live connection), the same request is sent straight to the database over HTTPS after
    // a few seconds, so the class list, progress and settings still load. The database rules apply to both paths.
    const RB = 'https://firestore.googleapis.com/v1/projects/' + cfg.firebase.projectId + '/databases/(default)/documents/';
    const dec = v => v == null ? null : 'mapValue' in v ? decF(v.mapValue.fields) : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec)
      : 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? Number(v.doubleValue) : 'booleanValue' in v ? v.booleanValue
      : 'stringValue' in v ? v.stringValue : 'timestampValue' in v ? v.timestampValue : 'nullValue' in v ? null
      : (v.referenceValue || v.bytesValue || v.geoPointValue || null);
    const decF = f => { const o = {}; for (const k in (f || {})) o[k] = dec(f[k]); return o; };
    const enc = v => v === null || v === undefined ? { nullValue: null } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } }
      : typeof v === 'object' ? { mapValue: { fields: encF(v) } } : typeof v === 'boolean' ? { booleanValue: v }
      : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : { stringValue: String(v) };
    const encF = o => { const f = {}; for (const k in o) if (o[k] !== undefined) f[k] = enc(o[k]); return f; };
    const rest = async (path, opt = {}) => {
      const t = await limit(u.getIdToken(), 8000);
      let r; try { r = await limit(fetch(RB + path, Object.assign({ cache: 'no-store' }, opt, { headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' } })), 15000); }
      catch (e) { throw (e && e.code) ? e : { code: 'unavailable' }; }
      if (r.status === 404 && !opt.method) return null;
      if (r.status === 401 || r.status === 403) throw { code: 'permission-denied' };
      if (!r.ok) throw { code: 'http-' + r.status };
      return opt.method === 'DELETE' ? {} : r.json();
    };
    const restList = async p => { const docs = []; let tok = '';
      do { const j = await rest(p + '?pageSize=300' + (tok ? '&pageToken=' + encodeURIComponent(tok) : '')) || {};
        (j.documents || []).forEach(d => { const data = decF(d.fields); docs.push({ id: d.name.split('/').pop(), data: () => data }); }); tok = j.nextPageToken || '';
      } while (tok);
      return { docs }; };
    // Library first; after `ms` without an answer, also try over HTTPS. Whichever answers first wins.
    // The device remembers which way answered last time: where HTTPS won, both start at once next time instead of waiting.
    const NETK = 'qadam-net';
    let restFirst = false; try { restFirst = localStorage.getItem(NETK) === 'rest'; } catch (e) {}
    const wonBy = w => { if ((w === 'rest') === restFirst) return; restFirst = w === 'rest'; try { restFirst ? localStorage.setItem(NETK, 'rest') : localStorage.removeItem(NETK); } catch (e) {} };
    const either = (sdk, viaRest, ms = 3000) => new Promise((res, rej) => {
      let done = false, fails = 0, went = false; const win = w => v => { if (!done) { done = true; wonBy(w); res(v); } }; const bad = e => { if (++fails === 2 && !done) { done = true; rej(e); } };
      const ok = win('sdk');
      const go = () => { if (!went) { went = true; viaRest().then(win('rest'), bad); } };
      const t = setTimeout(go, restFirst ? 0 : ms);
      sdk().then(ok, e => { clearTimeout(t); if (e && e.code === 'permission-denied') { if (!done) { done = true; rej(e); } } else { bad(e); go(); } });
    });
    const dbNs = {
      doc: p => (p = PFX + p, {
        get: () => either(() => fs.doc(p).get().then(s => ({ exists: s.exists, data: () => s.data() })),
          () => rest(p).then(j => j ? (data => ({ exists: true, data: () => data }))(decF(j.fields)) : { exists: false, data: () => undefined })),
        set: d => either(() => fs.doc(p).set(clean(d)), () => rest(p, { method: 'PATCH', body: JSON.stringify({ fields: encF(clean(d)) }) }), 10000),
        delete: () => either(() => fs.doc(p).delete(), () => rest(p, { method: 'DELETE' }), 10000),
      }),
      collection: p => (p = PFX + p, {
        onSnapshot: (next, err) => {
          let live = false, stop = false;
          const off = fs.collection(p).onSnapshot(s => { live = true; next({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) }); }, e => { if (live || (e && e.code === 'permission-denied')) { stop = true; err && err(e); } });
          // Until the live connection delivers, load the list over HTTPS now and then.
          (async () => { await wait(restFirst ? 0 : 3000); for (let i = 0; !live && !stop && i < 60; i++) {
            try { const r = await restList(p); if (!live) next(r); } catch (e) { if (e && e.code === 'permission-denied') { stop = true; if (!live && err) err(e); return; } }
            await wait(30000); } })();
          return () => { stop = true; off(); };
        },
        get: () => either(() => fs.collection(p).get({ source: 'server' }).then(s => ({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) })), () => restList(p)),
        setMany: async list => { for (let i = 0; i < list.length; i += 400) { const b = fs.batch(); list.slice(i, i + 400).forEach(([id, d]) => b.set(fs.collection(p).doc(id), clean(d))); await b.commit(); } },
      }),
    };
    window.claude = { use: async n => n === 'user' ? userNs : n === 'db' ? dbNs : null };
    $('gate').hidden = true; $('app').hidden = false; document.querySelector('.nav').hidden = false;
    window.startQadam();
  }
  auth.onAuthStateChanged(u => {
    $('gLoading').hidden = true;
    if (u && signingUp) return;
    if (u) start(u);
    else { $('gBox').hidden = false; busy(false); if (started) location.reload(); }
  });
})();
