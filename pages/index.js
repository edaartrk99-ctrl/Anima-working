import Head from "next/head";
import { useMemo, useState } from "react";
import EmotionWheel from "../components/EmotionWheel";
import ReleaseAnimation from "../components/ReleaseAnimation";
import CopingList from "../components/CopingList";
import BottomNav from "../components/BottomNav";
import { CORE_EMOTIONS, getCoreEmotion, getEmotionsByEnergyAndValence } from "../lib/emotions";
import { getStrategiesFor } from "../lib/copingStrategies";
import { saveEntry, updateEntry } from "../lib/storage";
import { getRandomMessage, WHEEL_MESSAGES, INTENSITY_MESSAGES, EXPRESSION_MESSAGES, COPING_MESSAGES, COMPLETION_MESSAGES, SCIENTIFIC_RESOURCES, WRITING_GUIDE } from "../lib/warmMessages";

const INTENSITY_LABELS = ["Hafif", "Orta", "Belirgin", "Yoğun"];

const STEPS = ["query", "wheel", "intensity", "detail", "express", "release", "coping", "done"];

export default function Home() {
  const [step, setStep] = useState("query");
  const [queryEnergy, setQueryEnergy] = useState(null);
  const [queryValence, setQueryValence] = useState(null);
  const [coreId, setCoreId] = useState(null);
  const [childId, setChildId] = useState(null);
  const [intensity, setIntensity] = useState(2);
  const [note, setNote] = useState("");
  const [releaseMode, setReleaseMode] = useState("burn");
  const [savedId, setSavedId] = useState(null);
  const [showResearch, setShowResearch] = useState(false);
  const [showWriteGuide, setShowWriteGuide] = useState(false);

  const core = coreId ? getCoreEmotion(coreId) : null;

  const childLabel = useMemo(() => {
    if (!core || !childId) return null;
    return core.children.find((c) => c.id === childId)?.label;
  }, [core, childId]);

  const childDetail = useMemo(() => {
    if (!core || !childId) return null;
    return core.children.find((c) => c.id === childId);
  }, [core, childId]);

  function resetAll() {
    setStep("query");
    setQueryEnergy(null);
    setQueryValence(null);
    setCoreId(null);
    setChildId(null);
    setIntensity(2);
    setNote("");
    setSavedId(null);
  }

  function handleCoreSelect(id) {
    setCoreId(id);
    setChildId(null);
  }

  function proceedToIntensity(chosenChildId) {
    setChildId(chosenChildId || null);
    setStep("intensity");
  }

  function confirmIntensity() {
    const entry = saveEntry({
      date: new Date().toISOString(),
      coreId,
      childId,
      intensity,
      note: "",
      released: false,
    });
    setSavedId(entry.id);
    setStep("detail");
  }

  function skipExpression() {
    setStep("coping");
  }

  function startRelease(mode) {
    if (savedId) updateEntry(savedId, { released: true });
    setReleaseMode(mode);
    setStep("release");
  }

  function proceedFromQuery() {
    if (queryEnergy && queryValence) {
      setStep("wheel");
    }
  }

  return (
    <div className="page">
      <Head>
        <title>Anima — Şu an ne hissediyorsun?</title>
      </Head>

      {step === "query" && (
        <div className="fade-up">
          <h1 style={{ fontSize: 28, marginBottom: 8, fontWeight: 700 }}>Şu an seni nasıl hissediyorsun?</h1>
          <p style={{ color: "var(--ink)", fontSize: 15, marginBottom: 6, lineHeight: 1.6, fontWeight: 500 }}>
            Duygunu bulman için birkaç adım atıyoruz. Şu iki soruya cevap ver:
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 28 }}>
            Seninle en uygun duygular ortaya çıkacak.
          </p>

          {/* Energy Question */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>
              ⚡ Enerjin nasıl?
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button
                className="btn"
                style={{
                  flex: 1,
                  background: queryEnergy === "high" ? "var(--ink)" : "var(--bg-card)",
                  color: queryEnergy === "high" ? "var(--bg)" : "var(--ink)",
                  border: `1.5px solid var(--border)`,
                  padding: "14px 22px",
                  fontSize: 15,
                  fontWeight: 600,
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onClick={() => setQueryEnergy("high")}
              >
                🔥 Yüksek
              </button>
              <button
                className="btn"
                style={{
                  flex: 1,
                  background: queryEnergy === "low" ? "var(--ink)" : "var(--bg-card)",
                  color: queryEnergy === "low" ? "var(--bg)" : "var(--ink)",
                  border: `1.5px solid var(--border)`,
                  padding: "14px 22px",
                  fontSize: 15,
                  fontWeight: 600,
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onClick={() => setQueryEnergy("low")}
              >
                💤 Düşük
              </button>
            </div>
          </div>

          {/* Valence Question */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>
              🎨 Tonun nasıl?
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button
                className="btn"
                style={{
                  flex: 1,
                  background: queryValence === "positive" ? "#8BD17C" : "var(--bg-card)",
                  color: queryValence === "positive" ? "#FFFFFF" : "var(--ink)",
                  border: `1.5px solid var(--border)`,
                  padding: "14px 22px",
                  fontSize: 15,
                  fontWeight: 600,
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onClick={() => setQueryValence("positive")}
              >
                😊 Olumlu
              </button>
              <button
                className="btn"
                style={{
                  flex: 1,
                  background: queryValence === "negative" ? "#E85D5D" : "var(--bg-card)",
                  color: queryValence === "negative" ? "#FFFFFF" : "var(--ink)",
                  border: `1.5px solid var(--border)`,
                  padding: "14px 22px",
                  fontSize: 15,
                  fontWeight: 600,
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onClick={() => setQueryValence("negative")}
              >
                😔 Olumsuz
              </button>
            </div>
          </div>

          <button
            className="btn btn-primary btn-block"
            style={{ fontSize: 15 }}
            onClick={proceedFromQuery}
            disabled={!queryEnergy || !queryValence}
            opacity={!queryEnergy || !queryValence ? 0.5 : 1}
          >
            Devam et →
          </button>
        </div>
      )}

      {step === "wheel" && (
        <div className="fade-up">
          <button
            className="btn btn-ghost"
            style={{ marginBottom: 18, padding: "10px 16px", fontSize: 14 }}
            onClick={() => setStep("query")}
          >
            ← Geri
          </button>

          <h1 style={{ fontSize: 28, marginBottom: 8, fontWeight: 700 }}>Şu an ne hissediyorsun?</h1>
          <p style={{ color: "var(--ink)", fontSize: 15, marginBottom: 6, lineHeight: 1.6, fontWeight: 500 }}>
            {getRandomMessage(WHEEL_MESSAGES)}
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 24 }}>
            Bir renge dokun, ona en yakın hissi bul.
          </p>

          <div style={{ padding: "12px 16px", background: "#F9F6F0", borderRadius: 12, marginBottom: 24, fontSize: 13.5, color: "var(--ink)" }}>
            {queryEnergy === "high" && queryValence === "positive" && "⚡💚 Yüksek enerji, olumlu duygular"}
            {queryEnergy === "high" && queryValence === "negative" && "⚡💔 Yüksek enerji, olumsuz duygular"}
            {queryEnergy === "low" && queryValence === "positive" && "💤💚 Düşük enerji, olumlu duygular"}
            {queryEnergy === "low" && queryValence === "negative" && "💤💔 Düşük enerji, olumsuz duygular"}
          </div>

          <EmotionWheel selectedCoreId={coreId} onSelect={handleCoreSelect} />

          {/* Quick suggestions based on query */}
          <div style={{ marginTop: 24, marginBottom: 20 }}>
            <p style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>
              💡 Sana uygun duygular
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {getEmotionsByEnergyAndValence(queryEnergy, queryValence).map((e) => (
                <button
                  key={e.id}
                  className="btn"
                  style={{
                    background: coreId === e.id ? e.color : e.colorSoft,
                    color: coreId === e.id ? "#FFFFFF" : "var(--ink)",
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    border: `1.5px solid ${e.color}40`,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    borderRadius: 12,
                  }}
                  onClick={() => handleCoreSelect(e.id)}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>

          {core && (
            <div className="fade-up" style={{ marginTop: 28 }}>
              <div
                className="card"
                style={{ padding: 18, marginBottom: 18, background: core.colorSoft, boxShadow: `0 4px 16px ${core.color}20` }}
              >
                <h2 style={{ fontSize: 19, fontWeight: 700 }}>{core.label}</h2>
                <p style={{ fontSize: 14, marginTop: 6, lineHeight: 1.6, color: "var(--ink)" }}>{core.description}</p>
              </div>

              <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 12, fontWeight: 500 }}>
                Daha yakın bir kelime var mı?
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
                {core.children.map((c) => (
                  <button
                    key={c.id}
                    className="btn"
                    style={{
                      background: core.colorSoft,
                      color: "var(--ink)",
                      padding: "10px 16px",
                      fontSize: 14,
                      fontWeight: 600,
                      border: `1.5px solid ${core.color}20`,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = core.color;
                      e.target.style.color = "#FFFFFF";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = core.colorSoft;
                      e.target.style.color = "var(--ink)";
                    }}
                    onClick={() => proceedToIntensity(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <button className="btn btn-ghost btn-block" onClick={() => proceedToIntensity(null)}>
                Sadece "{core.label}" de, devam et
              </button>
            </div>
          )}
        </div>
      )}

      {step === "intensity" && core && (
        <div className="fade-up">
          <button className="btn btn-ghost" style={{ marginBottom: 20, padding: "10px 16px", fontSize: 14 }} onClick={() => setStep("wheel")}>
            ← Geri
          </button>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>{childLabel || core.label}</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 15, marginTop: 0, marginBottom: 28, lineHeight: 1.6 }}>
            Bunu ne kadar yoğun hissediyorsun?
          </p>

          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            {[1, 2, 3, 4].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setIntensity(lvl)}
                style={{
                  flex: 1,
                  height: 60,
                  borderRadius: 18,
                  background: intensity === lvl ? core.color : core.colorSoft,
                  cursor: "pointer",
                  border: "none",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: intensity === lvl ? "scale(1.05)" : "scale(1)",
                  boxShadow: intensity === lvl ? `0 8px 20px ${core.color}30` : "var(--shadow-sm)",
                  opacity: intensity === lvl ? 1 : 0.6,
                }}
              />
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 32 }}>
            {INTENSITY_LABELS[intensity - 1]}
          </p>

          <button className="btn btn-primary btn-block" onClick={confirmIntensity}>
            Devam et
          </button>
        </div>
      )}

      {step === "detail" && core && (
        <div className="fade-up">
          <button className="btn btn-ghost" style={{ marginBottom: 18, padding: "10px 16px", fontSize: 14 }} onClick={() => setStep("intensity")}>
            ← Geri
          </button>
          <div style={{ padding: "14px 16px", background: "#FBF6EE", borderRadius: 16, marginBottom: 18, borderLeft: `4px solid ${core.color}` }}>
            <p style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
              {INTENSITY_MESSAGES[intensity]}
            </p>
          </div>
          <div
            className="card"
            style={{
              padding: 26,
              marginBottom: 22,
              background: core.colorSoft,
              boxShadow: `0 8px 28px ${core.color}15`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 56, marginBottom: 16, lineHeight: 1 }}>
              {childDetail?.emoji || core.weather.icon}
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 12 }}>
              {childLabel || core.label}
            </h1>
            <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.7, marginBottom: 16 }}>
              {childDetail?.meaning || core.description}
            </p>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", fontStyle: "italic", padding: "12px 0", borderTop: `1px solid ${core.color}30`, borderBottom: `1px solid ${core.color}30` }}>
              Yoğunluk: <strong>{["Hafif", "Orta", "Belirgin", "Yoğun"][intensity - 1]}</strong>
            </div>
          </div>

          {core.research && (
            <div
              className="card"
              style={{
                padding: 18,
                marginBottom: 18,
                background: "#F9F6F0",
                border: `1px solid ${core.color}20`,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onClick={() => setShowResearch(!showResearch)}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", margin: 0 }}>
                  🧠 Bilim neler söylüyor?
                </p>
                <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>
                  {showResearch ? "▼" : "▶"}
                </span>
              </div>

              {showResearch && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${core.color}20` }}>
                  <div style={{ marginBottom: 12 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
                      Beyin Aktivitesi
                    </p>
                    <p style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.6 }}>
                      {core.research.brain}
                    </p>
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
                      Bilimsel Açıklama
                    </p>
                    <p style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.6 }}>
                      {core.research.science}
                    </p>
                  </div>

                  {core.research.references && core.research.references.length > 0 && (
                    <div>
                      <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>
                        Referanslar
                      </p>
                      {core.research.references.map((ref, i) => (
                        <p key={i} style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.6, marginBottom: 6 }}>
                          • {ref}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 16, textAlign: "center" }}>
            Bunu şu an ne kadar yoğun hissediyorsun:
          </p>
          <div className="intensity-demo" style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            {[1, 2, 3, 4].map((lvl) => (
              <div
                key={lvl}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 4,
                  background: lvl <= intensity ? core.color : "var(--border)",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <button className="btn btn-primary btn-block" style={{ fontSize: 15, marginBottom: 12 }} onClick={() => setStep("express")}>
            Devam et
          </button>
          <button className="btn btn-ghost btn-block" style={{ fontSize: 15 }} onClick={() => setStep("coping")}>
            Şimdi geç, önerilere bak
          </button>
        </div>
      )}

      {step === "express" && core && (
        <div className="fade-up">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Bu duyguyla ilgili aklından ne geçiyor?</h1>
          <p style={{ color: "var(--ink)", fontSize: 14.5, marginTop: 0, marginBottom: 6, fontWeight: 500 }}>
            {getRandomMessage(EXPRESSION_MESSAGES)}
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 18, lineHeight: 1.6 }}>
            Kimse okumayacak, sadece senin için.
          </p>

          <div
            className="card"
            style={{
              padding: 18,
              marginBottom: 18,
              background: "#F9F6F0",
              border: `1px solid ${core.color}20`,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onClick={() => setShowWriteGuide(!showWriteGuide)}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", margin: 0 }}>
                💡 Neden yazmalıyım?
              </p>
              <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>
                {showWriteGuide ? "▼" : "▶"}
              </span>
            </div>

            {showWriteGuide && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${core.color}20` }}>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>
                    Yazmanın Faydaları
                  </p>
                  {WRITING_GUIDE.benefits.map((benefit, i) => (
                    <p key={i} style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.6, marginBottom: 6 }}>
                      {benefit}
                    </p>
                  ))}
                </div>

                <div style={{ marginBottom: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>
                    Yazma Rehberi
                  </p>
                  {WRITING_GUIDE.tips.map((tip, i) => (
                    <p key={i} style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.6, marginBottom: 6 }}>
                      {tip}
                    </p>
                  ))}
                </div>

                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>
                    Bilimsel Kaynaklar
                  </p>
                  {Object.entries(SCIENTIFIC_RESOURCES).map(([key, resource]) => (
                    <div key={key} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${core.color}10` }}>
                      <p style={{ fontSize: 13.5, fontWeight: 600, color: "var(--ink)", margin: 0, marginBottom: 4 }}>
                        📚 {resource.title}
                      </p>
                      <p style={{ fontSize: 12.5, color: "var(--ink)", margin: 0, marginBottom: 4 }}>
                        <strong>{resource.author}</strong> ({resource.year})
                      </p>
                      <p style={{ fontSize: 12, color: "var(--ink-soft)", margin: 0, lineHeight: 1.5 }}>
                        {resource.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Yazmaya başla..."
            rows={6}
            style={{
              width: "100%",
              borderRadius: 18,
              border: "1.5px solid var(--border)",
              padding: 16,
              fontSize: 15,
              fontFamily: "inherit",
              resize: "vertical",
              background: "var(--bg-card)",
              marginBottom: 20,
              boxShadow: "var(--shadow-sm)",
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = "var(--shadow)";
              e.target.style.borderColor = "var(--ink-soft)";
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = "var(--shadow-sm)";
              e.target.style.borderColor = "var(--border)";
            }}
          />

          {note.trim() ? (
            <>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 14 }}>
                Yazdıklarınla ne yapmak istersin?
              </p>
              <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
                <button className="btn btn-primary" style={{ flex: 1, fontSize: 15 }} onClick={() => startRelease("burn")}>
                  🔥 Yak, bırak
                </button>
                <button className="btn btn-ghost" style={{ flex: 1, fontSize: 15 }} onClick={() => startRelease("release")}>
                  🕊️ Bırak, uçur
                </button>
              </div>
            </>
          ) : null}

          <button className="btn btn-ghost btn-block" style={{ fontSize: 15 }} onClick={skipExpression}>
            Şimdi geç, önerilere bak
          </button>
        </div>
      )}

      {step === "release" && (
        <ReleaseAnimation text={note} mode={releaseMode} onDone={() => setStep("coping")} />
      )}

      {step === "coping" && core && (
        <div className="fade-up">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Şimdi ne yapabilirsin?</h1>
          <p style={{ color: "var(--ink)", fontSize: 14.5, marginBottom: 6, fontWeight: 500 }}>
            {getRandomMessage(COPING_MESSAGES)}
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
            {core.label} hissi için literatürden esinlenen fikirler:
          </p>
          <CopingList strategies={getStrategiesFor(coreId)} color={core.color} />
          <button className="btn btn-primary btn-block" style={{ marginTop: 28, fontSize: 15 }} onClick={() => setStep("done")}>
            Tamamdır, bitir
          </button>
        </div>
      )}

      {step === "done" && core && (
        <div className="fade-up" style={{ textAlign: "center", paddingTop: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 16, lineHeight: 1, animation: "bounceSoft 2s ease-in-out infinite" }}>
            {core.weather.icon}
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            {getRandomMessage(COMPLETION_MESSAGES)}
          </h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 15, marginTop: 0, marginBottom: 8, lineHeight: 1.7 }}>
            "{childLabel || core.label}" hissi kaydedildi.
          </p>
          <p style={{ color: "var(--ink)", fontSize: 14, marginBottom: 32, lineHeight: 1.7, fontWeight: 500 }}>
            Bugünün havası: <span style={{ fontWeight: 700 }}>{core.weather.label.toLowerCase()}</span> ☀️
          </p>
          <div style={{ padding: "16px", background: "#F9F6F0", borderRadius: 16, marginBottom: 28, borderLeft: `4px solid ${core.color}` }}>
            <p style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.6, margin: 0 }}>
              💙 Kendine zaman ayırdığın için teşekkür. Bu tutarlılık seni daha kendine yakın getirecek.
            </p>
          </div>
          <button className="btn btn-primary btn-block" style={{ fontSize: 15 }} onClick={resetAll}>
            Yeni bir duygu ekle
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
