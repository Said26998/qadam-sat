/* Qadam SAT, IELTS and General English: sign-in gate and Firebase connection. Runs before the app starts.
   Both courses share one sign-in. IELTS data lives in collections prefixed with ielts_, General English in english_, so neither touches SAT progress. */
(function () {
  'use strict';
  const cfg = window.QADAM_CONFIG || {};
  const $ = id => document.getElementById(id);
  const PFX = window.QADAM_EXAM === 'ielts' ? 'ielts_' : window.QADAM_EXAM === 'english' ? 'english_' : '';
  const msg = (t, bad) => { const m = $('gMsg'); m.textContent = t || ''; m.className = 'gmsg' + (bad ? ' bad' : ''); };
  const configured = cfg.firebase && cfg.firebase.apiKey && !/^PASTE/.test(cfg.firebase.apiKey);
  if (!configured || !window.firebase) {
    $('gForm').hidden = true; $('gGoogle').hidden = true; $('gOr').hidden = true;
    msg(!configured ? 'This site is not connected to its database yet. The teacher needs to fill in config.js (see SETUP.md).' : 'Could not load the sign-in service. Check your internet connection and reload.', true);
    return;
  }
  firebase.initializeApp(cfg.firebase);
  const auth = firebase.auth();
  const fs = firebase.firestore();
  try { fs.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}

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
    const dbNs = {
      doc: p => (p = PFX + p, {
        get: async () => { const s = await fs.doc(p).get(); return { exists: s.exists, data: () => s.data() }; },
        set: d => fs.doc(p).set(clean(d)),
        delete: () => fs.doc(p).delete(),
      }),
      collection: p => (p = PFX + p, {
        onSnapshot: (next, err) => fs.collection(p).onSnapshot(s => next({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) }), err),
        get: async () => { const s = await fs.collection(p).get({ source: 'server' }); return { docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) }; },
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
