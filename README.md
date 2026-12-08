# Horizo Tour — Sayohat agentligi sayti

10 yillik tajribaga ega sayohat agentligi uchun ko'p tilli (UZ/RU/EN) sayt.

## Sahifalar

- `index.html` — Bosh sahifa
- `journeys.html` — Barcha yo'nalishlar (10 ta tur)
- `journey.html?id=...` — Tur detali (kunlik dastur)
- `book.html?id=...` — Buyurtma formasi (avtomatik tanlash bilan)
- `about.html` — Biz haqimizda
- `stories.html` — Blog
- `story.html?id=...` — Maqola
- `404.html` — Sahifa topilmadi

## Texnologiya

Oddiy HTML/CSS/JS — build kerak emas. Server konfiguratsiyasi `serve.json` da.

Lokal ko'rish:

```bash
npx serve . -l 4321
```

## Tildan o'tish

UZ / RU / EN tugmalari — tanlangan til `localStorage` (`hz-lang`) da saqlanadi.

## Aloqa ma'lumotlari

`js/data.js` faylidagi `obyektida yangilanadi (telefon, manzil, ijtimoiy tarmoqlar).
