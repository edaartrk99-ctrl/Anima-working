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
        minHeight: 240,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 0",
      }}
    >
      {phase !== "gone" && (
        <div
          className="card"
          style={{
            width: "100%",
            padding: "24px 22px",
            textAlign: "center",
            transition: "opacity 1.1s cubic-bezier(0.34, 1.56, 0.64, 1), transform 1.1s cubic-bezier(0.34, 1.56, 0.64, 1), filter 1.1s ease, box-shadow 1.1s ease",
            opacity: phase === "leaving" ? 0 : 1,
            transform: phase === "leaving" ? "translateY(-80px) scale(0.8) rotate(-3deg)" : "scale(1)",
            filter: phase === "leaving" ? "blur(3px)" : "blur(0)",
            boxShadow: phase === "leaving" ? "0 2px 8px rgba(43, 38, 32, 0.04)" : "var(--shadow)",
          }}
        >
          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "var(--ink)", whiteSpace: "pre-wrap", fontWeight: 500 }}>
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
                bottom: "35%",
                fontSize: 24,
                animation: `floatUp 1.4s ease-out ${i * 0.08}s both`,
                filter: "drop-shadow(0 2px 4px rgba(43, 38, 32, 0.1))",
              }}
            >
              {mode === "burn" ? "🔥" : s}
            </span>
          ))}
        </div>
      )}
      {phase === "gone" && (
        <div className="fade-up" style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: 48, marginBottom: 16, lineHeight: 1 }}>
            {mode === "burn" ? "🕯️" : "🕊️"}
          </div>
          <p style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>
            {mode === "burn" ? "Bıraktın." : "Uçtu gitti."}
          </p>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.6 }}>
            Yazmak bile bazen yeter.
          </p>
        </div>
      )}
    </div>
  );
}
