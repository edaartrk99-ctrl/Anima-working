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

      <h1 style={{ fontSize: 24, marginBottom: 4 }}>Duygusal hava durumun</h1>
      <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginBottom: 20 }}>
        Duyguları, içinden geçen hava koşulları gibi izle.
      </p>

      {story ? (
        <div
          className="card fade-up"
          style={{
            padding: 22,
            marginBottom: 18,
            background: `linear-gradient(160deg, ${story.colorSoft} 0%, #FFFFFF 75%)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
            <div style={{ fontSize: 44, lineHeight: 1 }}>{story.icon}</div>
            <div>
              <p style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 2 }}>
                Bu haftanın genel havası
              </p>
              <h2 style={{ fontSize: 20 }}>{story.label}</h2>
            </div>
          </div>
          {story.lines.map((line, i) => (
            <p key={i} style={{ fontSize: 14, lineHeight: 1.6, marginTop: 6 }}>
              {line}
            </p>
          ))}
        </div>
      ) : (
        <div className="card fade-up" style={{ padding: 24, textAlign: "center", marginBottom: 18 }}>
          <div style={{ fontSize: 34, marginBottom: 10 }}>🌥️</div>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.6 }}>
            Henüz hava raporu yok. Ana sayfadan bugün nasıl hissettiğini işaretlediğinde,
            haftanın havası burada oluşmaya başlayacak.
          </p>
        </div>
      )}

      <div className="card" style={{ padding: "18px 14px", marginBottom: 26 }}>
        <p style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 14, paddingLeft: 4 }}>
          Son 7 gün
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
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
                  gap: 6,
                  padding: "8px 0",
                  borderRadius: 14,
                  background: w ? w.core.colorSoft : "transparent",
                  border: isToday ? "1.5px solid var(--border)" : "1.5px solid transparent",
                }}
              >
                <span style={{ fontSize: 20, opacity: w ? 1 : 0.25 }}>{w ? w.icon : "·"}</span>
                <span style={{ fontSize: 10, color: "var(--ink-soft)" }}>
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
          <div key={day} style={{ marginBottom: 22 }}>
            <h2
              style={{
                fontSize: 14,
                color: "var(--ink-soft)",
                fontWeight: 600,
                marginBottom: 10,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span>{w?.icon}</span>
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
                    style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: core?.colorSoft,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 17,
                      }}
                    >
                      {core?.weather.icon}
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
        );
      })}

      <div className="card" style={{ padding: 18, background: "#F4EEE2", marginBottom: 8 }}>
        <h2 style={{ fontSize: 14.5 }}>Neden hava durumu?</h2>
        <p style={{ fontSize: 13, marginTop: 8, lineHeight: 1.6 }}>
          Farkındalık pratiğinde bilinen bir egzersiz var: duygunu, sanki hava
          raporu verir gibi tarif etmek. Amaç, duyguyu "ben buyum" diye
          sahiplenmek yerine "içimden geçen hava bu" diye gözlemleyebilmek.
          Hava değişir; sen kalırsın.
        </p>
        <p style={{ fontSize: 11.5, marginTop: 8, color: "var(--ink-soft)", fontStyle: "italic" }}>
          Dayanak: mindfulness "weather report" egzersizi (Kabat-Zinn) ve ACT'teki
          gözlemleyen benlik kavramı.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
