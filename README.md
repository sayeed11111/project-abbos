# Admin panel

React + Vite + React Router. Team lead: Sayidislom. Dizayn: Figma (havola jamoa chatida).

## Ishga tushirish
```
npm install
npm run dev
```
Brauzerda `http://localhost:5173` ochiladi, chapdagi menyudan o'z ismingizni tanlang.

## Siz qayerda ishlaysiz
Har kimning o'z papkasi bor, faqat shu papkada ishlang:

| Kim | Papka |
|---|---|
| Abbos | `src/members/Abbos/` |
| Baxti | `src/members/Baxti/` |
| Oqil | `src/members/Oqil/` |
| Xoji | `src/members/Xoji/` |

Papkada ikkita tayyor fayl bor: `Ism.jsx` (sahifa) va `Ism.css` (uslub). Yangi komponent kerak bo'lsa shu papkaga fayl qo'shing.
Boshqalarning papkasiga tegmasangiz, conflict bo'lmaydi.
Umumiy narsa kerak bo'lsa (tugma, jadval) team leadga ayting, `src/components/shared/` ga qo'shadi.

## Git
1. `git pull origin main`
2. `git checkout -b oqil/sahifa` (ism/nima)
3. Ishlang, `git add .`, `git commit -m "nima qildingiz"`, `git push -u origin oqil/sahifa`
4. GitHub'da Pull Request oching. `main` ga to'g'ridan-to'g'ri push qilmang.
