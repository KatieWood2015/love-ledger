# The Love Ledger

**The to-do list that keeps score.** A playful shared task tracker for couples: add and complete to-dos, earn points, trade the lead, and the week's loser picks a fun challenge.

**[Live app →](https://love-ledger-eab46.web.app/)** · [Case study](https://katiewood.netlify.app/love-ledger)

## How it works

- **+1 to create a task, +2 to complete one.** Noticing what needs doing counts, and finishing it counts more.
- **Weekly reset.** Every Sunday is a clean slate, so a big lead never runs away.
- **Fun penalties.** The loser picks a challenge like "plan a date night" or "cook dinner."
- **Recurring tasks, history, and affirmations** keep the shared load visible.
- **Targeted email notifications** are sent by Cloud Functions through Resend.

## Stack

- React 19 + Vite
- Firebase Hosting, Firestore, and Cloud Functions (v2)
- Resend for transactional email

## Run locally

```bash
npm install
cp .env.example .env   # add your Firebase web config (VITE_FIREBASE_*)
npm run dev
```

Deploy with `firebase deploy`. The email function needs a `RESEND_API_KEY` secret:

```bash
firebase functions:secrets:set RESEND_API_KEY
```

## Project layout

```
src/pages/        Landing, setup, join, rules, and the main game screen
src/components/   Task input, history panel, challenge modal, animated score
src/lib/          Firebase setup, game state store, constants
functions/        Scheduled + Firestore-triggered email notifications
```
