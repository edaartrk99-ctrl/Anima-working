// How We Feel modeline benzer 4-kategori duygu sistemi
// Energized/Peaceful × Happy/Calm/Unwell
// Referans: How We Feel (Stanford), James Pennebaker, Affective Neuroscience

const EMOTION_CATEGORIES = {
  energized: {
    id: "energized",
    label: "Enerjili",
    icon: "⚡",
    description: "Aktif, uyarılmış, harekete hazır duygular",
    happy: [
      { id: "neşeli", label: "Neşeli", emoji: "😄", color: "#FFC145", colorSoft: "#FFF3D6" },
      { id: "mutlu", label: "Mutlu", emoji: "😊", color: "#FFD580", colorSoft: "#FFECB8" },
      { id: "sevinçli", label: "Sevinçli", emoji: "🎉", color: "#FFC145", colorSoft: "#FFF3D6" },
      { id: "heyecanlı", label: "Heyecanlı", emoji: "😍", color: "#FF9D5C", colorSoft: "#FFD4A8" },
      { id: "coşkulu", label: "Coşkulu", emoji: "🔥", color: "#FF8C42", colorSoft: "#FFCDB3" },
      { id: "minnettar", label: "Minnettar", emoji: "🙏", color: "#FFC145", colorSoft: "#FFF3D6" },
      { id: "gururlu", label: "Gururlu", emoji: "💪", color: "#FF9D5C", colorSoft: "#FFD4A8" },
      { id: "oyuncu", label: "Oyuncu", emoji: "😜", color: "#FFD580", colorSoft: "#FFECB8" },
      { id: "enerjili", label: "Enerjili", emoji: "⚡", color: "#FFC145", colorSoft: "#FFF3D6" },
    ],
    calm: [
      { id: "umutlu", label: "Umutlu", emoji: "✨", color: "#F2994A", colorSoft: "#FCE9D6" },
      { id: "sakin", label: "Sakin", emoji: "🌬️", color: "#F2994A", colorSoft: "#FCE9D6" },
      { id: "içgüveni", label: "İçgüveni", emoji: "💎", color: "#E8B826", colorSoft: "#F9F4E6" },
      { id: "güçlü", label: "Güçlü", emoji: "💪", color: "#FF9D5C", colorSoft: "#FFD4A8" },
      { id: "kararlı", label: "Kararlı", emoji: "🎯", color: "#F2994A", colorSoft: "#FCE9D6" },
      { id: "güvenli", label: "Güvenli", emoji: "🛡️", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "huzurlu", label: "Huzurlu", emoji: "🧘", color: "#FFC145", colorSoft: "#FFF3D6" },
      { id: "desteklenen", label: "Desteklenen", emoji: "🤝", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "motiveli", label: "Motiveli", emoji: "🚀", color: "#F2994A", colorSoft: "#FCE9D6" },
    ],
    unwell: [
      { id: "kızgın", label: "Kızgın", emoji: "😠", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "sinirli", label: "Sinirli", emoji: "😤", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "kırgın", label: "Kırgın", emoji: "😞", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "kaygılı", label: "Kaygılı", emoji: "😰", color: "#4F6D8C", colorSoft: "#DCE4EC" },
      { id: "bunalmış", label: "Bunalmış", emoji: "😫", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "gergin", label: "Gergin", emoji: "😣", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "endişeli", label: "Endişeli", emoji: "😟", color: "#4F6D8C", colorSoft: "#DCE4EC" },
      { id: "tedirgin", label: "Tedirgin", emoji: "😦", color: "#4F6D8C", colorSoft: "#DCE4EC" },
      { id: "korkmuş", label: "Korkmuş", emoji: "😱", color: "#4F6D8C", colorSoft: "#DCE4EC" },
    ],
  },
  peaceful: {
    id: "peaceful",
    label: "Sakin",
    icon: "💤",
    description: "Rahat, huzurlu, açık olan duygular",
    happy: [
      { id: "memnun", label: "Memnun", emoji: "😌", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "tatmin", label: "Tatmin", emoji: "😊", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "sevilen", label: "Sevilen", emoji: "💕", color: "#E85D5D", colorSoft: "#FBE2E2" },
      { id: "kabul-görmüş", label: "Kabul Görmüş", emoji: "🤗", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "teşekkür", label: "Teşekkürle Dolu", emoji: "🙏", color: "#FFE4B5", colorSoft: "#FFF8E7" },
      { id: "doyum", label: "Doyum", emoji: "😋", color: "#FFC145", colorSoft: "#FFF3D6" },
      { id: "içi-rahat", label: "İçi Rahat", emoji: "✨", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "takdir", label: "Takdir Edilen", emoji: "👑", color: "#FFD580", colorSoft: "#FFECB8" },
      { id: "barış", label: "Barış İçinde", emoji: "☮️", color: "#8BD17C", colorSoft: "#E3F5DE" },
    ],
    calm: [
      { id: "sakin-huzurlu", label: "Sakin Huzurlu", emoji: "🌊", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "huzurlu-sakin", label: "Huzurlu", emoji: "🕉️", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "güvende", label: "Güvende", emoji: "🏠", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "itimada-değer", label: "İtimada Değer", emoji: "🔐", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "emniyetli", label: "Emniyetli", emoji: "✅", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "dengeli", label: "Dengeli", emoji: "⚖️", color: "#8BD17C", colorSoft: "#E3F5DE" },
      { id: "rahat", label: "Rahat", emoji: "😴", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "serene", label: "Serene", emoji: "🌅", color: "#F2994A", colorSoft: "#FCE9D6" },
      { id: "sessiz", label: "Sessiz Huzur", emoji: "🤫", color: "#8BD17C", colorSoft: "#E3F5DE" },
    ],
    unwell: [
      { id: "üzgün", label: "Üzgün", emoji: "😢", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "yalnız", label: "Yalnız", emoji: "🌑", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "kayıtsız", label: "Kayıtsız", emoji: "😐", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "melankoli", label: "Melankoli", emoji: "🌧️", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "hayal-kırıklığı", label: "Hayal Kırıklığı", emoji: "😔", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "çaresiz", label: "Çaresiz", emoji: "🌀", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "tükenmiş", label: "Tükenmiş", emoji: "🪫", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "depresif", label: "Depresif Hissediş", emoji: "💔", color: "#6B7FD7", colorSoft: "#E2E5F8" },
      { id: "boşluk", label: "Boşluk Hissi", emoji: "⚫", color: "#6B7FD7", colorSoft: "#E2E5F8" },
    ],
  },
};

// Flattened array for backward compatibility
export const CORE_EMOTIONS = Object.values(EMOTION_CATEGORIES).flatMap(category => {
  const emotions = [];
  Object.entries(category).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      emotions.push(...value);
    }
  });
  return emotions;
});

export { EMOTION_CATEGORIES };

export function getEmotionById(id) {
  return CORE_EMOTIONS.find((e) => e.id === id);
}

export function getEmotionsByCategory(categoryId, subcategoryId) {
  const category = EMOTION_CATEGORIES[categoryId];
  if (!category) return [];
  if (!subcategoryId) return Object.values(category).flat().filter(e => e.id);
  const subcat = category[subcategoryId];
  return Array.isArray(subcat) ? subcat : [];
}

export function getRandomEmotion() {
  return CORE_EMOTIONS[Math.floor(Math.random() * CORE_EMOTIONS.length)];
}
