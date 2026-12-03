export const DEFAULT_CATEGORIES = ["Wedding", "Home", "Financial", "Family", "Fun"];

export const CHALLENGES = [
  "Cook dinner for the winner tonight",
  "Plan a surprise date night this week",
  "Winner picks the movie for movie night",
  "Give the winner a 20-minute massage",
  "Write the winner a love letter",
  "Do the winner's least favorite chore for a week",
  "Breakfast in bed for the winner",
  "Winner picks the restaurant this weekend",
  "Sing the winner's favorite song (karaoke style)",
  "Winner gets to sleep in — loser handles morning duties",
  "Pack a surprise lunch for the winner all week",
  "Let the winner control the aux for a whole road trip",
  "Draw a portrait of the winner (artistic talent not required)",
  "Winner picks the next show you binge together",
  "Loser does all the dishes for a week",
  "Give the winner a foot rub after work",
  "Loser handles bedtime routine solo for a week",
  "Make the winner's favorite dessert from scratch",
  "Loser takes over grocery shopping this week",
  "Write and perform a short poem praising the winner",
  "Winner gets a free pass on one chore of their choice",
  "Loser plans and executes a surprise picnic",
  "Winner controls the thermostat for a week — no complaints",
  "Loser gives the winner three genuine compliments every day this week",
];

export const COMMENTARY = {
  firstPoint: (n) => [`${n} draws first blood!`, `And we're off — ${n} is on the board!`, `${n} wastes no time!`],
  takeTheLead: (n) => [`${n} takes the lead!`, `Watch out — ${n} just pulled ahead!`, `It's ${n}'s game now!`],
  bigLead: (n) => [`${n} is running away with it!`, `Blowout alert — ${n} is dominating!`],
  tiedUp: () => [`It's all tied up!`, `Dead heat! Neither one is backing down!`, `Neck and neck!`],
  taskDone: (n) => [`Nice work, ${n}!`, `${n} checks another one off!`, `That's how it's done, ${n}!`, `${n} is on fire!`, `Boom — ${n} with the completion!`],
};

export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const pickN = (a, n = 3) => [...a].sort(() => 0.5 - Math.random()).slice(0, n);

export const COLOR_OPTIONS = {
  pink:   { main: "#e8618c", dark: "#d4547d", light: "#f4a5c0", bg: "#fef0f5", grad: "linear-gradient(135deg, #e8618c, #f4a5c0)", label: "Pink", bgTint: "#fef0f5" },
  blue:   { main: "#4dd9d9", dark: "#3bc4c4", light: "#8eeaea", bg: "#e8fafa", grad: "linear-gradient(135deg, #4dd9d9, #3bc4c4)", label: "Blue", bgTint: "#eaf5f6" },
  green:  { main: "#5cc886", dark: "#49a86f", light: "#8ee0aa", bg: "#edfaf2", grad: "linear-gradient(135deg, #5cc886, #49a86f)", label: "Green", bgTint: "#eef8f2" },
  yellow: { main: "#d4a017", dark: "#b8890f", light: "#e8c44a", bg: "#fdf6e3", grad: "linear-gradient(135deg, #d4a017, #e8c44a)", label: "Yellow", bgTint: "#fdf6e3" },
};

export function getCategoryColors(c1, c2) {
  const pair = [c1, c2].sort().join("+");
  const combos = {
    "blue+pink":    { bg: "linear-gradient(135deg, #d8ccee, #e8ddf5)", text: "#6b5b95", btn: "linear-gradient(135deg, #c4b5de, #b09fcc)" },
    "blue+yellow":  { bg: "linear-gradient(135deg, #c8e6cf, #ddf0e2)", text: "#4a8c5c", btn: "linear-gradient(135deg, #a8d4b2, #8ec49c)" },
    "pink+yellow":  { bg: "linear-gradient(135deg, #f5dcc8, #fae8d8)", text: "#b87a3d", btn: "linear-gradient(135deg, #e8c4a0, #d4aa82)" },
    "green+pink":   { bg: "linear-gradient(135deg, #f2d4de, #f9e4eb)", text: "#b05675", btn: "linear-gradient(135deg, #e4b8c6, #d4a0b0)" },
    "blue+green":   { bg: "linear-gradient(135deg, #c4e8e8, #d6f0f0)", text: "#3d8a8a", btn: "linear-gradient(135deg, #a4d4d4, #8cc4c4)" },
    "green+yellow": { bg: "linear-gradient(135deg, #d8e8c4, #e6f0d6)", text: "#6a8a3d", btn: "linear-gradient(135deg, #c0d8a4, #a8c888)" },
    "pink+pink":    { bg: "linear-gradient(135deg, #f2d4de, #f9e4eb)", text: "#b05675", btn: "linear-gradient(135deg, #e4b8c6, #d4a0b0)" },
    "blue+blue":    { bg: "linear-gradient(135deg, #c4e8e8, #d6f0f0)", text: "#3d8a8a", btn: "linear-gradient(135deg, #a4d4d4, #8cc4c4)" },
    "green+green":  { bg: "linear-gradient(135deg, #c8e6cf, #ddf0e2)", text: "#4a8c5c", btn: "linear-gradient(135deg, #a8d4b2, #8ec49c)" },
    "yellow+yellow":{ bg: "linear-gradient(135deg, #f0e4c4, #f5edd6)", text: "#8a7a3d", btn: "linear-gradient(135deg, #dcd0a0, #c8bc88)" },
  };
  return combos[pair] || combos["blue+pink"];
}

export function getPageBackground(c1, c2) {
  const co1 = COLOR_OPTIONS[c1], co2 = COLOR_OPTIONS[c2];
  return `linear-gradient(165deg, #fefbfc 0%, ${co1.bgTint} 35%, ${co2.bgTint} 100%)`;
}

export function getWeekBounds() {
  const now = new Date(), day = now.getDay();
  const sun = new Date(now); sun.setDate(now.getDate() - day); sun.setHours(0, 0, 0, 0);
  const oneJan = new Date(sun.getFullYear(), 0, 1);
  const wk = Math.ceil(((sun - oneJan) / 86400000 + oneJan.getDay() + 1) / 7);
  return { key: `${sun.getFullYear()}-W${String(wk).padStart(2, "0")}` };
}

export function fmtWeek(key) {
  if (!key) return key;
  const [yr, w] = key.split("-W");
  const d = new Date(Number(yr), 0, 1 + (Number(w) - 1) * 7);
  const sun = new Date(d); sun.setDate(d.getDate() - d.getDay());
  const sat = new Date(sun); sat.setDate(sun.getDate() + 6);
  const f = (dt) => `${dt.toLocaleString("default", { month: "short" })} ${dt.getDate()}`;
  return `${f(sun)} – ${f(sat)}`;
}

export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Outfit:wght@300;400;500;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
.ll{font-family:'Outfit',sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased}
.ll-t{font-family:'Playfair Display',serif;font-weight:900;color:#1a1a2e;letter-spacing:-0.03em;line-height:1.05}
.ll-c{background:#fff;border-radius:20px;box-shadow:0 4px 24px rgba(0,0,0,0.04)}
.ll-i{width:100%;padding:13px 16px;border-radius:12px;border:2px solid #f0f0f0;font-size:15px;font-family:'Outfit',sans-serif;outline:none;transition:border-color .2s;background:#fff}
.ll-i:focus{border-color:#d8ccee}.ll-i::placeholder{color:#bbb}
.ll-l{display:block;font-size:11px;font-weight:700;color:#bbb;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
.ll-bp{width:100%;padding:15px;border-radius:14px;border:none;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:'Outfit',sans-serif;transition:all .25s}
.ll-bp:disabled{opacity:.4;cursor:default}.ll-bp:not(:disabled):hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(0,0,0,.12)}
.ll-lk{font-size:12px;cursor:pointer;font-weight:600;transition:color .15s;border:none;background:none;font-family:'Outfit',sans-serif}
.ll-rb{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding:2px 8px 2px 5px;border-radius:8px;font-size:9px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;vertical-align:middle}
.ll-rb svg{flex-shrink:0}
.ll-td{background:none;border:none;cursor:pointer;font-size:13px;color:#ddd;padding:2px 4px;line-height:1;flex-shrink:0;transition:color .15s;border-radius:4px}
.ll-td:hover{color:#e8618c}
.ll-color-btn{width:44px;height:44px;border-radius:50%;border:3px solid transparent;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center}
.ll-color-btn:hover{transform:scale(1.1)}
.ll-color-btn.selected{border-color:#1a1a2e;box-shadow:0 4px 16px rgba(0,0,0,.15)}
@media(max-width:600px){.ll-sb{gap:10px!important}.ll-bn{font-size:18px!important;padding:14px 0!important}.ll-sn{font-size:64px!important}.ll-tm{font-size:38px!important}.ll-ts{font-size:36px!important}.ll-vs{font-size:24px!important}.ll-tg{grid-template-columns:1fr!important}.ll-sc{padding:36px 24px!important}.ll-pb{width:140px!important;height:140px!important;font-size:20px!important}.ll-cr{flex-direction:column!important}}
@media(max-width:380px){.ll-sn{font-size:52px!important}.ll-bn{font-size:16px!important}.ll-tm{font-size:32px!important}}
`;
