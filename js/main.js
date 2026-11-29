(() => {
  "use strict";
  const S = window.SITE;
  const DICT = window.I18N;
  const CATS = ["tiktok-top", "instagram-top", "youtube-top", "best-edit", "endorsement", "editor"];
  const PALETTE = ["var(--pink-soft)", "var(--lav-soft)", "var(--butter-soft)", "var(--mint-soft)"];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };

  /* ---------- language ---------- */
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = ["en", "id"].includes(urlLang) ? urlLang : (store.get("sisca-lang") || "en");
  if (!DICT[lang]) lang = "en";
  const t = (key) => (DICT[lang] && DICT[lang][key]) ?? DICT.en[key] ?? key;
  const loc = (obj) => (obj && typeof obj === "object" ? obj[lang] ?? obj.en : obj ?? "");

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $('meta[name="description"]').setAttribute("content", t("meta.desc"));
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const waHref = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t("contact.waText"))}`;
    $$(".js-wa").forEach((a) => { a.href = waHref; });
    renderTabs();
    renderWorks();
    renderStats();
    renderBrands();
    renderRibbon();
    updateMarqueeLabel();
  }

  $$(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      store.set("sisca-lang", lang);
      const url = new URL(location.href);
      if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      applyLang();
    })
  );

  /* ---------- static bits ---------- */
  const icon = (id, cls = "ico") => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function renderSocials() {
    const html = S.socials
      .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${icon(s.key)}<span>${esc(s.label)}</span></a></li>`)
      .join("");
    $("#heroSocials").innerHTML = html;
    $("#contactSocials").innerHTML = html;
  }

  function setupContact() {
    $$(".js-mail").forEach((a) => { a.href = `mailto:${S.email}`; });
    $("#emailText").textContent = S.email;
    $("#copyEmail").addEventListener("click", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(S.email); ok = true; } catch {
        const ta = Object.assign(document.createElement("textarea"), { value: S.email });
        document.body.append(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        ta.remove();
      }
      if (!ok) { location.href = `mailto:${S.email}`; return; }
      const label = $("#copyLabel");
      label.textContent = t("contact.copied");
      burst($("#copyEmail"));
      clearTimeout(label._t);
      label._t = setTimeout(() => { label.textContent = t("contact.copy"); }, 1800);
    });
    $("#year").textContent = new Date().getFullYear();
  }

  function setupPhoto() {
    if (!S.photo) return;
    const img = new Image();
    img.alt = "Sisca";
    img.src = S.photo;
    img.onload = () => { const box = $("#photo"); box.innerHTML = ""; box.append(img); };
  }

  /* ---------- ribbon ---------- */
  function renderRibbon() {
    const words = [1, 2, 3, 4, 5].map((n) => t(`marquee.${n}`));
    const stickers = ["sparkle", "heart", "star", "flower", "sparkle"];
    const set = words.map((w, i) => `<span class="ribbon__item">${esc(w)}<svg><use href="#i-${stickers[i]}"/></svg></span>`).join("");
    $("#ribbon").innerHTML = set + set + set + set;
  }

  /* ---------- works ---------- */
  let activeCat = CATS[0];
  let showAll = false;
  const PAGE = 8; // cards shown before "Show all" on long shelves
  const PLATFORM_NAME = { tiktok: "TikTok", youtube: "YouTube", instagram: "Instagram" };
  const PROFILE = Object.fromEntries(S.socials.map((s) => [s.key, s.url]));
  const STAT_ICONS = { views: "eye", likes: "heart-line", comments: "comment", shares: "share", saves: "bookmark" };
  const isTop = (cat) => cat.endsWith("-top");
  const worksFor = (cat) => S.works.filter((w) => (w.cats || []).includes(cat));
  const videoSrc = (w) => `assets/videos/${w.video}.mp4`;
  const posterSrc = (w) => `assets/posters/${w.video}.webp`;
  const compact = (n) => new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

  function renderTabs() {
    const box = $("#workTabs");
    box.innerHTML = CATS.map((c) => {
      const n = worksFor(c).length;
      const platform = isTop(c) ? c.replace("-top", "") : "";
      return `<button class="tab" role="tab" type="button" data-cat="${c}" aria-selected="${c === activeCat}">
        ${platform ? icon(platform, "ico tab__ico") : ""}${esc(t(`work.tab.${c}`))}${n ? `<span class="tab__count">${n}</span>` : ""}</button>`;
    }).join("");
    $$(".tab", box).forEach((b) => b.addEventListener("click", () => {
      if (activeCat === b.dataset.cat) return;
      activeCat = b.dataset.cat;
      showAll = false;
      $$(".tab", box).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      renderWorks();
    }));
  }

  function statLine(w) {
    const st = w.stats || {};
    const keys = ["likes", "comments", "shares", "saves"].filter((k) => st[k] != null);
    if (!keys.length) return "";
    return `<ul class="card__stats">${keys.map((k) => `<li title="${esc(t(`s.${k}`))}">${icon(STAT_ICONS[k], "")}<span>${compact(st[k])}</span><span class="sr"> ${esc(t(`s.${k}`))}</span></li>`).join("")}</ul>`;
  }

  function renderWorks() {
    $("#workDesc").textContent = t(`work.desc.${activeCat}`);
    const all = worksFor(activeCat);
    const list = showAll ? all : all.slice(0, PAGE);
    const grid = $("#works");
    grid.innerHTML = list.map((w, i) => {
      const color = PALETTE[i % PALETTE.length];
      const title = loc(w.title);
      const st = w.stats || {};
      const rank = isTop(activeCat) ? `<span class="card__rank ${i === 0 ? "card__rank--1" : ""}">#${i + 1}</span>` : "";
      const views = st.views != null ? `<span class="card__views">${icon("eye", "")}${esc(compact(st.views))} <small>${esc(t("s.views"))}</small></span>` : "";
      const plat = w.platform ? `<span class="card__plat" title="${PLATFORM_NAME[w.platform]}">${icon(w.platform, "")}</span>` : "";
      const badges = [
        w.kind ? `<span class="badge badge--${w.kind}">${esc(t(`kind.${w.kind}`))}</span>` : "",
        w.brand ? `<span class="badge badge--brand">${esc(w.brand)}</span>` : "",
      ].join("");
      const label = title || w.brand || PLATFORM_NAME[w.platform] || "video";
      return `<button class="card" type="button" style="--i:${i}" data-idx="${S.works.indexOf(w)}" aria-label="${esc(t("work.play"))}: ${esc(label)}">
        <div class="card__media" style="--c:${color}">
          <img class="card__img" src="${esc(posterSrc(w))}" alt="" loading="lazy" decoding="async" />
          ${rank}${plat}
          <span class="card__play" aria-hidden="true">${icon("play", "")}</span>
          ${views}
        </div>
        <div class="card__body">
          <div class="card__badges">${badges}</div>
          ${title ? `<p class="card__title">${esc(title)}</p>` : ""}
          ${statLine(w)}
        </div>
      </button>`;
    }).join("");
    $$("button.card", grid).forEach((c) => {
      const w = S.works[+c.dataset.idx];
      c.addEventListener("click", () => openVideo(w));
      if (hoverPreview) {
        c.addEventListener("mouseenter", () => startPreview(c, w));
        c.addEventListener("mouseleave", () => stopPreview(c));
      }
    });

    const more = $("#workMore");
    more.hidden = all.length <= PAGE;
    more.textContent = showAll ? t("work.less") : t("work.more").replace("{n}", all.length);
    const platform = isTop(activeCat) ? activeCat.replace("-top", "") : "";
    const allLink = $("#workAll");
    allLink.hidden = !platform;
    if (platform) {
      allLink.href = PROFILE[platform];
      allLink.innerHTML = `${icon(platform)}<span>${esc(t("work.all").replace("{p}", PLATFORM_NAME[platform]))}</span>`;
    }
  }
  $("#workMore").addEventListener("click", () => {
    showAll = !showAll;
    renderWorks();
    if (!showAll) $("#workTabs").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  /* Desktop only: hovering a card plays a silent preview of its video. */
  const hoverPreview = !reduceMotion && matchMedia("(hover: hover) and (pointer: fine)").matches;
  function startPreview(card, w) {
    const media = $(".card__media", card);
    if ($("video", media)) return;
    const v = document.createElement("video");
    Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto", src: videoSrc(w) });
    v.className = "card__video";
    v.setAttribute("aria-hidden", "true");
    v.addEventListener("playing", () => media.classList.add("is-playing"), { once: true });
    media.querySelector(".card__img").after(v);
    v.play().catch(() => {});
  }
  function stopPreview(card) {
    const media = $(".card__media", card);
    const v = $("video", media);
    media.classList.remove("is-playing");
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); v.remove(); }
  }

  /* ---------- video modal ---------- */
  const modal = $("#modal");
  function openVideo(w) {
    const link = $("#modalLink");
    link.hidden = !w.url;
    if (w.url) {
      link.href = w.url;
      link.innerHTML = `${icon(w.platform || "tiktok")}<span>${esc(t("work.open").replace("{p}", PLATFORM_NAME[w.platform] || "TikTok"))}</span>`;
    }
    const frame = $("#modalFrame");
    frame.innerHTML = `<video src="${esc(videoSrc(w))}" poster="${esc(posterSrc(w))}" controls autoplay playsinline preload="auto"></video>`;
    if (typeof modal.showModal === "function") modal.showModal(); else window.open(videoSrc(w), "_blank", "noopener");
    $("video", frame).play().catch(() => {});
  }
  const closeVideo = () => { modal.close(); };
  modal.addEventListener("close", () => {
    const v = $("#modalFrame video");
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    $("#modalFrame").innerHTML = "";
  });
  $("#modalClose").addEventListener("click", closeVideo);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeVideo(); });

  /* ---------- stats ---------- */
  const fmt = (n, d) => n.toLocaleString(lang === "id" ? "id-ID" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  function renderStats() {
    const rot = ["-2deg", "1.5deg", "-1deg", "2deg"];
    $("#stats").innerHTML = S.stats.map((s, i) => `
      <a class="stat reveal in" href="${esc(PROFILE[s.platform] || "#")}" target="_blank" rel="noopener" style="--c: var(--${s.color}-soft, var(--${s.color})); --r:${rot[i % 4]}">
        <span class="stat__ico">${icon(s.platform, "")}</span>
        <div class="stat__num" data-to="${s.value}" data-dec="${s.decimals || 0}" data-suf="${esc(s.suffix || "")}">${fmt(s.value, s.decimals || 0)}${esc(s.suffix || "")}</div>
        <p class="stat__label">${esc(loc(s.label))}</p>
      </a>`).join("");
    $$(".js-updated").forEach((el) => { el.textContent = t("work.updated").replace("{d}", loc(S.dataUpdated)); });
    if (!reduceMotion) countObserver.observe($("#stats"));
  }
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countObserver.unobserve(e.target);
      $$(".stat__num", e.target).forEach((el) => {
        const to = +el.dataset.to, dec = +el.dataset.dec, suf = el.dataset.suf, start = performance.now(), dur = 1400;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(to * eased, dec) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.4 });

  /* ---------- brands ---------- */
  function renderBrands() {
    $("#brandRows").innerHTML = S.brandGroups.map((g, gi) => {
      const minItems = 10;
      const copies = Math.max(1, Math.ceil(minItems / g.brands.length));
      const items = Array.from({ length: copies }, () => g.brands).flat();
      const rot = ["-2deg", "1.5deg", "-1deg", "2deg", "0deg"];
      const set = (hidden) => `<ul class="marquee__set" ${hidden ? 'aria-hidden="true"' : ""}>${items.map((b, i) => `
        <li class="brand" style="--r:${rot[i % rot.length]}" ${!hidden && i >= g.brands.length ? 'aria-hidden="true"' : ""}>
          ${b.logo ? `<img src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy" />`
            : `${b.icon ? `<img class="brand__icon" src="${esc(b.icon)}" alt="" loading="lazy" />` : ""}<span class="brand__name">${esc(b.name)}</span>`}
          ${b.tag ? `<span class="brand__tag ${b.tag === "UGC" ? "brand__tag--ugc" : ""}">${esc(b.tag)}</span>` : ""}
        </li>`).join("")}</ul>`;
      return `<div class="brandrow reveal in">
        <div class="wrap"><p class="brandrow__head">${esc(loc(g.title))} <span class="count">${g.brands.length}</span></p></div>
        <div class="marquee"><div class="marquee__track ${gi % 2 ? "marquee__track--rev" : ""}" style="--dur:${items.length * 4.2}s">${set(false)}${set(true)}</div></div>
      </div>`;
    }).join("");
  }
  let paused = false;
  function updateMarqueeLabel() {
    const btn = $("#marqueeToggle");
    btn.setAttribute("aria-pressed", String(paused));
    $("span", btn).textContent = t(paused ? "brands.play" : "brands.pause");
  }
  $("#marqueeToggle").addEventListener("click", () => {
    paused = !paused;
    document.body.classList.toggle("paused", paused);
    updateMarqueeLabel();
  });

  /* ---------- nav ---------- */
  const burger = $(".burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", "false"); links.classList.remove("open"); }));

  /* ---------- reveal ---------- */
  function setupReveal() {
    const els = $$(".reveal:not(.in)");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--d", `${i * 90}ms`);
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- cute cursor trail + burst ---------- */
  const TRAIL = ["heart", "sparkle", "star"];
  const TRAIL_COLORS = ["#FF8FB8", "#FFD96B", "#C7B6FF", "#93E2C1"];
  function spawn(x, y, size = 16) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("class", "trail");
    el.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;color:${TRAIL_COLORS[(Math.random() * 4) | 0]}`;
    el.innerHTML = `<use href="#i-${TRAIL[(Math.random() * 3) | 0]}"/>`;
    document.body.append(el);
    setTimeout(() => el.remove(), 950);
  }
  function burst(target) {
    if (reduceMotion) return;
    const r = target.getBoundingClientRect();
    for (let i = 0; i < 10; i++) spawn(r.left + Math.random() * r.width, r.top + Math.random() * r.height, 14 + Math.random() * 12);
  }
  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    let last = 0;
    addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      spawn(e.clientX, e.clientY, 12 + Math.random() * 8);
    }, { passive: true });
  }
  $$(".btn--pink, .btn--mint").forEach((b) => b.addEventListener("click", () => burst(b)));

  /* ---------- go ---------- */
  renderSocials();
  setupContact();
  setupPhoto();
  applyLang();
  setupReveal();
})();
