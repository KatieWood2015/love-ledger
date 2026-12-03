const { onDocumentWritten } = require("firebase-functions/v2/firestore");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
const { Resend } = require("resend");
const { buildEmailHtml, getSubject } = require("./templates");

initializeApp();
const db = getFirestore();
const resendApiKey = defineSecret("RESEND_API_KEY");

const APP_URL = "https://love-ledger-eab46.web.app";
const FROM_ADDRESS = "The Love Ledger <onboarding@resend.dev>";

const COLOR_MAP = {
  pink:   { main: "#e8618c", light: "#f4a5c0", bg: "#fef0f5" },
  blue:   { main: "#4dd9d9", light: "#3bc4c4", bg: "#e8fafa" },
  green:  { main: "#5cc886", light: "#49a86f", bg: "#edfaf2" },
  yellow: { main: "#d4a017", light: "#e8c44a", bg: "#fdf6e3" },
};

// ─── Helpers ───

function fmtWeekLabel(weekKey) {
  if (!weekKey) return "";
  const [yr, w] = weekKey.split("-W");
  const d = new Date(Number(yr), 0, 1 + (Number(w) - 1) * 7);
  const sun = new Date(d);
  sun.setDate(d.getDate() - d.getDay());
  return `Week of ${sun.toLocaleString("default", { month: "short" })} ${sun.getDate()}`;
}

function buildVars(game, playerName) {
  const partnerName = playerName === game.player1 ? game.player2 : game.player1;
  const recipientColorKey = playerName === game.player1 ? (game.colors?.c1 || "pink") : (game.colors?.c2 || "blue");
  const partnerColorKey = partnerName === game.player1 ? (game.colors?.c1 || "pink") : (game.colors?.c2 || "blue");
  const rc = COLOR_MAP[recipientColorKey] || COLOR_MAP.pink;
  const pc = COLOR_MAP[partnerColorKey] || COLOR_MAP.blue;

  return {
    recipientName: playerName,
    partnerName,
    recipientScore: String(game.scores?.[playerName] || 0),
    partnerScore: String(game.scores?.[partnerName] || 0),
    recipientColor: rc.main,
    recipientColorLight: rc.light,
    recipientColorBg: rc.bg,
    partnerColor: pc.main,
    partnerColorLight: pc.light,
    partnerColorBg: pc.bg,
    weekLabel: fmtWeekLabel(game.weekKey),
    appUrl: APP_URL,
  };
}

// ─── Email tracking (subcollection — avoids retriggering the game listener) ───
// Budget: 3 event emails per week + 1 weekly recap (always sends) = 4 total
// Rate limit: max 2 emails in any rolling 24h window

const MAX_EVENTS_PER_WEEK = 3;
const MAX_PER_24H = 2;
const DAY_MS = 24 * 60 * 60 * 1000;

async function getTracking(gameId, playerName, weekKey) {
  const ref = db.collection("games").doc(gameId).collection("emailTracking").doc(playerName);
  const snap = await ref.get();
  if (!snap.exists || snap.data().weekKey !== weekKey) {
    return { emailsSentThisWeek: 0, timestamps: [], weekKey };
  }
  const data = snap.data();
  return {
    emailsSentThisWeek: data.emailsSentThisWeek || 0,
    timestamps: data.timestamps || [],
    weekKey,
  };
}

async function recordEmail(gameId, playerName, weekKey) {
  const ref = db.collection("games").doc(gameId).collection("emailTracking").doc(playerName);
  const current = await getTracking(gameId, playerName, weekKey);
  const now = Timestamp.now();
  const cutoff = Date.now() - DAY_MS;
  const pruned = current.timestamps.filter((t) => t.toMillis() > cutoff);
  await ref.set({
    emailsSentThisWeek: current.emailsSentThisWeek + 1,
    timestamps: [...pruned, now],
    weekKey,
  });
}

function countLast24h(tracking) {
  const cutoff = Date.now() - DAY_MS;
  return (tracking.timestamps || []).filter((t) => t.toMillis() > cutoff).length;
}

// ─── Trigger detection (priority order) ───

function detectTrigger(before, after) {
  const { player1: p1, player2: p2 } = after;
  const bs1 = before.scores?.[p1] || 0;
  const bs2 = before.scores?.[p2] || 0;
  const as1 = after.scores?.[p1] || 0;
  const as2 = after.scores?.[p2] || 0;
  const gap = Math.abs(as1 - as2);
  const prevGap = Math.abs(bs1 - bs2);

  // 1. Lead change — someone takes or retakes the lead (including from a tie)
  const prevLeader = bs1 > bs2 ? p1 : bs2 > bs1 ? p2 : null;
  const newLeader = as1 > as2 ? p1 : as2 > as1 ? p2 : null;
  if (newLeader && newLeader !== prevLeader) {
    return { type: "lead_change", leader: newLeader, trailer: newLeader === p1 ? p2 : p1 };
  }

  // 2. Tight race — within 2 pts, both above 8 (fire when condition first met)
  if (gap <= 2 && as1 >= 8 && as2 >= 8) {
    if (!(prevGap <= 2 && bs1 >= 8 && bs2 >= 8)) {
      return { type: "tight_race" };
    }
  }

  // 3. Quiet week — Wednesday, both below 3 pts
  if (new Date().getDay() === 3 && as1 < 3 && as2 < 3 && (as1 + as2) > 0) {
    return { type: "quiet_week" };
  }

  // 4. Blowout — gap first hits 10+
  if (gap >= 10 && prevGap < 10) {
    const trailer = as1 > as2 ? p2 : p1;
    return { type: "blowout", trailer };
  }

  // 5. First points of the week (or early activity when total is still low)
  if ((bs1 + bs2) === 0 && (as1 + as2) > 0) {
    return { type: "first_points" };
  }

  // 6. Score change — fallback, only when someone has actually scored (not resets/deletions)
  if ((as1 + as2) > (bs1 + bs2) && (as1 + as2) > 0) {
    return { type: "score_change" };
  }

  return null;
}

function getEmailTypeForPlayer(trigger, playerName) {
  switch (trigger.type) {
    case "lead_change":
      return playerName === trigger.leader ? "lead_change_leader" : "lead_change_trailer";
    case "blowout":
      return playerName === trigger.trailer ? "blowout" : null; // only trailing player
    case "tight_race":
    case "quiet_week":
    case "first_points":
    case "score_change":
      return trigger.type;
    default:
      return null;
  }
}

// ─── Send helpers ───

async function sendEmail(resend, to, emailType, vars) {
  const ctaText = emailType === "recap_loser" ? "Start your comeback" : "Get back in the game";
  const finalVars = { ...vars, ctaText };
  const html = buildEmailHtml(emailType, finalVars);
  const subject = getSubject(emailType, finalVars);

  await resend.emails.send({ from: FROM_ADDRESS, to, subject, html });
}

async function trySendEventEmail(resend, game, playerName, emailType, gameId) {
  const email = game.contacts?.[playerName]?.email;
  if (!email) { console.log(`Skip ${playerName}: no email`); return; }
  if (!game.notifications?.[playerName]) { console.log(`Skip ${playerName}: notifications off`); return; }

  const tracking = await getTracking(gameId, playerName, game.weekKey);
  if (tracking.emailsSentThisWeek >= MAX_EVENTS_PER_WEEK) { console.log(`Skip ${playerName}: weekly budget exhausted (${tracking.emailsSentThisWeek}/${MAX_EVENTS_PER_WEEK})`); return; }
  const last24h = countLast24h(tracking);
  if (last24h >= MAX_PER_24H) { console.log(`Skip ${playerName}: ${last24h}/${MAX_PER_24H} in last 24h`); return; }

  const vars = buildVars(game, playerName);
  await sendEmail(resend, email, emailType, vars);
  await recordEmail(gameId, playerName, game.weekKey);
  console.log(`Sent ${emailType} to ${playerName} (${email}) for game ${gameId}`);
}

// ─── Cloud Function: Firestore write trigger ───

exports.onGameWrite = onDocumentWritten(
  { document: "games/{gameId}", secrets: [resendApiKey] },
  async (event) => {
    const before = event.data.before?.data();
    const after = event.data.after?.data();
    if (!before || !after) return; // skip creates/deletes

    // Only process when scores change
    if (JSON.stringify(before.scores) === JSON.stringify(after.scores)) return;

    const gameId = event.params.gameId;
    const trigger = detectTrigger(before, after);
    console.log(`Game ${gameId}: scores changed. Trigger: ${trigger ? trigger.type : "none"}`);
    if (!trigger) return;

    const resend = new Resend(resendApiKey.value());

    for (const playerName of [after.player1, after.player2]) {
      const emailType = getEmailTypeForPlayer(trigger, playerName);
      if (!emailType) { console.log(`${playerName}: no email type for trigger ${trigger.type}`); continue; }
      try {
        await trySendEventEmail(resend, after, playerName, emailType, gameId);
      } catch (err) {
        console.error(`Failed event email to ${playerName}:`, err);
      }
    }
  }
);

// ─── Cloud Function: Weekly recap (Sunday 9 AM UTC) ───

exports.weeklyRecap = onSchedule(
  { schedule: "0 9 * * 0", secrets: [resendApiKey] },
  async () => {
    const resend = new Resend(resendApiKey.value());
    const gamesSnap = await db.collection("games").get();

    for (const gameDoc of gamesSnap.docs) {
      const game = gameDoc.data();
      const gameId = gameDoc.id;
      if (!game.player1 || !game.player2) continue;

      for (const playerName of [game.player1, game.player2]) {
        const email = game.contacts?.[playerName]?.email;
        if (!email || !game.notifications?.[playerName]) continue;

        const partnerName = playerName === game.player1 ? game.player2 : game.player1;
        const myScore = game.scores?.[playerName] || 0;
        const theirScore = game.scores?.[partnerName] || 0;
        const emailType = myScore >= theirScore ? "recap_winner" : "recap_loser";

        const vars = buildVars(game, playerName);
        try {
          await sendEmail(resend, email, emailType, vars);
          console.log(`Sent ${emailType} to ${playerName} (${email}) for game ${gameId}`);
        } catch (err) {
          console.error(`Failed recap to ${playerName}:`, err);
        }
      }
    }
  }
);
