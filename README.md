# Qadam: SAT and IELTS

Daily, bite-sized practice in two courses. The first page has two tabs, **SAT** and **IELTS**; students sign in once and pick a course (the site remembers the last one, and Home and Me › Settings have a switch).

- **Qadam SAT** (`./`): the digital SAT Reading & Writing section, scored 200–800.
- **Qadam IELTS** (`ielts/`): IELTS Academic Reading, Listening, paraphrasing, grammar and vocabulary, with an estimated band from 3 to 9.

IELTS has 10 units (110 original questions): True / False / Not Given, Yes / No / Not Given, Matching Headings, Matching Information, Sentence and Summary Completion, Multiple Choice, Form and Note Completion, Listening Multiple Choice, Numbers, Spelling and Dates, and Paraphrase Power. Listening recordings are read aloud by the phone's own English voices (no audio files), and the transcript appears after each answer. There is no IELTS mock test yet.

Both courses share the app (streaks, XP, energy, flashcards, mistakes review, duels, leaderboard, teacher Class tab). Progress is separate: IELTS data is stored in Firestore collections that start with `ielts_` and under its own key on the device.

- Live site: https://qadam-sat.github.io/ (IELTS: https://qadam-sat.github.io/ielts/, General English: https://qadam-sat.github.io/english/)
- Repository: https://github.com/qadam-sat/qadam-sat.github.io (moved from `Said26998/qadam-sat` in December 2026; the old address `said26998.github.io/qadam-sat/` forwards here, see [old-address/README.md](old-address/README.md))
- Setup (Firebase + GitHub Pages): [SETUP.md](SETUP.md)
- The app is `source/app.html`. SAT questions are in `source/content.js`, and the grammar and transition drills in `source/drills.js`; IELTS units are in `source/ielts/content.js` (the IELTS course also reuses the academic word sets, Grammar Guide and Reading Gym from `source/content.js`). Run `python3 source/build.py` to regenerate `index.html` and `ielts/index.html`.
- Versions: every update gets a number in [CHANGELOG.md](CHANGELOG.md). Add a section at the top before building; the app shows the version in Me › Settings and a one-time "What's new" sheet to students.

## Tutor

Every question has an **Explain step by step** button (after answering, and in mock test reviews). The built-in tutor
follows the SAT tutor method: question type and domain, what the question really asks, the proof in the passage, why each
wrong choice is wrong with its trap name, and a reusable rule. Students can switch it to Russian or Uzbek.
An optional AI tutor (free Cloudflare Workers AI by default, or Claude) can be switched on with a small Cloudflare Worker; see [worker/README.md](worker/README.md).
