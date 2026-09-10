import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import { loadEntries, deleteEntry, entriesByDay } from "../lib/storage";
import { getCoreEmotion } from "../lib/emotions";
import { buildWeekStory, dayWeather } from "../lib/weatherStory";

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

  const weekEntries = useMemo(
    () => entries.filter((e) => week.includes(e.date.slice(0, 10))),
    [entries, week]
  );
  const story = useMemo(() => buildWeekStory(weekEntries), [weekEntries]);

  function handleDelete(id) {
    deleteEntry(id);
    setEntries(loadEntries());
  }

  return (
    <div className="page">
      <Head>
        <title>Anima — Duygusal hava durumun</title>
      </Head>

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Duygusal hava durumun</h1>
      <p style={{ color: "var(--ink-soft)", fontSize: 15, marginBottom: 24, lineHeight: 1.6 }}>
        Duyguları, içinden geçen hava koşulları gibi izle.
      </p>

      {story ? (
        <div
          className="card fade-up"
          style={{
            padding: 26,
            marginBottom: 22,
            background: `linear-gradient(160deg, ${story.colorSoft} 0%, #FFFFFF 75%)`,
            boxShadow: `0 8px 28px ${story.color}15`,
            border: `1px solid ${story.color}20`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 50, lineHeight: 1 }}>{story.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Bu haftanın genel havası
              </p>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{story.label}</h2>
            </div>
          </div>
          {story.lines.map((line, i) => (
            <p key={i} style={{ fontSize: 14.5, lineHeight: 1.7, marginTop: i === 0 ? 12 : 8, color: "var(--ink)" }}>
              {line}
            </p>
          ))}
        </div>
      ) : (
        <div className="card fade-up" style={{ padding: 28, textAlign: "center", marginBottom: 22, background: "linear-gradient(135deg, #F4EEE2 0%, #FFFFFF 100%)" }}>
          <div style={{ fontSize: 42, marginBottom: 14 }}>🌥️</div>
          <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.7 }}>
            Henüz hava raporu yok. Ana sayfadan bugün nasıl hissettiğini işaretlediğinde,
            haftanın havası burada oluşmaya başlayacak.
          </p>
        </div>
      )}

      <div className="card" style={{ padding: "20px 16px", marginBottom: 28 }}>
        <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 16, paddingLeft: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Son 7 gün
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
          {week.map((day) => {
            const w = dayWeather(grouped[day] || []);
            const isToday = day === new Date().toISOString().slice(0, 10);
            return (
              <div
                key={day}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 8px",
                  borderRadius: 16,
                  background: w ? w.core.colorSoft : "transparent",
                  border: isToday ? `2px solid ${w ? w.core.color : "var(--border)"}` : "1.5px solid transparent",
                  boxShadow: isToday && w ? `0 4px 12px ${w.core.color}20` : "none",
                  transition: "all 0.3s ease",
                }}
              >
                <span style={{ fontSize: 24, opacity: w ? 1 : 0.2 }}>{w ? w.icon : "·"}</span>
                <span style={{ fontSize: 11, color: "var(--ink-soft)", fontWeight: 600 }}>
                  {new Date(day).toLocaleDateString("tr-TR", { weekday: "short" })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {days.map((day) => {
        const w = dayWeather(grouped[day]);
        return (
          <div key={day} style={{ marginBottom: 26 }}>
            <h2
              style={{
                fontSize: 15,
                color: "var(--ink-soft)",
                fontWeight: 700,
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 8,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              <span style={{ fontSize: 22 }}>{w?.icon}</span>
              {dayLabel(day)}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {grouped[day].map((e) => {
                const core = getCoreEmotion(e.coreId);
                const label = core?.children.find((c) => c.id === e.childId)?.label || core?.label;
                return (
                  <div
                    key={e.id}
                    className="card"
                    style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, boxShadow: "var(--shadow)" }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: core?.colorSoft,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 20,
                        boxShadow: `0 4px 12px ${core?.color}20`,
                      }}
                    >
                      {core?.weather.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
                        <span style={{ fontWeight: 700, fontSize: 15 }}>
                          {label} {e.released && <span title="Dışsallaştırıldı">🕊️</span>}
                        </span>
                        <span style={{ fontSize: 12.5, color: "var(--ink-soft)", whiteSpace: "nowrap" }}>{timeLabel(e.date)}</span>
                      </div>
                      <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                        {[1, 2, 3, 4].map((lvl) => (
                          <div
                            key={lvl}
                            style={{
                              width: 18,
                              height: 5,
                              borderRadius: 2.5,
                              background: lvl <= e.intensity ? core?.color : "var(--border)",
                              transition: "all 0.3s ease",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(e.id)}
                      aria-label="Kaydı sil"
                      style={{ color: "var(--ink-soft)", fontSize: 20, padding: 6, cursor: "pointer", transition: "color 0.2s ease" }}
                      onMouseOver={(e) => (e.target.style.color = "var(--ink)")}
                      onMouseOut={(e) => (e.target.style.color = "var(--ink-soft)")}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="card" style={{ padding: 22, background: "linear-gradient(135deg, #F4EEE2 0%, #F9F4EB 100%)", marginBottom: 12, borderLeft: "5px solid #E85D5D" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Neden hava durumu?</h2>
        <p style={{ fontSize: 14, marginTop: 0, lineHeight: 1.7, color: "var(--ink)" }}>
          Farkındalık pratiğinde bilinen bir egzersiz var: duygunu, sanki hava
          raporu verir gibi tarif etmek. Amaç, duyguyu "ben buyum" diye
          sahiplenmek yerine "içimden geçen hava bu" diye gözlemleyebilmek.
          <span style={{ fontWeight: 600 }}> Hava değişir; sen kalırsın.</span>
        </p>
        <p style={{ fontSize: 12.5, marginTop: 10, color: "var(--ink-soft)", fontStyle: "italic" }}>
          Dayanak: mindfulness "weather report" egzersizi (Kabat-Zinn) ve ACT'teki
          gözlemleyen benlik kavramı.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
