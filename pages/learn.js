import Head from "next/head";
import BottomNav from "../components/BottomNav";
import EmotionFigure from "../components/EmotionFigure";

const STAGES = [
  {
    stage: "trigger",
    title: "1. Bir şey olur",
    text:
      "Dışarıdan (birinin sözü, bir haber) ya da içeriden (bir anı, bir düşünce) bir tetikleyici belirir. Duygular boşlukta doğmaz — hep bir şeye tepkidir.",
  },
  {
    stage: "body",
    title: "2. Bedenin önce tepki verir",
    text:
      "Kalp hızlanır, nefes değişir, kaslar gerilir. Bu, bilinçli düşünceden bile önce olur — sinir sistemi otomatik devreye girer.",
  },
  {
    stage: "brain",
    title: "3. Beyin anlam arar",
    text:
      "Zihin sorar: 'Bu benim için ne anlama geliyor? Tehlikeli mi, iyi mi, önemli mi?' Buna psikolojide değerlendirme (appraisal) denir — aynı olay, farklı yorumlarla farklı duygulara yol açabilir.",
  },
  {
    stage: "emotion",
    title: "4. Duygu netleşir",
    text:
      "Beden tepkisi + yorum bir araya gelince, tanıdığın bir duygu ortaya çıkar: korku, sevinç, öfke... Duyguya isim verebilmek, onu düzenlemenin ilk adımıdır.",
  },
  {
    stage: "action",
    title: "5. Bir şey yapma isteği doğar",
    text:
      "Her duygu bir 'eylem eğilimi' taşır — kaçma, yaklaşma, savunma, paylaşma isteği gibi. Bu isteği fark etmek, ona otomatik değil bilinçli karşılık vermeni sağlar.",
  },
];

export default function Learn() {
  return (
    <div className="page">
      <Head>
        <title>Anima — Duygular nasıl oluşur?</title>
      </Head>

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Duygular nasıl oluşur?</h1>
      <p style={{ color: "var(--ink-soft)", fontSize: 15, marginBottom: 26, lineHeight: 1.7 }}>
        Duygu psikolojisinde kabul gören modellere (değerlendirme kuramı — Lazarus;
        temel duygular — Ekman) dayanan, sadeleştirilmiş bir anlatım.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {STAGES.map((s, i) => (
          <div
            key={s.stage}
            className="card fade-up"
            style={{
              padding: "26px 22px",
              animationDelay: `${i * 0.08}s`,
              borderLeft: "6px solid #E85D5D",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "1px",
                height: "100%",
                background: `linear-gradient(to bottom, #E85D5D20 0%, transparent 100%)`,
              }}
            />
            <EmotionFigure stage={s.stage} color="#E85D5D" />
            <h2 style={{ fontSize: 17, fontWeight: 700, marginTop: 14, textAlign: "center" }}>{s.title}</h2>
            <p style={{ fontSize: 14.5, marginTop: 10, lineHeight: 1.7, color: "var(--ink)" }}>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="card fade-up" style={{ marginTop: 26, padding: 24, background: "linear-gradient(135deg, #F4EEE2 0%, #F9F4EB 100%)", borderLeft: "6px solid #E85D5D" }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Neden önemli?</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--ink)" }}>
          Duygu, karşı koyman gereken bir şey değil — sana bilgi getiren bir sinyal.
          Onu adlandırıp anlayabildiğinde, ona nasıl karşılık vereceğine dair daha
          fazla seçeneğin olur. <span style={{ fontWeight: 600 }}>Bu uygulamadaki çark ve öneriler tam olarak
          bunun için var.</span>
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
