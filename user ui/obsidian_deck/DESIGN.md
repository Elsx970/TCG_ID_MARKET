```markdown
# Design System Document: The Collector’s Ledger

## 1. Overview & Creative North Star: "The Digital Vault"
Dalam industri Trading Card Game (TCG), kartu bukan sekadar kertas; mereka adalah aset, investasi, dan artefak budaya. Design system ini dibangun dengan visi **"The Digital Vault"**—sebuah pengalaman editorial kelas atas yang memberikan kesan eksklusivitas dan presisi teknis.

Kita tidak membangun dashboard standar. Kita membangun ekosistem di mana data terasa berharga. Kita memecah kekakuan grid tradisional melalui **asimetri yang disengaja** dan **kedalaman tonal (tonal depth)**. Alih-alih kotak-kotak statis, kita menggunakan lapisan-lapisan permukaan yang seolah melayang, menciptakan hierarki visual yang membimbing mata pengguna dari metrik performa utama menuju detail inventori yang paling mikroskopis.

---

## 2. Colors: Depth Over Definition
Warna dalam sistem ini bukan sekadar dekorasi; mereka adalah indikator struktur.

### Tonal Palette & The "No-Line" Rule
**Aturan Utama:** Dilarang keras menggunakan garis pembatas (border) 1px solid untuk memisahkan bagian-bagian UI. Pemisahan harus dilakukan melalui transisi warna latar belakang atau perubahan elevasi tonal.

- **Background (`#0c141b`):** Kanvas utama yang dalam dan tenang.
- **Surface Hierarchy:** 
    - Gunakan `surface-container-low` untuk area navigasi atau sidebars.
    - Gunakan `surface-container` atau `surface-container-high` untuk kartu konten utama.
    - Pendekatan ini menciptakan efek "nested depth" yang jauh lebih premium dibanding garis hitam-putih.

### Glass & Gradient Signature
Untuk elemen floating atau filter pencarian, gunakan efek **Glassmorphism**:
- Gunakan `surface-variant` dengan opacity 60% dan `backdrop-blur: 20px`.
- **Signature CTA:** Untuk tombol utama (seperti "Tambah Kartu Baru"), gunakan gradien linear dari `primary` (`#c3f5ff`) ke `primary-container` (`#00e5ff`) untuk memberikan kesan "glow" neon yang mencerminkan pertumbuhan dan modernitas.

---

## 3. Typography: Editorial Authority
Kita menggunakan **Inter** untuk memastikan keterbacaan tingkat tinggi (high-readability) dengan sentuhan editorial.

- **Display-LG/MD (`3.5rem` - `2.75rem`):** Digunakan hanya untuk angka total penjualan atau nilai portofolio. Ini adalah "Hero Metric" Anda.
- **Headline-SM (`1.5rem`):** Digunakan untuk judul section besar seperti "Analisis Tren Pasar".
- **Title-SM (`1rem`):** Untuk label pada kartu stat, memberikan kejelasan tanpa mendominasi.
- **Body-MD (`0.875rem`):** Standar emas untuk data tabel dan deskripsi kartu.
- **Label-SM (`0.6875rem`):** Khusus untuk meta-data seperti "Nomor Seri" atau "Status Minting".

---

## 4. Elevation & Depth: The Layering Principle
Elevasi di sini tidak dicapai dengan bayangan hitam yang kasar, melainkan melalui **Ambient Shadows** dan **Tonal Layering**.

- **Stacking Surfaces:** Letakkan kartu dengan token `surface-container-highest` di atas section `surface-container-low`. Perbedaan kontras yang halus ini sudah cukup untuk memberikan sinyal hierarki tanpa kekacauan visual.
- **Ambient Shadows:** Jika elemen harus benar-benar "melayang" (misal: Modal atau Hover Card), gunakan shadow dengan blur besar (24px - 40px) dan opacity sangat rendah (4%-8%) menggunakan warna dasar `on-surface` yang di-tint.
- **Ghost Borders:** Jika aksesibilitas memerlukan kontras lebih, gunakan `outline-variant` dengan opacity maksimal 15%. Ini adalah "bayangan" dari sebuah garis, bukan garis itu sendiri.

---

## 5. Components: The Building Blocks

### Stat Cards (Metrik Performa)
- **Style:** Tanpa border. Menggunakan `surface-container`.
- **Interactive Charts:** Gunakan `primary` (`#c3f5ff`) untuk garis tren dengan efek *outer glow* (drop-shadow berwarna biru neon dengan opacity 20%).
- **Trend Badges:** Untuk kenaikan harga, gunakan `on-primary-container` di atas background transparan.

### Clean Data Tables (Inventori Kartu)
- **Aturan:** Dilarang menggunakan garis antar baris (row dividers).
- **Separation:** Gunakan *vertical white space* yang konsisten (Spacing Scale: `xl`). Saat hover, ubah background baris menjadi `surface-container-high`.
- **Status Badges:** 
    - *Rare/Mint:* Menggunakan `tertiary_fixed` (`#f9d8ff`) untuk kesan kemewahan.
    - *Sold:* Menggunakan `secondary_fixed_dim` (`#e9c400`) untuk aksen emas.

### Buttons & Inputs
- **Primary Button:** Rounded `xl` (`1.5rem`), font-weight Bold, menggunakan gradien neon.
- **Input Fields:** Gunakan `surface-container-lowest` sebagai background agar terlihat "tenggelam" ke dalam UI, menciptakan kontras terbalik dengan kartu yang "menonjol".

---

## 6. Do's and Don'ts

### Do's
- **Gunakan Whitespace:** Berikan ruang bernapas antar komponen. TCG Marketplace seringkali padat data; ruang kosong adalah kemewahan.
- **Prioritaskan Kontras Text:** Pastikan `on-surface` selalu terbaca tajam di atas `surface`.
- **Visual Consistency:** Gunakan corner radius `md` (`0.75rem`) secara konsisten untuk semua kartu konten.

### Don'ts
- **No Pure Black:** Jangan pernah menggunakan `#000000`. Ini akan merusak efek kedalaman navy/charcoal yang kita bangun.
- **No Hard Borders:** Jangan gunakan border 1px solid kecuali untuk elemen form input yang sangat krusial bagi aksesibilitas.
- **No Standard Shadows:** Hindari default drop-shadow yang "berat". Jika bayangannya terlihat "kotor", kurangi opacity-nya.

---

*Note for Designers: Ingat, Anda sedang mendesain alat bagi para kolektor serius. Buatlah dashboard ini terasa seakurat jam tangan mewah, namun secepat aplikasi trading modern.*