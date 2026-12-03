import { useState } from "react";
import { CSS } from "../lib/constants";

export default function JoinScreen({ onJoin, onBack }) {
  const [code, setCode] = useState("");
  const ok = code.trim().length === 6;

  return (
    <div className="ll" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "linear-gradient(165deg,#fefbfc 0%,#eaf5f6 35%,#fef0f5 100%)" }}>
      <style>{CSS}</style>
      <div className="ll-c ll-sc" style={{ padding: "48px 40px", maxWidth: 400, width: "100%", textAlign: "center" }}>
        <h1 className="ll-t" style={{ fontSize: 36, marginBottom: 8 }}>Join a Game</h1>
        <p style={{ color: "#bbb", fontSize: 13, marginBottom: 32, fontWeight: 500 }}>Enter the 6-character code your partner shared</p>

        <input
          className="ll-i"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
          placeholder="ABC123"
          style={{ textAlign: "center", fontSize: 28, letterSpacing: ".2em", fontWeight: 700, fontFamily: "'Playfair Display',serif" }}
        />

        <button
          disabled={!ok}
          className="ll-bp"
          onClick={() => onJoin(code.trim())}
          style={{ marginTop: 20, background: ok ? "linear-gradient(135deg,#4dd9d9,#3bc4c4)" : "#ddd" }}
        >
          Join Game
        </button>

        <button onClick={onBack} className="ll-lk" style={{ marginTop: 16, color: "#bbb", display: "block", width: "100%" }}>
          ← Back
        </button>
      </div>
    </div>
  );
}
