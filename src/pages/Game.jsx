import { useState, useEffect, useRef } from "react";
import { CSS, COLOR_OPTIONS, getCategoryColors, getPageBackground, getWeekBounds, COMMENTARY, CHALLENGES, pick, pickN } from "../lib/constants";
import AnimatedScore from "../components/AnimatedScore";
import Toast from "../components/Toast";
import RecurringBadge from "../components/RecurringBadge";
import ChallengeModal from "../components/ChallengeModal";
import HistoryPanel from "../components/HistoryPanel";
import TaskInput from "../components/TaskInput";

export default function Game({ gameState: gs, me, onUpdate, onReset, onSwitchPlayer }) {
  const [newTask, setNewTask] = useState({});
  const [showCh, setShowCh] = useState(false);
  const [chOpts, setChOpts] = useState([]);
  const [editCats, setEditCats] = useState(false);
  const [catIn, setCatIn] = useState("");
  const [showH, setShowH] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [confirmReset, setConfirmReset] = useState(false);
  const [dragState, setDragState] = useState(null); // { cat, index }
  const touchDrag = useRef(null); // { cat, index, startY, currentIndex, rows }

  const toast = (m, color) => setToasts((t) => [...t, { id: Date.now() + Math.random(), message: m, color }]);
  const myColorKey = me === gs.player1 ? (gs.colors?.c1 || "pink") : (gs.colors?.c2 || "blue");
  const myColor = COLOR_OPTIONS[myColorKey]?.main;
  const week = getWeekBounds();

  // Week rollover — writes pendingChallenge to Firestore so both players see it
  useEffect(() => {
    if (!gs || !gs.weekKey || gs.weekKey === week.key) return;
    const s1 = gs.scores?.[gs.player1] || 0, s2 = gs.scores?.[gs.player2] || 0;
    const has = s1 > 0 || s2 > 0;
    const w = s1 > s2 ? gs.player1 : s2 > s1 ? gs.player2 : null;
    const l = w === gs.player1 ? gs.player2 : w === gs.player2 ? gs.player1 : null;
    const pendingChallenge = w && l ? { loser: l, winner: w, options: pickN(CHALLENGES) } : null;
    const ns = {
      ...gs, weekKey: week.key,
      tasks: {}, scores: { [gs.player1]: 0, [gs.player2]: 0 },
      completedChallenge: null,
      pendingChallenge,
      pastWeeks: [...(gs.pastWeeks || []), ...(has ? [{ week: gs.weekKey, scores: gs.scores, challenge: gs.completedChallenge }] : [])],
    };
    gs.categories.forEach((cat) => {
      const carryover = (gs.tasks[cat] || [])
        .filter((t) => !t.completed && !t.recurring)
        .map((t) => ({ ...t, completed: false, completedBy: null, autoCreated: true }));
      const recurring = (gs.recurringTasks || [])
        .filter((rt) => rt.category === cat)
        .map((rt) => ({ id: Date.now() + Math.random(), text: rt.text, createdBy: rt.createdBy, completed: false, completedBy: null, recurring: true, autoCreated: true }));
      ns.tasks[cat] = [...carryover, ...recurring];
    });
    onUpdate(ns);
  }, [gs?.weekKey]);

  // Backfill pendingChallenge if last week had a winner but pendingChallenge was never written
  useEffect(() => {
    if (!gs || gs.pendingChallenge || gs.completedChallenge) return;
    const last = (gs.pastWeeks || [])[gs.pastWeeks.length - 1];
    if (!last || !last.scores) return;
    const s1 = last.scores[gs.player1] || 0, s2 = last.scores[gs.player2] || 0;
    if (s1 === s2) return;
    const loser = s1 > s2 ? gs.player2 : gs.player1;
    const winner = s1 > s2 ? gs.player1 : gs.player2;
    onUpdate({ ...gs, pendingChallenge: { loser, winner, options: pickN(CHALLENGES) } });
  }, [gs?.weekKey, gs?.pendingChallenge, gs?.completedChallenge]);

  // Show challenge modal to the loser whenever they open the app
  useEffect(() => {
    if (gs?.pendingChallenge?.loser === me && !showCh) {
      setChOpts(gs.pendingChallenge.options || pickN(CHALLENGES));
      setShowCh(true);
    }
  }, [gs?.pendingChallenge, me]);

  const addTask = async (cat, rec = false) => {
    const text = (newTask[cat] || "").trim();
    if (!text || !me) return;
    const task = { id: Date.now() + Math.random(), text, createdBy: me, completed: false, completedBy: null, recurring: rec };
    const u = { ...gs, tasks: { ...gs.tasks, [cat]: [...(gs.tasks[cat] || []), task] } };
    u.scores = { ...u.scores, [me]: (u.scores[me] || 0) + 1 };
    if (rec) u.recurringTasks = [...(u.recurringTasks || []), { text, createdBy: me, category: cat }];
    setNewTask((n) => ({ ...n, [cat]: "" }));
    await onUpdate(u);
    const o = me === u.player1 ? u.player2 : u.player1;
    const my = u.scores[me], th = u.scores[o] || 0;
    if (my === 1 && th === 0) toast(pick(COMMENTARY.firstPoint(me)), myColor);
    else if (my > th && (my - 1) <= th) toast(pick(COMMENTARY.takeTheLead(me)), myColor);
    else if (my === th && my > 0) toast(pick(COMMENTARY.tiedUp()), myColor);
  };

  const completeTask = async (cat, tid) => {
    if (!me) return;
    const u = { ...gs, tasks: { ...gs.tasks } };
    u.tasks[cat] = u.tasks[cat].map((t) => t.id === tid ? { ...t, completed: true, completedBy: me } : t);
    u.scores = { ...u.scores, [me]: (u.scores[me] || 0) + 2 };
    await onUpdate(u);
    toast(pick(COMMENTARY.taskDone(me)), myColor);
    const o = me === u.player1 ? u.player2 : u.player1;
    const my = u.scores[me], th = u.scores[o] || 0;
    setTimeout(() => {
      if (my > th + 6) toast(pick(COMMENTARY.bigLead(me)), myColor);
      else if (my > th && (my - 2) <= th) toast(pick(COMMENTARY.takeTheLead(me)), myColor);
      else if (my === th && my > 0) toast(pick(COMMENTARY.tiedUp()), myColor);
    }, 1400);
  };

  const deleteTask = async (cat, tid) => {
    const task = (gs.tasks[cat] || []).find((t) => t.id === tid);
    if (!task) return;
    const u = { ...gs, tasks: { ...gs.tasks } };
    u.tasks[cat] = u.tasks[cat].filter((t) => t.id !== tid);
    if (!task.autoCreated) u.scores = { ...u.scores, [task.createdBy]: Math.max(0, (u.scores[task.createdBy] || 0) - 1) };
    if (task.completed && task.completedBy) u.scores = { ...u.scores, [task.completedBy]: Math.max(0, (u.scores[task.completedBy] || 0) - 2) };
    if (task.recurring) u.recurringTasks = (u.recurringTasks || []).filter((rt) => !(rt.text === task.text && rt.createdBy === task.createdBy && rt.category === cat));
    await onUpdate(u);
  };

  const updateCats = async () => {
    const nc = catIn.split(",").map((c) => c.trim()).filter(Boolean);
    if (!nc.length) return;
    const u = { ...gs, categories: nc };
    nc.forEach((c) => { if (!u.tasks[c]) u.tasks[c] = []; });
    setEditCats(false);
    await onUpdate(u);
  };

  const { player1: p1, player2: p2 } = gs;
  const s1 = gs.scores[p1] || 0, s2 = gs.scores[p2] || 0;
  const c1key = gs.colors?.c1 || "pink", c2key = gs.colors?.c2 || "blue";
  const co1 = COLOR_OPTIONS[c1key], co2 = COLOR_OPTIONS[c2key];
  const catCol = getCategoryColors(c1key, c2key);
  const pageBg = getPageBackground(c1key, c2key);
  const scoreOrder = [{ name: p1, score: s1, co: co1 }, { name: p2, score: s2, co: co2 }];

  return (
    <div className="ll" style={{ padding: "28px 16px 100px", background: pageBg, transition: "background .5s" }}>
      <style>{CSS}</style>
      {toasts.map((t) => <Toast key={t.id} message={t.message} color={t.color} onDone={() => setToasts((ts) => ts.filter((x) => x.id !== t.id))} />)}
      {showCh && (
        <ChallengeModal
          winner={s1 > s2 ? p1 : p2} loser={s1 > s2 ? p2 : p1}
          loserColor={s1 > s2 ? co2 : co1}
          challenges={chOpts}
          onPick={async (ch) => { await onUpdate({ ...gs, completedChallenge: ch, pendingChallenge: null }); }}
          onClose={() => setShowCh(false)}
        />
      )}
      {showH && <HistoryPanel pastWeeks={gs.pastWeeks} p1={p1} p2={p2} c1={c1key} c2={c2key} onClose={() => setShowH(false)} />}

      <div style={{ textAlign: "center", marginBottom: 6 }}>
        <h1 className="ll-t ll-tm" style={{ fontSize: 48 }}>The Love Ledger</h1>
        <p style={{ color: "#bbb", fontSize: 12, marginTop: 8, fontWeight: 500 }}>
          Playing as <strong style={{ color: me === p1 ? co1.main : co2.main }}>{me}</strong>
          <button className="ll-lk" onClick={onSwitchPlayer} style={{ marginLeft: 10, color: "#bbb", textDecoration: "underline" }}>switch</button>
        </p>
      </div>

      <div className="ll-sb" style={{ display: "flex", alignItems: "stretch", justifyContent: "center", gap: 28, margin: "28px auto 14px", maxWidth: 540, padding: "0 4px" }}>
        {scoreOrder.map((p, i) => (
          <>
            {i === 1 && <span className="ll-vs" style={{ fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 900, color: "#aaa", alignSelf: "center", flexShrink: 0 }}>vs.</span>}
            <div key={p.name} style={{ flex: 1, background: "#fff", borderRadius: 22, overflow: "hidden", boxShadow: `0 10px 40px ${p.co.main}12`, display: "flex", flexDirection: "column", border: `1px solid ${p.co.main}12` }}>
              <div className="ll-bn" style={{ width: "100%", background: p.co.grad, padding: "18px 0", textAlign: "center", color: "#fff", fontSize: 20, fontWeight: 800, fontFamily: "'Playfair Display',serif", letterSpacing: ".03em" }}>{p.name}</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 130 }}>
                <AnimatedScore value={p.score} color={p.co.main} />
              </div>
            </div>
          </>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 24, margin: "16px 0 28px", flexWrap: "wrap" }}>
        <button className="ll-lk" onClick={() => setShowH(true)} style={{ color: catCol.text }}>Past Weeks</button>
        {!editCats
          ? <button className="ll-lk" onClick={() => { setEditCats(true); setCatIn(gs.categories.join(", ")); }} style={{ color: "#bbb" }}>Edit categories</button>
          : <div style={{ display: "flex", gap: 6 }}>
              <input className="ll-i" value={catIn} onChange={(e) => setCatIn(e.target.value)} style={{ padding: "8px 12px", fontSize: 12, width: 200 }} />
              <button onClick={updateCats} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: co1.main, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>Save</button>
              <button onClick={() => setEditCats(false)} style={{ padding: "8px 10px", borderRadius: 10, border: "2px solid #f0f0f0", background: "#fff", color: "#999", fontSize: 12, cursor: "pointer" }}>✕</button>
            </div>
        }
      </div>

      <div className="ll-tg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16, maxWidth: 940, margin: "0 auto" }}>
        {gs.categories.map((cat) => (
          <div key={cat} className="ll-c" style={{ padding: "18px 16px" }}>
            <div style={{ background: catCol.bg, padding: "10px 18px", borderRadius: 12, textAlign: "center", marginBottom: 14, fontSize: 14, fontWeight: 700, color: catCol.text, letterSpacing: ".02em" }}>{cat}</div>
            {!(gs.tasks[cat] || []).length && <p style={{ color: "#ddd", fontSize: 12, textAlign: "center", padding: "10px 0", fontStyle: "italic" }}>No tasks yet</p>}
            {(gs.tasks[cat] || []).map((task, idx) => (
              <div
                key={task.id}
                data-cat={cat}
                data-idx={idx}
                draggable
                onDragStart={(e) => {
                  setDragState({ cat, index: idx });
                  e.currentTarget.style.opacity = "0.4";
                  e.dataTransfer.effectAllowed = "move";
                }}
                onDragEnd={(e) => {
                  e.currentTarget.style.opacity = "1";
                  setDragState(null);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  e.currentTarget.style.borderTop = dragState?.cat === cat && dragState?.index !== idx ? "2px solid " + catCol.text : "";
                }}
                onDragLeave={(e) => { e.currentTarget.style.borderTop = ""; }}
                onDrop={async (e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderTop = "";
                  if (!dragState || dragState.cat !== cat || dragState.index === idx) return;
                  const tasks = [...(gs.tasks[cat] || [])];
                  const [moved] = tasks.splice(dragState.index, 1);
                  tasks.splice(idx, 0, moved);
                  await onUpdate({ ...gs, tasks: { ...gs.tasks, [cat]: tasks } });
                  setDragState(null);
                }}
                onTouchStart={(e) => {
                  if (e.target.closest(".ll-td") || e.target.closest("[data-checkbox]")) return;
                  const touch = e.touches[0];
                  const row = e.currentTarget;
                  touchDrag.current = { cat, index: idx, startY: touch.clientY, currentIndex: idx, el: row, moved: false, timer: null };
                  touchDrag.current.timer = setTimeout(() => {
                    if (!touchDrag.current) return;
                    touchDrag.current.active = true;
                    const container = row.parentElement;
                    touchDrag.current.rows = Array.from(container.querySelectorAll("[data-cat][data-idx]"));
                    row.style.opacity = "0.6";
                    row.style.transform = "scale(1.02)";
                    row.style.boxShadow = "0 4px 16px rgba(0,0,0,.1)";
                    row.style.borderRadius = "8px";
                    row.style.background = "#fff";
                    row.style.zIndex = "10";
                    row.style.position = "relative";
                  }, 200);
                }}
                onTouchMove={(e) => {
                  if (!touchDrag.current) return;
                  const touch = e.touches[0];
                  const dy = Math.abs(touch.clientY - touchDrag.current.startY);
                  if (!touchDrag.current.active) {
                    if (dy > 8 && touchDrag.current.timer) { clearTimeout(touchDrag.current.timer); touchDrag.current = null; }
                    return;
                  }
                  e.preventDefault();
                  const { rows, index: fromIdx } = touchDrag.current;
                  let targetIdx = fromIdx;
                  for (let i = 0; i < rows.length; i++) {
                    const rect = rows[i].getBoundingClientRect();
                    const mid = rect.top + rect.height / 2;
                    if (touch.clientY < mid) { targetIdx = i; break; }
                    targetIdx = i;
                  }
                  rows.forEach((r, i) => {
                    if (i === targetIdx && targetIdx !== fromIdx) {
                      r.style.borderTop = "2px solid " + catCol.text;
                      r.style.paddingTop = "12px";
                    } else {
                      r.style.borderTop = "";
                      r.style.paddingTop = "";
                    }
                  });
                  touchDrag.current.currentIndex = targetIdx;
                }}
                onTouchEnd={async () => {
                  if (!touchDrag.current) return;
                  if (touchDrag.current.timer) clearTimeout(touchDrag.current.timer);
                  const { active, index: fromIdx, currentIndex: toIdx, rows, el } = touchDrag.current;
                  el.style.opacity = "";
                  el.style.transform = "";
                  el.style.boxShadow = "";
                  el.style.borderRadius = "";
                  el.style.background = "";
                  el.style.zIndex = "";
                  el.style.position = "";
                  if (rows) rows.forEach((r) => { r.style.borderTop = ""; r.style.paddingTop = ""; });
                  if (active && fromIdx !== toIdx) {
                    const tasks = [...(gs.tasks[cat] || [])];
                    const [moved] = tasks.splice(fromIdx, 1);
                    tasks.splice(toIdx, 0, moved);
                    await onUpdate({ ...gs, tasks: { ...gs.tasks, [cat]: tasks } });
                  }
                  touchDrag.current = null;
                }}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: "1px solid #f7f7f7", touchAction: "pan-x", transition: "opacity .15s, transform .15s, box-shadow .15s" }}
              >
                <div
                  data-checkbox="true"
                  onClick={() => !task.completed && completeTask(cat, task.id)}
                  style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, cursor: task.completed ? "default" : "pointer", border: task.completed ? "none" : "2px solid #ddd", background: task.completed ? (task.completedBy === p1 ? co1.grad : co2.grad) : (task.createdBy === p1 ? co1.bg : co2.bg), display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s" }}
                >
                  {task.completed && <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>}
                </div>
                <span style={{ fontSize: 13, color: task.completed ? "#bbb" : "#444", textDecoration: task.completed ? "line-through" : "none", flex: 1, lineHeight: 1.4 }}>
                  {task.text}{task.recurring && <RecurringBadge catColors={catCol} />}
                </span>
                <span style={{ fontSize: 9, color: task.createdBy === p1 ? co1.main : co2.main, fontWeight: 700, flexShrink: 0 }}>{task.createdBy}</span>
                <button className="ll-td" onClick={() => deleteTask(cat, task.id)} title="Remove task & rollback points">✕</button>
              </div>
            ))}
            <TaskInput cat={cat} newTask={newTask} setNewTask={setNewTask} onAdd={addTask} catColors={catCol} />
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 40, color: "#bbb", fontSize: 11, lineHeight: 2 }}>
        <label
          style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 11, marginBottom: 8, userSelect: "none" }}
          onClick={async () => {
            const current = gs.notifications?.[me] || false;
            await onUpdate({ ...gs, notifications: { ...gs.notifications, [me]: !current } });
          }}
        >
          <span style={{
            display: "inline-block", width: 32, height: 18, borderRadius: 9, position: "relative",
            background: gs.notifications?.[me] ? (me === p1 ? co1.main : co2.main) : "#ddd",
            transition: "background .2s",
          }}>
            <span style={{
              position: "absolute", top: 2, left: gs.notifications?.[me] ? 16 : 2,
              width: 14, height: 14, borderRadius: "50%", background: "#fff",
              transition: "left .2s", boxShadow: "0 1px 3px rgba(0,0,0,.15)",
            }} />
          </span>
          Email updates
        </label>
        <br />
        +1 for creating · +2 for completing · Resets every Sunday<br />
        <button
          className="ll-lk"
          onClick={async () => {
            if (!confirmReset) {
              setConfirmReset(true);
              setTimeout(() => setConfirmReset(false), 3000);
              return;
            }
            await onReset();
          }}
          style={{ color: confirmReset ? "#e8618c" : "#ddd", textDecoration: "underline", fontSize: 11 }}
        >
          {confirmReset ? "Tap again to confirm reset" : "Reset game"}
        </button>
      </div>
    </div>
  );
}
