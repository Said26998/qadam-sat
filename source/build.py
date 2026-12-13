"""Build both courses from one app (source/app.html).
   ../index.html       -> Qadam SAT   (content.js)
   ../ielts/index.html -> Qadam IELTS (ielts/content.js and ielts/plus.js, plus the shared vocabulary, grammar and Reading Gym from content.js, and the mock tests in ielts/mock.js)
   Both pages share sign-in (boot.js, config.js). The first page has SAT / IELTS tabs. See ../SETUP.md."""
import os, re, json, hashlib
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.join(here, '..')
rd = lambda p: open(os.path.join(here, p), encoding='utf-8').read()


def ielts_content(sat):
    """SAT content.js minus the SAT-only parts, with the IELTS sections, units and word sets in their place.
       Every cut is checked, so a change in content.js's layout stops the build instead of breaking the page."""
    def sub(pat, rep, s, n=1):
        out, k = re.subn(pat, rep, s, flags=re.S | re.M)
        assert (k == n) if n else k > 0, ('IELTS build: pattern not found as expected', pat, k)
        return out
    s = sat
    s = sub(r'^const SECTIONS = \[\n.*?^\];\n', 'const SECTIONS = IELTS_SECTIONS;\n', s)
    s = sub(r'^const UNITS = \[\n.*?^\];\n', 'const UNITS = IELTS_UNITS;\n', s)
    # SAT-only lesson batches (MORE, MORE2 ... and EXTRA) and the lines that attach them to units
    s = sub(r'^const (?:MORE\d*|EXTRA) = \{\n.*?^\};\n', '', s, n=0)
    s = sub(r'^UNITS\.forEach\((?:[^\n]*\}\);\n|.*?^\}\);\n)',
            lambda m: '' if re.search(r'\b(?:MORE\d*|EXTRA)\b', m.group(0)) else m.group(0), s, n=0)
    assert not re.search(r'\b(?:MORE\d*|EXTRA)\b\s*\[', s), 'IELTS build: a SAT lesson batch is still referenced'
    # SATashkent Vocabook word sets: SAT word lists, left out of IELTS (their articles are dropped below)
    s = sub(r'^/\* -+ SATashkent Vocabook.*?\n^VSETS\.push\(\n.*?^\);\n', 'const VOCABOOK_FROM = VSETS.length;\n', s)
    # IELTS topic word sets go first
    # (the second batch, IELTS_VSETS2 from ielts/plus.js, goes last, so the numbers of the sets before it stay the same)
    s = sub(r'^const WORDS = ', 'VSETS.unshift(...IELTS_VSETS);\nVSETS.push(...IELTS_VSETS2);\nconst WORDS = ', s)
    s = sub(r'^(const ARTICLES = \[\n.*?^\];\n)', r'\1IELTS_ARTICLES(ARTICLES);\n', s)
    return rd('ielts/content.js') + '\n' + rd('ielts/plus.js') + '\n' + s + '\n' + rd('ielts/after.js') + '\n' + rd('ielts/mock.js') + '\n' + rd('ielts/output.js')


def changelog():
    """Versions from ../CHANGELOG.md, newest first: [(version, date, [student bullets])]. Bullets under '### Teacher' are left out."""
    out, cur, teacher = [], None, False
    for line in open(os.path.join(root, 'CHANGELOG.md'), encoding='utf-8'):
        m = re.match(r'^## (\d+\.\d+\.\d+) \((\d{4}-\d\d-\d\d)\)\s*$', line)
        if m:
            cur = (m.group(1), m.group(2), []); out.append(cur); teacher = False
        elif line.startswith('### '):
            teacher = line[4:].strip().lower() == 'teacher'
        elif cur and not teacher and line.startswith('- '):
            cur[2].append(line[2:].strip())
    assert out, 'CHANGELOG.md: no "## X.Y.Z (YYYY-MM-DD)" sections found'
    return out


def page(exam, content, up):
    """exam: 'sat' or 'ielts'. up: path from the page to the site root ('' or '../')."""
    app = rd('app.html')
    log = changelog()
    assert app.count("/*VERSION*/'0'") == 1 and app.count('/*CHANGES*/[]') == 1
    app = (app.replace("/*VERSION*/'0'", json.dumps(log[0][0]))
              .replace('/*CHANGES*/[]', json.dumps([list(v) for v in [v for v in log if v[2]][:2]], ensure_ascii=False)))
    full = app.replace('/*CONTENT*/', content)
    head, body = full.split('<div class="app" id="app">', 1)
    body = '<div class="app" id="app" hidden>' + body
    body = body.replace('<nav class="nav" aria-label="Main">', '<nav class="nav" aria-label="Main" hidden>')
    start = "(function(){\n'use strict';"
    assert body.count(start) == 1
    body = body.replace(start, "window.startQadam=function(){\n'use strict';")
    i = body.rfind('})();')
    body = body[:i] + '};' + body[i+5:]
    name = 'Qadam IELTS' if exam == 'ielts' else 'Qadam SAT'
    sub = ('A few minutes of IELTS Reading, Listening, Writing, Speaking and vocabulary every day.' if exam == 'ielts'
           else 'A few minutes of SAT Reading &amp; Writing every day.')
    gate = (rd('gate.html').replace('{{NAME}}', name).replace('{{SUB}}', sub)
            .replace('{{SAT_HREF}}', up + '?sat' if up else './').replace('{{IELTS_HREF}}', 'ielts/' if not up else './')
            .replace('{{SAT_CUR}}', ' aria-current="page"' if exam == 'sat' else '')
            .replace('{{IELTS_CUR}}', ' aria-current="page"' if exam == 'ielts' else ''))
    assert '{{' not in gate
    head = head.replace('<title>Qadam SAT</title>', '<title>' + name + '</title>')
    head = head.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
    # Which course this page is, set before anything else runs. The SAT page sends a returning IELTS student straight to IELTS.
    pre = "<script>window.QADAM_EXAM='" + exam + "';"
    if exam == 'sat':
        pre += "try{if(localStorage.getItem('qadam-exam')==='ielts'&&!/[?&]sat\\b/.test(location.search))location.replace('ielts/'+location.hash);else if(/[?&]sat\\b/.test(location.search))history.replaceState(null,'',location.pathname+location.hash);}catch(e){}"
    pre += "try{localStorage.setItem('qadam-exam','" + exam + "');}catch(e){}</script>\n"
    fb = ''.join(f'<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-{m}-compat.js"></script>\n' for m in ('app', 'auth', 'firestore'))
    desc = 'Daily IELTS Reading, Listening, Writing and Speaking practice' if exam == 'ielts' else 'Daily SAT Reading and Writing practice'
    out = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
           '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
           + pre +
           '<meta name="description" content="' + desc + '">\n'
           f'<link rel="icon" href="{up}icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="{up}icon-192.png">\n'
           '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
           + head + '</head>\n<body>\n' + gate
           + body.replace('<script>\n', fb + f'<script src="{up}config.js"></script>\n<script>\n', 1))
    # boot.js must run after the app script defines startQadam
    bp = os.path.join(root, 'boot.js')
    bv = hashlib.sha1(open(bp, 'rb').read()).hexdigest()[:8] if os.path.exists(bp) else '1'
    return out.rstrip() + f'\n<script src="{up}boot.js?v=' + bv + '"></script>\n</body>\n</html>\n'


sat = rd('content.js')
for exam, content, up, dest in (('sat', sat, '', 'index.html'), ('ielts', ielts_content(sat), '../', 'ielts/index.html')):
    html = page(exam, content, up)
    path = os.path.join(root, dest)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('built', dest, len(html))
