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
    energy: "high",
    valence: "positive",
    weather: { icon: "☀️", label: "Güneşli" },
    research: {
      brain: "Ventral tegmental area (VTA) ve nucleus accumbens aktive olur. Dopamin salınır.",
      science: "Sevinç, beynin reward sistemini aktive eder. Bu sistem, hayatta kalma ve üretme davranışlarını destekler (positive psychology). Barbara Fredrickson'ın araştırmalarına göre, sevinç geniş bir 'broaden-and-build' etkisi yaratır — yani dikkat alanımızı genişletir ve daha yaratıcı düşünmemizi sağlar.",
      references: ["Fredrickson, B. L. (2001). The role of positive emotions in positive psychology.", "Kringelbach, M. L. (2005). The human orbitofrontal cortex: linking reward to hedonic experience."],
    },
    children: [
      { id: "joy-neseli", label: "Neşeli", emoji: "😄", meaning: "Hafif, kıkırdama çıkaran bir sevinç. Günlük mutluluğun basit hali." },
      { id: "joy-minnettar", label: "Minnettar", emoji: "🙏", meaning: "Birinin sana yaptığı iyiliği fark ettiğin, ya da şans eseri iyi bir şey olmuş gibi hissetmek." },
      { id: "joy-gururlu", label: "Gururlu", emoji: "💪", meaning: "Bir başarı ya da kişisel gelişim için kendinden memnun olmak." },
      { id: "joy-huzurlu", label: "Huzurlu", emoji: "🧘", meaning: "Huzurlu, sakin, dünyayla barışık bir his. İç barış." },
      { id: "joy-heyecanli", label: "Heyecanlı", emoji: "🎉", meaning: "Pozitif bir şey gelecekte olacak diye sabırsızlıkla bekleme, tetikte olmak." },
      { id: "joy-umutlu", label: "Umutlu", emoji: "✨", meaning: "Gelecekte iyi bir şey olabileceğine inanmak, o yöne doğru enerji hissetmek." },
    ],
  },
  {
    id: "trust",
    label: "Güven",
    color: "#8BD17C",
    colorSoft: "#E3F5DE",
    description: "Kendine ya da birine dayanabildiğin his.",
    opposite: "disgust",
    energy: "low",
    valence: "positive",
    weather: { icon: "🌤️", label: "Açık ve ferah" },
    research: {
      brain: "Prefrontal cortex ve ventromedial prefrontal cortex aktivitesi artar. Oksitosin hormonu salgılanır.",
      science: "Güven, güvenli bağlanmanın (secure attachment) temelini oluşturur — John Bowlby'nin attachment teorisine göre. Oksitosin, sosyal bağlantıyı ve empatiyi güçlendirir. Güven duygusunda parasempatik sinir sistemi (rahatlatıcı sistem) hakim olur, vücutta huzuru yaratır.",
      references: ["Bowlby, J. (1988). A Secure Base: Parent-Child Attachment and Healthy Human Development.", "Kosfeld, M., et al. (2005). Oxytocin increases trust in humans."],
    },
    children: [
      { id: "trust-guvende", label: "Güvende", emoji: "🛡️", meaning: "Korunmuş, tehlikeden uzak hissetmek. Fiziksel ve duygusal güvenlik." },
      { id: "trust-kabul", label: "Kabul görmüş", emoji: "🤝", meaning: "Olduğun gibi sevilmek ve kabullenilmek. Ait olmak." },
      { id: "trust-baglı", label: "Bağlı", emoji: "❤️", meaning: "Birisiyle ya da bir şeyle duygusal bağlantı, yakınlık hissetmek." },
      { id: "trust-rahat", label: "Rahat", emoji: "😌", meaning: "Endişesiz, huzurlu. Rahatlamış beden ve zihin." },
      { id: "trust-degerli", label: "Değerli", emoji: "👑", meaning: "Kendini önemli, kıymetli görmek. Benlik saygısı." },
      { id: "trust-sakin", label: "Sakin", emoji: "🌊", meaning: "Durgun, tutarlı, güvenilir bir iç duruma sahip olmak." },
    ],
  },
  {
    id: "fear",
    label: "Korku",
    color: "#4F6D8C",
    colorSoft: "#DCE4EC",
    description: "Bir tehlikeye karşı bedeninin alarmı.",
    opposite: "anger",
    energy: "high",
    valence: "negative",
    weather: { icon: "🌫️", label: "Sisli" },
    research: {
      brain: "Amygdala (mandelci çekirdek) aniden aktive olur. Hipokampus ve ortofrontal cortex arasında iletişim azalır.",
      science: "Korku, tehdit algılama sistemimizin temelinde yer alır — Walter Cannon'ın 'fight-or-flight' (kaç-ya-da-dön) yanıtı. Amygdala, potansiyel tehlikeleri algıladığında, vücuda adrenalin ve kortizol salgılanmasını söyler. Bu evrimsel bir adaptasyondur — ama modern dönemde, bu sistem aşırı reaktif hale gelebilir (anxiety). Korku öğretilmiş, ancak terapi ve maruz kalma ile azaltılabilir.",
      references: ["LeDoux, J. (1996). The Emotional Brain: The Mysterious Underpinnings of Emotional Life.", "Foa, E. B., & Kozak, M. J. (1986). Emotional processing of fear: Exposure to corrective information."],
    },
    children: [
      { id: "fear-endiseli", label: "Endişeli", emoji: "😰", meaning: "Gelecek hakkında olumsuz bir şey olabileceğini düşünmek, hayal kurmak." },
      { id: "fear-kaygili", label: "Kaygılı", emoji: "😟", meaning: "Bir sorunla ilgili sürekli düşünmek, rahatlanamamak." },
      { id: "fear-tedirgin", label: "Tedirgin", emoji: "😦", meaning: "Rahatsız hissetmek, başında bir tehlike olduğunu hissettirmek." },
      { id: "fear-panik", label: "Panik halinde", emoji: "😱", meaning: "Aniden güçlü bir korku, vücudun 'kaç' modu aktive olması." },
      { id: "fear-guvensiz", label: "Güvensiz", emoji: "😔", meaning: "Kendine güven eksikliği, yapabileceğinden emin olamamak." },
      { id: "fear-corner", label: "Köşeye sıkışmış", emoji: "🪤", meaning: "Çıkış yolu olmayan, zor bir durumdayım hissi. Çaresizlik." },
    ],
  },
  {
    id: "surprise",
    label: "Şaşkınlık",
    color: "#58C4DC",
    colorSoft: "#DDF3F7",
    description: "Beklenmedik bir şeyin ilk anı.",
    opposite: "anticipation",
    energy: "high",
    valence: "neutral",
    weather: { icon: "🌬️", label: "Ani rüzgar" },
    research: {
      brain: "Superior colliculus ve pons bölgesi aktive olur. Bu 'orienting response' (yöneliş yanıtı) tetiklenir.",
      science: "Şaşkınlık, yeni ya da beklenmedik uyaranlara otomatik bir reaksiyondur — Ivan Pavlov'un 'orienting reflex' konsepti. Dikkat aniden değişir, gözler açılır, hafıza güçlenir. Şaşkınlık kısa bir duygudur; ardından diğer duygular (sevinç ya da korku) takip eder. Evrimsel olarak, beklenmedik değişimlere hızlı cevap vermeyi sağlar.",
      references: ["Sokolov, E. N. (1963). Perception and the conditioned reflex.", "Reeves, S. L., & Waldstein, S. R. (2004). Psychophysiology of the orienting reflex."],
    },
    children: [
      { id: "surprise-saskin", label: "Şaşkın", emoji: "😲", meaning: "Beklenmedik bir durum karşısında ani reaksiyon, gözler açılmış durumda." },
      { id: "surprise-hayret", label: "Hayrete düşmüş", emoji: "🤩", meaning: "Ağzı açık, hoş bir sürpriz ya da inanılmaz bir şey görmek." },
      { id: "surprise-afallamis", label: "Afallamış", emoji: "😵", meaning: "Başı dönermiş gibi kafasının karışması, ne yapacağını bilememe." },
      { id: "surprise-meraklı", label: "Meraklı", emoji: "🔍", meaning: "Bir şey hakkında bilgi edinmek istemek, keşfetme arzusu." },
      { id: "surprise-kafası-karisik", label: "Kafası karışık", emoji: "😕", meaning: "Bir durumu anlamadığım, hiç bir şeyden emin olmadığım his." },
      { id: "surprise-sok", label: "Şok olmuş", emoji: "⚡", meaning: "Çok güçlü beklenmedik bir olay karşısında vücut ve zihin donmuş durumu." },
    ],
  },
  {
    id: "sadness",
    label: "Üzüntü",
    color: "#6B7FD7",
    colorSoft: "#E2E5F8",
    description: "Bir kayıp ya da eksiklik hissi.",
    opposite: "joy",
    energy: "low",
    valence: "negative",
    weather: { icon: "🌧️", label: "Yağmurlu" },
    research: {
      brain: "Dorsolateral prefrontal cortex ve anterior insula aktive olur. Dopamin seviyeleri düşer.",
      science: "Üzüntü, kayıp ve bağlantı kopmasının doğal bir tepkisidir. Bowlby'nin attachment teorisine göre, bağlı olduğumuz kişi ya da şeyden ayrılma üzüntüyü tetikler. Elisabeth Kübler-Ross'ın hüzün modeli (grief stages) üzüntüyü işleme sürecini açıklar. Paradoksal olarak, üzüntü sosyal bağları güçlendiren bir duygu — birbirlerine yakınlaştırır ve empatiyi arttırır.",
      references: ["Kübler-Ross, E. (1969). On Death and Dying.", "Panksepp, J. (2005). Affective Neuroscience: The Foundations of Human and Animal Emotions."],
    },
    children: [
      { id: "sadness-hayal-kirikligi", label: "Hayal kırıklığına uğramış", emoji: "😞", meaning: "Beklediğin birşey olmadığında, umutların yıkılması." },
      { id: "sadness-yalniz", label: "Yalnız", emoji: "🌑", meaning: "Fiziksel ya da duygusal anlamda yalnız olmak, biri tarafından anlaşılmamak." },
      { id: "sadness-yorgun", label: "Yorgun / bitkin", emoji: "😩", meaning: "Fiziksel ya da duygusal enerji tükenmiş olmak, bitmiş hissetmek." },
      { id: "sadness-caresiz", label: "Çaresiz", emoji: "🌀", meaning: "Yapabileceğim hiçbir şey yok hissi, teslim olmak, pasif kalmak." },
      { id: "sadness-pismanlik", label: "Pişman", emoji: "😔", meaning: "Geçmişte yaptığım birşeyden ya da yapmadığımdan dolayı acı duymak." },
      { id: "sadness-bunalmis", label: "Bunalmış", emoji: "😞", meaning: "Her şeyden bıkmış, tüm bunlar çok fazla gelmiş durumu." },
    ],
  },
  {
    id: "disgust",
    label: "Tiksinti",
    color: "#9B7EBD",
    colorSoft: "#EBE3F3",
    description: "Reddetme, uzaklaşma isteği.",
    opposite: "trust",
    energy: "high",
    valence: "negative",
    weather: { icon: "🌥️", label: "Kapalı" },
    research: {
      brain: "Insula (ada bölgesi) ve ventromedial prefrontal cortex aktive olur. Otonom sinir sistemi bulantı tepkisini tetikler.",
      science: "Tiksinti, başlangıçta fiziksel bir savunma mekanizmasıdır — bulaşmış yiyeceklerden kaçınmak için gelişmiştir. Ancak Paul Rozin ve Jonathan Haidt'ın araştırmalarına göre, tiksinti zamanla 'moralleşir' — etik ihlallere, şiddetli sözlere karşı da tepki verir. Tiksinti, sosyal hiyerarşide 'düşük' olarak algılanan şeylerden uzaklaşmayı sağlar. Ama aşırı tiksinti, OCD ve kaygı bozukluklarıyla bağlantılı olabilir.",
      references: ["Rozin, P., & Haidt, J. (2013). The domains of disgust and their origins.", "Haidt, J. (2003). The moral emotions."],
    },
    children: [
      { id: "disgust-rahatsiz", label: "Rahatsız", emoji: "😒", meaning: "Bir kişi ya da durumdan hoşlanmamak, uzak durmak istemek." },
      { id: "disgust-hayal-kirikligi-kendine", label: "Kendinden utanmış", emoji: "😳", meaning: "Kendi davranışlarımdan ötürü kendime kızma, utanç duymak." },
      { id: "disgust-kucumseme", label: "Küçümsenmiş", emoji: "😠", meaning: "Birinin tarafından değersiz görülmek, önemsiz sayılmak." },
      { id: "disgust-igrenme", label: "İğrenmiş", emoji: "🤢", meaning: "Fiziksel ya da duygusal olarak tiksintili bir şeye karşı tepki." },
      { id: "disgust-mesafeli", label: "Mesafeli / soğumuş", emoji: "❄️", meaning: "Birine ya da bir şeye karşı hislerim soğumuş, mesafe koymak istiyorum." },
      { id: "disgust-hayal-kirikligi2", label: "Hayal kırıklığına uğratılmış", emoji: "😔", meaning: "Birinden beklediğim iyi davranışı görmemek, hayal kırıklığı." },
    ],
  },
  {
    id: "anger",
    label: "Öfke",
    color: "#E85D5D",
    colorSoft: "#FBE2E2",
    description: "Bir sınırın ihlal edildiğinin sinyali.",
    opposite: "fear",
    energy: "high",
    valence: "negative",
    weather: { icon: "⛈️", label: "Fırtınalı" },
    research: {
      brain: "Orbitofrontal cortex ve anterior cingulate cortex iletişim azalır. Amygdala ve striatum aktive olur. Adrenalin ve testosteron artar.",
      science: "Öfke, Richard Lazarus'ün 'appraisal theory'sine göre, hedeflerimize engel olan durumlarla karşılaştığımızda ortaya çıkar. Bir sınır ihlali ya da adaletsizlik hissi tetikler. Öfke motivatif bir duygudur — eylem için enerji sağlar. Ancak kontrol edilemeyen öfke agresyon ve ilişki sorunlarına yol açar. DBT ve ACT gibi terapiler öfkeyii yönetmeyi öğretir.",
      references: ["Lazarus, R. S. (1991). Emotion and Adaptation.", "Novaco, R. W. (2011). Anger Disorders: Definition, diagnosis, and treatment."],
    },
    children: [
      { id: "anger-sinirli", label: "Sinirli", emoji: "😤", meaning: "Hafif düzeyde öfke, birşeyden rahatsız olmak, kontrol edebilecek durum." },
      { id: "anger-ofkeli", label: "Öfkeli", emoji: "😠", meaning: "Güçlü öfke, sakinleşmek zor, beden harekete hazırlanmış durumda." },
      { id: "anger-hayal-kirikligi", label: "Kızgın", emoji: "🔥", meaning: "Yüksek seviye öfke, birşey ya da birine karşı acı dolu reaksiyon." },
      { id: "anger-kiskanc", label: "Kıskanç", emoji: "💔", meaning: "Birinin başkasına verdiği önemi görmek, acı ve öfke karışımı." },
      { id: "anger-adaletsizlik", label: "Adaletsizliğe uğramış", emoji: "⚖️", meaning: "Haksız bir duruma karşı öfke, sesini çıkarmak isteme arzusu." },
      { id: "anger-huysuz", label: "Huzursuz / gergin", emoji: "😠", meaning: "Sabırsızlık ve öfkenin karışımı, herşeye karşı tepkili olmak." },
    ],
  },
  {
    id: "anticipation",
    label: "Beklenti",
    color: "#F2994A",
    colorSoft: "#FCE9D6",
    description: "Önündeki bir şeye odaklanma hali.",
    opposite: "surprise",
    energy: "high",
    valence: "positive",
    weather: { icon: "🌅", label: "Ufukta bir şey var" },
    research: {
      brain: "Ventral tegmental area ve prefrontal cortex aktive olur. Dopamin beklentiyle artar (reward anticipation).",
      science: "Beklenti, hedef-yönelimli davranışların temelini oluşturur. Schultz'un araştırmasına göre, dopamin sadece şimdiki ödülü değil, gelecekteki ödülü beklentiyi de kodlar. Bu, motivasyon ve planlama için temeldir. Beklenti, umut ve sabırsızlık arasında değişir. Uzun süreli beklentiyi yönetmek, stres yönetiminin anahtarlarındandır.",
      references: ["Schultz, W. (2002). Getting formal with dopamine and reward.", "Phelps, E. A., & LeDoux, J. E. (2005). Contributions of the amygdala to emotion processing."],
    },
    children: [
      { id: "anticipation-heyecanli", label: "Heyecanlı", emoji: "😃", meaning: "Pozitif beklenti, gelecek heyecanlandırıyor, sabırsızlık vardır ama iyi anlamda." },
      { id: "anticipation-meraklı", label: "Meraklı", emoji: "👀", meaning: "Bir şey hakkında bilgi edinmek, keşfetmek isteme arzusu." },
      { id: "anticipation-sabirsiz", label: "Sabırsız", emoji: "⏱️", meaning: "Bekleme zorluk, hızlı sonuç isteme, kontrol edemediğim enerji." },
      { id: "anticipation-tetikte", label: "Tetikte", emoji: "🎯", meaning: "Dikkatli, hazırlanmış, bir şey olacak diye beklemek, trigger'a hazır olmak." },
      { id: "anticipation-motive", label: "Motive", emoji: "🚀", meaning: "İçimde bir şey yapma isteği, enerji ve amaç, hedefe doğru ilerleme." },
      { id: "anticipation-kararsiz", label: "Kararsız", emoji: "🤔", meaning: "Birşey olacak ama sonucu bilememe, seçim yapmakta zorluk, tereddüt." },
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

export function getEmotionsByEnergyAndValence(energy, valence) {
  return CORE_EMOTIONS.filter(
    (e) => e.energy === energy && e.valence === valence
  );
}
