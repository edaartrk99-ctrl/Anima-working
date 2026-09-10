// Başa çıkma önerileri kütüphanesi
// Her öneri, psikoloji literatüründe kanıt temeli bulunan bir yaklaşıma
// dayanır. Kaynak referansı `basis` alanında kısaca belirtilir. Bu içerik
// klinik tedavi yerine geçmez; günlük duygu düzenleme için basit araçlardır.
//
// Kullanılan yaklaşımlar:
// - CBT: Bilişsel Davranışçı Terapi (Beck)
// - ACT: Kabul ve Kararlılık Terapisi (Hayes)
// - DBT: Diyalektik Davranış Terapisi — "zıt eylem" (Linehan)
// - Affect labeling: "Name it to tame it" (Lieberman ve ark., 2007; Siegel)
// - Expressive writing: Duygusal ifade yazımı (Pennebaker, 1997)
// - Grounding / 5-4-3-2-1: Duyusal farkındalık tekniği
// - Self-compassion break: Öz-şefkat molası (Neff, 2003)
// - Behavioral activation: Davranışsal aktivasyon (Jacobson)
// - Diaphragmatic / box breathing: Diyafram nefesi, fizyolojik sakinleşme

export const COPING_STRATEGIES = {
  joy: [
    {
      title: "Anı sabitle",
      basis: "Savoring — pozitif deneyimi bilinçli uzatma (Bryant & Veroff)",
      description:
        "30 saniye gözlerini kapat ve bu anı bedeninde nerede hissettiğini fark et. Beyin, üzerinde durduğun deneyimleri daha kalıcı kaydeder.",
      duration: "1 dk",
    },
    {
      title: "Teşekkür et",
      basis: "Şükran pratiği (Emmons & McCullough, 2003)",
      description:
        "Bu sevinci sana yaşatan kişiye ya da kendine 1 cümlelik bir teşekkür yaz. Şükran pratiği pozitif duyguyu güçlendirir.",
      duration: "2 dk",
    },
    {
      title: "Paylaş",
      basis: "Sosyal paylaşım pozitif duyguyu iki katına çıkarır (capitalization, Gable ve ark.)",
      description:
        "Bu hissi güvendiğin biriyle paylaş. Anlatırken duygu genelde küçülmez, büyür.",
      duration: "5 dk",
    },
  ],
  trust: [
    {
      title: "Güvenin kaynağını yaz",
      basis: "Affect labeling — duyguyu isimlendirmek onu netleştirir (Lieberman ve ark., 2007)",
      description:
        "Bu güveni ne/kim besliyor? Tek cümlede yaz. Kaynağını bilmek, ihtiyaç anında ona geri dönmeni kolaylaştırır.",
      duration: "2 dk",
    },
    {
      title: "Bedeninde ara",
      basis: "Interoceptive awareness — beden farkındalığı",
      description:
        "Güven genelde göğüs kafesinde bir açılma, omuzlarda bir gevşeme olarak hissedilir. O bölgeye elini koy, birkaç nefes al.",
      duration: "1 dk",
    },
  ],
  fear: [
    {
      title: "5-4-3-2-1 topraklama",
      basis: "Grounding tekniği — duyusal farkındalık ile sinir sistemini sakinleştirir",
      description:
        "Etrafında gördüğün 5 şey, dokunduğun 4 şey, duyduğun 3 ses, kokladığın 2 şey, tattığın 1 şeyi sırayla say. Zihni 'şimdi'ye çağırır.",
      duration: "3 dk",
    },
    {
      title: "4-7-8 nefesi",
      basis: "Diyafram nefesi — parasempatik sinir sistemini aktive eder",
      description:
        "4 saniye burundan al, 7 saniye tut, 8 saniye ağızdan ver. 4 tur tekrarla. Kalp atışını yavaşlatır.",
      duration: "2 dk",
    },
    {
      title: "En kötü ihtimali yaz",
      basis: "Cognitive defusion (ACT) — düşünceyi kağıda dökmek onunla aranı açar",
      description:
        "Aklından geçen en kötü senaryoyu yaz, sonra yanına 'bu bir düşünce, bir gerçek değil' diye ekle.",
      duration: "5 dk",
    },
  ],
  surprise: [
    {
      title: "Duraklat ve adlandır",
      basis: "Affect labeling (Lieberman ve ark., 2007)",
      description:
        "Ne olduğunu anlamadan tepki vermeden önce 'şu an şaşırdım' de. Adlandırmak amigdala tepkisini yumuşatır.",
      duration: "30 sn",
    },
    {
      title: "Bilgiyi topla, sonra karar ver",
      basis: "CBT — otomatik yorumları erteleme",
      description:
        "Şaşkınlık genelde eksik bilgiden gelir. Hemen yorum yapmak yerine 'daha ne öğrenmem gerek?' diye sor.",
      duration: "3 dk",
    },
  ],
  sadness: [
    {
      title: "Duygusal ifade yazımı",
      basis: "Expressive writing (Pennebaker, 1997) — 15 dk yazmanın ruh sağlığına ölçülmüş faydası var",
      description:
        "Kendini üzen şeyi, sansürlemeden, dilbilgisini dert etmeden 10 dakika yaz. Sonra istersen bu yazıyı uygulamada 'bırak'abilirsin.",
      duration: "10 dk",
    },
    {
      title: "Küçük bir hareket",
      basis: "Behavioral activation (Jacobson) — üzüntü döngüsünü hareketle kırmak",
      description:
        "Üzüntü içe kapanmaya iter, ama küçük bir eylem (yürüyüş, bir bardak su, oda havalandırma) döngüyü kırar. Tek bir küçük şey seç.",
      duration: "5 dk",
    },
    {
      title: "Öz-şefkat molası",
      basis: "Self-compassion break (Kristin Neff, 2003)",
      description:
        "Elini kalbine koy: 'Bu zor bir an. Herkes böyle anlar yaşar. Kendime nazik olabilirim.' de.",
      duration: "2 dk",
    },
  ],
  disgust: [
    {
      title: "Sınırı adlandır",
      basis: "CBT — değerlerle çelişen durumu netleştirmek",
      description:
        "Tiksinti genelde bir değerinin çiğnendiğinin işaretidir. 'Hangi sınırım/değerim zorlandı?' diye sor ve yaz.",
      duration: "3 dk",
    },
    {
      title: "Mesafe koy",
      basis: "DBT — zıt eylem yerine önce güvenli mesafe",
      description:
        "Fiziksel ya da zihinsel olarak durumdan bir adım uzaklaş. Karar vermeden önce bedenin sakinleşsin.",
      duration: "5 dk",
    },
  ],
  anger: [
    {
      title: "Zıt eylem",
      basis: "Opposite action (DBT, Linehan) — öfkenin dürtüsüne karşı yumuşak bir eylem seç",
      description:
        "Öfke saldırmak/bağırmak ister. Bunun yerine yavaşça nefes ver, sesini alçalt, elini gevşet. Bedeni yumuşatmak duyguyu da yumuşatır.",
      duration: "2 dk",
    },
    {
      title: "Fiziksel boşaltım",
      basis: "Somatic discharge — biriken kortizolü harekete kanalize etme",
      description:
        "10 şınav, hızlı tempolu yürüyüş ya da bir yastığa vurmak gibi güvenli bir fiziksel deşarj bul.",
      duration: "5 dk",
    },
    {
      title: "İhtiyacını yaz",
      basis: "Nonviolent communication (Rosenberg) — öfkenin altındaki ihtiyacı bulma",
      description:
        "Öfkenin altında hep bir ihtiyaç vardır (saygı, adalet, alan...). 'Şu an gerçekten neye ihtiyacım var?' diye sor.",
      duration: "5 dk",
    },
  ],
  anticipation: [
    {
      title: "Enerjiyi kanalla",
      basis: "Behavioral activation — beklenti enerjisini somut bir adıma yönlendirme",
      description:
        "Bu heyecanla/tedirginlikle ilgili atabileceğin en küçük somut adım ne? Onu şimdi yap.",
      duration: "5 dk",
    },
    {
      title: "Kontrol edebildiğini ayır",
      basis: "CBT — kontrol edilebilir/edilemez ayrımı, belirsizlik toleransı",
      description:
        "İki sütun çiz: 'elimde olan' / 'elimde olmayan'. Sadece ilk sütuna odaklan.",
      duration: "3 dk",
    },
  ],
};

export function getStrategiesFor(coreId) {
  return COPING_STRATEGIES[coreId] || [];
}
