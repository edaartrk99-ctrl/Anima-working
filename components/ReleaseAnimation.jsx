import { useEffect, useState } from "react";

const SPARKS = ["🔥", "✨", "🔥", "✨", "🔥"];

// Kullanıcının yazdığı notu "yakma / bırakma" animasyonuyla dışsallaştırır.
// Amaç yazma eyleminin kendisi (expressive writing) — animasyon sadece
// sembolik bir kapanış anı sağlar.
export default function ReleaseAnimation({ text, mode = "burn", onDone }) {
  const [phase, setPhase] = useState("hold"); // hold -> leaving -> gone

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("leaving"), 700);
    const t2 = setTimeout(() => setPhase("gone"), 2100);
    const t3 = setTimeout(() => onDone?.(), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div
      style={{
        position: "relative",
        minHeight: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px 0",
      }}
    >
      {phase !== "gone" && (
        <div
          className="card"
          style={{
            width: "100%",
            padding: "22px 20px",
            textAlign: "center",
            transition: "opacity 1.1s ease, transform 1.1s ease, filter 1.1s ease",
            opacity: phase === "leaving" ? 0 : 1,
            transform: phase === "leaving" ? "translateY(-60px) scale(0.85) rotate(-2deg)" : "none",
            filter: phase === "leaving" ? "blur(2px)" : "none",
          }}
        >
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--ink-soft)", whiteSpace: "pre-wrap" }}>
            {text || "İçinden geçenler..."}
          </p>
        </div>
      )}
      {phase === "leaving" && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {SPARKS.map((s, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                left: `${18 + i * 15}%`,
                bottom: "38%",
                fontSize: 20,
                animation: `floatUp 1.4s ease-out ${i * 0.08}s both`,
              }}
            >
              {mode === "burn" ? "🔥" : s}
            </span>
          ))}
        </div>
      )}
      {phase === "gone" && (
        <div className="fade-up" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 34, marginBottom: 8 }}>{mode === "burn" ? "🕯️" : "🕊️"}</div>
          <p style={{ fontWeight: 600 }}>
            {mode === "burn" ? "Bıraktın." : "Uçtu gitti."}
          </p>
          <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
            Yazmak bile bazen yeter.
          </p>
        </div>
      )}
    </div>
  );
}
