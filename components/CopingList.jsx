export default function CopingList({ strategies, color }) {
  if (!strategies?.length) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {strategies.map((s, i) => (
        <div
          key={s.title}
          className="card fade-up"
          style={{ padding: 18, borderLeft: `5px solid ${color}`, animationDelay: `${i * 0.06}s` }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
            <h3 style={{ fontSize: 16 }}>{s.title}</h3>
            <span style={{ fontSize: 12, color: "var(--ink-soft)", whiteSpace: "nowrap" }}>{s.duration}</span>
          </div>
          <p style={{ fontSize: 14, marginTop: 6, lineHeight: 1.55 }}>{s.description}</p>
          <p style={{ fontSize: 11.5, marginTop: 8, color: "var(--ink-soft)", fontStyle: "italic" }}>
            Dayanak: {s.basis}
          </p>
        </div>
      ))}
    </div>
  );
}
