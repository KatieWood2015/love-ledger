import { CSS } from "../lib/constants";

export default function Landing({ onCreate, onJoin }) {
  return (
    <div className="ll" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "linear-gradient(165deg,#fefbfc 0%,#fef0f5 35%,#eaf5f6 100%)", minHeight: "100vh" }}>
      <style>{CSS}</style>
      <div style={{ textAlign: "center", maxWidth: 400, width: "100%" }}>
        <h1 className="ll-t ll-ts" style={{ fontSize: 48, marginBottom: 8 }}>The Love Ledger</h1>
        <p style={{ color: "#bbb", fontSize: 13, marginBottom: 48, fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase" }}>Couples Task Showdown</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <button
            className="ll-bp"
            onClick={onCreate}
            style={{ background: "linear-gradient(135deg,#e8618c,#f4a5c0)" }}
          >
            Create a new game
          </button>
          <button
            className="ll-bp"
            onClick={onJoin}
            style={{ background: "linear-gradient(135deg,#4dd9d9,#3bc4c4)" }}
          >
            Join with a code
          </button>
        </div>
      </div>
    </div>
  );
}
