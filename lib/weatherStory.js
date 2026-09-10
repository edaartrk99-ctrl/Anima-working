// "Duygusal hava durumu" anlatısı
// Metafor, farkındalık pratiğindeki "weather report" egzersizine dayanır:
// duyguları, sen olmayan ama içinden geçen hava koşulları gibi gözlemlemek
// (Kabat-Zinn; ACT'teki "gözlemleyen benlik" kavramıyla da örtüşür).
//
// Anlatı tamamen kural tabanlıdır — hiçbir veri cihazdan dışarı çıkmaz.

import { getCoreEmotion } from "./emotions";

const PLEASANT = ["joy", "trust", "anticipation"];
const UNPLEASANT = ["sadness", "fear", "anger", "disgust"];
const STORMY = ["anger", "fear"];

// Belirgin bir hava öne çıkmadığında kullanılır
const CHANGEABLE = { icon: "🌦️", label: "Değişken", color: "#8BA3B8", colorSoft: "#E7EDF2" };

function scoreByCore(entries) {
  const score = {};
  for (const e of entries) {
    score[e.coreId] = (score[e.coreId] || 0) + 1 + (e.intensity || 1) * 0.1;
  }
  return Object.entries(score).sort((a, b) => b[1] - a[1]);
}

export function dominantCoreId(entries) {
  if (!entries?.length) return null;
  return scoreByCore(entries)[0][0];
}

// Bir günün "havası": o gün en çok tekrar eden / en yoğun duygu
export function dayWeather(dayEntries) {
  const coreId = dominantCoreId(dayEntries);
  if (!coreId) return null;
  const core = getCoreEmotion(coreId);
  return core ? { core, ...core.weather } : null;
}

export function buildWeekStory(entries) {
  if (!entries?.length) return null;

  const ranked = scoreByCore(entries);
  const days = new Set(entries.map((e) => e.date.slice(0, 10))).size;
  const distinct = new Set(entries.map((e) => e.coreId)).size;
  const storms = entries.filter((e) => STORMY.includes(e.coreId) && (e.intensity || 0) >= 3).length;
  const sunny = entries.filter((e) => PLEASANT.includes(e.coreId)).length;
  const unpleasant = entries.filter((e) => UNPLEASANT.includes(e.coreId)).length;

  // Tek bir hava belirgin şekilde öne çıkmıyorsa "değişken" göster
  const tied = ranked.length > 1 && ranked[0][1] === ranked[1][1];
  const dominant = tied || distinct >= 4 ? CHANGEABLE : getCoreEmotion(ranked[0][0]);
  const weather = dominant.weather || dominant;

  const lines = [];

  if (days === 1) {
    lines.push("Bu hafta bir gün duygunu kaydettin. Başlamak bile başlı başına bir adım.");
  } else if (days <= 3) {
    lines.push(`Bu hafta ${days} gün kendine kulak verdin.`);
  } else {
    lines.push(`Bu hafta ${days} gün kendine kulak verdin — güzel bir süreklilik.`);
  }

  if (distinct >= 4) {
    lines.push("Hava sık sık değişti. Duygular da böyledir: gelir, durur, geçer.");
  } else if (distinct <= 2 && entries.length >= 3) {
    lines.push("Hava bu hafta oldukça sabit kaldı.");
  }

  if (storms > 0) {
    lines.push(
      `${storms} kez fırtına çıktı. Fırtına da hava durumunun bir parçası — geçtiğinde hava genelde temizlenir.`
    );
  }

  if (sunny > 0 && unpleasant > 0) {
    lines.push(`${sunny} kez güneş açtı, ${unpleasant} kez hava kapandı.`);
  }

  // Tek tük kayıtta hafta hakkında hüküm vermek haksızlık olur
  if (entries.length >= 3) {
    if (unpleasant > sunny) {
      lines.push("Zorlu bir hafta gibi görünüyor. Kendine biraz daha nazik davranmayı deneyebilirsin.");
    } else if (sunny > unpleasant) {
      lines.push("Genel olarak açık bir hafta. Bu havayı neyin beslediğini fark etmek işine yarayabilir.");
    } else {
      lines.push("İnişli çıkışlı bir hafta. İkisi de olabilir, ikisi de geçer.");
    }
  }

  return {
    icon: weather.icon,
    label: weather.label,
    color: dominant.color,
    colorSoft: dominant.colorSoft,
    lines,
  };
}
