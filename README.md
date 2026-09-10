# Anima — Duygu Çarkı

Duygularını isimlendirmekte zorlanan kişiler için tasarlanmış, basit ve
keyifli bir duygu takip uygulaması. "How We Feel" uygulamasından ilham alır,
psikolojide kullanılan duygu çarkı (Plutchik) mantığıyla çalışır.

## Özellikler

- **Duygu çarkı** — renkli, kategorilere ayrılmış interaktif çark ile
  "şu an ne hissediyorsun?" sorusuna kolay bir cevap bulma
- **Dışsallaştırma** — hissettiğini yazıp "yakma / bırakma" animasyonuyla
  sembolik olarak bırakma (expressive writing tekniğine dayanır)
- **Başa çıkma önerileri** — her duygu ailesi için literatüre dayalı
  (CBT, ACT, DBT, grounding, öz-şefkat vb.) somut, kısa öneriler
- **Takip** — gün içi ve haftalık duygu geçmişi, renk kodlu, cihazda
  (localStorage) saklanır
- **Öğren** — duyguların nasıl oluştuğunu anlatan, animasyonlu figürlerle
  desteklenmiş kısa eğitici sayfa

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda: `http://localhost:3000`

## Vercel'e deploy

Bu proje doğrudan Vercel'e deploy edilebilir; ek bir API anahtarı ya da
backend gerektirmez (tüm veri cihazda saklanır).

```bash
git push -u origin main
```

Vercel.com → New Project → bu repoyu seç → Deploy.
