# Dasturxon choyxonasi — 4-amaliy ish

**Fan:** Web dasturlashga kirish · **Mavzu:** kafe/choyxona menyusi va stol band qilish (semestr loyihasi davomi)

Statik sayt JavaScript bilan jonlantirilgan: menyu massivdan chiqadi, qidiruv/filtr/saralash ishlaydi, modal va stol band qilish formasi tekshiriladi. Tayyor kutubxona (jQuery, Bootstrap JS) ishlatilmagan.

## Qo'shilgan imkoniyatlar
- 12 ta taomdan iborat massiv (`js/data.js`): id, nomi, kategoriya, narx, mavjud (bugun bor/tugagan), rasm, teglar (massiv), tavsif
- `katalog.html` (menyu): kartalar `createElement` orqali yaratiladi, matnlar `textContent` bilan chiqadi
- Nom bo'yicha qidiruv (`input`), bo'lim filtri (`change`), saralash (narx, alifbo), uchalasi birgalikda
- «Hech narsa topilmadi» xabari va ko'rsatilayotgan taomlar soni hisoblagichi
- Statistika bloki: jami taom, o'rtacha narx, eng qimmat taom
- Modal oyna («Batafsil»): `×`, fon ustiga bosish va `Escape` bilan yopiladi
- Event delegation: karta tugmalari uchun bitta tinglovchi `#konteyner` da
- `aloqa.html` (stol band qilish): `preventDefault`, har maydon ostida xato matni; ism, telefon (`+998XXXXXXXXX`), email, sana (o'tib ketgan sana mumkin emas), vaqt, stol turi, mehmonlar soni (1–20), izoh (≤200 belgi)
- Tanlov komponentlari: mobil menyu, tungi rejim (localStorage), sevimli taomlar hisoblagichi (localStorage)

## Massiv metodlari qayerda
| Metod | Fayl | Vazifasi |
|---|---|---|
| `map` | `katalog.js` → `kategoriyalarniToldir` | bo'lim nomlarini ajratish |
| `map` | `ui.js` → forma `submit` | hamma maydonni tekshirish |
| `filter` | `katalog.js` → `yangila` | qidiruv va bo'lim bo'yicha |
| `filter` | `ui.js` → `sevimliniAlmashtir` | sevimlidan olib tashlash |
| `reduce` | `katalog.js` → `statistika` | yig'indi va maksimal narx |
| `sort` | `katalog.js` → `yangila` | narx va nom bo'yicha saralash |
| `find` | `katalog.js` → `statistika`, delegation | eng qimmat taom, modal uchun element |
| `forEach` | `katalog.js` → `chiqar` | kartalarni qo'shish |
| `every` | `ui.js` → forma `submit` | hamma maydon to'g'riligini bilish |

## Fayl tuzilmasi
```
amaliy-04/
├── index.html, katalog.html, aloqa.html
├── css/style.css
├── js/data.js, katalog.js, ui.js
├── rasmlar/ (12 ta SVG)
└── README.md
```
