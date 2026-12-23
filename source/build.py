"""Build the three courses.
   ../index.html         -> Qadam SAT   (app.html + content.js, plus the grammar and transition drills in drills.js)
   ../ielts/index.html   -> Qadam IELTS (app.html + ielts/content.js and ielts/plus.js, plus the shared vocabulary, grammar and Reading Gym from content.js, and the mock tests in ielts/mock.js)
   ../english/index.html -> Qadam General English (english/app.html, which borrows app.html's styles; unit files from english/content/ are
                            checked and copied to ../english/content/, and loaded by the page only when a student opens a unit)
   All pages share sign-in (boot.js, config.js). The first page has SAT / IELTS / English tabs. See ../SETUP.md."""
import os, re, json, hashlib, shutil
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


GE_TYPES = {'mcq', 'gapfill', 'match', 'order', 'transform', 'tfng', 'reading', 'writing', 'listening', 'speaking'}
GE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']


GE_TFNG = {'true', 'false', 'not given'}


def ge_check_item(it, where, ids, test=False, child=False):
    """One General English activity. Same rules as geCheckItem() in english/app.html, so a broken file stops the build."""
    w = where + ' item ' + str(it.get('id', '?'))
    assert isinstance(it.get('id'), str) and it['id'], where + ': an item has no "id"'
    assert it['id'] not in ids, w + ': the same id is used twice'
    ids.add(it['id'])
    t = it.get('type')
    assert t in GE_TYPES, w + ': unknown type ' + repr(t)
    assert isinstance(it.get('tags'), list) and it['tags'] and all(isinstance(x, str) and x for x in it['tags']), w + ': needs "tags", a list of words'
    if t == 'mcq':
        o = it.get('options')
        assert isinstance(o, list) and 2 <= len(o) <= 5 and all(isinstance(x, str) and x for x in o), w + ': "options" needs 2 to 5 answers'
        assert isinstance(it.get('answer'), int) and 0 <= it['answer'] < len(o), w + ': "answer" must be the number of the right option, counting from 0'
        assert len(set(o)) == len(o), w + ': two options are the same'
    if test and t == 'writing':
        raise AssertionError(w + ': tests are marked automatically, so they cannot contain writing')
    if t == 'tfng':
        assert it.get('answer') in GE_TFNG, w + ': "answer" must be "true", "false" or "not given"'
    if t == 'reading':
        assert not child, w + ': a reading item cannot be inside another reading item'
        assert isinstance(it.get('text_md'), str) and it['text_md'].strip(), w + ': needs "text_md", the text to read'
        qs = it.get('questions')
        assert isinstance(qs, list) and qs, w + ': needs "questions"'
        for q in qs:
            assert q.get('type') not in ('writing', 'reading'), w + ': its questions must be marked automatically'
            ge_check_item(q, w, ids, test, True)
    if t in ('gapfill', 'transform', 'order'):
        a = it.get('answers')
        assert isinstance(a, list) and a and all(isinstance(x, str) and x.strip() for x in a), w + ': "answers" needs at least one accepted answer'
    if t == 'match':
        pr = it.get('pairs')
        assert isinstance(pr, list) and 2 <= len(pr) <= 8 and all(isinstance(x, list) and len(x) == 2 and all(isinstance(y, str) and y for y in x) for x in pr), w + ': "pairs" needs 2 to 8 [left, right] pairs'
        assert len({x[0] for x in pr}) == len(pr) and len({x[1] for x in pr}) == len(pr), w + ': a left or right side appears twice'
    if t == 'writing':
        assert isinstance(it.get('min_words'), int) and isinstance(it.get('max_words'), int) and 0 < it['min_words'] <= it['max_words'], w + ': needs "min_words" and "max_words"'
    if t not in ('match',):
        assert isinstance(it.get('prompt'), str) and it['prompt'].strip(), w + ': needs a "prompt"'


def ge_check_unit(u, level, uid):
    where = level + '/' + uid
    assert u.get('id') == level + '-' + uid, where + ': "id" must be "' + level + '-' + uid + '"'
    assert u.get('level') == level, where + ': "level" must be ' + level
    assert isinstance(u.get('title'), str) and u['title'], where + ': needs a "title"'
    g = u.get('grammar') or {}
    assert all(isinstance(g.get(k), str) and g[k] for k in ('tag', 'title', 'rule_md')), where + ': "grammar" needs "tag", "title" and "rule_md"'
    vids = set()
    for v in u.get('vocabulary') or []:
        assert all(isinstance(v.get(k), str) and v[k] for k in ('id', 'term', 'pos', 'meaning', 'example')), where + ': a word needs "id", "term", "pos", "meaning" and "example"'
        assert v['id'] not in vids, where + ': word id ' + v['id'] + ' is used twice'
        vids.add(v['id'])
    ls = u.get('lessons')
    assert isinstance(ls, list) and ls, where + ': needs "lessons"'
    lids = set()
    for L in ls:
        lw = where + ' lesson ' + str(L.get('id', '?'))
        assert isinstance(L.get('id'), str) and L['id'] not in lids, lw + ': lesson ids must be there and different'
        lids.add(L['id'])
        assert isinstance(L.get('title'), str) and L['title'], lw + ': needs a "title"'
        assert isinstance(L.get('words', []), list) and all(w in vids for w in L.get('words', [])), lw + ': "words" must list word ids from this unit\'s "vocabulary"'
        inp = L.get('input')
        assert isinstance(inp, dict) and isinstance(inp.get('text_md'), str) and inp['text_md'].strip(), lw + ': needs "input" with "text_md"'
        ids = set()
        acts = L.get('activities')
        assert isinstance(acts, list) and acts, lw + ': needs "activities"'
        for it in acts:
            ge_check_item(it, lw, ids)
        for it in L.get('review') or []:
            ge_check_item(it, lw + ' review', ids)
        for x in L.get('exit_check') or []:
            if isinstance(x, str):
                assert x in ids, lw + ': exit_check names ' + x + ', which is not an activity in this lesson'
            else:
                ge_check_item(x, lw + ' exit_check', ids)
    t = u.get('unit_test') or {}
    assert isinstance(t.get('pass_mark', 0.8), (int, float)) and 0 < t.get('pass_mark', 0.8) <= 1, where + ': unit_test "pass_mark" must be between 0 and 1'
    tids = set()
    for it in t.get('items') or []:
        ge_check_item(it, where + ' unit_test', tids, test=True)
    for k, v in (u.get('tag_names') or {}).items():
        assert isinstance(v, str) and v, where + ': tag_names needs a name for ' + k


def ge_check_sets(d, level):
    where = level + '/sets.json'
    assert d.get('level') == level and isinstance(d.get('sets'), list) and d['sets'], where + ': needs "level": "' + level + '" and a list of "sets"'
    sids = set()
    for n, x in enumerate(d['sets']):
        sw = where + ' set ' + str(x.get('id', n + 1))
        assert x.get('id') == '%s-set-%02d' % (level, n + 1), sw + ': ids must be ' + level + '-set-01, ' + level + '-set-02, … in order'
        assert x['id'] not in sids
        sids.add(x['id'])
        assert isinstance(x.get('title'), str) and x['title'] and isinstance(x.get('intro', ''), str), sw + ': needs a "title"'
        vids = set()
        ws = x.get('words')
        assert isinstance(ws, list) and ws, sw + ': needs "words"'
        for v in ws:
            assert all(isinstance(v.get(k), str) and v[k] for k in ('id', 'term', 'pos', 'meaning', 'example')), sw + ': a word needs "id", "term", "pos", "meaning" and "example"'
            assert v['id'] not in vids, sw + ': word id ' + v['id'] + ' is used twice'
            vids.add(v['id'])
        ids = set()
        pr = x.get('practice')
        assert isinstance(pr, list) and pr, sw + ': needs "practice"'
        for it in pr:
            assert it.get('type') in ('mcq', 'gapfill', 'match', 'order', 'transform'), sw + ': practice items must be mcq, gapfill, match, order or transform'
            ge_check_item(it, sw, ids)


def ge_check_exit(x, level):
    where = level + '/exit-test'
    assert x.get('id') == level + '-exit' and x.get('level') == level, where + ': "id" must be "' + level + '-exit" and "level" ' + level
    assert isinstance(x.get('pass_mark', 0.75), (int, float)) and 0 < x.get('pass_mark', 0.75) <= 1, where + ': "pass_mark" must be between 0 and 1'
    assert isinstance(x.get('items'), list) and x['items'], where + ': needs "items"'
    ids = set()
    for it in x['items']:
        ge_check_item(it, where, ids, test=True)


def ge_placement(src, dst):
    """Checks placement/items.json and copies it. Placement items are multiple choice or gap-fill, each tagged with a level;
       reading texts carry the level for all their questions."""
    f = os.path.join(src, 'placement', 'items.json')
    if not os.path.exists(f):
        return None
    try:
        p = json.load(open(f, encoding='utf-8'))
    except ValueError as e:
        raise SystemExit('english/content/placement/items.json is not valid JSON: ' + str(e))
    w = 'placement/items.json'
    for k in ('core', 'texts', 'min_items', 'retake_days'):
        assert isinstance(p.get(k), int) and p[k] > 0, w + ': "' + k + '" must be a whole number above 0'
    assert p.get('start') in GE_LEVELS, w + ': "start" must be a level'
    assert isinstance(p.get('pass'), (int, float)) and 0 < p['pass'] <= 1, w + ': "pass" must be between 0 and 1'
    ids, count = set(), {l: 0 for l in GE_LEVELS}
    for it in p.get('items') or []:
        assert it.get('level') in GE_LEVELS, w + ' item ' + str(it.get('id')) + ': "level" must be A1, A2, B1, B2 or C1'
        assert it.get('type') in ('mcq', 'gapfill'), w + ' item ' + str(it.get('id')) + ': placement items are mcq or gapfill'
        ge_check_item(it, w, ids, test=True)
        count[it['level']] += 1
    assert sum(count.values()) >= p['core'], w + ': needs at least ' + str(p['core']) + ' items (the "core" number)'
    for l, n in count.items():
        assert n >= 4, w + ': level ' + l + ' needs at least 4 items, it has ' + str(n)
    texts = p.get('reading') or []
    assert len(texts) >= p['texts'], w + ': needs at least ' + str(p['texts']) + ' reading texts'
    for r in texts:
        assert r.get('level') in GE_LEVELS, w + ' reading ' + str(r.get('id')) + ': needs a "level"'
        ge_check_item(dict(r, type='reading', tags=['placement', 'reading'], prompt=r.get('title') or 'Reading'), w, ids, test=True)
    if p.get('writing'):
        x = p['writing']
        assert isinstance(x.get('prompt'), str) and isinstance(x.get('min_words'), int) and isinstance(x.get('max_words'), int), w + ': "writing" needs prompt, min_words and max_words'
    raw = json.dumps(p, ensure_ascii=False, separators=(',', ':'))
    os.makedirs(os.path.join(dst, 'placement'), exist_ok=True)
    open(os.path.join(dst, 'placement', 'items.json'), 'w', encoding='utf-8').write(raw)
    return {'file': 'placement/items.json', 'v': hashlib.sha1(raw.encode()).hexdigest()[:8], 'retake_days': p['retake_days'],
            'n': p['core'] + p['texts'] * 5, 'writing': bool(p.get('writing'))}


def where_was(lv, uid):
    return lv + '/' + uid + ': "was" must be the old unit id, different from "id"'


def english_content():
    """Checks every unit file named in english/content/levels.json, copies them to ../english/content/, and returns the
       small index (levels, units, lesson titles) that goes inside the page. Unit files themselves load on demand."""
    src = os.path.join(here, 'english', 'content')
    dst = os.path.join(root, 'english', 'content')
    levels = json.load(open(os.path.join(src, 'levels.json'), encoding='utf-8'))
    assert [l.get('id') for l in levels] == GE_LEVELS, 'levels.json: levels must be ' + ', '.join(GE_LEVELS) + ' in that order'
    if os.path.isdir(dst):
        shutil.rmtree(dst)
    out = []
    for lv in levels:
        assert lv.get('stage') in (1, 2, 3, 4) and isinstance(lv.get('title'), str), 'levels.json ' + lv['id'] + ': needs "stage" (1-4) and "title"'
        units = []
        for uid in lv.get('units') or []:
            f = os.path.join(src, lv['id'], uid + '.json')
            assert os.path.exists(f), 'levels.json lists ' + lv['id'] + '/' + uid + ' but ' + os.path.relpath(f, here) + ' does not exist'
            try:
                u = json.load(open(f, encoding='utf-8'))
            except ValueError as e:
                raise SystemExit('english/content/' + lv['id'] + '/' + uid + '.json is not valid JSON: ' + str(e))
            ge_check_unit(u, lv['id'], uid)
            os.makedirs(os.path.join(dst, lv['id']), exist_ok=True)
            raw = json.dumps(u, ensure_ascii=False, separators=(',', ':'))
            open(os.path.join(dst, lv['id'], uid + '.json'), 'w', encoding='utf-8').write(raw)
            entry = {'id': u['id'], 'file': lv['id'] + '/' + uid + '.json', 'title': u['title'], 'grammar': u['grammar']['title'],
                          'v': hashlib.sha1(raw.encode()).hexdigest()[:8],
                          'lessons': [[L['id'], L['title'], L.get('words') or []] for L in u['lessons']], 'test': sum(len(it['questions']) if it['type'] == 'reading' else 1 for it in (u.get('unit_test') or {}).get('items') or []), 'pass': (u.get('unit_test') or {}).get('pass_mark', 0.8)}
            if u.get('was'):  # the unit's old id, from before it moved to another level; the page carries progress over
                assert isinstance(u['was'], str) and u['was'] != u['id'], where_was(lv['id'], uid)
                entry['was'] = u['was']
            units.append(entry)
        # Word sets: extra vocabulary outside the units (english/content/<level>/sets.json), each with a word list and a short practice
        sets = None
        f = os.path.join(src, lv['id'], 'sets.json')
        if os.path.exists(f):
            try:
                sd = json.load(open(f, encoding='utf-8'))
            except ValueError as e:
                raise SystemExit('english/content/' + lv['id'] + '/sets.json is not valid JSON: ' + str(e))
            ge_check_sets(sd, lv['id'])
            raw = json.dumps(sd, ensure_ascii=False, separators=(',', ':'))
            os.makedirs(os.path.join(dst, lv['id']), exist_ok=True)
            open(os.path.join(dst, lv['id'], 'sets.json'), 'w', encoding='utf-8').write(raw)
            sets = {'file': lv['id'] + '/sets.json', 'v': hashlib.sha1(raw.encode()).hexdigest()[:8],
                    'list': [{'id': x['id'], 'title': x['title'], 'n': len(x['words'])} for x in sd['sets']]}
        # Every word of the level in one small file (unit id -> [id, term, part of speech, meaning, example]), for flashcard review
        wd = {}
        for entry in units:
            u = json.load(open(os.path.join(src, entry['file']), encoding='utf-8'))
            wd[u['id']] = [[v['id'], v['term'], v['pos'], v['meaning'], v.get('example', '')] for v in u.get('vocabulary') or []]
        for x in (sd['sets'] if sets else []):
            wd[x['id']] = [[v['id'], v['term'], v['pos'], v['meaning'], v['example']] for v in x['words']]
        words = None
        if any(wd.values()):
            raw = json.dumps(wd, ensure_ascii=False, separators=(',', ':'))
            open(os.path.join(dst, lv['id'], 'words.json'), 'w', encoding='utf-8').write(raw)
            words = {'file': lv['id'] + '/words.json', 'v': hashlib.sha1(raw.encode()).hexdigest()[:8], 'n': sum(len(x) for x in wd.values())}
        ex = None
        if lv.get('exit_test'):
            f = os.path.join(src, lv['id'], 'exit-test.json')
            assert os.path.exists(f), 'levels.json: ' + lv['id'] + ' has "exit_test" but ' + os.path.relpath(f, here) + ' does not exist'
            try:
                x = json.load(open(f, encoding='utf-8'))
            except ValueError as e:
                raise SystemExit('english/content/' + lv['id'] + '/exit-test.json is not valid JSON: ' + str(e))
            ge_check_exit(x, lv['id'])
            raw = json.dumps(x, ensure_ascii=False, separators=(',', ':'))
            os.makedirs(os.path.join(dst, lv['id']), exist_ok=True)
            open(os.path.join(dst, lv['id'], 'exit-test.json'), 'w', encoding='utf-8').write(raw)
            ex = {'id': x['id'], 'file': lv['id'] + '/exit-test.json', 'v': hashlib.sha1(raw.encode()).hexdigest()[:8], 'pass': x.get('pass_mark', 0.75)}
        out.append({'id': lv['id'], 'stage': lv['stage'], 'title': lv['title'], 'units': units, 'exit': ex, 'words': words, 'sets': sets})
    return ('const GE_INDEX = ' + json.dumps(out, ensure_ascii=False) + ';\n'
            'const GE_PLACE = ' + json.dumps(ge_placement(src, dst)) + ';')


# Proves to Google Search Console that the site is ours. Google checks it again from time to time, so it has to stay on the home page.
GOOGLE_VERIFY = 'iI2-_DhZOv41sEf6OpUYJPwktFlno9E0I0VNIWxG3gU'

COURSES = {  # page name, sign-in subtitle, meta description (Google shows it under the title), folder
    'sat': ('Qadam SAT', 'A few minutes of SAT Reading &amp; Writing every day.', 'Free daily practice for the digital SAT Reading and Writing section: short lessons, vocabulary, grammar drills and full mock tests.', ''),
    'ielts': ('Qadam IELTS', 'A few minutes of IELTS Reading, Listening, Writing, Speaking and vocabulary every day.', 'Free daily IELTS practice: Reading, Listening, Writing, Speaking and vocabulary in short lessons, with mock tests.', 'ielts/'),
    'english': ('Qadam English', 'General English from A1 to C1, at your own pace.', 'Free General English lessons from A1 to C1: grammar, vocabulary and reading, with a placement test to find your level.', 'english/'),
}

SITE = 'https://qadam-sat.github.io/'
TITLES = {  # the browser tab and the heading of a Google result; the course name comes first because that is what students search for
    'sat': 'Qadam SAT: free SAT Reading and Writing practice',
    'ielts': 'Qadam IELTS: free IELTS practice',
    'english': 'Qadam English: free English lessons from A1 to C1',
}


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


def page(exam, content, up, src='app.html'):
    """exam: 'sat', 'ielts' or 'english'. up: path from the page to the site root ('' or '../')."""
    app = rd(src)
    if '/*QADAM_CSS*/' in app:  # a course with its own app file borrows the main app's styles, so the look stays the same
        css = re.search(r'<style>\n(.*?)</style>', rd('app.html'), re.S)
        assert css, 'app.html: <style> block not found'
        app = app.replace('/*QADAM_CSS*/', css.group(1), 1)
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
    name, sub, desc, folder = COURSES[exam]
    gate = rd('gate.html').replace('{{NAME}}', name).replace('{{SUB}}', sub)
    for k, (_, _, _, kf) in COURSES.items():
        href = ('./' if k == exam else (up + '?sat' if up else './') if k == 'sat' else up + kf)
        gate = (gate.replace('{{' + k.upper() + '_HREF}}', href)
                    .replace('{{' + k.upper() + '_CUR}}', ' aria-current="page"' if k == exam else ''))
    assert '{{' not in gate
    head, k = re.subn('<title>.*?</title>', '<title>' + TITLES[exam] + '</title>', head)
    assert k == 1, 'build: page needs exactly one <title>'
    # For Google and link previews: the page's one true address, the site's name, and the card shown when a link is shared
    found = f'<link rel="canonical" href="{SITE}{folder}">\n'
    for prop, val in (('type', 'website'), ('site_name', 'Qadam'), ('title', TITLES[exam]), ('description', desc), ('url', SITE + folder), ('image', SITE + 'icon-512.png')):
        found += f'<meta property="og:{prop}" content="{val}">\n'
    if exam == 'sat':
        found += '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Qadam SAT', 'alternateName': 'Qadam', 'url': SITE}) + '</script>\n'
    head = head.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
    # Which course this page is, set before anything else runs. The SAT page sends a returning IELTS student straight to IELTS.
    pre = "<script>window.QADAM_EXAM='" + exam + "';"
    if exam == 'sat':
        pre += "try{var qe=localStorage.getItem('qadam-exam');if((qe==='ielts'||qe==='english')&&!/[?&]sat\\b/.test(location.search))location.replace(qe+'/'+location.hash);else if(/[?&]sat\\b/.test(location.search))history.replaceState(null,'',location.pathname+location.hash);}catch(e){}"
    pre += "try{localStorage.setItem('qadam-exam','" + exam + "');}catch(e){}</script>\n"
    # Firebase, config.js and boot.js are deferred: they download while the browser reads the (large) content and app scripts,
    # instead of holding them up, and still run in this order once the page is read. Nothing before boot.js needs them.
    fb = ''.join(f'<script defer src="https://www.gstatic.com/firebasejs/10.12.2/firebase-{m}-compat.js"></script>\n' for m in ('app', 'auth', 'firestore'))
    out = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
           '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content">\n'
           + pre +
           '<meta name="description" content="' + desc + '">\n'
           + ('<meta name="google-site-verification" content="' + GOOGLE_VERIFY + '">\n' if exam == 'sat' else '')
           # iPhones name the home-screen icon after the page title unless told otherwise
           + found + f'<meta name="apple-mobile-web-app-title" content="{name}">\n' +
           f'<link rel="icon" href="{up}icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="{up}icon-192.png">\n'
           '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
           + head + '</head>\n<body>\n' + gate
           + body.replace('<script>\n', fb + f'<script defer src="{up}config.js"></script>\n<script>\n', 1))
    # boot.js must run after the app script defines startQadam
    bp = os.path.join(root, 'boot.js')
    bv = hashlib.sha1(open(bp, 'rb').read()).hexdigest()[:8] if os.path.exists(bp) else '1'
    return out.rstrip() + f'\n<script defer src="{up}boot.js?v=' + bv + '"></script>\n</body>\n</html>\n'


sat = rd('content.js')
for exam, content, up, dest, src in (('sat', sat + '\n' + rd('drills.js'), '', 'index.html', 'app.html'), ('ielts', ielts_content(sat), '../', 'ielts/index.html', 'app.html'),
                                     ('english', english_content(), '../', 'english/index.html', 'english/app.html')):
    html = page(exam, content, up, src)
    path = os.path.join(root, dest)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('built', dest, len(html))
