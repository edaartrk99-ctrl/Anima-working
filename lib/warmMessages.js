// Kullanıcıyı sıcak, destekleyici ve empatik hissettirecek mesajlar
// Her duygu, akış adımı ve başarı için kişiselleştirilmiş cevaplar

export const WELCOME_MESSAGES = [
  "Merhaba 👋 Bugün kendini dinlemek için buradayım.",
  "Hoşgeldin ✨ Duygularını paylaşmaya hazır mısın?",
  "Seni görmek ne güzel! Bugün neler hissediyorsun?",
  "Burada, seninle birlikte. Ne hissediyorsan söyle.",
];

export const WHEEL_MESSAGES = [
  "Duygularını isimlendirmek, onları anlamanın ilk adımı. Sen bunu yapabilirsin! 🎯",
  "Her rengin bir anlamı var. Seninle hangisi konuşuyor?",
  "Hassas olmak bir güçtür. Attığın her adım önemli. 💙",
];

export const INTENSITY_MESSAGES = {
  1: "Hafif hissediyorsun ama fark ettin. O da önemli! 🌤️",
  2: "Şu an başında duygular. Bunları anlamak güzel bir adım.",
  3: "Yoğun hissediyorsun. Kendini dinlemeye cesaret gösterdin. 💪",
  4: "Güçlü duygular. Bunu fark etmen, kontrol etmen demek. Seninle gurur duyuyorum. ⚡",
};

export const DETAIL_MESSAGES = {
  joy: "Sevinç seni enerji doluyken hissettiriyor. Bunu fark etmek güzel! ☀️",
  trust: "Güvene ihtiyaçın var. Çünkü sen ilişkileri, bağlantıyı önemsiyor, hissin derinler. 💙",
  fear: "Korku seni koruyan bir sinyal. Seninle birlikte bu hissi işleyebiliriz. 🤗",
  surprise: "Beklenmediklere açık birisi olduğunu gösteriyor. Yaşama çok açıksın! 🌟",
  sadness: "Üzüntü sevdin, kaybettin demek. Ama bunu fark edip hayal kırıklığını işleyebilmen güç. 🌧️",
  disgust: "Sınırlarını koruyan, kendine değer veren birisisin. O sağlıklı. 🛡️",
  anger: "Öfke, sınırlarının ihlal edildiğini söylüyor. Sesini çıkarmak cesaret gerektirir. 🔥",
  anticipation: "Gelecek heyecanlandırıyor seni. Umut ve motivasyon dolu. O harika bir yer. 🌅",
};

export const EXPRESSION_MESSAGES = [
  "Yazmak, duyguları dışarı almak. Yaptığın şey güçlü. 📝",
  "Sözleştirilmiş duygular haftifletilir. Yazman sana zarar vermez, sana iyi gelir.",
  "Buraya yazdıkları kimse görmeyecek. Tamamen senin alan. Rahat ol, söyle.",
  "Duygularını sesli yap. Bunlar geçerli, önemli, ve senin. ✨",
];

export const RELEASE_MESSAGES = {
  burn: {
    hold: "Yazılarını taşıyıp, sonra bırakma zamanı. Sana değeri vardı, ama artık bırakabilirsin. 🔥",
    gone: "Bravo! Hissettin, söyledin, bıraktın. Bu psikolojik olarak güçlü bir hareket. 🕯️",
  },
  release: {
    hold: "Duyguların vücudundan uçup gitsin. Onları serbest bırak. 🕊️",
    gone: "Çıkarmak, beslemek kadar önemli. Güzel yaptın. Şimdi hafif hisset. 🕊️",
  },
};

export const COPING_MESSAGES = [
  "Şimdi seninle bu duyguyu yönetmeye yardımcı olacak fikirler. Hangi tane sende yankı uyandırıyor? 💡",
  "Duygular geçer. Ama geçmesini hızlandırabilirsin. İşte birkaç yol: 🌱",
  "Seninle bu an için. Seni rahatlatacak şeyler burada bekliyorKB. Hangisine ihtiyacın var? 🤝",
];

export const COMPLETION_MESSAGES = [
  "Tamamladın! 🎉 Kendine zaman ayırdın. Bu çok şey ifade ediyor.",
  "Harika! 🌟 Başında ne olursa olsun, sen fark ettin. Önemliydi.",
  "Aferin! 💙 Duygularını dinledin, paylaştın, işledin. Bugün kendini tanıdın.",
  "Güzel işti! ✨ Devam et. Her gün biraz daha yakınlaşıyorsun kendine.",
];

export const STREAK_MESSAGES = {
  3: "3 gün! Alışkanlık oluşmaya başlıyor. Devam et! 🔥",
  7: "Bir hafta! Seninle gurur duyuyorum. Bu tutarlılık nadir ve güzel. 💪",
  14: "İki hafta! Kendine verdiğin önemin haberi var mı? 🌟",
  30: "Bir ay! Duygusal farkındalığın başında ne ise, şimdi çok daha derin. 🎊",
};

export const EMPTY_STATE_MESSAGES = [
  "Henüz hiçbir duygu kaydı yok. İlk adımı at. Başlamaya cesaret göster. 🌱",
  "Duygularını paylaşmaya hazır olduğun zaman burada olacağım. Acele etme. 💙",
  "Bazı günler hissetmek daha kolay, bazı günler daha zor. Her ikisi de güzel. 🌊",
];

export function getIntensityMessage(intensity) {
  return INTENSITY_MESSAGES[intensity] || "Bu hissi fark etmen önemli.";
}

export function getEmotionMessage(emotionId) {
  return DETAIL_MESSAGES[emotionId] || "Her duygu bir mesaj taşır. Dinle.";
}

export function getStreakMessage(days) {
  if (days === 3) return STREAK_MESSAGES[3];
  if (days === 7) return STREAK_MESSAGES[7];
  if (days === 14) return STREAK_MESSAGES[14];
  if (days === 30) return STREAK_MESSAGES[30];
  if (days > 30 && days % 30 === 0) return `${days} gün! İnanılmaz. Kendini dinlemenin ne kadar güzel olduğunu gördün. 🌈`;
  return `${days} gün! Devam et! 🔥`;
}

export function getRandomMessage(messageArray) {
  return messageArray[Math.floor(Math.random() * messageArray.length)];
}
