# Qadam SAT

Daily, bite-sized practice for the digital SAT Reading & Writing section: a skill path through all four domains, streaks, XP, hearts, vocabulary flashcards, a mistakes review, personal stats, and a live class dashboard for the teacher.

- Live site: https://said26998.github.io/qadam-sat/
- Setup (Firebase + GitHub Pages): [SETUP.md](SETUP.md)
- Mobile apps (Android APK, Play Store, iPhone TestFlight/App Store): [mobile/README.md](mobile/README.md)
- Android download: https://github.com/Said26998/qadam-sat/releases/latest/download/qadam-sat.apk
- Edit questions in `source/content.js` or the app in `source/app.html`, then run `python3 source/build.py` to regenerate `index.html`.

## Tutor

Every question has an **Explain step by step** button (after answering, and in mock test reviews). The built-in tutor
follows the SAT tutor method: question type and domain, what the question really asks, the proof in the passage, why each
wrong choice is wrong with its trap name, and a reusable rule. Students can switch it to Russian or Uzbek.
An optional AI tutor (free Cloudflare Workers AI by default, or Claude) can be switched on with a small Cloudflare Worker; see [worker/README.md](worker/README.md).
