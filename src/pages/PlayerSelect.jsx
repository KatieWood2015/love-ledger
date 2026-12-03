import { useState } from "react";
import { CSS, COLOR_OPTIONS, getPageBackground } from "../lib/constants";

export default function PlayerSelect({ p1Name, p2Name, gameId, onSelect }) {
  const [c1, setC1] = useState("pink");
  const [c2, setC2] = useState("blue");
  const [choosing, setChoosing] = useState(null);
  const [copied, setCopied] = useState(false);
  const co1 = COLOR_OPTIONS[c1], co2 = COLOR_OPTIONS[c2];
  const pageBg = getPageBackground(c1, c2);

  const copyCode = () => {
    navigator.clipboard.writeText(gameId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const ColorPicker = ({ current, onChange }) => (
    <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 12 }}>
      {Object.entries(COLOR_OPTIONS).map(([key, val]) => (
        <button
          key={key}
          className={`ll-color-btn ${current === key ? "selected" : ""}`}
          onClick={() => { onChange(key); setChoosing(null); }}
          style={{ background: val.grad, border: current === key ? "3px solid #1a1a2e" : "3px solid transparent" }}
        />
      ))}
    </div>
  );

  return (
    <div className="ll" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: pageBg, transition: "background .5s" }}>
      <style>{CSS}</style>
      <div style={{ textAlign: "center", maxWidth: 500, width: "100%" }}>
        <h1 className="ll-t" style={{ fontSize: 44, marginBottom: 8 }}>The Love Ledger</h1>
        <p style={{ color: "#999", marginBottom: 8, fontSize: 14, fontWeight: 500 }}>Who's playing?</p>

        <div
          onClick={copyCode}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: 12, padding: "8px 16px", marginBottom: 32, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "#666" }}
        >
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, letterSpacing: ".12em", color: "#1a1a2e" }}>{gameId}</span>
          <span style={{ fontSize: 11, color: "#bbb" }}>{copied ? "Copied!" : "tap to copy"}</span>
        </div>

        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <button
              className="ll-pb"
              onClick={() => onSelect(p1Name, c1, c2)}
              style={{ width: 170, height: 170, borderRadius: 28, border: "none", background: co1.grad, color: "#fff", fontSize: 24, fontWeight: 800, cursor: "pointer", fontFamily: "'Playfair Display',serif", boxShadow: `0 12px 40px ${co1.main}33`, transition: "transform .2s", display: "flex", alignItems: "center", justifyContent: "center" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              {p1Name}
            </button>
            <button className="ll-lk" onClick={() => setChoosing(choosing === 1 ? null : 1)} style={{ marginTop: 10, color: co1.main, fontSize: 11 }}>
              {choosing === 1 ? "Done" : "Change color"}
            </button>
            {choosing === 1 && <ColorPicker current={c1} onChange={setC1} />}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <button
              className="ll-pb"
              onClick={() => onSelect(p2Name, c1, c2)}
              style={{ width: 170, height: 170, borderRadius: 28, border: "none", background: co2.grad, color: "#fff", fontSize: 24, fontWeight: 800, cursor: "pointer", fontFamily: "'Playfair Display',serif", boxShadow: `0 12px 40px ${co2.main}33`, transition: "transform .2s", display: "flex", alignItems: "center", justifyContent: "center" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              {p2Name}
            </button>
            <button className="ll-lk" onClick={() => setChoosing(choosing === 2 ? null : 2)} style={{ marginTop: 10, color: co2.main, fontSize: 11 }}>
              {choosing === 2 ? "Done" : "Change color"}
            </button>
            {choosing === 2 && <ColorPicker current={c2} onChange={setC2} />}
          </div>
        </div>
      </div>
    </div>
  );
}
