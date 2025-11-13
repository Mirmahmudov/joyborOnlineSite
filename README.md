# JoyBor Online - Talabalar uchun turar joy platformasi

O'zbekiston talabalariga yotoqxona va kvartira topishda yordam beruvchi zamonaviy platforma.

## Loyiha haqida

JoyBor Online - bu talabalar uchun qulay va arzon turar joylarni topishga yordam beruvchi veb-platforma. Platforma orqali talabalar universitet yotoqxonalari va ijara kvartiralarni osongina topib, band qilishlari mumkin.

## Asosiy funksiyalar

- **Bosh sahifa** - Platformaning asosiy sahifasi, statistika va e'lonlar
- **Yotoqxonalar** - Universitet yotoqxonalari ro'yxati va qidiruv
- **Ijara xonadonlar** - Talabalar uchun kvartiralar
- **Saqlangan e'lonlar** - Yoqtirgan e'lonlarni saqlash
- **Bildirishnomalar** - Yangi e'lonlar va xabarlar haqida bildirishnomalar
- **Profil** - Foydalanuvchi profili va sozlamalar
- **Yordam** - Ko'p so'raladigan savollar va yordam markazi

## Texnologiyalar

- **Next.js 16** - React framework
- **TypeScript** - Tip xavfsizligi
- **Tailwind CSS** - Styling
- **Framer Motion** - Animatsiyalar
- **Shadcn UI** - UI komponentlar
- **React Icons** - Ikonkalar

## O'rnatish

```bash
# Paketlarni o'rnatish
npm install

# Development serverini ishga tushirish
npm run dev

# Production build
npm run build

# Production serverini ishga tushirish
npm start
```

Brauzerda [http://localhost:3000](http://localhost:3000) manzilini oching.

## Loyiha strukturasi

```
app/
├── (auth)/           # Autentifikatsiya sahifalari
│   ├── login/        # Kirish sahifasi
│   └── register/     # Ro'yxatdan o'tish
├── (main)/           # Asosiy sahifalar
│   ├── apartments/   # Kvartiralar
│   ├── hostels/      # Yotoqxonalar
│   ├── notifications/# Bildirishnomalar
│   ├── profile/      # Profil
│   ├── saved/        # Saqlangan e'lonlar
│   └── page.tsx      # Bosh sahifa
├── components/       # Komponentlar
├── help/            # Yordam sahifasi
└── layout.tsx       # Asosiy layout

components/
├── ui/              # UI komponentlar
└── ...              # Boshqa komponentlar
```

## Keyingi qadamlar

Loyihani davom ettirish uchun quyidagilarni qo'shishingiz mumkin:

1. **Backend integratsiyasi** - API bilan bog'lanish
2. **Database** - Ma'lumotlar bazasi (PostgreSQL, MongoDB)
3. **Autentifikatsiya** - NextAuth.js yoki Clerk
4. **Rasm yuklash** - Cloudinary yoki AWS S3
5. **To'lov tizimi** - Payme, Click integratsiyasi
6. **Xaritalar** - Google Maps yoki Yandex Maps
7. **Chat funksiyasi** - Real-time chat
8. **Email xabarnomalar** - Nodemailer
9. **SEO optimizatsiya** - Meta tags, sitemap
10. **Admin panel** - E'lonlarni boshqarish

## Muallif

Talabalar uchun yaratilgan loyiha

## Litsenziya

MIT


## Loyihaning asosiy xususiyatlari

### Card Komponenti
Card komponenti universal va qayta ishlatiluvchi:
- Like/Unlike funksiyasi
- Reyting ko'rsatkichi
- Turli xil ma'lumotlar (yotoqxona/kvartira)
- Responsive dizayn
- Animatsiyalar

### Sahifalar
1. **Bosh sahifa** - So'nggi e'lonlar, statistika, qadamlar
2. **Yotoqxonalar** - Universitet yotoqxonalari ro'yxati
3. **Kvartiralar** - Ijara kvartiralar ro'yxati
4. **Saqlangan** - Like bosilgan e'lonlar
5. **Bildirishnomalar** - Xabarlar va bildirishnomalar
6. **Profil** - Foydalanuvchi profili
7. **Yordam** - FAQ va yordam markazi
8. **Login/Register** - Kirish va ro'yxatdan o'tish

### Animatsiyalar
- Fade in - yumshoq paydo bo'lish
- Slide in - yon tomondan kirish
- Scale in - kattalashtirish
- Hover lift - hover'da ko'tarilish
- Pulse - porlash effekti

### Ranglar
- Asosiy rang: `#005088` (mainColor)
- Gradient effektlar
- Dark mode qo'llab-quvvatlash
- Professional dizayn

## Ishga tushirish

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

Loyiha http://localhost:3000 da ochiladi.
