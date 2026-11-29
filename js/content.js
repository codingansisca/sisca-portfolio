/*
 * ✿ All of Sisca's content lives in this file. ✿
 * Edit text, links, numbers and videos here; the page builds itself from it.
 * Every bilingual text is { en: "...", id: "..." }.
 */
window.SITE = {
  name: "Sisca",
  handle: "@studywithsisca",
  email: "sansisca2006@gmail.com",
  // wa.me needs digits only: country code + number, no "+", spaces or dashes.
  whatsapp: "62895406900201",
  whatsappDisplay: "+62 895-4069-00201",
  // Put a photo in assets/ (e.g. assets/sisca.jpg, 4:5) and set its path here. Empty shows the cute placeholder.
  photo: "assets/sisca.webp",

  socials: [
    { key: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@studywithsisca" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/studywithsisca" },
    { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@studywithsisca" },
    { key: "linktree", label: "Linktree", url: "https://linktr.ee/studywithsisca" },
  ],

  /* When the numbers below (followers and video stats) were last read. Shown next to the section titles. */
  dataUpdated: { en: "Nov 2026", id: "Nov 2026" },

  stats: [
    { platform: "tiktok", value: 37, suffix: "K", decimals: 0, label: { en: "TikTok followers", id: "Followers TikTok" }, color: "pink" },
    { platform: "instagram", value: 9.4, suffix: "K", decimals: 1, label: { en: "Instagram followers", id: "Followers Instagram" }, color: "lav" },
    { platform: "youtube", value: 2.1, suffix: "K", decimals: 1, label: { en: "YouTube subscribers", id: "Subscriber YouTube" }, color: "butter" },
  ],

  /*
   * Portfolio videos.
   *   video:    file name (without extension) in assets/videos/ (MP4) and assets/posters/ (WebP cover).
   *             Run the convert script in README.md to make both from a new source file.
   *   platform: "tiktok" | "instagram" | "youtube" (optional; shows the platform icon)
   *   url:      link to the original post (optional; adds an "Open on ..." button in the player)
   *   cats:     shelves it appears on: "tiktok-top" | "instagram-top" | "youtube-top" | "best-edit" | "endorsement" | "editor"
   *             Cards keep the order they have in this list.
   *   stats:    plain numbers: views, likes, comments, shares, saves (all optional)
   */
  works: [
    // ---------- TikTok ----------
    {
      video: "tiktok-1", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7706521424499887378",
      cats: ["tiktok-top", "endorsement"], brand: "Dola", kind: "endorsement",
      stats: { views: 11700000, likes: 31500, comments: 182, shares: 2731, saves: 2882 },
      title: { en: "15 minutes of coding, one bug, and finally the fix", id: "15 menit coding, sempat ketemu bug, akhirnya ketemu solusinya" },
    },
    {
      video: "tiktok-2", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7670054906010619143",
      cats: ["tiktok-top", "endorsement", "best-edit"], brand: "Dola", kind: "endorsement",
      stats: { views: 2400000, likes: 12500, comments: 23, shares: 662, saves: 629 },
      title: { en: "Making content without the café, using Dola's SeeDance 2.5", id: "Ngonten tanpa ribet ke cafe, pakai SeeDance 2.5 dari Dola" },
    },
    {
      video: "tiktok-3", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7535740578294779192",
      cats: ["tiktok-top"], brand: "Blackbox AI", kind: "ugc",
      stats: { views: 2000000, likes: 54500, comments: 925, shares: 14200, saves: 16459 },
      title: { en: "Even HR was amazed by what I built", id: "HRD pun terheran dengan apa yang ku buat" },
    },
    {
      video: "tiktok-4", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7606197587074501895",
      cats: ["tiktok-top"],
      stats: { views: 1800000, likes: 8047, comments: 104, shares: 181, saves: 860 },
      title: { en: "How IT students build a website in 5 minutes", id: "Rahasia anak IT bikin website 5 menit" },
    },

    // ---------- Instagram (views from Sisca's Insights; likes and comments from the public post) ----------
    {
      video: "instagram-1", platform: "instagram", url: "https://www.instagram.com/reel/Ddgy2PYT7Yt/",
      cats: ["instagram-top"], stats: { views: 482000, likes: 20581, comments: 8125 },
      title: { en: "Kids + YouTube Shorts = easy money?", id: "Bocil + YT Short, cuan sih" },
    },
    {
      video: "instagram-2", platform: "instagram", url: "https://www.instagram.com/reel/DZtt7YKzzTI/",
      cats: ["instagram-top"], stats: { views: 206000, likes: 8973, comments: 2695 },
      title: { en: "You might not need to pay for Claude after this", id: "Udah ga perlu bayar Claude lagi setelah tau ini" },
    },
    {
      video: "instagram-3", platform: "instagram", url: "https://www.instagram.com/reel/DbyXyq0Tg_-/",
      cats: ["instagram-top"], stats: { views: 112000, likes: 2827, comments: 748 },
      title: { en: "Claude can now fix your CV so HR won't say no", id: "Claude sekarang bisa benerin CV lo biar ga ditolak HRD" },
    },
    {
      video: "instagram-4", platform: "instagram", url: "https://www.instagram.com/reel/DbvGh_RzIs2/",
      cats: ["instagram-top"], stats: { views: 102000, likes: 1584, comments: 382 },
      title: { en: "Did Claude just replace Power BI and Tableau?", id: "Claude baru aja ngilangin kebutuhan Power BI dan Tableau?!" },
    },

    // ---------- YouTube Shorts ----------
    {
      video: "youtube-1", platform: "youtube", url: "https://www.youtube.com/shorts/d8yh0W2O6To",
      cats: ["youtube-top"], stats: { views: 29944, likes: 83, comments: 4 },
      title: { en: "POV: using AI in a job interview and almost getting caught", id: "POV: interview pakai AI, hampir ketahuan HRD" },
    },
    {
      video: "youtube-2", platform: "youtube", url: "https://www.youtube.com/shorts/KE1oSingyB8",
      cats: ["youtube-top"], stats: { views: 21407, likes: 5149, comments: 19 },
      title: { en: "Five secret Claude codes", id: "Lima kode rahasia Claude" },
    },
    {
      video: "youtube-3", platform: "youtube", url: "https://www.youtube.com/shorts/FllVBKy4GAs",
      cats: ["youtube-top"], stats: { views: 19871, likes: 1653, comments: 81 },
      title: { en: "A 10M/month side income, step by step", id: "Penghasilan sampingan 10 juta/bulan, gini step-by-step-nya" },
    },
    {
      video: "youtube-4", platform: "youtube", url: "https://www.youtube.com/shorts/Y05wBuwEy4g",
      cats: ["youtube-top"], stats: { views: 16521, likes: 376, comments: 8 },
      title: { en: "Learning Claude from zero: the roadmap", id: "Belajar Claude dari nol, ini roadmapnya" },
    },

    // ---------- Endorsements & best edits ----------
    {
      video: "endorse-3", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7662563699269422343",
      cats: ["endorsement", "best-edit"], brand: "Belajarlagi", kind: "endorsement",
      stats: { views: 1615, likes: 76, comments: 2, shares: 144, saves: 43 },
      title: { en: "7 Claude features + Mini Bootcamp Claude by Belajarlagi", id: "7 fitur Claude + Mini Bootcamp Claude by Belajarlagi" },
    },
    {
      video: "endorse-4", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7681123851429809426",
      cats: ["endorsement"], brand: "Axioo", kind: "endorsement",
      stats: { views: 1494, likes: 33, comments: 1, shares: 111, saves: 10 },
      title: { en: "Testing the Axioo Hype AI 5 on 4 everyday AI tasks", id: "Nyobain Axioo Hype AI 5 buat 4 use case AI" },
    },
    {
      video: "endorse-5", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7645808222783180053",
      cats: ["endorsement", "best-edit"], brand: "TikTokio", kind: "endorsement",
      stats: { views: 4770, likes: 102, comments: 17, shares: 327, saves: 30 },
      title: { en: "Download TikTok videos in HD, no watermark", id: "Cara download video TikTok tanpa watermark, kualitas HD" },
    },
    {
      // Posted 29 Nov 2026: stats left out until the numbers settle.
      video: "best-editing-4", platform: "tiktok", url: "https://www.tiktok.com/@studywithsisca/video/7713573182287924498",
      cats: ["best-edit"],
      title: { en: "This free AI hunts for security holes", id: "AI gratis ini cari celah keamanan" },
    },

    // ---------- Video editor: client work ----------
    { video: "teamily", cats: ["editor"], brand: "Teamily", kind: "editor" },
    { video: "openart", cats: ["editor"], brand: "OpenArt", kind: "editor" },
    { video: "makon", cats: ["editor"], brand: "Makon", kind: "editor" },
    { video: "manus-ai", cats: ["editor"], brand: "Manus AI", kind: "editor" },
    { video: "areum", cats: ["editor"], brand: "Areum", kind: "editor" },
    { video: "etoro", cats: ["editor"], brand: "eToro", kind: "editor" },
    { video: "higgsfield", cats: ["editor"], brand: "Higgsfield", kind: "editor" },
    { video: "krea-ai", cats: ["editor"], brand: "Krea AI", kind: "editor" },
    { video: "regen", cats: ["editor"], brand: "ReGen", kind: "editor" },
    { video: "rhode", cats: ["editor"], brand: "Rhode", kind: "editor" },
    { video: "roast", cats: ["editor"], brand: "Roast", kind: "editor" },
    { video: "tomo-ai", cats: ["editor"], brand: "Tomo AI", kind: "editor" },
    { video: "x1", cats: ["editor"], brand: "x1", kind: "editor" },
    { video: "taim", cats: ["editor"], brand: "Taim", kind: "editor" },
    { video: "wispr-flow", cats: ["editor"], brand: "Wispr Flow", kind: "editor" },
    { video: "writebros-ai", cats: ["editor"], brand: "WriteBros.ai", kind: "editor" },
    { video: "invo", cats: ["editor"], brand: "Invo", kind: "editor" },
    { video: "amboras", cats: ["editor"], brand: "Amboras", kind: "editor" },
    { video: "candle", cats: ["editor"], brand: "Candle", kind: "editor" },
    { video: "cupie", cats: ["editor"], brand: "Cupie", kind: "editor" },
    { video: "essos", cats: ["editor"], brand: "Essos", kind: "editor" },
  ],

  /*
   * Brands, files in assets/brands/:
   *   logo: a full logo that already contains the brand name (shown alone)
   *   icon: a symbol only (shown next to the brand name as text)
   *   neither: the name shows as a text sticker
   */
  brandGroups: [
    {
      title: { en: "Brand partnerships", id: "Kerja sama brand" },
      brands: [
        { name: "Blackbox AI", logo: "assets/brands/blackbox-ai.webp", tag: "UGC" },
        { name: "Dola", icon: "assets/brands/dola-icon.webp", tag: "Endorsement" },
        { name: "Axioo", icon: "assets/brands/axioo-icon.webp", tag: "Endorsement" },
        { name: "Belajarlagi", logo: "assets/brands/belajarlagi.webp", tag: "Endorsement" },
        { name: "TikTokio", logo: "assets/brands/tiktokio.webp", tag: "Endorsement" },
      ],
    },
    {
      title: { en: "Videos I've edited for", id: "Video yang aku edit untuk" },
      brands: [
        { name: "Teamily", icon: "assets/brands/teamily-icon.webp" },
        { name: "OpenArt", logo: "assets/brands/openart.webp" },
        { name: "Makon", icon: "assets/brands/makon-icon.svg" },
        { name: "Manus AI", icon: "assets/brands/manus-ai-icon.webp" },
        { name: "Areum", icon: "assets/brands/areum-icon.webp" },
        { name: "eToro", icon: "assets/brands/etoro-icon.webp" },
        { name: "Higgsfield", icon: "assets/brands/higgsfield-icon.webp" },
        { name: "Krea AI", icon: "assets/brands/krea-ai-icon.webp" },
        { name: "ReGen", icon: "assets/brands/regen-icon.webp" },
        { name: "Rhode", icon: "assets/brands/rhode-icon.webp" },
        { name: "Roast", icon: "assets/brands/roast-icon.webp" },
        { name: "Tomo AI", icon: "assets/brands/tomo-ai-icon.webp" },
        { name: "x1", icon: "assets/brands/x1-icon.webp" },
        { name: "Taim", icon: "assets/brands/taim-icon.webp" },
        { name: "Wispr Flow", icon: "assets/brands/wispr-flow-icon.webp" },
        { name: "WriteBros.ai", icon: "assets/brands/writebros-ai-icon.webp" },
        { name: "Invo", icon: "assets/brands/invo-icon.webp" },
        { name: "Amboras", icon: "assets/brands/amboras-icon.webp" },
        { name: "Candle", icon: "assets/brands/candle-icon.webp" },
        { name: "Cupie", icon: "assets/brands/cupie-icon.webp" },
        { name: "Essos", icon: "assets/brands/essos-icon.webp" },
      ],
    },
  ],
};
