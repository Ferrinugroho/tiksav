// ============================================================
//  PENGATURAN IKLAN & KONTAK — edit file ini saja untuk ganti iklan
// ============================================================
const SITE_ADS = {
  // Kontak untuk tombol "Pasang Iklan" (hanya email)
  contact: {
    email: 'akaneforever0@gmail.com', // GANTI dengan email kamu
    subject: 'Pasang iklan di TikSave',
    body: 'Halo, saya mau pasang iklan di TikSave. Mohon info harga dan slot yang tersedia.',
  },

  // Banner sponsor. Tiap iklan:
  //   img   = alamat gambar banner (taruh file di folder "iklan/" lalu tulis 'iklan/nama.jpg')
  //   link  = tujuan saat banner diklik
  //   alt   = deskripsi singkat
  //   until = tanggal berakhir 'YYYY-MM-DD' (setelah itu otomatis tidak tampil)
  // Kalau array kosong / semua sudah berakhir, tampil tulisan "Pasang iklan di sini".
  banners: {
    top: [
      // { img: 'iklan/sponsor1.jpg', link: 'https://contoh.com', alt: 'Sponsor 1', until: '2026-12-31' },
    ],
    bottom: [
      // { img: 'iklan/sponsor2.jpg', link: 'https://contoh.com', alt: 'Sponsor 2', until: '2026-12-31' },
    ],
    // Muncul di modal sebelum download UHD (15 detik)
    modal: [
      // { img: 'iklan/sponsor3.jpg', link: 'https://contoh.com', alt: 'Sponsor 3', until: '2026-12-31' },
    ],
  },

  // Kode iklan dari jaringan iklan (Adsterra / Monetag / dll) untuk modal UHD.
  // Tempel kode HTML/script-nya di dalam tanda kutip balik ` `. Kosongkan jika tidak dipakai.
  modalNetworkCode: ``,

  // Video YouTube (termasuk Shorts) yang diputar sebagai "iklan" di modal UHD.
  // Isi dengan link lengkap, contoh: 'https://www.youtube.com/shorts/AbCdEfGhIjK'
  // Prioritas tampil: kode jaringan iklan > video YouTube > banner > tulisan "Pasang iklan".
  modalYoutube: 'https://youtube.com/shorts/A05UGVdoruQ?si=Z9skbwms1YiwqjyQ',
};
