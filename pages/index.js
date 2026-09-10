import Head from "next/head";
import { useMemo, useState } from "react";
import EmotionWheel from "../components/EmotionWheel";
import ReleaseAnimation from "../components/ReleaseAnimation";
import CopingList from "../components/CopingList";
import BottomNav from "../components/BottomNav";
import { CORE_EMOTIONS, getCoreEmotion } from "../lib/emotions";
import { getStrategiesFor } from "../lib/copingStrategies";
import { saveEntry, updateEntry } from "../lib/storage";

const INTENSITY_LABELS = ["Hafif", "Orta", "Belirgin", "Yoğun"];

const STEPS = ["wheel", "intensity", "express", "release", "coping", "done"];

export default function Home() {
  const [step, setStep] = useState("wheel");
  const [coreId, setCoreId] = useState(null);
  const [childId, setChildId] = useState(null);
  const [intensity, setIntensity] = useState(2);
  const [note, setNote] = useState("");
  const [releaseMode, setReleaseMode] = useState("burn");
  const [savedId, setSavedId] = useState(null);

  const core = coreId ? getCoreEmotion(coreId) : null;

  const childLabel = useMemo(() => {
    if (!core || !childId) return null;
    return core.children.find((c) => c.id === childId)?.label;
  }, [core, childId]);

  function resetAll() {
    setStep("wheel");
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
    setStep("express");
  }

  function skipExpression() {
    setStep("coping");
  }

  function startRelease(mode) {
    if (savedId) updateEntry(savedId, { released: true });
    setReleaseMode(mode);
    setStep("release");
  }

  return (
    <div className="page">
      <Head>
        <title>Anima — Şu an ne hissediyorsun?</title>
      </Head>

      {step === "wheel" && (
        <div className="fade-up">
          <h1 style={{ fontSize: 26, marginBottom: 6 }}>Şu an ne hissediyorsun?</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, marginBottom: 20 }}>
            Bir renge dokun, ona en yakın hissi bul. Doğru ya da yanlış yok.
          </p>

          <EmotionWheel selectedCoreId={coreId} onSelect={handleCoreSelect} />

          {core && (
            <div className="fade-up" style={{ marginTop: 22 }}>
              <div
                className="card"
                style={{ padding: 16, marginBottom: 16, background: core.colorSoft }}
              >
                <h2 style={{ fontSize: 18 }}>{core.label}</h2>
                <p style={{ fontSize: 13.5, marginTop: 4, color: "var(--ink)" }}>{core.description}</p>
              </div>

              <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 10 }}>
                Daha yakın bir kelime var mı?
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                {core.children.map((c) => (
                  <button
                    key={c.id}
                    className="btn"
                    style={{
                      background: core.colorSoft,
                      color: "var(--ink)",
                      padding: "9px 14px",
                      fontSize: 13.5,
                      fontWeight: 500,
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
          <button className="btn-ghost btn" style={{ marginBottom: 18, padding: "8px 14px", fontSize: 13 }} onClick={() => setStep("wheel")}>
            ← Geri
          </button>
          <h1 style={{ fontSize: 24 }}>{childLabel || core.label}</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, marginTop: 6, marginBottom: 26 }}>
            Bunu ne kadar yoğun hissediyorsun?
          </p>

          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            {[1, 2, 3, 4].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setIntensity(lvl)}
                style={{
                  flex: 1,
                  height: 56,
                  borderRadius: 16,
                  background: intensity === lvl ? core.color : core.colorSoft,
                  transition: "background 0.2s ease, transform 0.15s ease",
                  transform: intensity === lvl ? "scale(1.04)" : "scale(1)",
                }}
              />
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 30 }}>
            {INTENSITY_LABELS[intensity - 1]}
          </p>

          <button className="btn btn-primary btn-block" onClick={confirmIntensity}>
            Devam et
          </button>
        </div>
      )}

      {step === "express" && core && (
        <div className="fade-up">
          <h1 style={{ fontSize: 22 }}>Bu duyguyla ilgili aklından ne geçiyor?</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginTop: 6, marginBottom: 16 }}>
            İstersen birkaç cümle yaz — kimse okumayacak, sadece senin için.
          </p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Yazmaya başla..."
            rows={6}
            style={{
              width: "100%",
              borderRadius: 16,
              border: "1.5px solid var(--border)",
              padding: 14,
              fontSize: 14.5,
              fontFamily: "inherit",
              resize: "vertical",
              background: "var(--bg-card)",
              marginBottom: 18,
            }}
          />

          {note.trim() ? (
            <>
              <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 10 }}>
                Yazdıklarınla ne yapmak istersin?
              </p>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => startRelease("burn")}>
                  🔥 Yak, bırak
                </button>
                <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => startRelease("release")}>
                  🕊️ Bırak, uçur
                </button>
              </div>
            </>
          ) : null}

          <button className="btn btn-ghost btn-block" onClick={skipExpression}>
            Şimdi geç, önerilere bak
          </button>
        </div>
      )}

      {step === "release" && (
        <ReleaseAnimation text={note} mode={releaseMode} onDone={() => setStep("coping")} />
      )}

      {step === "coping" && core && (
        <div className="fade-up">
          <h1 style={{ fontSize: 22, marginBottom: 4 }}>Şimdi ne yapabilirsin?</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginBottom: 18 }}>
            {core.label} hissi için literatürden esinlenen birkaç küçük adım:
          </p>
          <CopingList strategies={getStrategiesFor(coreId)} color={core.color} />
          <button className="btn btn-primary btn-block" style={{ marginTop: 22 }} onClick={() => setStep("done")}>
            Tamamdır, bitir
          </button>
        </div>
      )}

      {step === "done" && core && (
        <div className="fade-up" style={{ textAlign: "center", paddingTop: 40 }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>{core.weather.icon}</div>
          <h1 style={{ fontSize: 22 }}>Bugün kendine zaman ayırdın.</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 14, marginTop: 8, marginBottom: 26 }}>
            "{childLabel || core.label}" hissi kaydedildi — bugünün havası:{" "}
            {core.weather.label.toLowerCase()}.
          </p>
          <button className="btn btn-primary btn-block" onClick={resetAll}>
            Yeni bir duygu ekle
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
