import { useState } from "react";
import { CSS, DEFAULT_CATEGORIES } from "../lib/constants";

export default function SetupScreen({ onSetup }) {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [e1, setE1] = useState("");
  const [e2, setE2] = useState("");
  const [cats, setCats] = useState(DEFAULT_CATEGORIES.join(", "));
  const ok = p1.trim() && p2.trim();

  return (
    <div className="ll" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "linear-gradient(165deg,#fefbfc 0%,#fef0f5 35%,#eaf5f6 100%)" }}>
      <style>{CSS}</style>
      <div className="ll-c ll-sc" style={{ padding: "48px 40px", maxWidth: 480, width: "100%" }}>
        <h1 className="ll-t ll-ts" style={{ fontSize: 42, textAlign: "center", marginBottom: 4 }}>The Love Ledger</h1>
        <p style={{ textAlign: "center", color: "#999", fontSize: 12, marginBottom: 36, letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 500 }}>New Game Setup</p>

        <label className="ll-l">Player 1</label>
        <input className="ll-i" value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Name" />
        <input className="ll-i" value={e1} onChange={(e) => setE1(e.target.value)} placeholder="Email (optional)" style={{ fontSize: 13, padding: "10px 14px", marginTop: 8 }} />

        <label className="ll-l" style={{ marginTop: 22 }}>Player 2</label>
        <input className="ll-i" value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Name" />
        <input className="ll-i" value={e2} onChange={(e) => setE2(e.target.value)} placeholder="Email (optional)" style={{ fontSize: 13, padding: "10px 14px", marginTop: 8 }} />

        <label className="ll-l" style={{ marginTop: 22 }}>Categories <span style={{ color: "#ddd", fontWeight: 400 }}>(comma-separated)</span></label>
        <input className="ll-i" value={cats} onChange={(e) => setCats(e.target.value)} />

        <button
          disabled={!ok}
          className="ll-bp"
          onClick={() => onSetup({
            p1: p1.trim(), p2: p2.trim(),
            p1Email: e1.trim(), p2Email: e2.trim(),
            categories: cats.split(",").map((c) => c.trim()).filter(Boolean),
          })}
          style={{ marginTop: 30, background: ok ? "linear-gradient(135deg,#4dd9d9,#e8618c)" : "#ddd" }}
        >
          Start the Game →
        </button>
      </div>
    </div>
  );
}
