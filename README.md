# Folio – Free Resume Builder
HTML + Tailwind CSS (CDN) + vanilla JS (ES modules) + Firebase (Auth + Firestore).

## Features
- Live A4 preview, 3 templates, accent colours, Download PDF (print > Save as PDF)
- Every resume autosaves to Firestore (about 1 second after you stop typing)
- Multiple resumes per user: New / switch / Delete
- Guest mode automatically; "Sign in with Google" keeps the same resumes and works on any device

## Run
ES modules need a server. Easiest: `npm run dev` (no install needed), then open http://localhost:5500
Alternatives: VS Code **Live Server**, or `python -m http.server 5500`

## Firebase setup (one time)
1. Authentication > Sign-in method: enable **Anonymous** and **Google**
2. Firestore Database: create (production mode)
3. Firestore > Rules: paste `firebase/firestore.rules` and Publish
4. Config is in `js/config.js`
5. When you deploy, add your domain in Authentication > Settings > Authorized domains

## Structure
```
index.html           layout
css/styles.css       styles + print rules
js/main.js           events, autosave, resume list, sign-in
js/state.js          resume data (S), local backup, sample
js/form.js           form, tabs, colours, live preview
js/templates.js      resume templates
js/firebase.js       auth + Firestore functions
js/config.js         Firebase config
js/utils.js          helpers
package.json         `npm run dev` script (starts a local server)
firebase/firestore.rules
```
Data path: `users/{uid}/resumes/{resumeId}` = `{ label, data, updated }`
