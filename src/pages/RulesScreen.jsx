import { CSS } from "../lib/constants";

const rules = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8618c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg>,
    text: "Each week runs Sunday to Saturday — scores reset every Sunday",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4dd9d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>,
    text: "Add a task to earn +1 point",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5cc886" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>,
    text: "Complete a task to earn +2 points",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b5b95" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    text: "The goal: share the mental load together",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4a017" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/></svg>,
    text: "Weekly \"penalties\" for the loser — plan a date night, cook dinner, and more",
  },
];

export default function RulesScreen({ onContinue }) {
  return (
    <div className="ll" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "linear-gradient(165deg,#fefbfc 0%,#fef0f5 35%,#eaf5f6 100%)" }}>
      <style>{CSS}</style>
      <div className="ll-c" style={{ padding: "44px 36px", maxWidth: 480, width: "100%" }}>
        <h1 className="ll-t" style={{ fontSize: 34, textAlign: "center", marginBottom: 4 }}>How It Works</h1>
        <p style={{ textAlign: "center", color: "#999", fontSize: 12, marginBottom: 12, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 500 }}>The rules of the game</p>
        <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 32, lineHeight: 1.5, maxWidth: 360, margin: "0 auto 32px" }}>
          The to-do list that keeps score.<br />
          A playful way for couples to tackle life's tasks together.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {rules.map((r, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{ flexShrink: 0, width: 36, height: 36, borderRadius: 10, background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center" }}>{r.icon}</div>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.5, margin: 0, paddingTop: 6 }}>{r.text}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, padding: "16px 20px", borderRadius: 14, background: "linear-gradient(135deg,#fef0f5,#eaf5f6)", textAlign: "center" }}>
          <p style={{ fontSize: 13, color: "#888", margin: 0, lineHeight: 1.5 }}>Next up: pick your colors and choose who's playing</p>
        </div>
        <button className="ll-bp" onClick={onContinue} style={{ marginTop: 24, background: "linear-gradient(135deg,#4dd9d9,#e8618c)" }}>
          Got It →
        </button>
      </div>
    </div>
  );
}
