# Website portofolio Sisca (@studywithsisca)

Website statis (HTML + CSS + JS biasa, tanpa build). Bahasa default Inggris, ada tombol EN / ID di navbar
(juga bisa lewat link `?lang=id`).

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman dan stiker SVG |
| `styles.css` | Semua tampilan (warna ada di bagian `:root` paling atas) |
| `js/content.js` | **Data Sisca**: email, WhatsApp, sosmed, angka statistik, video portofolio, brand |
| `js/i18n.js` | Semua teks UI dalam bahasa Inggris (`en`) dan Indonesia (`id`) |
| `js/main.js` | Logika: ganti bahasa, tab karya, popup video, marquee brand, animasi |
| `assets/brands/` | Logo brand (`.webp`) |
| `assets/videos/`, `assets/posters/` | Video portofolio (MP4 ringan) dan cover-nya |
| `Videos/` | Video asli (sumber, **jangan di-upload**) |
| `scripts/convert-videos.sh` | Ubah video asli jadi MP4 web + cover |

## Cara edit yang paling sering

- **Tambah / ganti video**:
  1. Taruh file video asli di folder `Videos/`.
  2. Jalankan `bash scripts/convert-videos.sh` (butuh ffmpeg). Hasilnya `assets/videos/<nama>.mp4` + cover `assets/posters/<nama>.webp`.
  3. Tambahkan entri di `works` (`js/content.js`): `video` (nama file tanpa ekstensi), `platform`, `url`, `cats`, `stats`, `title`.
     Rak: `tiktok-top`, `instagram-top`, `youtube-top`, `best-edit`, `endorsement`, `editor`. Urutan kartu = urutan di daftar.
- **Foto Sisca**: taruh file di `assets/` (misal `assets/sisca.jpg`, rasio 4:5) lalu isi `photo: "assets/sisca.jpg"`.
- **Brand**: bagian `brandGroups`. Tanpa `logo`, nama brand tampil sebagai stiker teks.
- **Angka statistik**: bagian `stats`, plus tanggal di `statsCheckedAt`.
- **Teks**: `js/i18n.js`, ubah di `en` dan `id` sekaligus.

## Jalankan di komputer

```powershell
python -m http.server 5173
```

Lalu buka http://localhost:5173. (Buka `index.html` langsung juga bisa, tapi lewat server lebih mirip versi online.)

## Online-kan

Folder ini (tanpa `Videos/` dan `IMG_0184.JPEG`) bisa langsung di-upload ke Cloudflare Pages, Netlify (drag & drop), Vercel, atau GitHub Pages.
Tidak ada proses build.

## Gambar preview link

`assets/og.jpg` (1200×630) muncul saat link dibagikan. Sumbernya `scripts/og.html`. Untuk render ulang (dengan server lokal jalan):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot="$PWD\og.png" http://localhost:5173/scripts/og.html
```

Lalu simpan `og.png` sebagai `assets/og.jpg`. WhatsApp menyimpan preview lama beberapa waktu; tambahkan `?v=2` di akhir link untuk memaksa preview baru.
