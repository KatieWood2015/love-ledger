import { useState, useEffect, useRef } from "react";

export default function AnimatedScore({ value, color }) {
  const [d, setD] = useState(value);
  const [r, setR] = useState(false);
  const p = useRef(value);

  useEffect(() => {
    if (value !== p.current) {
      setR(true);
      const diff = value - p.current;
      const s = Math.min(Math.abs(diff), 12);
      const st = 500 / s;
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setD(p.current + Math.round(diff * i / s));
        if (i >= s) {
          clearInterval(iv);
          setD(value);
          p.current = value;
          setTimeout(() => setR(false), 200);
        }
      }, st);
      return () => clearInterval(iv);
    }
  }, [value]);

  return (
    <span
      className="ll-sn"
      style={{
        fontSize: 76,
        fontFamily: "'Playfair Display',serif",
        fontWeight: 900,
        color,
        transition: "transform .3s cubic-bezier(.34,1.56,.64,1)",
        transform: r ? "scale(1.15)" : "scale(1)",
        display: "inline-block",
        textShadow: r ? `0 0 40px ${color}55` : "none",
        lineHeight: 0.85,
        marginTop: -25,
      }}
    >
      {d}
    </span>
  );
}
