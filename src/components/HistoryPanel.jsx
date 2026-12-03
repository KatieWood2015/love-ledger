import { COLOR_OPTIONS, fmtWeek } from "../lib/constants";

export default function HistoryPanel({ pastWeeks, p1, p2, c1, c2, onClose }) {
  const co1 = COLOR_OPTIONS[c1], co2 = COLOR_OPTIONS[c2];

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10000, padding: 20 }}>
      <div className="ll-c" style={{ padding: "36px 28px", maxWidth: 520, width: "100%", maxHeight: "80vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 className="ll-t" style={{ fontSize: 24 }}>Past Weeks</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#bbb", padding: 4 }}>✕</button>
        </div>
        {(!pastWeeks || !pastWeeks.length)
          ? <p style={{ color: "#bbb", textAlign: "center", padding: "24px 0", fontSize: 14 }}>No past weeks yet — finish your first week!</p>
          : [...pastWeeks].reverse().map((pw, i) => {
            const s1 = pw.scores?.[p1] || 0, s2 = pw.scores?.[p2] || 0;
            const w = s1 > s2 ? p1 : s2 > s1 ? p2 : "Tie";
            const wc = w === p1 ? co1.main : w === p2 ? co2.main : "#999";
            return (
              <div key={i} style={{ padding: "16px 18px", borderRadius: 16, background: "#fafafa", marginBottom: 10, border: "1px solid #f0f0f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#999" }}>{fmtWeek(pw.week)}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: wc, textTransform: "uppercase", letterSpacing: ".06em" }}>{w === "Tie" ? "Tied!" : `${w} wins`}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: pw.challenge ? 10 : 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: co1.main }}>{p1}: {s1}</span>
                  <span style={{ color: "#ddd", fontSize: 13 }}>vs</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: co2.main }}>{p2}: {s2}</span>
                </div>
                {pw.challenge && (
                  <div style={{ fontSize: 12, color: "#6b5b95", background: "#f5f0fa", padding: "9px 14px", borderRadius: 10, fontWeight: 500 }}>
                    Challenge: {pw.challenge}
                  </div>
                )}
              </div>
            );
          })
        }
      </div>
    </div>
  );
}
