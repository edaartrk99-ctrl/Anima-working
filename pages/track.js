import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import { loadEntries, deleteEntry, entriesByDay } from "../lib/storage";
import { getCoreEmotion, CORE_EMOTIONS } from "../lib/emotions";

function dayLabel(dateStr) {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const fmt = (d) => d.toISOString().slice(0, 10);
  if (fmt(date) === fmt(today)) return "Bugün";
  if (fmt(date) === fmt(yesterday)) return "Dün";
  return date.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });
}

function timeLabel(dateStr) {
  return new Date(dateStr).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}

function last7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export default function Track() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    setEntries(loadEntries());
  }, []);

  const grouped = useMemo(() => entriesByDay(entries), [entries]);
  const days = useMemo(() => Object.keys(grouped).sort((a, b) => (a < b ? 1 : -1)), [grouped]);
  const week = useMemo(() => last7Days(), []);

  function handleDelete(id) {
    deleteEntry(id);
    setEntries(loadEntries());
  }

  return (
    <div className="page">
      <Head>
        <title>Anima — Takip</title>
      </Head>

      <h1 style={{ fontSize: 24, marginBottom: 4 }}>Takip</h1>
      <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginBottom: 20 }}>
        Son 7 günün rengi ve tüm kayıtların.
      </p>

      <div className="card" style={{ padding: 18, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 4 }}>
          {week.map((day) => {
            const dayEntries = grouped[day] || [];
            return (
              <div key={day} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    minHeight: 44,
                    justifyContent: "flex-end",
                  }}
                >
                  {dayEntries.slice(0, 4).map((e) => (
                    <div
                      key={e.id}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: getCoreEmotion(e.coreId)?.color || "#ccc",
                      }}
                    />
                  ))}
                </div>
                <span style={{ fontSize: 10.5, color: "var(--ink-soft)" }}>
                  {new Date(day).toLocaleDateString("tr-TR", { weekday: "short" })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {entries.length === 0 && (
        <div className="card fade-up" style={{ padding: 24, textAlign: "center" }}>
          <div style={{ fontSize: 30, marginBottom: 8 }}>🌱</div>
          <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>
            Henüz bir kayıt yok. Ana sayfadan bugün nasıl hissettiğini işaretleyerek başlayabilirsin.
          </p>
        </div>
      )}

      {days.map((day) => (
        <div key={day} style={{ marginBottom: 22 }}>
          <h2 style={{ fontSize: 14, color: "var(--ink-soft)", fontWeight: 600, marginBottom: 10 }}>
            {dayLabel(day)}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {grouped[day].map((e) => {
              const core = getCoreEmotion(e.coreId);
              const label = core?.children.find((c) => c.id === e.childId)?.label || core?.label;
              return (
                <div key={e.id} className="card" style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: core?.colorSoft,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: core?.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: 14.5 }}>
                        {label} {e.released && <span title="Dışsallaştırıldı">🕊️</span>}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>{timeLabel(e.date)}</span>
                    </div>
                    <div style={{ display: "flex", gap: 3, marginTop: 5 }}>
                      {[1, 2, 3, 4].map((lvl) => (
                        <div
                          key={lvl}
                          style={{
                            width: 16,
                            height: 4,
                            borderRadius: 2,
                            background: lvl <= e.intensity ? core?.color : "var(--border)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(e.id)}
                    aria-label="Kaydı sil"
                    style={{ color: "var(--ink-soft)", fontSize: 16, padding: 4 }}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <BottomNav />
    </div>
  );
}
