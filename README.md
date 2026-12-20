# Admin panel

React + Vite + React Router. Team lead: Sayidislom. Dizayn: Figma (havola jamoa chatida).

## Ishga tushirish
```
npm install
npm run dev
```

## Kim nima qiladi
| Kim | Sahifa fayli | Komponentlar papkasi |
|---|---|---|
| Abbos | `src/pages/Abbos.jsx` | `src/components/abbos/` |
| Baxti | `src/pages/Baxti.jsx` | `src/components/baxti/` |
| Oqil | `src/pages/Oqil.jsx` | `src/components/oqil/` |
| Xoji | `src/pages/Xoji.jsx` | `src/components/xoji/` |
| Team lead | `Dashboard.jsx`, `src/layout/`, `src/components/shared/` | |

Faqat o'z fayllaringiz va papkangizda ishlang — shunda conflict bo'lmaydi.
Umumiy narsa kerak bo'lsa (tugma, jadval, rang) team leadga ayting, `shared/` ga qo'shadi.

## Git qoidalari
1. `main` ga to'g'ridan-to'g'ri push qilmang.
2. O'z branch'ingizni oching: `git checkout -b abbos/sahifa` (ism/nima).
3. Kichik-kichik commit qiling, push qiling: `git push -u origin abbos/sahifa`.
4. GitHub'da Pull Request oching, team lead ko'rib `main` ga qo'shadi.
5. Ish boshlashdan oldin: `git pull origin main`.
