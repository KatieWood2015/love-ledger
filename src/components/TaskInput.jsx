import { useState } from "react";

export default function TaskInput({ cat, newTask, setNewTask, onAdd, catColors }) {
  const [rec, setRec] = useState(false);

  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          className="ll-i"
          value={newTask[cat] || ""}
          onChange={(e) => setNewTask((n) => ({ ...n, [cat]: e.target.value }))}
          onKeyDown={(e) => { if (e.key === "Enter") { onAdd(cat, rec); if (rec) setRec(false); } }}
          placeholder="Add a task..."
          style={{ padding: "10px 14px", fontSize: 13 }}
        />
        <button
          onClick={() => { onAdd(cat, rec); if (rec) setRec(false); }}
          style={{ padding: "10px 16px", borderRadius: 12, border: "none", background: catColors.btn, color: "#fff", fontSize: 18, cursor: "pointer", fontWeight: 700, lineHeight: 1, flexShrink: 0 }}
        >
          +
        </button>
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, cursor: "pointer", fontSize: 11, color: "#bbb", userSelect: "none" }}>
        <input type="checkbox" checked={rec} onChange={(e) => setRec(e.target.checked)} style={{ accentColor: catColors.text }} />
        Set as recurring weekly task
      </label>
    </div>
  );
}
