// Duygu Çarkı veri modeli
// Robert Plutchik'in "Duygu Çarkı" (Wheel of Emotions, 1980) ve Gloria Willcox'ın
// "Feelings Wheel" (1982) modellerinden ilham alınarak hazırlanmıştır.
// Amaç: duygularını isimlendirmekte zorlanan kişilere, geniş/belirsiz bir
// hisden ("kötü hissediyorum") daha isabetli bir kelimeye ("hayal kırıklığı")
// yumuşak bir şekilde ulaşmalarında eşlik etmek.

export const CORE_EMOTIONS = [
  {
    id: "joy",
    label: "Sevinç",
    color: "#FFC145",
    colorSoft: "#FFF3D6",
    description: "İçini ısıtan, hafifleten bir haz.",
    opposite: "sadness",
    weather: { icon: "☀️", label: "Güneşli" },
    children: [
      { id: "joy-neseli", label: "Neşeli" },
      { id: "joy-minnettar", label: "Minnettar" },
      { id: "joy-gururlu", label: "Gururlu" },
      { id: "joy-huzurlu", label: "Huzurlu" },
      { id: "joy-heyecanli", label: "Heyecanlı (olumlu)" },
      { id: "joy-umutlu", label: "Umutlu" },
    ],
  },
  {
    id: "trust",
    label: "Güven",
    color: "#8BD17C",
    colorSoft: "#E3F5DE",
    description: "Kendine ya da birine dayanabildiğin his.",
    opposite: "disgust",
    weather: { icon: "🌤️", label: "Açık ve ferah" },
    children: [
      { id: "trust-guvende", label: "Güvende" },
      { id: "trust-kabul", label: "Kabul görmüş" },
      { id: "trust-baglı", label: "Bağlı" },
      { id: "trust-rahat", label: "Rahat" },
      { id: "trust-degerli", label: "Değerli" },
      { id: "trust-sakin", label: "Sakin" },
    ],
  },
  {
    id: "fear",
    label: "Korku",
    color: "#4F6D8C",
    colorSoft: "#DCE4EC",
    description: "Bir tehlikeye karşı bedeninin alarmı.",
    opposite: "anger",
    weather: { icon: "🌫️", label: "Sisli" },
    children: [
      { id: "fear-endiseli", label: "Endişeli" },
      { id: "fear-kaygili", label: "Kaygılı" },
      { id: "fear-tedirgin", label: "Tedirgin" },
      { id: "fear-panik", label: "Panik halinde" },
      { id: "fear-guvensiz", label: "Güvensiz" },
      { id: "fear-corner", label: "Köşeye sıkışmış" },
    ],
  },
  {
    id: "surprise",
    label: "Şaşkınlık",
    color: "#58C4DC",
    colorSoft: "#DDF3F7",
    description: "Beklenmedik bir şeyin ilk anı.",
    opposite: "anticipation",
    weather: { icon: "🌬️", label: "Ani rüzgar" },
    children: [
      { id: "surprise-saskin", label: "Şaşkın" },
      { id: "surprise-hayret", label: "Hayrete düşmüş" },
      { id: "surprise-afallamis", label: "Afallamış" },
      { id: "surprise-meraklı", label: "Meraklı" },
      { id: "surprise-kafası-karisik", label: "Kafası karışık" },
      { id: "surprise-sok", label: "Şok olmuş" },
    ],
  },
  {
    id: "sadness",
    label: "Üzüntü",
    color: "#6B7FD7",
    colorSoft: "#E2E5F8",
    description: "Bir kayıp ya da eksiklik hissi.",
    opposite: "joy",
    weather: { icon: "🌧️", label: "Yağmurlu" },
    children: [
      { id: "sadness-hayal-kirikligi", label: "Hayal kırıklığına uğramış" },
      { id: "sadness-yalniz", label: "Yalnız" },
      { id: "sadness-yorgun", label: "Yorgun / bitkin" },
      { id: "sadness-caresiz", label: "Çaresiz" },
      { id: "sadness-pismanlik", label: "Pişman" },
      { id: "sadness-bunalmis", label: "Bunalmış" },
    ],
  },
  {
    id: "disgust",
    label: "Tiksinti",
    color: "#9B7EBD",
    colorSoft: "#EBE3F3",
    description: "Reddetme, uzaklaşma isteği.",
    opposite: "trust",
    weather: { icon: "🌥️", label: "Kapalı" },
    children: [
      { id: "disgust-rahatsiz", label: "Rahatsız" },
      { id: "disgust-hayal-kirikligi-kendine", label: "Kendinden utanmış" },
      { id: "disgust-kucumseme", label: "Küçümsenmiş hissediyor" },
      { id: "disgust-igrenme", label: "İğrenmiş" },
      { id: "disgust-mesafeli", label: "Mesafeli / soğumuş" },
      { id: "disgust-hayal-kirikligi2", label: "Hayal kırıklığına uğratılmış" },
    ],
  },
  {
    id: "anger",
    label: "Öfke",
    color: "#E85D5D",
    colorSoft: "#FBE2E2",
    description: "Bir sınırın ihlal edildiğinin sinyali.",
    opposite: "fear",
    weather: { icon: "⛈️", label: "Fırtınalı" },
    children: [
      { id: "anger-sinirli", label: "Sinirli" },
      { id: "anger-ofkeli", label: "Öfkeli" },
      { id: "anger-hayal-kirikligi", label: "Kızgın" },
      { id: "anger-kiskanc", label: "Kıskanç" },
      { id: "anger-adaletsizlik", label: "Adaletsizliğe uğramış" },
      { id: "anger-huysuz", label: "Huzursuz / gergin" },
    ],
  },
  {
    id: "anticipation",
    label: "Beklenti",
    color: "#F2994A",
    colorSoft: "#FCE9D6",
    description: "Önündeki bir şeye odaklanma hali.",
    opposite: "surprise",
    weather: { icon: "🌅", label: "Ufukta bir şey var" },
    children: [
      { id: "anticipation-heyecanli", label: "Heyecanlı" },
      { id: "anticipation-meraklı", label: "Meraklı" },
      { id: "anticipation-sabirsiz", label: "Sabırsız" },
      { id: "anticipation-tetikte", label: "Tetikte" },
      { id: "anticipation-motive", label: "Motive" },
      { id: "anticipation-kararsiz", label: "Kararsız" },
    ],
  },
];

export function getCoreEmotion(id) {
  return CORE_EMOTIONS.find((e) => e.id === id);
}

export function getChildEmotion(coreId, childId) {
  const core = getCoreEmotion(coreId);
  return core?.children.find((c) => c.id === childId);
}

export function findChildById(childId) {
  for (const core of CORE_EMOTIONS) {
    const child = core.children.find((c) => c.id === childId);
    if (child) return { core, child };
  }
  return null;
}
