# TODO

## Opsional
- [ ] **Logo brand Video editor**: semua brand selain OpenArt masih tampil sebagai teks. Kirim logonya kalau mau
      (logo yang sudah ada teksnya → `logo`, ikon saja → `icon`, file di `assets/brands/`).
- [ ] **Stats best-editing-4**: video baru diupload 29 Nov 2026, jadi kartu belum menampilkan angka.
      Isi `stats` di `js/content.js` setelah views-nya naik.
- [ ] **Tanggal kerja VolU**: sekarang hanya "3 months".
- [ ] **Background foto hero** belum dihapus (pakai latar studio asli).
- [ ] **Link kedua** `studywithsisca.vercel.app` masih aktif (situs yang sama). Hapus di Vercel → Settings → Domains kalau tidak perlu.

## Rutin
- Angka statistik dan video per Nov 2026 (`dataUpdated` di `js/content.js`). Perbarui sesekali.
- Gambar preview link: `assets/og.jpg`, dibuat dari `scripts/og.html`. Kalau angka followers berubah, ubah di `og.html` lalu render ulang
  (lihat README).

## Online
- Live: https://sansiscaelisa.vercel.app (Vercel, proyek `sansiscaelisa`, akun codingansisca).
- Kode: https://github.com/codingansisca/sisca-portfolio. Setiap push ke `main` otomatis online.
- Jangan commit `Videos/` dan `IMG_0184.JPEG` (sudah di `.gitignore`).
