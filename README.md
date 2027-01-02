# web-kursus-coding

## Deskripsi Proyek
Ini adalah halaman utama kursus **Frontend Developer** yang dibangun dengan desain estetis gaya **NextCode**. Halaman ini menampilkan hero section dengan canvas animasi mosaic, statistik peserta, tentang kelas, silabus interaktif, penawaran harga, dan fitur-fitur pendukung seperti modal preview materi & mentor.

## Teknologi yang Dipakai
- **HTML5** – Struktur semantik halaman
- **CSS3** – Styling modern dengan CSS Variables, Grid, dan Flexbox
  - `style/frontend.css` – Styles khusus halaman Frontend.html
  - `style/style.css` – Base styles, hero mosaic, course section, dan komponen lain
  - `style/responsif.css` – Media queries responsif (768px & 480px)
- **JavaScript (ES6+)** – Interaktivitas halaman
  - `js/main.js` – Mosaic canvas, statistik GSAP, course rail, ScrollTrigger
  - `js/frontend.js` – Accordion, countdown, modal preview
  - `js/glow.js` – Efek glow/animasi blob di hero area
  - `js/navbar-componen.js` – Custom element navbar
- **FontAwesome** – Ikon-ikon di seluruh halaman
- **GSAP & ScrollTrigger** – Animasi dan scroll-based triggers
- **Canvas API** – Mosaic animation di area hero

## Alat Desain
- **Canva** – Digunakan untuk membuat gambar ilustrasi, hero image, dan asset visual di halaman kursus

## Struktur Proyek
```
web_kursus/
├── Frontend.html       ← Halaman utama kursus Frontend
├── index.html          ← Halaman beranda utama
├── ebook.html          ← Halaman ebook
├── README.md           ← Dokumentasi proyek
├── package.json        ← Metadata project
├── package-lock.json   ← Dependencies lock file
├── style/              ← Semua file CSS
│   ├── frontend.css
│   ├── style.css
│   ├── responsif.css
│   └── katalog.css
├── js/                 ← Semua file JavaScript
│   ├── main.js
│   ├── frontend.js
│   ├── glow.js
│   ├── navbar-componen.js
│   └── [...Lainnya]
└── assets/             ← Gambar, font, dan asset lain
    ├── img/
    │   ├── frontend/
    │   ├── user/
    │   └── sertifikat/
    └── img/
```

## Cara Menjalankan Web Lokalmente
1. **Clone atau unduh repositori** ini ke komputer lokal
2. **Pastikan sudah memiliki browser modern** (Chrome, Firefox, Edge, dll.)
3. **Buka file `Frontend.html` atau `index.html`** dengan double-click atau melalui browser
4. **Atau menggunakan live server**:
   - Install extension **Live Server** di VS Code
   - Klik kanan pada `Frontend.html` → "Open with Live Server"
   - Atau jalankan perintah `npx live-server` di folder project

Halaman akan menampilkan hero section dengan mosaic animation, kursus details, dan semua fitur interaktif.

## Dibuat Oleh
- **Nama Pertama**
- **Nama Kedua**