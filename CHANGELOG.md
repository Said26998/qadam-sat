# Qadam changelog

Every update to the app gets a version number here. The newest version is at the top.

**How to release an update**

1. Add a new `## X.Y.Z (YYYY-MM-DD)` section at the top with short, friendly bullets written for students.
2. Run `python3 source/build.py`. The build reads this file: the top version becomes the app's version
   (shown in Me › Settings), and the newest two versions with student notes go into the in-app "What's new" sheet.
   Students see "What's new" once, the first time they open the app after a new version.

**Which number to bump**

- **Major** (2.0 → 3.0): a big change in how the app looks or works.
- **Minor** (2.1 → 2.2): a new feature or a large batch of new content.
- **Patch** (2.1.0 → 2.1.1): fixes and small tweaks.

Bullets under a `### Teacher` heading are for the teacher only: they stay in this file and are not shown to students.
A version with no student bullets (for example a quiet fix) does not pop up "What's new".

Versions before 2.1 were numbered afterwards from the project history.

## 2.21.0 (2026-12-25)

- **165 new questions on the 2027 SAT verbal topics.** They are in the topics you already know: sentence structure, "however", colons and dashes, "who", "which" and "that", lists, pronouns, possessives, comparisons, agreement, and transitions.
- The Grammar Guide explains more: direct and indirect questions, where to put "however", names with professions, things owned by two people, unclear pronouns, and plurals such as "data" and "bacteria".
- Words in Context has two new lessons.
- Topics with new questions need more right answers for Expert. Your old answers still count, so a few new questions bring it back.

### Teacher

- The topics come from the "2027 SAT Verbal Topics" picture: 25 topics, each with at least five new questions. Grammar and transition questions are at the end of each drill in `source/drills.js`, marked "2027 topics".
- The daily challenge keeps its order: the new questions are not in it. No change to IELTS or the Firebase rules.

## 2.20.0 (2026-12-23)

- **Your SAT score estimate is now closer to the real test.** It uses the College Board's own score tables, so your number may move once after this update.
- You now see a likely range, not only one number. New questions and mock tests make it narrower.
- Only your first answer to a new question counts. Repeating a question no longer moves your score, and mock tests count double.
- Took the real SAT or a Bluebook test? Tap your estimated score and add your result. Your estimate will use it.

### Teacher

- The old estimate ran high: compared with the College Board tables, a student with the same share of right answers was shown about 50 to 90 points too much. That assumes Qadam's questions are as hard as real ones with the same label, which real student scores will confirm or correct. Expect most scores to go down when students open this version. Score history and best scores are shifted by the same step, so charts and the "score down" alert show no false drop.
- Mock test scores use the same tables and the real difficulty of the questions in that test. Past mock results keep their old scores.
- The Class tab has a new card, "Real scores and Qadam's estimate". It lists the real scores students add and how far off Qadam was.
- The first estimate now needs 20 new questions instead of 10. IELTS bands work as before.
- The model and its sources are described in `source/app.html` (search for SCORE MODEL). No change to the Firebase rules.

## 2.19.0 (2026-12-23)

### Teacher

- New **SAT-style practice**, separate from Official practice: original questions from the practice agent, chosen by you. Students see it in the Practice tab and on a skill's page only after you import questions and give them access. There is no "What's new" note about it.
- SAT-style questions stay in their own section. They are not used in mock tests, levels, homework, duels or topic practice. If a student misses one and it comes back in Fix mistakes or Review, it carries a "SAT-style · not official" tag.
- The import box sorts files by kind: questions from the practice agent (`qid` is `practice-agent`, or the id starts with `ag-`) go to SAT-style practice, everything else to Official practice. One access switch covers both.
- The step-by-step tutor shows apostrophes and quotation marks in imported questions correctly (they could appear as codes such as `&#39;`).
- No change to the Firebase rules.

## 2.18.2 (2026-12-23)

### Teacher

- Google and link previews now get a clearer title and description for each course, for example "Qadam SAT: free SAT Reading and Writing practice". The name under the home-screen icon stays the same.
- New `sitemap.xml` and `robots.txt` tell Google which pages to list. A new public page needs a line in `sitemap.xml`.

## 2.18.1 (2026-12-23)

### Teacher

- The home page carries the Google Search Console verification tag, so Google can confirm who owns the site. Leave it in place: Google checks it again from time to time.

## 2.18.0 (2026-12-22)

- **533 new SAT grammar and transitions questions.** In the SAT course, Learn › Grammar now has a drill for every topic: rounds of 10 questions, easy ones first, with the ones you missed coming back.
- **Become an Expert.** Get 90% of a topic's questions right and it is marked Expert. There is a new badge for doing it in every topic.
- Six new topics teach transitions: contrast, cause and effect, adding and comparing, examples and emphasis, time and order, and a mixed set at the level of the SAT.
- Two mixed drills, one for grammar and one for transitions, give you questions without telling you the rule, like the real test.

### Teacher

- The new questions are in `source/drills.js` (SAT only) and also feed topic practice, levels, homework, mock tests, duels and the arena. The daily challenge keeps its old question list, so its order does not change.
- In the Class tab, a student's reading and grammar card shows how many topics they are Expert in.
- The Complete study plan counts the new questions, so its finish date moves later (about 15 more hours in total). The Core plan grows by about one hour.
- "What's new" now shows bold text instead of asterisks.

## 2.17.2 (2026-12-22)

### Teacher

- Students who already use Qadam see a short notice, "Missing duels are fixed", with a **Check my duels** button. One tap updates and reloads Qadam, sends the student's records to the class, reads everyone else's, and lists the duels found. Where no record shows who won, it says so and offers a rematch.
- A win may appear only after the classmate has opened the new version too, so the same button stays on the Compete tab for checking again.
- The notice goes away after "Got it" or a finished check, and stops on 5 January. Its text is `NOTICE` in `source/app.html`.

## 2.17.1 (2026-12-22)

- Duel wins now show even if your classmate's record was lost in the move, when your own history proves the win.
- From now on both players keep the full result of a duel, so it stays on your list even if one of you loses your progress.

### Teacher

- Between 21 December (2.14.0) and 22 December (2.16.1), bringing old progress back could drop duels played at the new address, because the copy with more XP replaced the other one's duels. 2.16.1 stopped that. A saved copy of an older version could still do it once, so the offline copy is now cleared (`sw.js`, qadam-v9).
- Where only one player's score is left and nothing shows who won, the duel says "No result" instead of being hidden or marked Expired. It fills in by itself if the classmate's record comes back.

## 2.17.0 (2026-12-22)

- **New questions first.** Weak spot, topic practice, Mixed practice, level challenges, mock tests, duels, the arena and homework now give you questions you have never seen. When a topic runs out, the ones you saw longest ago come back.
- Spaced review is shorter: a question you get right the first time comes back after a week, not the next day. Questions you missed still come back tomorrow, and they come first.
- The daily challenge no longer repeats a question until the whole class has worked through all of them.
- The vocabulary quiz mixes your words instead of asking the same ones each time.

### Teacher

- Weak spot and topic practice include at most 2 questions the student missed before, while new ones last. Fix mistakes and Spaced review still repeat questions on purpose.
- Mixed practice used to draw only from finished lessons, so every question in it was a repeat. It now draws new questions from the topics a student has started, plus one word question.
- What a student has seen is read from the saved spaced-review record. A student whose progress from before the move has not come back yet (see 2.16.2) looks new to the app, so older questions can still come back for them.

## 2.16.2 (2026-12-22)

- Qadam now looks for progress, duels and arena scores left at the old address by itself. Just open Qadam on the phone or computer you used before the move. The page may blink once the first time.

### Teacher

- Browsers do not let one website read what another saved, so the app visits the old address once per browser and comes straight back (`boot.js` and `carry.html`). It only goes if the old address answers and the student has not started tapping, and never more than three times.
- It cannot reach a browser the student no longer uses or has cleared, or an old Qadam icon on an iPhone home screen: that icon has to be opened once.

## 2.16.1 (2026-12-22)

- Your duels, arena scores, daily challenge streak and leaderboard counts now come back together with the rest of your progress.
- Still missing duels? On the phone or computer you used before the move, open the old link said26998.github.io/qadam-sat in the same browser and sign in. Do it soon: duels are kept for two weeks. A duel shows up again once both players have done this.

### Teacher

- Cause: the 2.14.0 recovery put back lessons, XP and mocks, but when it combined two copies of a student's progress it skipped the Compete records (duels, arena, daily challenge run, and the word, question and reading counts behind the leaderboards). Only the copy with more XP kept its own.
- Students who already opened the old link after 2.14.0 don't need to do it again on that device: the saved copy is still there and is combined the next time they open Qadam.
- Not a bug: arena boards start over every Monday, and duels leave the list after 14 days.

## 2.16.0 (2026-12-22)

- **New: Study mode.** Turn it on in Me › Settings for a calmer Qadam: warm paper colors, no snow, no question timer, and no XP or score on screen while you work. It has a dark version too.
- Your XP, score and streak still count in Study mode. Mock tests, duels, the word speed round and Level 4–5 challenges keep their timer.

### Teacher

- Study mode is saved on each device and is off until a student turns it on. It works in all three courses. Relaxed mode is still there for students who only want the timer off.

## 2.15.0 (2026-12-22)

- **Qadam now fits your computer.** On a laptop or PC there is a menu on the left, pages use the whole screen in two columns, and the text sits next to the question, like on the real test.
- Use your keyboard: press 1–4 (or A–D) to choose an answer and Enter to check it. In a mock test, the ← and → keys move between questions. On flashcards, Space shows the meaning. Press / to search and Esc to close.
- On phones: buttons at the top are easier to tap, small screens are tidier, and the Check button stays above the keyboard on Android. Turn your phone sideways to see the text and the question side by side.
- Works in SAT, IELTS and English.

### Teacher

- On a PC the Class tab shows the whole student table without scrolling sideways, and a student's details now open at the top instead of the bottom.
- The layout rules are in the "Wide screens" block at the end of the styles in `source/app.html`; the English course uses the same block.

## 2.14.0 (2026-12-21)

- Fixed a bug that could replace your progress with a fresh start when you opened Qadam at the new address or on a new phone.
- Lost your progress after the move? On the phone or computer you used before, open the old link said26998.github.io/qadam-sat in the same browser and sign in. Qadam brings back what was saved there.

### Teacher

- Cause: a new device (and the new address, which browsers treat as a new website) saved its empty start-up state before reading the student's online progress, stamped it newer, and wrote it over the real progress. Now nothing is written online until the online progress has been read, and the copy with more progress (XP, then answers) wins.
- Recovery: the old address now carries the progress saved in that browser along to the new address (after the # in the link, never sent to a server). The app keeps it if it has more progress than the online copy and adds back any lessons, days and mocks done since.

## 2.13.3 (2026-12-20)

### Teacher

- Qadam English's Class tab is now a list of the students doing English lessons, not only placement results. Each row shows their level, latest lesson and score, lessons passed, average, unit tests, words and last active day. Sort by recent, name, level or lessons, and tap a row to see every lesson's best score, their placement and Set level.

## 2.13.2 (2026-12-20)

### Teacher

- The AI tutor worker no longer needs an npm package, so `worker/src/index.js` can be pasted straight into the Cloudflare dashboard editor (Edit code) when `wrangler deploy` is not available.

## 2.13.1 (2026-12-20)

- Qadam has a new, shorter address: **qadam-sat.github.io**. Old links and home-screen icons still work and open the new address.
- The first time you open the new address, sign in once more with the same email or username. Your progress, streak and XP are saved in your account, so nothing is lost. Your theme and other device settings start fresh.

### Teacher

- The site moved from `said26998.github.io/qadam-sat/` to `qadam-sat.github.io` (repository `qadam-sat/qadam-sat.github.io`). Firebase Auth needs `qadam-sat.github.io` in Authorized domains, and the AI tutor worker needs redeploying so it accepts the new address. The `old-address/` folder holds the forwarding site for the old address.

## 2.13.0 (2026-12-19)

- Mock tests now have a **Pause** button next to the clock. If something urgent comes up, tap Pause: the clock stops and the questions are hidden until you tap Resume. Your answers stay saved, even if you close the app.
- On the real test the clock never stops, so use Pause only for emergencies. Your mock result shows how often and how long you paused, and paused time is not counted.
- Works in the SAT mock test and in the IELTS mock test. In IELTS Listening, pausing during a recording stops it, and that part plays again from the start when you resume.

### Teacher

- Each mock result in a student's history (Class tab › student) shows "paused N×, m:ss" when the student paused. The old "Leave for now" (clock keeps running) is unchanged.

## 2.12.0 (2026-12-16)

- Qadam opens much faster. After the first visit, the app starts from the copy saved on your phone instead of waiting for the internet, and checks for updates in the background. When an update is ready, a small bar at the bottom offers to reload.
- Your progress loads sooner when you open the app, and the leaderboards and class news appear sooner too.
- Smooth transitions: tabs slide in from the side you tap toward, lessons rise into place, each new question slides in, and results fade up. If your phone is set to reduce motion, Qadam stays still.

### Teacher

- Why it felt slow: every open waited on the internet for the whole 1.6 MB page, then for Google Fonts, then for Firebase, and the app asked "is this the teacher?" (several server trips) before it even started loading the student's progress. Firebase's offline cache also had a slow start-up and was what stalled reads.
- What changed: the offline copy (sw.js) now serves the app at once and refreshes it in the background; the Firebase library and fonts are saved on the device; fonts no longer hold up the first paint; Firebase loads while the page is being read; the teacher check runs alongside the progress load; the Firestore offline cache is switched off (progress is already kept on the device); and the HTTPS backup now starts after 3 seconds instead of 6, or straight away on devices where it was needed before.
- Students on the old version get the new one the next time they open the app, then see the update bar for later updates.

## 2.11.7 (2026-12-16)

- On some devices and networks your progress could get stuck while saving to your class or loading from it. If the normal connection doesn't answer within a few seconds, the app now uses a second way to reach the database, so your progress still saves.

### Teacher

- The Class tab loads your students again. When the database library stalls (the same problem the teacher check had), the app fetches the class list straight from the database over HTTPS within about 6 seconds, and refreshes it every 30 seconds until the live connection comes back. This works in SAT, IELTS and English. Saving progress, announcements, homework and levels have the same backup.

## 2.11.6 (2026-12-15)

### Teacher

- Qadam English: the Class tab now shows up for the teacher. The English app waited for your own progress to load before it checked for teacher access, and that load could stall, so the check never ran. Now it runs straight away.
- Qadam English: Me › Settings shows the "Teacher access" line, like SAT and IELTS do.

## 2.11.5 (2026-12-15)

### Teacher

- The teacher check now asks the database directly over the web instead of going through the app's offline cache. That cache could stall, especially with Qadam open in more than one tab or course, which left Settings on "Teacher access: checking…" and hid the Class tab.
- The "Teacher access" line in Me › Settings updates by itself as soon as the check finishes.

## 2.11.4 (2026-12-15)

### Teacher

- The teacher check can no longer get stuck. Each step now has a time limit. If the server can't be reached, the app keeps trying in the background every 20 seconds and shows the Class tab as soon as it gets through, with no reload needed.
- Me › Settings says "Teacher access: checking…" while the check is still running, and "no (reason)" only when it has finished.

## 2.11.3 (2026-12-15)

### Teacher

- The Class tab no longer comes and goes when you switch between SAT, IELTS and English. The teacher check used to give up after one try, so a slow connection right after opening a course hid the tab. It now tries again a few times, and once this device has confirmed you as the teacher, a network hiccup can't hide the tab. Only a real "not the teacher" answer from the database rules does.

## 2.11.2 (2026-12-15)

### Teacher

- If the Class tab is missing, Me › Settings now says why. "Teacher access: no (permission-denied)" means the Firestore rules in Firebase don't list your email, usually because the rules were pasted with the placeholder teacher-email@gmail.com still in them. Paste the rules again with your email filled in and reload.
- The Class tab itself was not changed: it still appears as the sixth tab (after Me) for the teacher account in SAT, IELTS and English.

## 2.11.1 (2026-12-15)

- Qadam English: the SAT · IELTS · English switcher is now at the top of the Learn page, just like in SAT and IELTS, so you can change course in one tap.

## 2.11.0 (2026-12-15)

- Qadam English: a new Words tab! Every word from the lessons you finish becomes a flashcard. See the word, remember the meaning, then tap Again, Hard, Good or Easy. Words you know well come back less often.
- The Learn page shows how many words you have to review today (up to 50 a day).
- 30 new word sets, 6 for each level, with 15 words each: from Time and Dates and Animals and Nature at A1, through Make or Do?, False Friends and Phrasal Verbs, to Academic Verbs, Tone and Attitude and Law and Ethics at C1. Learn a set, practise it, and its words join your review.

### Teacher

- This is spec milestone M4 (vocabulary cards and spaced repetition), using the scheduling rules in spec section 8: Again (again today), Hard (interval × 1.2), Good (1 day, then 3, then interval × ease), Easy (× 1.3 more).
- Students who finished lessons before this update get cards for those lessons' words automatically.
- Word sets for a student's own level and the levels below are open; higher levels' sets open when the student reaches that level. Each set's words don't repeat words taught in the units.
- The Class tab now shows how many words each student has in their deck.

## 2.10.0 (2026-12-15)

- Qadam English: C1 is here, and the course is complete from A1 to C1! Twelve new units: People, Business, The Press, Persuasion, Formal Letters, Data & Trends, Society, Words in Context, Figurative Language, The Future, Careers and Easily Confused.
- C1 grammar includes complex passives, participle clauses, cleft sentences, inversion, nominalisation and the subjunctive.
- Every C1 unit has three lessons: two on grammar and the topic, and one on idioms or fixed phrases, like *cut corners*, *off the record* and *learn the ropes*.
- Each unit has an exam task: IELTS Writing Task 1 and Task 2, IELTS Speaking Part 3, SAT words in context, transitions, text structure and punctuation, a report, a summary, a speech, a letter to the editor and a cover letter.
- The C1 final test: pass it to complete the course.

### Teacher

- C1 follows the plan in source/english/SYLLABUS.md (your school B2, C1 and C2 lists, plus IELTS and SAT). All content is original.
- C1 is the top level, so its exit test is called the final test. Passing it doesn't move the student anywhere: they see "Course complete!" and can go back to any unit for practice.

## 2.9.1 (2026-12-15)

- Qadam English: four A2 units have new stories, words and questions: Ability & Personality, Rules & Responsibilities, Advice & Health, and The Passive & Inventions. The grammar in each unit is the same. If you've already finished a unit, your progress is kept.

### Teacher

- These four units were rewritten because they closely followed your Lesson 1, 2, 3 and 5 slides. Some lines were also in the mid-course check, the final exam or the revision questions. The new versions use different texts, words and examples.

## 2.9.0 (2026-12-15)

- Qadam English: B2 is complete! Eleven new units: City Life, At the Airport, On the Road, Crime, Appearance & Character, Arts & Film, In the Kitchen, Work, Sport, In the News and Feelings.
- Every B2 unit has three lessons: two on grammar and the topic, and one on idioms and phrasal verbs, like *a piece of cake*, *call off* and *under the weather*.
- Each unit also has an exam-style task: IELTS reading and speaking tasks, a story, a review, a formal email, an opinion essay and SAT words in context.
- Have Something Done has new stories, words and questions, plus a third lesson on idioms and describing a process. If you've already finished it, your progress is kept.
- A B2 exit test: pass it to move up to C1.

### Teacher

- B2 follows the plan in source/english/SYLLABUS.md (your school B1 and B1+ lists). The idiom lessons use expressions from the B1+ list. Crime words that aren't suitable for under-18s were left out.
- Have Something Done (B2 Unit 4) has been rewritten. It closely followed your Lesson 6 slides, and a few lines were also in the mid-course check, the final exam or the revision questions.
- C1 has no units yet, so students who pass the B2 exit test will find an empty level until the C1 units are written.
- All new content is original.

## 2.8.0 (2026-12-15)

- Qadam English: B1 is complete! Nine new units: Books & Films, Careers, Rules & Abilities, Town & Country, Tourism, The Internet, Sport & Health, Interests and The Environment.
- New third lessons in four B1 units: Summers with Grandma (*would*), The Great Laptop Mystery (reporting verbs), Could you tell me…? (polite questions) and If only… (the third conditional).
- A B1 exit test: pass it to move up to B2.
- Deduction & Appearance has new stories, words and questions. If you've already finished it, your progress is kept.

### Teacher

- B1 now follows the plan in source/english/SYLLABUS.md (your school A2 list). B2 still has only one unit, so students who pass the B1 exit test will find little there until the B2 units are written.
- Deduction & Appearance (B1 Unit 4) has been rewritten. It used to follow your Lesson 4 slides very closely (the same story and definitions), so students now see different material in the app. A few sentences in other B1 units that were close to your slides or the mid-course check were also reworded.
- All new content is original.

## 2.7.0 (2026-12-14)

- Qadam English: A1 is open! Twelve beginner units, from "Hello! People & Countries" to "Plans & Celebrations", and an A1 exit test that moves you up to A2.
- A2 now has 17 units. New ones: Stories, Experiences, Cities, Cooking, Hotels & Restaurants, Entertainment, People & Places, Money & Shopping, and Work & School.
- New third lessons in four A2 units: How long? (for and since), Holiday time, The trip timetable, and Nature facts.
- Some harder units moved up a level: five to B1, and Have Something Done to B2. Your progress in them is kept.
- Both exit tests now cover the new units.

### Teacher

- The levels now follow your school syllabus lists, shifted one level up: school A1 = app A2, school A2 = app B1, school B1 and B1+ = app B2, school B2 to C2 = app C1. The full plan is in source/english/SYLLABUS.md.
- A unit a student has already started or passed stays open, and its scores carry over to its new place. Students already in A2 are sent to the new units they haven't done before the exit test.
- All new A1 and A2 content is original. Nothing is copied from a book, the syllabus lists or your exams.

## 2.6.0 (2026-12-14)

- Qadam English: A2 is complete! Eight new units: News & Reported Speech, Jobs & Reported Questions, The Environment & the First Conditional, Money & the Second Conditional, Free Time & Verb Patterns, Travel & Relative Clauses, Then and Now: used to, and Plans & Predictions.
- Finished all 14 A2 units? Take the A2 exit test. Pass it with 75% to move up to B1.

### Teacher

- Units 7–14 and the A2 exit test are new, original content. The grammar follows the usual A2→B1 order in grammar books (reported speech, reported questions, conditionals, verb patterns, relative clauses, used to, future forms). The words come from common A2–B1 topics. No text or exercise is copied from a book, and nothing repeats a question from your final exam or mid-course check.
- B1 has no units yet. Students who pass the A2 exit test are told B1 is on the way, and all of A2 stays open for practice.

## 2.5.0 (2026-12-14)

- New course: Qadam English, General English from A1 to C1 at your own pace. Find it in the course switch (SAT · IELTS · English). Six A2 units are ready: Ability & Personality, Rules & Responsibilities, Advice & Health, Deduction & Appearance, The Passive & Inventions, and Have Something Done.
- Every lesson mixes grammar, new words and a reading text, then practice: multiple choice, gap-fill, matching, word order, rewriting sentences, and True / False / Not Given.
- Pass a unit test (80%) to open the next unit. Already know a unit? Skip ahead and take its test straight away. If you don't pass, the app shows which areas to practise and which lessons help.
- The Path tab shows every level from A1 to C1 and where you are.
- New to Qadam English? Take the placement test first: 40 questions that get harder or easier as you go, and it tells you your level, from A1 to C1. You can take it again after 30 days.

### Teacher

- General English lives at english/ (source: source/english/app.html and source/english/content/). Units are JSON files, one per unit; build.py checks every file and stops with a clear message if one is broken. This covers milestones M1 and M2 of the spec: lesson player with all v1 activity types, unit tests with weak-area report, unlock rules (including skip ahead), level exit tests (add "exit_test": true for a level in levels.json and an exit-test.json file) and the path map. Writing is saved for your review; the review screen comes in M5.
- A2 Units 2–6 are built from your Year 11 A2→B1 Lessons 2–6 (texts, words, practice, Support and Challenge tasks, homework sheets). Speaking tasks became writing tasks. Your final exam and the mid-course check are not in the repo: the unit tests use new questions, and no question repeats one from those papers.
- M3, placement test: questions are in source/english/content/placement/items.json (original, 10 per level plus one reading text per level). The new **Class** tab in Qadam English (only on your account) shows each student's placement result and writing sample, and lets you set their level. The new level reaches the student the next time they open the app.
- **Paste the new database rules** in Firebase > Firestore > Rules (with your email filled in). They add english_students, english_reviews and english_class. Until then, English progress is saved only on each student's phone.

## 2.4.0 (2026-12-13)

- IELTS course: 87 new practice questions. Every Reading, Listening and Paraphrase unit has a new lesson, with new passages (desalination, camels, glass recycling, bicycles and more) and new recordings (a sports centre form, car hire, lectures and talks).
- 8 new IELTS word sets, 80 words: Crime and Law, Media and Advertising, Travel and Tourism, Food and Farming, Culture and Globalisation, Energy and Resources, plus words for Writing Task 1 (describing trends) and Task 2 (arguing a view). You find them at the end of Learn › Words.
- IELTS topic words now show their meaning in Russian and Uzbek, under the English definition, in the word list, on flashcards and in Word of the day.

### Teacher

- New lessons, word sets and translations are in source/ielts/plus.js (all original). New lessons are added after the existing ones and the new word sets after the existing sets, so students keep all their progress. No worker or Firestore rules change.

## 2.3.2 (2026-12-13)

- IELTS Speaking: what you say now always appears in your answer box, also on iPhone and iPad and when you tap Next while still speaking.

## 2.3.1 (2026-12-13)

### Teacher

- The SAT / IELTS switch on the first page now says IELTS **Full course** instead of "Reading & Listening", and the IELTS welcome line mentions Writing and Speaking too. The band estimate still says Reading and Listening, because it is worked out from those answers only.

## 2.3.0 (2026-12-13)

- IELTS course: new **Write & Speak** practice in Learn. Write Task 1 and Task 2 answers, or speak Part 1, 2 and 3 answers, and the AI examiner gives you an estimated band for each IELTS criterion, fixes your biggest mistakes and shows a better version.

### Teacher

- Writing and Speaking feedback needs the AI tutor worker redeployed once (`cd worker && npx wrangler deploy`). Each student gets 5 feedbacks a day (FEEDBACK_LIMIT in worker/wrangler.toml).

## 2.2.0 (2026-12-13)

- New in IELTS: full mock tests. Practice › IELTS mock test gives you a timed Listening test (4 parts, each recording played once) and an Academic Reading test (3 passages in 60 minutes), with a band for each and an overall band. Two complete tests to start with.
- After a mock test you can review every answer, read the recording transcripts and look back at the passages.

### Teacher

- Mock test content is in source/ielts/mock.js (all original). Students' mock bands show in the Mock column of the class roster.

## 2.1.1 (2026-12-12)

### Teacher

- The version number now shows in small type next to "Qadam" at the top of the app; tapping it opens What's new.

## 2.1.0 (2026-12-12)

- New: an IELTS course next to SAT. Pick SAT or IELTS on the first page, or switch any time in Me › Settings. Your progress in each course is kept separately.
- The app now has version numbers. You can see yours in Me › Settings, and this "What's new" note appears once after each update.

## 2.0.0 (2026-12-11)

- A cleaner layout with 5 tabs: Home, Learn, Practice, Compete and Me.
- Search: find any lesson, word set, grammar topic or setting from the magnifier at the top.
- Study plans: choose the Core or Complete path and how many minutes a day, and see your finish date.
- Leaderboards by week, month and all time, in 5 categories.
- Read in context: a short article for every one of the 141 word sets, with questions on the words.
- 396 new practice questions in 66 new lessons.
- Winter look: icy colors and gentle snow until the end of February. Turn it off in Me › Settings.
- The light/dark theme button is back at the top of the screen.

## 1.9.0 (2026-12-08)

- Explain step by step: a tutor for every question that shows what is asked, where the proof is, and why each wrong answer is a trap. Works in English, Russian and Uzbek.
- AI tutor for follow-up questions, with a how-to guide.

## 1.8.0 (2026-12-05)

- Play tab: 1-on-1 duels with classmates and a weekly category arena.

## 1.7.0 (2026-11-30)

- 504 new SAT-style questions in 84 new lessons.
- Vocabulary quizzes use trickier wrong answers from the same word set.
- Answer choices are shuffled on every question.

## 1.6.0 (2026-11-27)

- Learn is now a grid of topic chests.
- 22 new lessons with 132 questions.
- Level-up challenges and mock tests unlock in order.

## 1.5.0 (2026-11-26)

- Skill levels 1 to 5 for every unit, and a timed two-module mock test.
- Daily challenge, spaced review, weak-spot drill, streak freezes, badges, weekly league, class goal and a weekly recap.
- 99 new Hard questions.

## 1.4.0 (2026-11-25)

- The full SATashkent Vocabook list: 1,060 words in 106 sets.
- Learned / Still learning baskets for flashcards.
- New word sets, grammar topics and Reading Gym passages.

## 1.3.0 (2026-11-21)

- Class leaderboard.
- Light/dark theme.
- Sign up with a username if you have no email.

### Teacher

- Teacher can create and reset student username logins (2026-11-23).

## 1.2.0 (2026-11-20)

- Train tab: Reading Gym (timed passages with words per minute) and the Grammar Guide.
- More word sets and activities: Meaning check, Spell it and Speed round.

## 1.1.0 (2026-11-16)

- Estimated SAT score, question timer and energy.

## 1.0.0 (2026-11-14)

- First release of Qadam SAT: lessons, vocabulary builder and word of the day.
