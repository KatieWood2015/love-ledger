import { useState, useEffect } from "react";

export default function Toast({ message, onDone, color }) {
  const [v, setV] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setV(true));
    const t = setTimeout(() => {
      setV(false);
      setTimeout(onDone, 500);
    }, 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: `translateX(-50%) translateY(${v ? 0 : -100}px)`,
        background: color ? `linear-gradient(135deg,${color},${color}dd)` : "linear-gradient(135deg,#1a1a2e,#2d2d4e)",
        color: "#fff",
        padding: "14px 28px",
        borderRadius: 16,
        fontSize: 14,
        fontFamily: "'Outfit',sans-serif",
        fontWeight: 600,
        boxShadow: "0 12px 40px rgba(0,0,0,.3)",
        zIndex: 9999,
        transition: "transform .5s cubic-bezier(.34,1.56,.64,1)",
        maxWidth: "90vw",
        textAlign: "center",
        border: "1px solid rgba(255,255,255,.06)",
      }}
    >
      {message}
    </div>
  );
}
