export default function CopingList({ strategies, color }) {
  if (!strategies?.length) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {strategies.map((s, i) => (
        <div
          key={s.title}
          className="card fade-up"
          style={{
            padding: "20px 18px",
            borderLeft: `6px solid ${color}`,
            animationDelay: `${i * 0.06}s`,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "80px",
              height: "80px",
              background: color,
              opacity: 0.04,
              borderRadius: "50%",
              transform: "translate(20px, -20px)",
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, position: "relative", zIndex: 1 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>{s.title}</h3>
            <span style={{ fontSize: 12, color: "var(--ink-soft)", whiteSpace: "nowrap", fontWeight: 500 }}>{s.duration}</span>
          </div>
          <p style={{ fontSize: 14.5, marginTop: 8, lineHeight: 1.6, color: "var(--ink)", position: "relative", zIndex: 1 }}>
            {s.description}
          </p>
          <p style={{ fontSize: 12, marginTop: 10, color: "var(--ink-soft)", fontStyle: "italic", position: "relative", zIndex: 1 }}>
            Dayanak: {s.basis}
          </p>
        </div>
      ))}
    </div>
  );
}
