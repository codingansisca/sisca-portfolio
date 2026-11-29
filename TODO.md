# TODO

## Menunggu dari Sisca
- [ ] **Link "best-editing-4"** (AI gratis ini cari celah keamanan): setelah diupload, isi `platform`, `url`, dan `stats` di `js/content.js`.
- [ ] **Views Instagram**: Instagram cuma kasih likes & komen tanpa login. Ambil views 4 reels dari Insights lalu isi `views` di `stats`.
- [ ] **Logo brand** yang masih tampil sebagai teks: Dola, Axioo, TikTokio, dan semua brand "Videos I've edited for" kecuali OpenArt.
      Taruh file di `assets/brands/` (PNG/WebP/SVG, latar transparan) lalu isi `logo`.
- [ ] **Brand tanpa video**: Polymarket dan Fomo masih ada di marquee "Videos I've edited for" tapi belum ada videonya. Cari videonya, atau hapus dari `brandGroups`.
- [ ] **Picsart** di "Brand partnerships" (UGC) belum terkonfirmasi dari konten Sisca. Hapus kalau tidak benar.
- [ ] **Cek brand endorse-5**: dari hashtag `#tiktokio` aku tulis brand-nya "TikTokio". Benarkan kalau namanya beda.

## Sebelum online
- [ ] Jangan ikut upload folder `Videos/` (video asli, 1.3 GB) dan `IMG_0184.JPEG`. Yang dipakai website hanya `assets/`.
- [ ] Gambar OG (preview saat link dibagikan) dan domain.

## Catatan data
- Angka statistik dan video dibaca 29 Nov 2026 (TikTok & YouTube dari halaman publik, Instagram dari embed publik).
  Ubah `dataUpdated` di `js/content.js` setiap kali angkanya diperbarui.
- Durasi VolU "3 months" tanpa tanggal. Tambahkan bulan/tahun kalau mau.
