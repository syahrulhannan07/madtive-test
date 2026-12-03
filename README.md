# Tokopedia Product Page — Madtive Internship Technical Assessment

Implementasi halaman katalog produk bergaya Tokopedia menggunakan **HTML5**, **CSS3**, **Bootstrap 5**, dan **Vanilla JavaScript** terstruktur secara modular dengan integrasi data dinamis dari **Fake Store API** (`https://fakestoreapi.com/products`).

## Teknologi yang Digunakan
- **HTML5 & CSS3** (modular CSS: `variables.css`, `navbar.css`, `products.css`, `footer.css`, `style.css`)
- **Bootstrap 5.3** & **Bootstrap Icons** (via CDN)
- **Tipografi**: `Open Sauce One` (dengan `Nunito Sans` sebagai *fallback*)
- **Vanilla JavaScript (ES6+)** dengan arsitektur modular (`config`, `utils`, `services`, `state`, `components`, `main.js`)
- **Public API**: [Fake Store API - Products](https://fakestoreapi.com/products)

## Struktur Folder
```text
madtive_test/
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   ├── footer.css
│   ├── navbar.css
│   ├── products.css
│   ├── style.css
│   └── variables.css
├── js/
│   ├── components/
│   │   ├── footer.js
│   │   ├── hero.js
│   │   ├── modals.js
│   │   ├── navbar.js
│   │   ├── productCard.js
│   │   └── trustSection.js
│   ├── config/
│   │   └── constants.js
│   ├── services/
│   │   └── productService.js
│   ├── state/
│   │   └── store.js
│   ├── utils/
│   │   └── formatters.js
│   └── main.js
├── index.html
└── README.md
```

## Fitur Utama
- **Fetch Data Real-Time**: Mengambil daftar produk dari endpoint `https://fakestoreapi.com/products` lengkap dengan *loading skeleton* dan penanganan *error* + tombol *retry*.
- **Pengelompokan Kategori & Carousel Shelf**: Menampilkan rak produk per kategori (`Electronics`, `Men's Clothing`, `Women's Clothing`, `Jewelery`) dengan navigasi geser kiri/kanan dan tombol **Lihat Semua** untuk membuka tampilan grid penuh.
- **Pencarian & Filter Kategori**: Kolom pencarian *real-time* (`Cari di Tokopedia`) dan dropdown `Kategori` yang menyaring produk secara langsung.
- **Detail Produk & Keranjang**: Klik kartu produk untuk melihat detail lengkap di modal serta menambahkan item ke keranjang belanja.
- **Desain Responsif**: Menyesuaikan tampilan desktop (5 kolom per rak) hingga mobile (2 kolom) dengan tombol kembali ke atas (*Back to Top*) dan pemilih bahasa (`Indonesia` / `English`).