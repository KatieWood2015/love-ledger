import { useState } from "react";
import { COLOR_OPTIONS } from "../lib/constants";

export default function ChallengeModal({ winner, loser, loserColor, challenges, onPick, onClose }) {
  const [p, setP] = useState(null);
  const co = loserColor || COLOR_OPTIONS.pink;

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10000, padding: 20 }}>
      <div className="ll-c" style={{ padding: "44px 32px", maxWidth: 440, width: "100%", textAlign: "center" }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg,#f7d774,#f0b429)", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏆</div>
        <h2 className="ll-t" style={{ fontSize: 26, marginBottom: 4 }}>Week's Over!</h2>
        <p style={{ color: "#666", margin: "0 0 4px", fontSize: 15 }}><strong>{winner}</strong> wins this round!</p>
        <p style={{ color: "#999", margin: "0 0 24px", fontSize: 13 }}>{loser}, pick your challenge:</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {challenges.map((c, i) => (
            <button
              key={i}
              onClick={() => setP(c)}
              style={{ padding: "14px 18px", borderRadius: 14, border: p === c ? `2px solid ${co.main}` : "2px solid #f0f0f0", background: p === c ? co.bg : "#fafafa", cursor: "pointer", fontSize: 14, fontFamily: "'Outfit',sans-serif", fontWeight: p === c ? 700 : 500, color: p === c ? co.main : "#444", transition: "all .2s", textAlign: "left" }}
            >
              {c}
            </button>
          ))}
        </div>
        {p && (
          <button
            onClick={() => { onPick(p); onClose(); }}
            className="ll-bp"
            style={{ marginTop: 24, width: "auto", padding: "14px 44px", background: co.grad }}
          >
            Accept Challenge
          </button>
        )}
      </div>
    </div>
  );
}
