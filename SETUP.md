# Qadam SAT website: one-time setup

The site is plain files (no build step). Students sign in with Google or email; each student's progress is saved in Firebase; the teacher's Google account sees the Class dashboard.

## 1. Firebase (free "Spark" plan)
1. Go to https://console.firebase.google.com and click **Create a project**. Name it `qadam-sat`. Google Analytics can be off.
2. **Build > Authentication > Get started**. Under *Sign-in method*, enable **Google** (pick your support email) and **Email/Password**.
3. **Build > Firestore Database > Create database**. Choose a location (for Tashkent, `eur3 (europe-west)` is a good choice) and **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of `firestore.rules`, put the teacher's Google email in place of `teacher-email@gmail.com` (lower case), and click **Publish**. The teacher is whoever these rules allow to read all students, so the email never appears in the website's code.
5. Click the gear icon > **Project settings** > *Your apps* > the **Web** icon (`</>`). Register an app called `Qadam` (no Firebase Hosting needed). Copy the `firebaseConfig` values into `config.js`,.
6. **Authentication > Settings > Authorized domains > Add domain**: add the site's address, `qadam-sat.github.io`.

## 2. Hosting on GitHub Pages
1. Put these files in a **public** GitHub repository (Pages on a private repo needs a paid plan).
2. Repository **Settings > Pages**: Source = *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site appears within a minute or two. Qadam's repository is named `qadam-sat.github.io` in the free `qadam-sat` organization, so it is served at `https://qadam-sat.github.io/` (a repository named `<name>.github.io` is served at the root; any other name is served at `https://<owner>.github.io/<repo>/`).

## 3. Students
- Send them the link (or a QR code). They tap **Continue with Google**, or create an account with their name, email and a password.
- On a phone: Chrome menu **Add to Home screen** / **Install app**; iPhone Safari **Share > Add to Home Screen**. It then opens full screen like an app, and works offline (progress syncs when back online).

## 4. Adding the IELTS course to an existing setup
The IELTS course needs no new Firebase project or GitHub repository: it is the `ielts/` folder of this site and uses the same sign-in.
1. In Firebase, open **Firestore Database > Rules**, replace everything with the current `firestore.rules` (it now has a second set of rules for the `ielts_` collections), put the teacher's email back in place of `teacher-email@gmail.com`, and click **Publish**.
2. That's all. Students see the SAT and IELTS tabs on the sign-in page. The teacher's Class tab in each course shows that course's students and homework.

## Notes
- None of the values in `config.js` are secret; access is controlled by `firestore.rules`.
- Students can only read and write their own progress. Only the teacher email in the rules can read everyone's.
- To change questions, edit `source/content.js` (SAT) or `source/ielts/content.js` (IELTS) and run `python3 source/build.py`, then commit the new `index.html` and `ielts/index.html`.
- The free plan easily covers a class: 50,000 reads and 20,000 writes a day.
