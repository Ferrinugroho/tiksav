# TikSave (versi GitHub Pages)

Web statis, tanpa server. Semua file ada di folder utama ini.

## Cara online-kan gratis lewat GitHub

1. Buat akun di https://github.com (kalau belum punya).
2. Klik **New repository** → nama bebas, contoh `tiksave` → pilih **Public** → **Create repository**.
3. Klik **uploading an existing file**, lalu seret SEMUA file dan folder dari folder ini
   (`index.html`, `style.css`, `script.js`, `ads.js`, dan folder `iklan` jika ada) → **Commit changes**.
4. Buka **Settings → Pages**. Pada *Build and deployment* pilih:
   - Source: **Deploy from a branch**
   - Branch: **main** dan folder **/ (root)** → **Save**
5. Tunggu 1–2 menit. Web aktif di: `https://USERNAME.github.io/tiksave/`

## Cara pasang iklan orang lain

1. Minta pengiklan: gambar banner (rasio lebar, contoh 728x200) + link tujuan + lama tayang.
2. Upload gambar ke folder `iklan/` di repository (Add file → Upload files).
3. Edit `ads.js` di GitHub (ikon pensil), tambahkan baris, contoh:
   `{ img: 'iklan/sponsor1.jpg', link: 'https://contoh.com', alt: 'Sponsor 1', until: '2026-12-31' },`
4. Commit. Iklan tayang dalam 1–2 menit dan berhenti otomatis setelah tanggal `until`.

Jangan lupa ganti alamat email di `ads.js` (bagian `contact`).
