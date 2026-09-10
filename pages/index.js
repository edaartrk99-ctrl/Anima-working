import Head from "next/head";
import { useMemo, useState } from "react";
import EmotionWheel from "../components/EmotionWheel";
import ReleaseAnimation from "../components/ReleaseAnimation";
import CopingList from "../components/CopingList";
import BottomNav from "../components/BottomNav";
import { CORE_EMOTIONS, EMOTION_CATEGORIES, getEmotionById, getEmotionsByCategory } from "../lib/emotions";
import { getStrategiesFor } from "../lib/copingStrategies";
import { saveEntry, updateEntry } from "../lib/storage";
import { getRandomMessage, WHEEL_MESSAGES, INTENSITY_MESSAGES, EXPRESSION_MESSAGES, COPING_MESSAGES, COMPLETION_MESSAGES, SCIENTIFIC_RESOURCES, WRITING_GUIDE } from "../lib/warmMessages";

const INTENSITY_LABELS = ["Hafif", "Orta", "Belirgin", "Yoğun"];

const STEPS = ["query", "select", "intensity", "detail", "express", "release", "coping", "done"];

export default function Home() {
  const [step, setStep] = useState("query");
  const [queryEnergy, setQueryEnergy] = useState(null);
  const [queryValence, setQueryValence] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState(null);
  const [selectedEmotionId, setSelectedEmotionId] = useState(null);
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
    setSelectedCategoryId(null);
    setSelectedSubcategoryId(null);
    setSelectedEmotionId(null);
    setIntensity(2);
    setNote("");
    setSavedId(null);
  }

  const selectedEmotion = selectedEmotionId ? getEmotionById(selectedEmotionId) : null;
  const categoryLabel = selectedCategoryId ? EMOTION_CATEGORIES[selectedCategoryId]?.label : "";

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
      setStep("select");
    }
  }

  function selectCategory(categoryId) {
    setSelectedCategoryId(categoryId);
    setSelectedSubcategoryId(null);
    setSelectedEmotionId(null);
  }

  function selectSubcategory(subcategoryId) {
    setSelectedSubcategoryId(subcategoryId);
    setSelectedEmotionId(null);
  }

  function selectEmotion(emotionId) {
    setSelectedEmotionId(emotionId);
    setStep("intensity");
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

      {step === "select" && (
        <div className="fade-up">
          <button
            className="btn btn-ghost"
            style={{ marginBottom: 18, padding: "10px 16px", fontSize: 14 }}
            onClick={() => {
              if (selectedSubcategoryId) {
                setSelectedSubcategoryId(null);
              } else if (selectedCategoryId) {
                setSelectedCategoryId(null);
              } else {
                setStep("query");
              }
            }}
          >
            ← Geri
          </button>

          <h1 style={{ fontSize: 28, marginBottom: 8, fontWeight: 700 }}>Şu an ne hissediyorsun?</h1>
          <p style={{ color: "var(--ink)", fontSize: 15, marginBottom: 6, lineHeight: 1.6, fontWeight: 500 }}>
            {getRandomMessage(WHEEL_MESSAGES)}
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 24 }}>
            Duygunu seç, en uygun kelimeyi bul.
          </p>

          {!selectedCategoryId ? (
            <>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 16 }}>
                İlk olarak kategorini seç:
              </p>
              <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
                {Object.entries(EMOTION_CATEGORIES).map(([catId, cat]) => (
                  <button
                    key={catId}
                    className="btn"
                    style={{
                      flex: 1,
                      padding: "16px 20px",
                      background: "var(--bg-card)",
                      border: "1.5px solid var(--border)",
                      borderRadius: 20,
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                    onClick={() => selectCategory(catId)}
                  >
                    <span style={{ fontSize: 28 }}>{cat.icon}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
            </>
          ) : !selectedSubcategoryId ? (
            <>
              <button
                className="btn btn-ghost"
                style={{ marginBottom: 16, padding: "8px 12px", fontSize: 13 }}
                onClick={() => setSelectedCategoryId(null)}
              >
                ← Kategoriye geri dön
              </button>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 16 }}>
                {EMOTION_CATEGORIES[selectedCategoryId]?.label} duygular içinde:
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
                {["happy", "calm", "unwell"].map((subcat) => {
                  const subcatEmotions = EMOTION_CATEGORIES[selectedCategoryId]?.[subcat] || [];
                  const subcatLabel = { happy: "😊 Mutlu", calm: "😌 Sakin", unwell: "😔 Zor" }[subcat];
                  return (
                    <button
                      key={subcat}
                      className="btn"
                      style={{
                        padding: "14px 16px",
                        background: "var(--bg-card)",
                        border: "1.5px solid var(--border)",
                        borderRadius: 16,
                        fontSize: 14,
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        minHeight: 100,
                      }}
                      onClick={() => selectSubcategory(subcat)}
                    >
                      <span style={{ fontSize: 24 }}>{subcatLabel.split(" ")[0]}</span>
                      {subcatLabel.split(" ").slice(1).join(" ")}
                      <span style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 4 }}>
                        {subcatEmotions.length} duygu
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <button
                className="btn btn-ghost"
                style={{ marginBottom: 16, padding: "8px 12px", fontSize: 13 }}
                onClick={() => setSelectedSubcategoryId(null)}
              >
                ← Alt kategoriye geri dön
              </button>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 16 }}>
                Kendine en uygun hissi seç:
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
                {(EMOTION_CATEGORIES[selectedCategoryId]?.[selectedSubcategoryId] || []).map((emotion) => (
                  <button
                    key={emotion.id}
                    className="btn"
                    style={{
                      padding: "14px 16px",
                      background: emotion.colorSoft,
                      border: `1.5px solid ${emotion.color}40`,
                      borderRadius: 16,
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                      minHeight: 90,
                    }}
                    onClick={() => selectEmotion(emotion.id)}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = emotion.color;
                      e.currentTarget.style.color = "#FFFFFF";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = emotion.colorSoft;
                      e.currentTarget.style.color = "var(--ink)";
                    }}
                  >
                    <span style={{ fontSize: 28 }}>{emotion.emoji}</span>
                    {emotion.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {step === "intensity" && selectedEmotion && (
        <div className="fade-up">
          <button className="btn btn-ghost" style={{ marginBottom: 20, padding: "10px 16px", fontSize: 14 }} onClick={() => setStep("select")}>
            ← Geri
          </button>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>{selectedEmotion.label}</h1>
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
                  background: intensity === lvl ? selectedEmotion.color : selectedEmotion.colorSoft,
                  cursor: "pointer",
                  border: "none",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: intensity === lvl ? "scale(1.05)" : "scale(1)",
                  boxShadow: intensity === lvl ? `0 8px 20px ${selectedEmotion.color}30` : "var(--shadow-sm)",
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

      {step === "detail" && selectedEmotion && (
        <div className="fade-up">
          <button className="btn btn-ghost" style={{ marginBottom: 18, padding: "10px 16px", fontSize: 14 }} onClick={() => setStep("intensity")}>
            ← Geri
          </button>
          <div style={{ padding: "14px 16px", background: "#FBF6EE", borderRadius: 16, marginBottom: 18, borderLeft: `4px solid ${selectedEmotion.color}` }}>
            <p style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
              {INTENSITY_MESSAGES[intensity]}
            </p>
          </div>
          <div
            className="card"
            style={{
              padding: 26,
              marginBottom: 22,
              background: selectedEmotion.colorSoft,
              boxShadow: `0 8px 28px ${selectedEmotion.color}15`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 56, marginBottom: 16, lineHeight: 1 }}>
              {selectedEmotion.emoji}
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 12 }}>
              {selectedEmotion.label}
            </h1>
            <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.7, marginBottom: 16 }}>
              Şu anda "{selectedEmotion.label}" hissetmek çoğunlukla bu şekilde ortaya çıkar:
            </p>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", fontStyle: "italic", padding: "12px 0", borderTop: `1px solid ${selectedEmotion.color}30`, borderBottom: `1px solid ${selectedEmotion.color}30` }}>
              Yoğunluk: <strong>{["Hafif", "Orta", "Belirgin", "Yoğun"][intensity - 1]}</strong>
            </div>
          </div>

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
                  background: lvl <= intensity ? selectedEmotion.color : "var(--border)",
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

      {step === "express" && selectedEmotion && (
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

      {step === "coping" && selectedEmotion && (
        <div className="fade-up">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Şimdi ne yapabilirsin?</h1>
          <p style={{ color: "var(--ink)", fontSize: 14.5, marginBottom: 6, fontWeight: 500 }}>
            {getRandomMessage(COPING_MESSAGES)}
          </p>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
            "{selectedEmotion.label}" hissi için yardımcı olan teknikler:
          </p>
          <CopingList strategies={getStrategiesFor(selectedCategoryId)} color={selectedEmotion.color} />
          <button className="btn btn-primary btn-block" style={{ marginTop: 28, fontSize: 15 }} onClick={() => setStep("done")}>
            Tamamdır, bitir
          </button>
        </div>
      )}

      {step === "done" && selectedEmotion && (
        <div className="fade-up" style={{ textAlign: "center", paddingTop: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 16, lineHeight: 1, animation: "bounceSoft 2s ease-in-out infinite" }}>
            {selectedEmotion.emoji}
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            {getRandomMessage(COMPLETION_MESSAGES)}
          </h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 15, marginTop: 0, marginBottom: 8, lineHeight: 1.7 }}>
            "{selectedEmotion.label}" hissi kaydedildi.
          </p>
          <p style={{ color: "var(--ink)", fontSize: 14, marginBottom: 32, lineHeight: 1.7, fontWeight: 500 }}>
            Yazdıklarını paylaşmak için cesaret gösterdin. 💙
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
