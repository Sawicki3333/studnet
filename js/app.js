// Studnet: aplikacja (design v3 wg ekranów designera)
(async function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const root = $("root");

  /* =================== pamięć lokalna i motyw =================== */
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const lsJson = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const applyTheme = t => { if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
  const effectiveTheme = () => document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  /* =================== ikony =================== */
  const I = {
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 2 1.2 3 2.5 3.5-.8-2.8-.5-5.8 0-8.5z"/>',
    sortic: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.3 5 4.5"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    spotify: '<circle cx="12" cy="12" r="9"/><path d="M7.5 9.5c3-1 6.5-.7 9 .8M8 12.6c2.4-.7 5.1-.4 7.2.8M8.6 15.4c1.8-.5 3.7-.3 5.3.6"/>',
    crown: '<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z"/><path d="M5 21h14"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 13.6c2.9 0 5 1.9 5 4.9"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11.5V4a1.5 1.5 0 0 1 3 0v8"/><path d="M14 11.5V5.5a1.5 1.5 0 0 1 3 0V13"/><path d="M17 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.5a6.5 6.5 0 0 1-5.2-2.6L3.6 14.8a1.6 1.6 0 0 1 2.4-2.1L8 14.5"/>',
    sparkle: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    poll: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    mask: '<path d="M3 9c3-2 15-2 18 0 0 5-3 8-5 8-1.5 0-2.5-2-4-2s-2.5 2-4 2c-2 0-5-3-5-8z"/><circle cx="8.5" cy="11" r="1.3"/><circle cx="15.5" cy="11" r="1.3"/>',
    repost: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    thumb: '<path d="M7 10v12"/><path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    chart: '<path d="M4 20V14M10 20V8M16 20v-9M22 20V4"/>',
    dots: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    chevd: '<path d="M6 9l6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M9 3h6l-1 6 4 4H6l4-4z"/><path d="M12 13v8"/>',
    map: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    quote: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 9h6M9 12h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    send: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    book: '<path d="M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    mute: '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    at: '<circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    mega: '<path d="M3 11v2a2 2 0 0 0 2 2h1l4 4V5L6 9H5a2 2 0 0 0-2 2z"/><path d="M14 8a5 5 0 0 1 0 8M17 5a9 9 0 0 1 0 14"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5M12 17v.5"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    vdots: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
    reply: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v5"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5v.01M15 9.5v.01"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    volx: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>'
  };
  const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  function logo(cls = "") { return `<span class="logo ${cls}">Studnet<b>.</b><svg viewBox="0 0 40 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13C10 3 30 3 35 13"/><path d="M35 13l1.2-5.6M35 13l-5.6-1.4M5 13L3.8 7.4M5 13l5.6-1.4"/></svg></span>`; }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  /* =================== start =================== */
  await DB.ready;
  if (!DB.user) {
    // v24 (koncept 38): link do posta bez konta – sam post i najpopularniejszy komentarz, reszta po zalogowaniu
    // v24.2: krótki link /p/KOD → ID posta
    const sm = location.pathname.match(/^\/p\/([A-Za-z0-9]{4,12})\/?$/);
    if (sm && DB.sb) { let id = null; try { const r = await DB.sb.rpc("post_by_short", { p_code: sm[1] }); id = r.data || null; } catch (e) {}
      history.replaceState(null, "", "/app/post/" + (id || "00000000-0000-0000-0000-000000000000")); }
    const gm = location.pathname.match(/^\/app\/post\/([0-9a-f-]{36})\/?$/i);
    if (gm && window.StudnetGuest && DB.sb) { window.StudnetGuest(gm[1]); return; }
    location.replace("/"); return;
  }
  if (!DB.member) {
    root.innerHTML = `<main class="login"><div class="login-in">${logo("big")}<h1 style="font-size:2.2rem">Brak dostępu</h1>
      <p class="lead">Konto <b>${esc(DB.user.email)}</b> nie ma dostępu do Studnetu albo zostało zablokowane przez administrację. Jeśli to pomyłka, napisz do nas.</p>
      <button class="btn primary lg" id="out">Wyloguj</button></div></main>`;
    $("out").onclick = async () => { await DB.signOut(); location.replace("/"); };
    return;
  }
  const ME = DB.user.id;
  // v24.2: krótki link /p/KOD (zalogowany) → /app/post/ID
  { const sm = location.pathname.match(/^\/p\/([A-Za-z0-9]{4,12})\/?$/);
    if (sm) { let id = null; try { id = await DB.rpc("post_by_short", { p_code: sm[1] }); if (id && typeof id === "object") id = id.data; } catch (e) {}
      history.replaceState(null, "", id ? "/app/post/" + id : "/app"); } }
  // v24: po zalogowaniu z linku do posta – wracamy do tego posta
  { let nx = null; try { nx = localStorage.getItem("studnet.next"); localStorage.removeItem("studnet.next"); } catch (e) {}
    if (nx && /^\/app\/post\/[0-9a-f-]{36}$/i.test(nx) && location.pathname.replace(/\/+$/, "") !== nx) history.replaceState(null, "", nx); }
  try { await DB.reload(); } catch (e) { root.innerHTML = `<div class="boot">Nie udało się wczytać danych. Odśwież stronę.</div>`; return; }
  document.documentElement.classList.toggle("hide-counts", lsGet("studnet.hideCounts") === "1");
  // powrót z „Połącz z Discordem” (?dc=ok|cancel|expired|taken|banned|dcban|err)
  const DC_RET = new URLSearchParams(location.search).get("dc");
  if (DC_RET) setTimeout(() => {
    history.replaceState(history.state, "", location.pathname);
    toast({ ok: "Gotowe! Discord połączony – serwer Studnetu jest już odblokowany 🎉", cancel: "Anulowano łączenie z Discordem.", expired: "Link wygasł – kliknij „Połącz z Discordem” jeszcze raz.",
      taken: "To konto Discord jest już połączone z innym kontem Studnet.", banned: "Twoje konto jest zablokowane.", dcban: "To konto Discord ma bana na serwerze Studnetu.",
      err: "Nie udało się połączyć z Discordem. Spróbuj jeszcze raz." }[DC_RET] || "Nie udało się połączyć z Discordem.");
    if (DC_RET === "ok") { DB.mark("discord_links"); DB.reload().then(render).catch(() => {}); }
  }, 700);

  /* =================== pomocniki =================== */
  const MT = new Map(); // podglądy blob: → typ pliku (GIF, wideo)
  const safeImg = s => (typeof s === "string" && (/^\/img\/[\w.-]+\.(png|jpe?g|webp|svg)$/.test(s) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) || MT.has(s) || DB.isMediaUrl(s))) ? s : "";
  const isVid = s => !!s && (/\.(mp4|webm|mov)(\?|$)/i.test(s) || /^video\//.test(MT.get(s) || ""));
  const mediaHTML = (src, alt = "") => isVid(src) ? `<video src="${src}" controls playsinline preload="metadata"></video>` : `<img src="${src}" alt="${alt}" loading="lazy">`;
  // treść 18+: rozmyta, dopóki ktoś nie kliknie „Pokaż”; „Pomiń” chowa ją do jednej linijki
  const nsfwShown = new Set(), nsfwSkipped = new Set();
  function nsfwMedia(key, src, alt = "") {
    if (nsfwSkipped.has(key)) return `<button class="nsfw-skipped" data-act="nsfwShow" data-id="${esc(key)}">${ic("eye")} Pominięto treść 18+. Pokaż mimo to</button>`;
    if (nsfwShown.has(key)) return `<div class="media">${mediaHTML(src, alt)}</div>`;
    return `<div class="media nsfw-wrap">${isVid(src) ? `<video src="${src}#t=0.1" muted playsinline preload="metadata" tabindex="-1"></video>` : `<img src="${src}" alt="" loading="lazy">`}
      <div class="nsfw-ov" role="group" aria-label="Treść 18+"><b>NSFW</b><span>Ta treść może być nieodpowiednia. Na pewno chcesz wyświetlić?</span><div class="row"><button class="btn sm" data-act="nsfwShow" data-id="${esc(key)}">Pokaż</button><button class="btn sm ghost" data-act="nsfwSkip" data-id="${esc(key)}">Pomiń</button></div></div></div>`;
  }
  const postMedia = (p, src, alt) => p.nsfw ? nsfwMedia(p.id, src, alt) : `<div class="media">${mediaHTML(src, alt)}</div>`;
  // GIF-y z linków: GIPHY (strona i bezpośredni plik) i bezpośrednie pliki z Tenora
  const GIF_RE = /https?:\/\/(?:(?:media\d?|i)\.giphy\.com\/(?:media\/)?(?:v1\.[A-Za-z0-9._-]+\/)?([A-Za-z0-9]{6,40})(?:\/[\w.-]*)?(?:\.(?:gif|webp))?|(?:www\.)?giphy\.com\/(?:gifs|stickers)\/(?:[\w-]*-)?([A-Za-z0-9]{6,40})\/?|((?:media|c)\.tenor\.com\/[A-Za-z0-9_-]{4,80}\/[A-Za-z0-9_.%-]{1,120}\.gif))(?:\?[^\s]*)?/;
  // ===== v25 (koncept 39): filmy z YouTube / TikToka / Instagrama w postach – odtwarzacz ładuje się dopiero po kliknięciu =====
  function embOf(text) {
    const t = String(text || ""); let m;
    if ((m = t.match(/https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i)))
      return { kind: /\/shorts\//i.test(m[0]) ? "yts" : "yt", id: m[1], url: m[0] };
    if ((m = t.match(/https?:\/\/(?:www\.)?tiktok\.com\/@([A-Za-z0-9._]{2,30})\/video\/(\d{8,25})/i))) return { kind: "tt", id: m[2], who: m[1], url: m[0] };
    if ((m = t.match(/https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9._]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]{5,40})/i))) return { kind: "ig", id: m[2], reel: m[1] !== "p", url: m[0] };
    return null;
  }
  const ytTitle = new Map(); let ytAsk = new Set();
  function ytTitleOf(id) {
    if (ytTitle.has(id)) return ytTitle.get(id);
    try { const c = JSON.parse(localStorage.getItem("studnet.yt." + id) || "null"); if (c) { ytTitle.set(id, c); return c; } } catch (e) {}
    if (!ytAsk.has(id)) { ytAsk.add(id); fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id)).then(r => r.ok ? r.json() : null).then(j => {
      if (!j) return; const v = { t: String(j.title || "").slice(0, 140), a: String(j.author_name || "").slice(0, 60) }; ytTitle.set(id, v); try { localStorage.setItem("studnet.yt." + id, JSON.stringify(v)); } catch (e) {}
      document.querySelectorAll(`[data-yt="${id}"]`).forEach(el => { const tt = el.querySelector(".emb-t"); if (tt) tt.textContent = v.t; const au = el.parentElement && el.parentElement.querySelector(`.emb-bar[data-yt-bar="${id}"] .emb-au`); if (au && v.a) au.textContent = "· " + v.a; });
    }).catch(() => {}); }
    return null;
  }
  const EMB_LOGO = {
    yt: '<svg viewBox="0 0 28 20" width="26" height="18" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#ff0033"/><path d="M11 6v8l7-4z" fill="#fff"/></svg>',
    tt: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.6 2.6 2.4 4.3 5 4.5" fill="none" stroke="#fe2c55" stroke-width="2.4" stroke-linecap="round" transform="translate(.8 .6)"/><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.6 2.6 2.4 4.3 5 4.5" fill="none" stroke="#25f4ee" stroke-width="2.4" stroke-linecap="round" transform="translate(-.8 -.6)"/><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.6 2.6 2.4 4.3 5 4.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="#fff" stroke="none"/></svg>' };
  const PLAY_I = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  function embSrc(e) {
    if (e.kind === "yt" || e.kind === "yts") return `https://www.youtube-nocookie.com/embed/${e.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
    if (e.kind === "tt") return `https://www.tiktok.com/embed/v2/${e.id}`;
    return `https://www.instagram.com/${e.reel ? "reel" : "p"}/${e.id}/embed`;
  }
  function embHTML(key, text) {
    const e = embOf(text); if (!e) return "";
    const tall = e.kind !== "yt", open = U.embOpen && U.embOpen.key === key;
    const data = `data-act="embPlay" data-k="${esc(key)}" data-src="${esc(embSrc(e))}" data-tall="${tall ? 1 : 0}" data-ig="${e.kind === "ig" ? 1 : 0}"`;
    if (open) return `<div class="emb-slot ${tall ? "tall" : ""} ${e.kind === "ig" ? "ig" : ""}" data-emb-slot="${esc(key)}"></div>${e.kind === "yt" ? `<div class="emb-bar">${EMB_LOGO.yt}<b>YouTube</b><span class="sp"></span><a href="${esc(e.url)}" target="_blank" rel="noopener" data-stop="1">Otwórz w YouTube ↗</a></div>` : ""}`;
    if (e.kind === "yt" || e.kind === "yts") { const ti = ytTitleOf(e.id);
      return `<button type="button" class="emb emb-yt ${e.kind === "yts" ? "short" : ""}" ${data} data-yt="${e.id}" aria-label="Odtwórz film z YouTube"><img src="https://i.ytimg.com/vi/${e.id}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="emb-shade"></span><span class="emb-t">${esc(ti ? ti.t : "")}</span><span class="emb-play">${PLAY_I}</span>${e.kind === "yts" ? `<span class="emb-dur">Shorts</span>` : ""}</button>
        <div class="emb-bar" data-yt-bar="${e.id}">${EMB_LOGO.yt}<b>YouTube</b><span class="emb-au">${ti && ti.a ? "· " + esc(ti.a) : ""}</span></div>`; }
    const L = e.kind === "tt" ? ["Film z TikToka", "@" + e.who, "tt"] : [e.reel ? "Rolka z Instagrama" : "Post z Instagrama", "instagram.com", "ig"];
    return `<button type="button" class="emb emb-card ${L[2]}" ${data} aria-label="Obejrzyj: ${esc(L[0])}"><span class="ico">${EMB_LOGO[L[2]]}<span class="pl">${PLAY_I}</span></span><span class="tx"><b>${L[0]}</b><small>${esc(L[1])}</small></span><span class="go">▶ Obejrzyj tutaj</span></button>`;
  }
  // odtwarzacz żyje POZA stroną (nad „slotem” w poście), więc odświeżenie listy nie przerywa filmu
  let embEl = null, embRaf = 0;
  function embMount() {
    const o = U.embOpen, slot = o && document.querySelector(`[data-emb-slot="${CSS.escape(o.key)}"]`);
    if (!o || !slot) { if (embEl) { embEl.remove(); embEl = null; cancelAnimationFrame(embRaf); } if (o && !slot) U.embOpen = null; return; }
    if (!embEl || embEl.dataset.src !== o.src) {
      if (embEl) embEl.remove();
      embEl = document.createElement("div"); embEl.className = "emb-player"; embEl.dataset.src = o.src;
      embEl.innerHTML = `<iframe src="${esc(o.src)}" title="Film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button class="emb-x" data-act="embClose" aria-label="Zamknij film">${ic("x")}</button>`;
      document.body.appendChild(embEl);
    }
    cancelAnimationFrame(embRaf);
    const place = () => { const sl = document.querySelector(`[data-emb-slot="${CSS.escape(o.key)}"]`); if (!sl || !embEl) { embMount(); return; }
      const r = sl.getBoundingClientRect(), st = `left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px`;
      if (embEl.dataset.st !== st) { embEl.style.cssText = st; embEl.dataset.st = st; } embRaf = requestAnimationFrame(place); };
    place();
  }
  function splitGif(text) {
    const t = String(text || ""), m = t.match(GIF_RE); if (!m) return { text: t, gif: "" };
    const gif = m[3] ? "https://" + m[3] : `https://media.giphy.com/media/${m[1] || m[2]}/giphy.gif`;
    return { text: (t.slice(0, m.index) + t.slice(m.index + m[0].length)).replace(/[ \t]{2,}/g, " ").trim(), gif };
  }
  const gifHTML = g => g ? `<div class="media gif"><img src="${esc(g)}" alt="GIF" loading="lazy" referrerpolicy="no-referrer"><span class="gif-tag">GIF</span></div>` : "";
  const thumbHTML = src => isVid(src) ? `<video src="${src}#t=0.1" muted playsinline preload="metadata"></video>` : `<img src="${src}" alt="">`;
  const GRAD = [["#2f6bff", "#1d3b8a"], ["#9b4d82", "#5a2a4f"], ["#2f8f7a", "#1c4f47"], ["#7b5cd6", "#43307d"], ["#c2563a", "#6e2d22"], ["#3c7fd1", "#24467a"], ["#a26b2e", "#5d3a17"], ["#4c6fbf", "#2d3f73"]];
  const gradOf = s => { const g = GRAD[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % GRAD.length]; return `linear-gradient(135deg,${g[0]},${g[1]})`; };
  const initials = n => String(n || "?").split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const T = () => DB.T;
  const P = id => T().profiles.find(p => p.id === id);
  const POST = id => T().posts.find(p => p.id === id);
  const meP = () => P(ME);
  // oficjalny profil strony: logo i tło w /img (możesz je podmienić na własne pliki o tych samych nazwach)
  const TEAM = { id: "__team", name: "Studnet", pseudo: "studnet", kier: "Oficjalne konto", rok: "", team: true, avatar: "/img/studnet-avatar-256.jpg", cover: "/img/studnet-cover.jpg", bio: "Oficjalny profil Studnetu. Ogłoszenia, Topowy post tygodnia i nowości na stronie." };
  // oficjalne konto: prawdziwy profil @studnet (avatar, tło i opis z profilu; gdy pusto – grafiki z /img)
  const OFF = () => T().profiles.find(x => (x.pseudo || "").toLowerCase() === "studnet");
  const isOff = p => !!p && (!!p.team || (p.pseudo || "").toLowerCase() === "studnet");
  function teamP() { const r = OFF(); if (!r) return TEAM;
    return { ...r, team: true, name: "Studnet", kier: "Oficjalne konto", rok: "", avatar: safeImg(r.avatar) ? r.avatar : TEAM.avatar, cover: safeImg(r.cover) ? r.cover : TEAM.cover, bio: r.bio || TEAM.bio }; }
  const authorOf = p => { if (!p) return null; if (p.as_team) return teamP(); if (p.anon) return null; const a = P(p.author); return a && isOff(a) ? teamP() : (a || null); };
  const CFG = window.STUDNET_CONFIG || {};
  const POST_VIRAL = CFG.POST_VIRAL || 5, STORY_POPULAR = CFG.STORY_POPULAR || 3;
  // rangi nadawane przez admina; „zweryfikowany” = niebieski znaczek przy nazwisku
  const RANKS = [["verified", "Zweryfikowany", "check"], ["ambassador", "Ambasador rocznika", "sparkle"], ["moderator", "Moderator", "shield"]];
  // numer użytkownika: osobna tabela, którą baza pokazuje tylko adminom i moderatorom
  const uidOf = id => ((T().uids || []).find(x => x.user_id === id) || {}).uid_no;
  const hasBadge = (id, b) => T().user_badges.some(x => x.user_id === id && x.badge === b);
  const vf = p => p && (isOff(p) || (p.id && hasBadge(p.id, "verified"))) ? `<span class="vf" tabindex="0" role="img" aria-label="Użytkownik zweryfikowany przez Studnet" data-tip="Użytkownik zweryfikowany przez Studnet">${ic("check")}</span>` : "";
  function av(p, cls = "") {
    if (!p) return `<span class="av anon ${cls}">${ic("mask")}</span>`;
    if (p.team || isOff(p)) return `<span class="av team ${cls}" style="background:linear-gradient(135deg,#2f6bff,#1d3b8a)"><img src="${safeImg(p.avatar) || TEAM.avatar}" alt=""></span>`;
    const img = safeImg(p.avatar);
    return `<span class="av ${cls}" style="background:${gradOf(p.id)}">${img ? `<img src="${img}" alt="">` : esc(initials(p.name))}</span>`;
  }
  function ago(iso, long) {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 60) return "teraz";
    if (s < 3600) return Math.floor(s / 60) + " min" + (long ? " temu" : "");
    if (s < 86400) return Math.floor(s / 3600) + " godz." + (long ? " temu" : "");
    if (s < 172800) return "wczoraj";
    return new Date(iso).toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
  }
  const hhmm = iso => new Date(iso).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
  const fullDate = iso => new Date(iso).toLocaleString("pl-PL", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "long", year: "numeric" });
  function dayLabel(iso) {
    const d = new Date(iso), t = new Date(); const sd = (a, b) => a.toDateString() === b.toDateString();
    if (sd(d, t)) return "Dzisiaj"; const y = new Date(); y.setDate(t.getDate() - 1);
    if (sd(d, y)) return "Wczoraj"; return d.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" });
  }
  const n = x => x >= 10000 ? Math.round(x / 1000) + " tys." : x >= 1000 ? (x / 1000).toFixed(1).replace(".", ",") + " tys." : String(x);
  const plural = (k, a, b, c) => k === 1 ? a : (k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 10 || k % 100 >= 20)) ? b : c;
  // v25: linki w tekście są klikalne (krótko wyświetlone); wyciągane przed @ i #, żeby np. tiktok.com/@nick nie robił się wzmianką
  const URL_RE = /https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/gi;
  function richText(t) {
    const links = []; t = String(t ?? "").replace(URL_RE, u => { links.push(u); return "\u0001" + (links.length - 1) + "\u0001"; });
    return richText0(t).replace(/\u0001(\d+)\u0001/g, (m, i) => { const u = links[+i]; const sh = u.replace(/^https?:\/\/(www\.|m\.)?/i, ""); return `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener nofollow ugc" data-stop="1">${esc(sh.length > 42 ? sh.slice(0, 40) + "…" : sh)}</a>`; });
  }
  function richText0(t) {
    return esc(t).replace(/(^|[^A-Za-z0-9._@])@([A-Za-z0-9._]{2,60})/g, (m, pre, ps) => {
      const p = T().profiles.find(x => x.pseudo.toLowerCase() === ps.toLowerCase());
      if (p) return `${pre}<span class="mention" data-act="openUser" data-id="${esc(p.id)}">@${esc(p.pseudo)}</span>`;
      const g = groupsList().find(x => x.tag.toLowerCase() === ps.toLowerCase());
      if (g) return `${pre}<span class="mention grp" data-act="go" data-v="groups-${g.key}">@${esc(g.tag)}</span>`;
      return allGroupTags().has(ps.toLowerCase()) ? `${pre}<span class="mention grp">@${esc(ps)}</span>` : m;
    }).replace(/(^|[\s(>])#([A-Za-z0-9_ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]{2,40})/g, (m, pre, tag) => `${pre}<span class="mention tag" data-act="hashtag" data-v="${tag}">#${tag}</span>`);
  }
  // wszystkie tagi grup (uczelnie, kierunki, tryby) z profili: do podpowiedzi i podświetlania
  function allGroupTags() {
    const set = new Set(); T().profiles.forEach(p => groupsOf(p, true).forEach(g => set.add(g.tag.toLowerCase())));
    return set;
  }
  const mentionsIn = (text, word) => new RegExp("(^|[^A-Za-z0-9._@])@" + word.replace(/[.]/g, "\\.") + "(?![A-Za-z0-9_])", "i").test(text || "");
  // czy tekst autora oznacza jedną z moich grup (uczelnia: z każdej uczelni, reszta: z tej samej uczelni)
  function taggedGroup(text, authorId) {
    if (!text || !text.includes("@")) return null;
    const a = P(authorId), me = meP();
    return groupsList().find(g => mentionsIn(text, g.tag) && (g.global || (a && (a.uni || "") === (me.uni || "")))) || null;
  }
  function splitTitle(text) { const t = String(text || ""); const i = t.indexOf("\n"); return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 1).trim()]; }
  function toast(m) { const t = $("toast"); t.textContent = m; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2800); }
  function niceErr(e) {
    if (/Could not find the '.*' column|schema cache|column .* does not exist|relation .* does not exist/i.test(String((e && e.message) || e))) return "Baza w Supabase jest nieaktualna. Uruchom najnowszy supabase.sql w SQL Editorze i spróbuj ponownie.";
    const m = String(e && e.message || e);
    if (/duplicate|unique|zajęty/i.test(m)) return "Ten pseudonim jest już zajęty.";
    if (/30 dni|30 minut|tylko osobom|wspomnianym/i.test(m)) return m;
    if (/maximum allowed size|too large|413|Payload/i.test(m)) return "Za duży plik. Maksymalna waga wideo to 50 MB, GIF-a 8 MB.";
    if (/rate|Za dużo/i.test(m)) return "Za szybko. Odczekaj chwilę i spróbuj ponownie.";
    if (/row-level|permission|policy|Brak uprawnień/i.test(m)) return "Brak uprawnień do tej akcji.";
    return m.length < 140 ? m : "Coś poszło nie tak. Spróbuj ponownie.";
  }
  // filtr słów (wolność słowa): przekleństwa i ostre słowa przechodzą wszędzie.
  // „threat” – groźby: blokowane wszędzie. „review” – opinie o prowadzących: dodatkowo wyzwiska
  const BAD = {
    threat: ["zabije cie", "zabije was", "zabije go", "zabije ja", "zabij sie", "powies sie", "poderzne ci", "zastrzele", "wysadze", "spale ci", "spale wam", "pobije cie", "dostaniesz wpierdol", "znajde cie", "wiem gdzie mieszkasz", "zgwalc"],
    insult: ["debil", "idiot", "kretyn", "frajer", "uposledz", "zjeb", "szmat", "dziwk", "kurwo", "cwel", "czarnuch", "ciapat", "zydk", "suko", "spierdalaj", "wypierdalaj", "pajac", "baran", "matol", "gnoj", "patus"]
  };
  const BAD_MSG = "Ten tekst wygląda na groźbę. Takich treści nie przepuszczamy. Zmień go, proszę.";
  const badWords = (t, lvl) => { const x = " " + fold(t).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ") + " ";
    const list = lvl === "review" ? [...BAD.threat, ...BAD.insult] : BAD.threat;
    return list.some(w => x.includes(" " + fold(w))); };
  async function run(fn, okMsg) {
    try { await fn(); await DB.reload(); render(); if (okMsg) toast(okMsg); return true; }
    catch (e) { toast(niceErr(e)); return false; }
  }
  // GPS w filmach MP4/MOV (ISO BMFF): atomy ©xyz/loci → „free”, wpis Apple com.apple.quicktime.location.* → wymazany. Długości pudełek bez zmian, więc plik dalej się odtwarza.
  function stripVideoGps(b) {
    const dv = new DataView(b.buffer, b.byteOffset, b.byteLength), typ = i => String.fromCharCode(b[i + 4], b[i + 5], b[i + 6], b[i + 7]);
    let hit = false;
    const kill = (i, size) => { b[i + 4] = 0x66; b[i + 5] = 0x72; b[i + 6] = 0x65; b[i + 7] = 0x65; b.fill(0, i + 8, i + size); hit = true; }; // „free” + wyzerowana treść
    const walk = (start, end, depth) => {
      let i = start, keys = [];
      while (i + 8 <= end) {
        let size = dv.getUint32(i), hdr = 8; const t = typ(i);
        if (size === 1) { if (i + 16 > end) break; size = Number(dv.getBigUint64(i + 8)); hdr = 16; } else if (size === 0) size = end - i;
        if (size < hdr || i + size > end) break;
        if (t === "\u00a9xyz" || t === "loci" || t === "\u00a9loc") kill(i, size);
        else if (t === "keys") { const n = dv.getUint32(i + 12); let k = i + 16; keys = []; for (let j = 0; j < n && k + 8 <= i + size; j++) { const ks = dv.getUint32(k); keys.push(new TextDecoder().decode(b.subarray(k + 8, k + ks))); k += ks; } walk.keys = keys; }
        else if (t === "ilst" && walk.keys) { let k = i + 8; while (k + 8 <= i + size) { const ks = dv.getUint32(k), idx = dv.getUint32(k + 4); if (ks < 8) break; if (/location/i.test(walk.keys[idx - 1] || "")) { b.fill(0x20, k + 8, k + ks); kill(k, ks); } k += ks; } }
        else if (depth < 8 && ["moov", "udta", "trak", "meta"].includes(t)) {
          let c = i + hdr; if (t === "meta" && i + hdr + 8 <= i + size && !/^[a-z©]{4}$/i.test(typ(i + hdr).replace("\u00a9", "©"))) c += 4; // „meta” bywa FullBox (+4 bajty)
          else if (t === "meta" && dv.getUint32(i + hdr) === 0) c += 4;
          walk(c, i + size, depth + 1);
        }
        i += size;
      }
    };
    walk(0, b.length, 0);
    return hit;
  }
  // zdjęcie (zmniejszane, bez EXIF), GIF (bez zmian, do 8 MB) albo wideo (do 50 MB i maxSec sekund)
  function readMedia(file, o = {}) {
    if (!file) return Promise.reject(new Error("Brak pliku"));
    if (file.type === "image/gif") {
      if (file.size > 8 * 1024 * 1024) return Promise.reject(new Error(`Za duży plik: ${(file.size / 1048576).toFixed(0)} MB. Maksymalna waga GIF-a to 8 MB.`));
      const u = URL.createObjectURL(file); MT.set(u, "image/gif"); return Promise.resolve(u);
    }
    if (/^video\//.test(file.type)) {
      if (!o.video) return Promise.reject(new Error("Tutaj można dodać tylko zdjęcie albo GIF."));
      if (!/^video\/(mp4|webm|quicktime)$/.test(file.type)) return Promise.reject(new Error("Wideo: MP4, WEBM albo MOV."));
      if (file.size > 50 * 1024 * 1024) return Promise.reject(new Error(`Za duży plik: ${(file.size / 1048576).toFixed(0)} MB. Maksymalna waga pliku wideo to 50 MB.`));
      const u = URL.createObjectURL(file);
      return new Promise((res, rej) => {
        const v = document.createElement("video"); v.preload = "metadata";
        v.onloadedmetadata = async () => { const max = o.maxSec || 180; if (v.duration > max + 0.5) { URL.revokeObjectURL(u); rej(new Error(`Wideo może trwać najwyżej ${max >= 60 ? Math.round(max / 60) + " min" : max + " s"}.`)); return; }
          // MP4/MOV: wycinamy lokalizację GPS z metadanych, zanim plik gdziekolwiek wyjdzie
          if (file.type !== "video/webm") { try { const buf = new Uint8Array(await file.arrayBuffer()); if (stripVideoGps(buf)) { URL.revokeObjectURL(u); const u2 = URL.createObjectURL(new Blob([buf], { type: file.type })); MT.set(u2, file.type); res(u2); return; } } catch (e) {} }
          MT.set(u, file.type); res(u); };
        v.onerror = () => { URL.revokeObjectURL(u); rej(new Error("Nie udało się wczytać wideo.")); };
        v.src = u;
      });
    }
    return readImg(file);
  }
  // automatyczne wykrywanie 18+ (model NSFWJS MobileNetV2 w /models/nsfw, TensorFlow.js z CDN, ładowane dopiero przy pierwszym zdjęciu)
  // działa w przeglądarce, zdjęcie nigdzie nie wychodzi. Gdy coś się nie wczyta: po prostu nic nie oznaczamy (zostaje ręczne „18+”)
  let nsfwModel = null;
  function loadScript(src) { return new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = src; sc.async = true; sc.crossOrigin = "anonymous"; sc.onload = res; sc.onerror = () => rej(new Error("script")); document.head.appendChild(sc); }); }
  async function nsfwScore(src) {
    if (!src || isVid(src) || CFG.NSFW_CHECK === false) return null;
    try {
      if (!nsfwModel) nsfwModel = (async () => {
        if (!window.tf) await loadScript(CFG.TFJS_URL || "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");
        return window.tf.loadLayersModel(CFG.NSFW_MODEL || "/models/nsfw/model.json");
      })();
      const model = await Promise.race([nsfwModel, new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 20000))]);
      const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
      const tf = window.tf;
      const pr = tf.tidy(() => { const x = tf.image.resizeBilinear(tf.browser.fromPixels(im).toFloat().div(255), [224, 224], true).reshape([1, 224, 224, 3]); return model.predict(x).dataSync(); });
      // klasy: Drawing, Hentai, Neutral, Porn, Sexy
      return { porn: pr[3], hentai: pr[1], sexy: pr[4], nsfw: pr[3] + pr[1] > 0.6 || pr[4] > 0.85 || pr[3] + pr[1] + pr[4] * 0.5 > 0.75 };
    } catch (e) { nsfwModel = null; return null; }
  }
  // po wybraniu zdjęcia: sprawdź i w razie czego zaznacz „18+” (target: obiekt z polem nsfw, np. komp. posta)
  async function autoNsfw(src, target, redraw) {
    const r = await nsfwScore(src);
    if (r && r.nsfw && target.img === src && !target.nsfwTouched) { target.nsfw = true; if (redraw) redraw(); toast("To zdjęcie wygląda na treść 18+. Oznaczyliśmy je: inni zobaczą rozmycie. Możesz to zmienić przyciskiem 18+."); }
  }
  function readImg(file) {
    return new Promise((res, rej) => {
      if (!file) return rej(new Error("Brak pliku"));
      if (!/^image\//i.test(file.type)) return rej(new Error("To nie jest zdjęcie. Wybierz JPG, PNG albo WEBP."));
      if (file.size > 15 * 1024 * 1024) return rej(new Error("Zdjęcie ma ponad 15 MB."));
      const url = URL.createObjectURL(file); const img = new Image();
      img.onload = () => {
        const max = 1600, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res(c.toDataURL("image/jpeg", 0.82)); // przerysowanie usuwa EXIF (np. lokalizację)
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Nie udało się wczytać zdjęcia.")); };
      img.src = url;
    });
  }

  // v20: zdjęcie profilowe i tło – GIF zostaje animowany; małe zdjęcie się rozciąga, duże → okno przycinania
  const CROP = { avatar: { w: 512, h: 512, round: true, label: "Zdjęcie profilowe" }, cover: { w: 1500, h: 500, round: false, label: "Tło profilu" } };
  function readProfileImg(file, kind) {
    if (!file) return Promise.reject(new Error("Brak pliku"));
    if (file.type === "image/gif") {
      if (file.size > 8 * 1024 * 1024) return Promise.reject(new Error("GIF ma ponad 8 MB."));
      const u = URL.createObjectURL(file); MT.set(u, "image/gif"); return Promise.resolve(u);
    }
    if (!/^image\//i.test(file.type)) return Promise.reject(new Error("To nie jest zdjęcie. Wybierz JPG, PNG, WEBP albo GIF."));
    const cfg = CROP[kind];
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const big = img.width >= cfg.w * .5 && img.height >= cfg.h * .5 && Math.abs(img.width / img.height - cfg.w / cfg.h) > .02 || img.width > cfg.w * 1.6;
        if (!big) { URL.revokeObjectURL(url); readImg(file).then(res, rej); return; }
        cropModal(img, cfg, out => { URL.revokeObjectURL(url); out ? res(out) : rej(new Error("Anulowano.")); });
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Nie udało się wczytać zdjęcia.")); };
      img.src = url;
    });
  }
  function cropModal(img, cfg, done) {
    const prevLayer = $("layer").innerHTML;
    const wrap = document.createElement("div"); wrap.className = "crop-ov";
    wrap.innerHTML = `<div class="crop-box" role="dialog" aria-label="Przytnij"><div class="crop-h"><b>${cfg.label}</b><span class="muted small">Przesuń i powiększ, żeby wybrać kadr</span></div>
      <div class="crop-fr ${cfg.round ? "round" : ""}" style="aspect-ratio:${cfg.w}/${cfg.h}"><img alt="" draggable="false"></div>
      <input type="range" class="crop-z" min="1" max="4" step="0.01" value="1" aria-label="Powiększenie">
      <div class="row" style="justify-content:flex-end;gap:10px"><button type="button" class="btn" data-c="no">Anuluj</button><button type="button" class="btn primary" data-c="ok">Gotowe</button></div></div>`;
    document.body.appendChild(wrap);
    const fr = wrap.querySelector(".crop-fr"), im = fr.querySelector("img"), zr = wrap.querySelector(".crop-z");
    im.src = img.src;
    const st = { z: 1, x: 0, y: 0 };
    const base = () => Math.max(fr.clientWidth / img.width, fr.clientHeight / img.height);
    const clamp = () => { const s2 = base() * st.z, w = img.width * s2, h = img.height * s2; st.x = Math.min(0, Math.max(fr.clientWidth - w, st.x)); st.y = Math.min(0, Math.max(fr.clientHeight - h, st.y)); };
    const draw = () => { clamp(); const s2 = base() * st.z; im.style.width = img.width * s2 + "px"; im.style.height = img.height * s2 + "px"; im.style.transform = `translate(${st.x}px,${st.y}px)`; };
    const center = () => { const s2 = base() * st.z; st.x = (fr.clientWidth - img.width * s2) / 2; st.y = (fr.clientHeight - img.height * s2) / 2; draw(); };
    const zoomTo = (z, cx = fr.clientWidth / 2, cy = fr.clientHeight / 2) => { const s1 = base() * st.z; st.z = Math.min(4, Math.max(1, z)); const s2 = base() * st.z; st.x = cx - (cx - st.x) * s2 / s1; st.y = cy - (cy - st.y) * s2 / s1; zr.value = st.z; draw(); };
    requestAnimationFrame(center);
    const pts = new Map(); let last = null, pinch = 0;
    fr.addEventListener("pointerdown", e => { fr.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); last = [e.clientX, e.clientY]; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    fr.addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomTo(st.z * d / pinch); pinch = d; return; }
      st.x += e.clientX - last[0]; st.y += e.clientY - last[1]; last = [e.clientX, e.clientY]; draw(); });
    const up = e => { pts.delete(e.pointerId); pinch = 0; if (pts.size === 1) last = [...pts.values()][0]; };
    fr.addEventListener("pointerup", up); fr.addEventListener("pointercancel", up);
    fr.addEventListener("wheel", e => { e.preventDefault(); const r2 = fr.getBoundingClientRect(); zoomTo(st.z * (e.deltaY < 0 ? 1.08 : 1 / 1.08), e.clientX - r2.left, e.clientY - r2.top); }, { passive: false });
    zr.addEventListener("input", () => zoomTo(parseFloat(zr.value)));
    wrap.addEventListener("click", e => {
      const c = e.target.closest("[data-c]"); if (!c) return;
      if (c.dataset.c === "ok") {
        const s2 = base() * st.z, cv = document.createElement("canvas"); cv.width = cfg.w; cv.height = cfg.h;
        cv.getContext("2d").drawImage(img, -st.x / s2, -st.y / s2, fr.clientWidth / s2, fr.clientHeight / s2, 0, 0, cfg.w, cfg.h);
        wrap.remove(); done(cv.toDataURL("image/jpeg", .86));
      } else { wrap.remove(); done(null); }
    });
  }

  /* =================== stałe =================== */
  const KIER = ["Administracja", "Analityka danych", "Architektura", "Automatyka i robotyka", "Biologia", "Biotechnologia", "Budownictwo", "Business Intelligence w gospodarce", "Chemia", "Cyberbezpieczeństwo", "Dietetyka", "Dziennikarstwo i komunikacja społeczna", "Ekonomia", "Elektrotechnika", "Energetyka", "Filologia angielska", "Filologia polska", "Finanse i rachunkowość", "Fizjoterapia", "Fizyka", "Geografia", "Grafika", "Historia", "Informatyka", "Informatyka i ekonometria", "Inżynieria biomedyczna", "Inżynieria zarządzania", "Farmacja", "Kierunek lekarski", "Kosmetologia", "Lekarsko-dentystyczny", "Logistyka", "Lingwistyka stosowana", "Marketing i komunikacja", "Matematyka", "Mechanika i budowa maszyn", "Pedagogika", "Pielęgniarstwo", "Politologia", "Prawo", "Psychologia", "Psychologia w biznesie", "Ratownictwo medyczne", "Socjologia", "Stosunki międzynarodowe", "Transport", "Turystyka i rekreacja", "Weterynaria", "Wychowanie fizyczne", "Zarządzanie", "Zarządzanie i inżynieria produkcji"];
  const UNI = ["Uniwersytet Warszawski", "Uniwersytet Jagielloński", "Uniwersytet im. Adama Mickiewicza w Poznaniu", "Uniwersytet Wrocławski", "Uniwersytet Gdański", "Uniwersytet Łódzki", "Uniwersytet Mikołaja Kopernika w Toruniu", "Uniwersytet Śląski w Katowicach", "Uniwersytet Marii Curie-Skłodowskiej w Lublinie", "Katolicki Uniwersytet Lubelski", "Uniwersytet Szczeciński", "Uniwersytet Rzeszowski", "Uniwersytet Opolski", "Uniwersytet w Białymstoku", "Uniwersytet Warmińsko-Mazurski w Olsztynie", "Uniwersytet Zielonogórski", "Uniwersytet Kazimierza Wielkiego w Bydgoszczy", "Uniwersytet Jana Kochanowskiego w Kielcach", "Uniwersytet Pedagogiczny w Krakowie", "Uniwersytet Kardynała Stefana Wyszyńskiego", "Politechnika Warszawska", "Politechnika Gdańska", "Politechnika Wrocławska", "Politechnika Poznańska", "Politechnika Łódzka", "Politechnika Śląska", "Politechnika Krakowska", "Politechnika Lubelska", "Politechnika Białostocka", "Politechnika Rzeszowska", "Politechnika Częstochowska", "Politechnika Opolska", "Politechnika Świętokrzyska", "Politechnika Koszalińska", "Akademia Górniczo-Hutnicza w Krakowie", "Zachodniopomorski Uniwersytet Technologiczny", "Szkoła Główna Handlowa w Warszawie", "Uniwersytet Ekonomiczny w Poznaniu", "Uniwersytet Ekonomiczny w Krakowie", "Uniwersytet Ekonomiczny we Wrocławiu", "Uniwersytet Ekonomiczny w Katowicach", "Szkoła Główna Gospodarstwa Wiejskiego", "Uniwersytet Przyrodniczy w Poznaniu", "Uniwersytet Przyrodniczy we Wrocławiu", "Uniwersytet Rolniczy w Krakowie", "Uniwersytet Medyczny w Poznaniu", "Warszawski Uniwersytet Medyczny", "Gdański Uniwersytet Medyczny", "Uniwersytet Medyczny we Wrocławiu", "Uniwersytet Medyczny w Łodzi", "Śląski Uniwersytet Medyczny", "Uniwersytet Medyczny w Lublinie", "Uniwersytet SWPS", "Akademia Leona Koźmińskiego", "Polsko-Japońska Akademia Technik Komputerowych", "Uniwersytet WSB Merito w Poznaniu", "Uniwersytet WSB Merito w Warszawie", "Uniwersytet WSB Merito we Wrocławiu", "Uniwersytet WSB Merito w Gdańsku", "Uniwersytet WSB Merito w Chorzowie", "Uniwersytet WSB Merito w Toruniu", "Uniwersytet WSB Merito w Szczecinie", "Uniwersytet WSB Merito w Bydgoszczy", "Uniwersytet WSB Merito w Gdyni", "Uniwersytet WSB Merito w Łodzi", "Uniwersytet WSB Merito w Opolu", "Akademia Wychowania Fizycznego w Poznaniu", "Akademia Wychowania Fizycznego w Warszawie", "Akademia Sztuk Pięknych w Warszawie", "Uniwersytet Artystyczny w Poznaniu", "Akademia Morska w Gdyni", "Akademia Marynarki Wojennej", "Wojskowa Akademia Techniczna", "Collegium Da Vinci w Poznaniu", "Akademia WSB w Dąbrowie Górniczej", "Uniwersytet Vizja"].sort((a, b) => a.localeCompare(b, "pl"));
  // v19: miasto uczelni – wybór miasta zawęża listę uczelni
  const UNI_CITY = {"Uniwersytet Warszawski": "Warszawa", "Uniwersytet Jagielloński": "Kraków", "Uniwersytet im. Adama Mickiewicza w Poznaniu": "Poznań", "Uniwersytet Wrocławski": "Wrocław", "Uniwersytet Gdański": "Gdańsk", "Uniwersytet Łódzki": "Łódź", "Uniwersytet Mikołaja Kopernika w Toruniu": "Toruń", "Uniwersytet Śląski w Katowicach": "Katowice", "Uniwersytet Marii Curie-Skłodowskiej w Lublinie": "Lublin", "Katolicki Uniwersytet Lubelski": "Lublin", "Uniwersytet Szczeciński": "Szczecin", "Uniwersytet Rzeszowski": "Rzeszów", "Uniwersytet Opolski": "Opole", "Uniwersytet w Białymstoku": "Białystok", "Uniwersytet Warmińsko-Mazurski w Olsztynie": "Olsztyn", "Uniwersytet Zielonogórski": "Zielona Góra", "Uniwersytet Kazimierza Wielkiego w Bydgoszczy": "Bydgoszcz", "Uniwersytet Jana Kochanowskiego w Kielcach": "Kielce", "Uniwersytet Pedagogiczny w Krakowie": "Kraków", "Uniwersytet Kardynała Stefana Wyszyńskiego": "Warszawa", "Politechnika Warszawska": "Warszawa", "Politechnika Gdańska": "Gdańsk", "Politechnika Wrocławska": "Wrocław", "Politechnika Poznańska": "Poznań", "Politechnika Łódzka": "Łódź", "Politechnika Śląska": "Gliwice", "Politechnika Krakowska": "Kraków", "Politechnika Lubelska": "Lublin", "Politechnika Białostocka": "Białystok", "Politechnika Rzeszowska": "Rzeszów", "Politechnika Częstochowska": "Częstochowa", "Politechnika Opolska": "Opole", "Politechnika Świętokrzyska": "Kielce", "Politechnika Koszalińska": "Koszalin", "Akademia Górniczo-Hutnicza w Krakowie": "Kraków", "Zachodniopomorski Uniwersytet Technologiczny": "Szczecin", "Szkoła Główna Handlowa w Warszawie": "Warszawa", "Uniwersytet Ekonomiczny w Poznaniu": "Poznań", "Uniwersytet Ekonomiczny w Krakowie": "Kraków", "Uniwersytet Ekonomiczny we Wrocławiu": "Wrocław", "Uniwersytet Ekonomiczny w Katowicach": "Katowice", "Szkoła Główna Gospodarstwa Wiejskiego": "Warszawa", "Uniwersytet Przyrodniczy w Poznaniu": "Poznań", "Uniwersytet Przyrodniczy we Wrocławiu": "Wrocław", "Uniwersytet Rolniczy w Krakowie": "Kraków", "Uniwersytet Medyczny w Poznaniu": "Poznań", "Warszawski Uniwersytet Medyczny": "Warszawa", "Gdański Uniwersytet Medyczny": "Gdańsk", "Uniwersytet Medyczny we Wrocławiu": "Wrocław", "Uniwersytet Medyczny w Łodzi": "Łódź", "Śląski Uniwersytet Medyczny": "Katowice", "Uniwersytet Medyczny w Lublinie": "Lublin", "Uniwersytet SWPS": "Warszawa", "Akademia Leona Koźmińskiego": "Warszawa", "Polsko-Japońska Akademia Technik Komputerowych": "Warszawa", "Uniwersytet WSB Merito w Poznaniu": "Poznań", "Uniwersytet WSB Merito w Warszawie": "Warszawa", "Uniwersytet WSB Merito we Wrocławiu": "Wrocław", "Uniwersytet WSB Merito w Gdańsku": "Gdańsk", "Uniwersytet WSB Merito w Chorzowie": "Chorzów", "Uniwersytet WSB Merito w Toruniu": "Toruń", "Uniwersytet WSB Merito w Szczecinie": "Szczecin", "Uniwersytet WSB Merito w Bydgoszczy": "Bydgoszcz", "Uniwersytet WSB Merito w Gdyni": "Gdynia", "Uniwersytet WSB Merito w Łodzi": "Łódź", "Uniwersytet WSB Merito w Opolu": "Opole", "Akademia Wychowania Fizycznego w Poznaniu": "Poznań", "Akademia Wychowania Fizycznego w Warszawie": "Warszawa", "Akademia Sztuk Pięknych w Warszawie": "Warszawa", "Uniwersytet Artystyczny w Poznaniu": "Poznań", "Akademia Morska w Gdyni": "Gdynia", "Akademia Marynarki Wojennej": "Gdynia", "Wojskowa Akademia Techniczna": "Warszawa", "Collegium Da Vinci w Poznaniu": "Poznań", "Akademia WSB w Dąbrowie Górniczej": "Dąbrowa Górnicza", "Uniwersytet Vizja": "Warszawa"};
  const CITIES = [...new Set(Object.values(UNI_CITY))].sort((a, b) => a.localeCompare(b, "pl"));
  const unisIn = c => UNI.filter(u => UNI_CITY[u] === c);
  const OTHER = "__other";
  // lista z opcją „Inna” i polem do wpisania ręcznie
  function pickHTML(id, label, list, value, otherLabel, ph, max = 60) {
    const known = !value || list.includes(value);
    return `<div class="field"><label for="${id}">${label}</label><select id="${id}" class="input" data-live="pick">
      ${value ? "" : `<option value="" selected disabled>Wybierz z listy</option>`}${list.map(x => `<option ${x === value ? "selected" : ""}>${esc(x)}</option>`).join("")}<option value="${OTHER}" ${known ? "" : "selected"}>${otherLabel}</option></select>
      <input id="${id}-x" class="input" maxlength="${max}" placeholder="${ph}" autocomplete="off" value="${known ? "" : esc(value)}" ${known ? "hidden" : ""} style="margin-top:8px"></div>`;
  }
  const pickVal = id => { const s = $(id); if (!s) return ""; return (s.value === OTHER ? $(id + "-x").value : s.value).trim(); };
  const TRYB = [["Stacjonarne", "Stacjonarne"], ["Niestacjonarne", "Niestacjonarne"], ["Online", "Online"]];
  // stopnie i ile trwają: licencjat 3 lata, inżynier 3,5–4, II stopień 2, jednolite 5 (lekarskie 6)
  const LIC = "I stopień (licencjat)", INZ = "I stopień (inżynier)", MGR = "II stopień", JM = "Jednolite magisterskie";
  const STOPIEN = [LIC, INZ, MGR, JM];
  const ENG = new Set(["Informatyka", "Automatyka i robotyka", "Budownictwo", "Cyberbezpieczeństwo", "Elektrotechnika", "Energetyka", "Inżynieria biomedyczna", "Inżynieria zarządzania", "Mechanika i budowa maszyn", "Transport", "Zarządzanie i inżynieria produkcji", "Architektura"]);
  const MIX = new Set(["Logistyka", "Biotechnologia", "Analityka danych", "Chemia", "Informatyka i ekonometria", "Grafika"]);
  const JEDN = { "Kierunek lekarski": 6, "Lekarsko-dentystyczny": 6, "Weterynaria": 6, "Farmacja": 6, "Prawo": 5, "Psychologia": 5, "Fizjoterapia": 5 };
  const stopOpts = k => JEDN[k] ? [JM] : ENG.has(k) ? [INZ, MGR] : MIX.has(k) ? [LIC, INZ, MGR] : KIER.includes(k) ? [LIC, MGR] : STOPIEN;
  const maxRok = (st, k) => st === LIC ? 3 : st === INZ || st === "I stopień" ? 4 : st === MGR ? 2 : (JEDN[k] || 5);
  const normStop = (st, k) => { const o = stopOpts(k); if (o.includes(st)) return st; if (st === "I stopień") return o.includes(INZ) && ENG.has(k) ? INZ : o.includes(LIC) ? LIC : o[0]; return o[0]; };
  // kierunek → dopuszczalne stopnie → lata; używane przy rejestracji i edycji profilu (prefix: ob albo pf)
  function syncStudy(px) {
    const k = pickVal(px + "-k"), s2 = $(px + "-s"), r = $(px + "-r"); if (!s2 || !r) return;
    const first = s2.dataset.init !== "1"; s2.dataset.init = "1";
    const st = normStop(first && s2.dataset.v ? s2.dataset.v : s2.value, k), opts = stopOpts(k);
    s2.innerHTML = opts.map(o => `<option ${o === st ? "selected" : ""}>${o}</option>`).join(""); s2.dataset.v = st;
    const max = maxRok(st, k), cur = Math.min((first ? +r.dataset.v : +r.value) || 1, max);
    r.innerHTML = Array.from({ length: max }, (_, i) => `<option value="${i + 1}" ${i + 1 === cur ? "selected" : ""}>${i + 1} rok</option>`).join(""); r.dataset.v = cur;
    const h = $(px + "-sh"); if (h) h.textContent = st === JM ? `Jednolite: ${max} lat` : st === MGR ? "Magisterskie: 2 lata" : st === INZ ? "Inżynierskie: 3,5–4 lata" : "Licencjat: 3 lata";
  }
  const KINDS = [["all", "Wszystko"], ["q", "Pytania"], ["a", "Ogłoszenia"], ["e", "Wydarzenia"]];
  const CATS = [["all", "Wszystkie"], ["notatki", "Notatki"], ["korki", "Korki"], ["projekt", "Projekt"], ["nauka", "Wspólna nauka"]];
  const catName = c => (CATS.find(x => x[0] === c) || ["", "Pomoc"])[1];
  const REASONS = ["Spam", "Obrażanie lub nękanie", "Wizerunek lub dane bez zgody", "Nagość", "Oszustwo", "Fałszywa informacja", "Inne"];
  const STORY_BG = ["linear-gradient(150deg,#6d4fd8,#3b2a8a)", "linear-gradient(150deg,#2f6bff,#173a99)", "linear-gradient(150deg,#1f8f7a,#0f4a40)", "linear-gradient(150deg,#d0543f,#7a2a1f)", "linear-gradient(150deg,#3a4a6b,#1a2238)"];
  // v19: serce = szybkie polubienie; pozostałe reakcje schowane pod sercem (przytrzymaj / najedź)
  const REACTS = [["XD", "😂"], ["Szacun", "🤘"], ["Nie wierzę", "😳"]];
  const RX_ALL = [["like", "❤️"], ...REACTS];
  const MAX = 500, EDIT_MIN = 30;
  const PSEUDO_RE = /^[A-Za-z0-9._]{3,20}$/;
  const cityId = () => (meP() && meP().city) || lsGet("studnet.city") || "poznan";
  const cityName = () => (DB.cities.find(c => c.id === cityId()) || { name: "Poznań" }).name;

  /* =================== stan =================== */
  const U = {
    q: "", searchTab: "people", fKier: "", fRok: "",
    helpFilter: "all", profTab: "posts", dmTab: "main", dmQ: "", notifTab: "all", groupTab: "talk", adminTab: "reports", cmSort: "old",
    comp: {}, noKeep: new Set(), viewed: new Set(), dmDraft: "", replyTo: null, confirmDelete: false, posting: false
  };
  const realAdmin = () => !!(meP() && meP().is_admin);
  const isAdmin = () => realAdmin();
  // moderator: usuwa treści, banuje, przegląda zgłoszenia i pomoc. Bez rang, statystyk, postów do wszystkich i komunikatu
  const isMod = () => !isAdmin() && T().user_badges.some(x => x.user_id === ME && x.badge === "moderator");
  const isStaff = () => isAdmin() || isMod();
  const nprefs = () => ({ replies: true, likes: true, mentions: true, follows: true, stories: true, ...lsJson("studnet.nprefs." + ME, {}) });

  /* =================== dane pochodne =================== */
  const following = id => new Set(T().follows.filter(f => f.follower === id).map(f => f.followee));
  const followers = id => T().follows.filter(f => f.followee === id).map(f => f.follower);
  const isFollowing = (a, b) => T().follows.some(f => f.follower === a && f.followee === b);
  const mutual = (a, b) => isFollowing(a, b) && isFollowing(b, a);
  const anonMine = () => new Set(T().anon_authors.filter(a => a.author === ME).map(a => a.post_id));
  const isMine = p => p && (p.author === ME || anonMine().has(p.id));
  const anonAuthor = p => { const a = T().anon_authors.find(x => x.post_id === p.id); return a ? P(a.author) : null; };
  const likes = id => T().likes.filter(l => l.post_id === id);
  const reposts = id => T().reposts.filter(r => r.post_id === id);
  const replies = id => T().posts.filter(p => p.parent_id === id);
  const quotes = id => T().posts.filter(p => p.quote_id === id);
  // liczniki z bazy (post_stats): nie pobieramy wszystkich polubień i wyświetleń na stronę
  const stat = (id, k) => { const p = POST(id); return p ? (p["c_" + k] || 0) : 0; };
  const views = id => stat(id, "views");
  const liked = id => T().likes.some(l => l.post_id === id && l.user_id === ME);
  const reposted = id => T().reposts.some(r => r.post_id === id && r.user_id === ME);
  const saved = id => T().bookmarks.some(b => b.post_id === id && b.user_id === ME);
  const helpedCount = id => T().help_offers.filter(o => o.user_id === id && o.rating === "good").length + T().posts.filter(q => q.best_reply && (POST(q.best_reply) || {}).author === id && !(POST(q.best_reply) || {}).anon).length;
  const myMutes = () => T().mutes.filter(m => m.user_id === ME && (!m.until || new Date(m.until) > Date.now()));
  // v20: wyciszone słowa działają jak blokada – posty, komentarze, relacje i prośby z tym słowem w ogóle się nie pokazują
  const wordMuted = (...txt) => { const ws = myMutes().filter(m => m.kind === "word" && m.value); if (!ws.length) return false; const t = txt.filter(Boolean).join(" ").toLowerCase(); return ws.some(m => t.includes(m.value.toLowerCase())); };
  const isMuted = id => myMutes().some(m => m.kind === "user" && m.value === id);
  // blokada działa w obie strony: nie widzicie nawzajem swoich treści i nie napiszecie do siebie
  const blockedIds = () => { const s2 = new Set(); T().blocks.forEach(b => { if (b.blocker === ME) s2.add(b.blocked); if (b.blocked === ME) s2.add(b.blocker); }); return s2; };
  const iBlocked = id => T().blocks.some(b => b.blocker === ME && b.blocked === id);
  function hidden(p) {
    if (p.held && p.author !== ME) return true;
    if (p.author && p.author !== ME && blockedIds().has(p.author)) return true;
    if (p.publish_at && new Date(p.publish_at) > Date.now() && p.author !== ME) return true;
    const mm = myMutes();
    if (p.author && mm.some(m => m.kind === "user" && m.value === p.author)) return true;
    return wordMuted(p.text, p.tag, p.poll && JSON.stringify(p.poll));
  }
  function canReply(p) {
    if (p && p.reply_policy === "none") return isAdmin();
    if (!p || p.reply_policy === "all" || isMine(p)) return true;
    if (p.reply_policy === "following") return !!p.author && isFollowing(p.author, ME);
    if (p.reply_policy === "mentioned") return (p.text || "").toLowerCase().includes("@" + meP().pseudo.toLowerCase());
    return true;
  }
  const POLICY = { all: ["Każdy może odpowiadać", "Wszyscy studenci z kampusu"], following: ["Tylko osoby, które obserwuję", "Odpowiedzą tylko ludzie, których obserwujesz"], mentioned: ["Tylko oznaczone osoby", "Odpowiedzą tylko osoby wspomniane przez @"], none: ["Nikt nie może odpowiadać", "Komentarze pod postem są wyłączone"] };
  const policyLock = { following: "Autor pozwala odpowiadać tylko osobom, które obserwuje.", mentioned: "Autor pozwala odpowiadać tylko oznaczonym osobom.", none: "Komentarze pod tym postem są wyłączone." };
  const activeStories = () => T().stories.filter(s => Date.now() - new Date(s.created_at).getTime() < 86400000).sort((a, b) => b.created_at.localeCompare(a.created_at));
  const storyReacts = id => T().story_reactions.filter(r => r.story_id === id).length;
  const storyPopular = s => storyReacts(s.id) >= STORY_POPULAR;
  // relacje: oficjalne dla wszystkich, zwykłe dla obserwujących, popularne dla każdego z etykietą
  const storyTagsMe = s => { const me = meP(); if (!me) return false; if ((s.tagged || []).includes(ME)) return true; if (s.as_team) return false; const txt = [s.text, s.title].filter(Boolean).join(" "); return mentionsIn(txt, me.pseudo) || !!taggedGroup(txt, s.author); };
  const visibleStories = () => activeStories().filter(s => !(s.author && blockedIds().has(s.author)) && (s.author === ME || !wordMuted(s.text, s.title, s.tag))).filter(s => s.official || s.author === ME || isFollowing(ME, s.author) || storyPopular(s) || storyTagsMe(s));
  function storyGroups() {
    const seen = seenStories(), map = new Map();
    visibleStories().forEach(s => {
      const off = s.as_team || isOff(P(s.author)), key = off ? "__team" : s.author;
      if (!map.has(key)) map.set(key, { key, who: off ? teamP() : P(s.author), stories: [] });
      map.get(key).stories.push(s);
    });
    const gs = [...map.values()].filter(g => g.who).map(g => {
      g.stories.sort((a, b) => a.created_at.localeCompare(b.created_at));
      g.unseen = g.stories.filter(x => !seen.has(x.id)).length;
      g.own = g.key === ME; g.team = g.key === "__team";
      g.official = g.stories.some(x => x.official);
      g.followed = !g.team && isFollowing(ME, g.key);
      g.popular = !g.own && !g.team && !g.official && !g.followed;
      g.last = g.stories[g.stories.length - 1];
      return g;
    });
    const rank = g => g.own ? 0 : g.team ? 1 : g.official ? 2 : g.popular ? (g.unseen ? 5 : 7) : (g.unseen ? 3 : 6);
    return gs.sort((a, b) => rank(a) - rank(b) || b.last.created_at.localeCompare(a.last.created_at));
  }
  const seenStories = () => new Set(lsJson("studnet.seen." + ME, []));
  const announcement = () => T().posts.filter(p => p.pinned_global && !p.parent_id).sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
  const authorLine = p => { const a = authorOf(p); return !a ? "incognito" : a.team ? "Oficjalne konto" : `${esc(subline(a))}`; };

  // „Nie interesuje mnie” – karta w miejscu posta (do odświeżenia strony)
  function hiddenCardHTML(p) {
    const a = !p.anon && !p.as_team ? P(p.author) : null;
    return `<div class="hid-card"><span class="hid-ic">${ic("eye")}</span><div><b>Ukryliśmy ten post</b><small>${a ? `Będziemy rzadziej pokazywać Ci podobne posty od @${esc(a.pseudo)}.` : "Nie pokażemy go już w Twoim feedzie."}</small>
      <div class="hid-acts"><button class="btn sm" data-act="unhidePost" data-id="${esc(p.id)}">Cofnij</button>${a && !isMuted(a.id) ? `<button class="btn sm" data-act="hideMute" data-id="${esc(a.id)}" data-post="${esc(p.id)}">Wycisz @${esc(a.pseudo)}</button>` : ""}</div></div></div>`;
  }
  function timeline(tab, kind) {
    const fol = following(ME), ann = announcement(), myCity = cityId(), now = Date.now(), offId = (OFF() || {}).id;
    const folPost = p => !!p.author && !p.anon && ((!p.as_team && fol.has(p.author)) || (p.as_team && !!offId && fol.has(offId)));
    const eng = p => (p.c_likes || 0) + 2 * (p.c_reposts || 0) + 2 * (p.c_quotes || 0) + 1.5 * (p.c_replies || 0) + 0.05 * (p.c_views || 0);
    const myUni = (meP() || {}).uni || "";
    const uniOf = p => p.as_team || p.anon ? myUni : ((P(p.author) || {}).uni || myUni);
    const tagOk = p => !kind || kind === "all" || (kind === "q" ? p.tag === "Pytanie" : kind === "e" ? p.tag === "Wydarzenie" : p.tag === "Ogłoszenie");
    const map = new Map();
    // na głównej tylko świeże: post (albo jego podanie dalej) z ostatnich 3 dni; starsze dalej są w wyszukiwarce i na profilach
    const FRESH = 3 * 86400000;
    const hidSet = new Set((T().post_hides || []).filter(h => !(U.justHid && U.justHid.has(h.post_id))).map(h => h.post_id));
    const hidBy = new Map(); (T().post_hides || []).forEach(h => { if (h.author && now - new Date(h.created_at).getTime() < 30 * 864e5) hidBy.set(h.author, (hidBy.get(h.author) || 0) + 1); });
    const add = (p, ts, by) => { const age = now - new Date(ts).getTime(); if (age > FRESH || age < 0) return; if (!p || hidSet.has(p.id)) return; if (p.parent_id || hidden(p) || (ann && p.id === ann.id) || !tagOk(p)) return; const cur = map.get(p.id); if (!cur || cur.ts < ts) map.set(p.id, { p, ts, by }); };
    T().posts.forEach(p => {
      if (p.parent_id) return;
      const followed = folPost(p);
      if (tab === "following") { if (followed || (p.author === ME && !p.as_team && !p.anon)) add(p, p.created_at, null); return; }
      // Dla Ciebie: wszystko; Twoja uczelnia i obserwowani wyżej, hity z innych uczelni też się przebijają
      add(p, p.created_at, null);
    });
    T().reposts.forEach(r => { if (fol.has(r.user_id) || r.user_id === ME) add(POST(r.post_id), r.created_at, r.user_id); });
    const list = [...map.values()];
    if (tab === "following") return list.sort((a, b) => b.ts.localeCompare(a.ts));
    // v20: zainteresowania z tego, co zaliczasz, podajesz dalej, zapisujesz i komentujesz (tylko w Twojej przeglądarce)
    const tw = new Map(), aw = new Map(), kw = new Map(); let sig = 0;
    const topics = p => { const o = new Set(); if (p.tag) o.add("t:" + p.tag); (String(p.text || "").match(/#[\p{L}\d_]{2,30}/gu) || []).forEach(h => o.add("h:" + h.toLowerCase())); return o; };
    const learn = (p, w) => { if (!p || p.author === ME) return; sig += w; if (p.author && !p.anon) aw.set(p.author, (aw.get(p.author) || 0) + w); topics(p).forEach(t => tw.set(t, (tw.get(t) || 0) + w));
      const a = p.author && !p.anon ? P(p.author) : null; if (a && a.kier) kw.set(a.kier, (kw.get(a.kier) || 0) + w); };
    T().likes.filter(l => l.user_id === ME).forEach(l => learn(POST(l.post_id), 1));
    T().reposts.filter(x => x.user_id === ME).forEach(x => learn(POST(x.post_id), 2));
    T().bookmarks.filter(x => x.user_id === ME).forEach(x => learn(POST(x.post_id), 1.5));
    T().posts.filter(c => c.parent_id && c.author === ME).forEach(c => learn(POST(c.parent_id), 1.5));
    const mx = m => Math.max(1, ...m.values()), MA = mx(aw), MT = mx(tw), MK = mx(kw);
    const affOf = p => { if (!sig) return 0; let a = 0; if (p.author && !p.anon) a += .5 * Math.min(1, (aw.get(p.author) || 0) / MA);
      let t = 0; topics(p).forEach(x => { t = Math.max(t, (tw.get(x) || 0) / MT); }); a += .3 * t;
      const au = p.author && !p.anon ? P(p.author) : null; if (au && au.kier) a += .2 * Math.min(1, (kw.get(au.kier) || 0) / MK); return a; };
    list.forEach(e => {
      const p = e.p, ageH = (now - new Date(e.ts).getTime()) / 3600000, en = eng(p);
      const followed = folPost(p);
      let mult = 1;
      if (p.official) mult *= ageH < 48 ? 8 : 2;
      if (followed || e.by) mult *= 3;
      if (p.author === ME) mult *= 1.5;
      if (uniOf(p) !== myUni && en < POST_VIRAL) mult *= 0.6;
      if (p.author && hidBy.get(p.author)) mult *= Math.pow(0.5, Math.min(3, hidBy.get(p.author))); // „Nie interesuje mnie”
      e.aff = affOf(p);
      e.score = (1 + en) / Math.pow(ageH + 2, 1.3) * mult * (1 + 2 * e.aff);
      if (!p.official && !followed && !e.by && p.author !== ME && en >= POST_VIRAL) {
        e.pop = uniOf(p) !== myUni ? "Popularne na Studnecie" : "Popularne na Twojej uczelni";
      }
    });
    list.sort((a, b) => b.score - a.score);
    // trochę odkrywania: co 6. miejsce świeży, mało znany post spoza Twoich obserwowanych (żeby nowe osoby też się przebijały)
    const niche = list.filter((e, i) => i >= 5 && !e.by && !folPost(e.p) && e.p.author !== ME && !e.p.official && eng(e.p) < 2 && now - new Date(e.ts).getTime() < 864e5).slice(0, 6);
    if (niche.length) { const rest = list.filter(e => !niche.includes(e)), out = []; let k = 0; rest.forEach((e, i) => { out.push(e); if ((i + 1) % 5 === 0 && k < niche.length) out.push(niche[k++]); }); while (k < niche.length) out.push(niche[k++]); return out; }
    return list;
  }

  function notifications() {
    const mine = new Set(T().posts.filter(isMine).map(p => p.id));
    const me = meP(), pr = nprefs(), out = [];
    if (pr.likes) {
      T().likes.forEach(l => { if (mine.has(l.post_id) && l.user_id !== ME) out.push({ k: "like", who: l.user_id, post: l.post_id, ts: l.created_at }); });
      T().reposts.forEach(r => { if (mine.has(r.post_id) && r.user_id !== ME) out.push({ k: "rp", who: r.user_id, post: r.post_id, ts: r.created_at }); });
    }
    T().posts.forEach(p => {
      if (isMine(p)) return;
      if (p.parent_id && mine.has(p.parent_id)) { if (pr.replies) out.push({ k: "reply", who: (p.as_team ? "__team" : p.author), post: p.id, ts: p.created_at }); }
      else if (p.quote_id && mine.has(p.quote_id)) { if (pr.replies) out.push({ k: "quote", who: (p.as_team ? "__team" : p.author), post: p.id, ts: p.created_at }); }
      else if (me && mentionsIn(p.text, me.pseudo)) { if (pr.mentions) out.push({ k: "men", who: (p.as_team ? "__team" : p.author), post: p.id, ts: p.created_at }); }
      else if (me && pr.mentions && !p.as_team) { const g = taggedGroup(p.text, p.author); if (g && !chatMuted("gp:" + g.gid)) out.push({ k: "gmen", who: p.anon ? null : p.author, post: p.id, ts: p.created_at, g: g.name }); }
    });
    if (me && pr.mentions) activeStories().forEach(s => {
      if (s.author === ME || s.as_team) return;
      const txt = [s.text, s.title].filter(Boolean).join(" ");
      if ((s.tagged || []).includes(ME) || mentionsIn(txt, me.pseudo)) out.push({ k: "smen", who: s.author, story: s.id, ts: s.created_at });
      else { const g = taggedGroup(txt, s.author); if (g) out.push({ k: "sgmen", who: s.author, story: s.id, ts: s.created_at, g: g.name }); }
    });
    // ktoś udostępnił moją relację (w której mnie oznaczył… albo ja jego) – zawsze
    activeStories().forEach(s => { if (!s.shared_from || s.author === ME) return; const o = T().stories.find(x => x.id === s.shared_from); if (o && o.author === ME && !o.as_team) out.push({ k: "sshare", who: s.author, story: s.id, ts: s.created_at }); });
    // v19: moderacja usunęła moją treść; ktoś chce mi pomóc; moja pomoc się przydała
    (T().mod_log || []).filter(m => m.author === ME && m.notify).forEach(m => out.push({ k: "mod", who: "__team", ts: m.created_at, note: m.reason, ex: m.excerpt, tt: m.target_type }));
    T().help_offers.forEach(o => { const h = T().help.find(x => x.id === o.help_id); if (!h) return;
      if (h.author === ME && o.user_id !== ME) out.push({ k: "hoff", who: o.user_id, ts: o.created_at, ht: h.title, dc: o.via === "discord" });
      if (o.user_id === ME && o.rating === "good" && o.rated_at) out.push({ k: "hgood", who: h.author, ts: o.rated_at, ht: h.title }); });
    (T().tutor_recs || []).forEach(r => { if (r.student === ME && r.status === "invited") out.push({ k: "recinv", who: r.tutor, ts: r.created_at, rid: r.id, sub: r.subject });
      if (r.tutor === ME && r.status === "published") out.push({ k: "recpub", who: r.student, ts: r.published_at || r.created_at, sub: r.subject }); });
    // decyzja w sprawie weryfikacji
    T().verify_requests.filter(v => v.user_id === ME && v.decided_at && v.status !== "pending").forEach(v => out.push({ k: v.status === "approved" ? "vok" : "vno", who: "__team", ts: v.decided_at, note: v.note }));
    if (pr.follows) T().follows.forEach(f => { if (f.followee === ME) out.push({ k: "fol", who: f.follower, ts: f.created_at }); });
    if (pr.stories) visibleStories().filter(s => s.author !== ME && (s.official || isFollowing(ME, s.author)) && !storyTagsMe(s)).forEach(s => out.push({ k: "story", who: s.as_team ? "__team" : s.author, story: s.id, ts: s.created_at }));
    // przypomnienia z kalendarza rocznika: na 24 h przed terminem
    const roc = (groupsList() || []).find(g => g.chat);
    if (roc) T().group_events.filter(e => e.gid === roc.gid).forEach(e => {
      const at = new Date(e.at).getTime(), nowT = Date.now();
      if (at > nowT && at - nowT < 86400000) out.push({ k: "date", ev: e, g: roc.key, ts: new Date(Math.max(at - 86400000, new Date(e.created_at).getTime())).toISOString() });
    });
    // v20: organizator zamknął wydarzenie, w którym brałeś udział
    T().event_rsvp.filter(x => x.user_id === ME && x.going).forEach(x => { const p = POST(x.post_id); if (p && evClosed(p) && p.author !== ME && p.event.closed_at) out.push({ k: "evclose", who: p.author, post: p.id, ts: p.event.closed_at }); });
    const res = out.sort((a, b) => b.ts.localeCompare(a.ts)).slice(0, 80);
    return dnd() ? res.filter(x => x.k === "date") : res;
  }
  const notifSeen = () => lsGet("studnet.notifSeen." + ME) || "1970";
  const nKey = x => [x.k, x.post || x.story || (x.ev && x.ev.id) || x.who || "", x.ts].join("|");
  const nRead = () => { try { return new Set(JSON.parse(lsGet("studnet.notifRead." + ME) || "[]")); } catch (e) { return new Set(); } };
  const isUn = (x, seen, rd) => x.ts > seen && !(rd || nRead()).has(nKey(x));
  const markOne = k => { const r = [...nRead()].slice(-300); if (!r.includes(k)) r.push(k); lsSet("studnet.notifRead." + ME, JSON.stringify(r)); };
  const unreadNotif = () => { const sn = notifSeen(), rd = nRead(); return notifications().filter(x => isUn(x, sn, rd)).length; };

  const dmStatus = id => (T().dm_status.find(x => x.user_id === ME && x.other === id) || {}).status || "";
  // „Odczytane”: druga osoba przeczytała rozmowę do tej wiadomości
  const seenBy = (id, iso) => { const r = T().dm_reads.find(x => x.user_id === id && x.other === ME); return !!r && r.last_read >= iso; };
  // bez wzajemnej obserwacji i bez akceptacji: jedna wiadomość, dopóki druga strona nie zaakceptuje (pilnuje też baza)
  // v20.6: limit jednej wiadomości obowiązuje (jeszcze nic nie wysłano) – info nad polem pisania
  const dmLimited = id => !isAdmin() && !mutual(ME, id) && dmStatus(id) !== "accepted" && !T().dm_status.some(x => x.user_id === id && x.other === ME && x.status === "accepted") && !T().messages.some(m => m.sender === id && m.recipient === ME);
  const dmLocked = id => !isAdmin() && !mutual(ME, id) && dmStatus(id) !== "accepted" && !T().dm_status.some(x => x.user_id === id && x.other === ME && x.status === "accepted") && T().messages.some(m => m.sender === ME && m.recipient === id);
  function conversations() {
    const map = new Map();
    T().messages.forEach(m => {
      if (m.sender !== ME && m.recipient !== ME) return;
      const other = m.sender === ME ? m.recipient : m.sender;
      if (blockedIds().has(other)) return;
      if (!map.has(other)) map.set(other, []);
      map.get(other).push(m);
    });
    const read = lsJson("studnet.dmRead." + ME, {});
    return [...map.entries()].map(([id, msgs]) => {
      msgs.sort((a, b) => a.created_at.localeCompare(b.created_at));
      const last = msgs[msgs.length - 1], st = dmStatus(id);
      const srv = (T().dm_reads.find(r => r.user_id === ME && r.other === id) || {}).last_read || "1970";
      const lr = srv > (read[id] || "1970") ? srv : (read[id] || "1970");
      const unread = msgs.filter(m => m.sender === id && m.created_at > lr).length;
      // Główne: obserwujecie się nawzajem albo zaakceptowałeś rozmowę. Prośba: pisze ktoś spoza Głównych.
      const main = mutual(ME, id) || st === "accepted";
      const request = !main && msgs.some(m => m.sender === id);
      return { id, msgs, last, unread, main, request, ignored: st === "ignored" };
    }).filter(c => P(c.id) && !c.ignored).sort((a, b) => b.last.created_at.localeCompare(a.last.created_at));
  }
  const unreadDm = () => dnd() ? 0 : conversations().reduce((a, c) => a + c.unread, 0);
  // tryb sesji: wycisza powiadomienia i wiadomości, zostają terminy i czat rocznika
  const dnd = () => lsGet("studnet.dnd." + ME) === "1";

  function trending() {
    const STOP = new Set("jest jestem będzie który która które tylko jeszcze może można przez kiedy bardzo także sobie wszystko dzisiaj jutro wczoraj gdzie jakby właśnie ktoś czegoś coś tego tych tutaj więc albo dlaczego potrzebujemy".split(" "));
    const cnt = new Map(), tags = new Map(), since = Date.now() - 3 * 86400000;
    T().posts.forEach(p => {
      if (new Date(p.created_at).getTime() < since || new Date(p.created_at) > Date.now()) return;
      const tx = (p.text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ");
      new Set((tx.match(/#[a-ząćęłńóśźż0-9_]{2,40}/g) || [])).forEach(w => tags.set(w, (tags.get(w) || 0) + 1));
      new Set(((tx).match(/[a-ząćęłńóśźż0-9]{5,}/g) || []).filter(w => !STOP.has(w))).forEach(w => cnt.set(w, (cnt.get(w) || 0) + 1));
    });
    const ht = [...tags.entries()].sort((a, b) => b[1] - a[1]);
    return [...ht, ...[...cnt.entries()].filter(([w]) => !tags.has("#" + w)).sort((a, b) => b[1] - a[1])].slice(0, 5);
  }
  // grupy liczone z profilu; gid jest stały, więc da się z grupy wyjść (tabela group_leaves)
  const left = (uid, gid) => T().group_leaves.some(x => x.user_id === uid && x.gid === gid);
  const slugOf = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[łŁ]/g, c => c === "ł" ? "l" : "L").split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join("").slice(0, 60);
  const chatMuted = key => (T().chat_mutes || []).some(c => c.user_id === ME && c.chat === key && (!c.until || new Date(c.until) > Date.now()));
  const chatSoundOff = key => chatMuted(key) || (T().chat_mutes || []).some(c => c.user_id === ME && c.chat === key && c.sound === false);
  // v19: role – Student / Przyszły student / Korepetytor
  const rolesOf = p => (p && Array.isArray(p.roles) && p.roles.length ? p.roles : ["student"]);
  const isStudent = p => rolesOf(p).includes("student");
  const isFuture = p => rolesOf(p).includes("future");
  const isTutor = p => rolesOf(p).includes("tutor");
  const isOther = p => rolesOf(p).includes("other"); // v25 (koncept 40): „Nie jestem studentem”
  function subline(p) {
    if (!p) return "";
    if (p.team) return p.kier || "";
    if (isStudent(p)) return `${p.kier} · ${p.rok} rok`;
    if (isFuture(p)) return `Przyszły student · ${p.kier}`;
    if (isTutor(p)) return `Korepetytor · ${(p.tutor_subjects || []).slice(0, 2).join(", ") || "przedmioty"}`;
    if (isOther(p)) return "Nie studiuje";
    return p.kier || "";
  }
  function groupsOf(m, all) {
    if (!m) return [];
    const uni = m.uni || "", su = p => (p.uni || "") === uni && isStudent(p);
    if (!isStudent(m)) {
      if (!isFuture(m)) return [];
      const kg = { key: "kand", gid: `kand|${uni}`, name: `Kandydaci · ${uni || "Studnet"}`, tag: "Kandydaci" + slugOf(uni).slice(0, 30), kind: "Przyszli studenci", icon: "sparkle", cls: "p", desc: `Osoby, które wybierają się na ${uni || "studia"}. Zapytaj o kierunki, rekrutację i życie na uczelni.`, match: p => isFuture(p) && (p.uni || "") === uni };
      kg.members = T().profiles.filter(p => kg.match(p) && !left(p.id, kg.gid)); kg.left = left(ME, kg.gid);
      return all || !kg.left ? [kg] : [];
    }
    const TR = { "Stacjonarne": "stacjonarnie", "Niestacjonarne": "niestacjonarnie", "Zjazdy weekendowe": "niestacjonarnie", "Online": "online" };
    const defs = [
      // rocznik: uczelnia + kierunek + rok + tryb. Tylko ta grupa ma czat i terminy (mniejszy harmider)
      { key: "c", gid: `c|${uni}|${m.kier}|${m.rok}|${m.tryb}`, name: `${subline(m)} · ${TR[m.tryb] || m.tryb}`, tag: slugOf(m.kier) + m.rok + "rok" + slugOf(TR[m.tryb] || m.tryb), kind: "Twój rocznik", icon: "chat", cls: "g", chat: true, desc: `Twoi ludzie z roku: ${m.kier}, ${m.rok} rok, ${(TR[m.tryb] || m.tryb)}${uni ? ", " + uni : ""}. Tu jest czat i wspólny kalendarz kolokwiów i egzaminów.`, match: p => su(p) && p.kier === m.kier && p.rok === m.rok && p.tryb === m.tryb },
      { key: "k", gid: `k|${uni}|${m.kier}`, name: m.kier, tag: slugOf(m.kier), kind: "Cały kierunek", icon: "cap", cls: "p", desc: "Wszystkie roczniki Twojego kierunku.", match: p => su(p) && p.kier === m.kier },
      { key: "all", gid: `u|${uni}`, name: uni || "Cały Studnet", tag: slugOf(uni), kind: "Twoja uczelnia", icon: "map", cls: "g", desc: "Wszyscy ze Studnetu z Twojej uczelni.", match: su, global: true },
      { key: "t", gid: `t|${uni}|${m.tryb}`, name: m.tryb, tag: slugOf(m.tryb), kind: "Tryb studiów", icon: "cal", cls: "", desc: "Ludzie z tym samym trybem studiów.", match: p => su(p) && p.tryb === m.tryb }
    ];
    return defs.filter(g => g.tag).map(g => ({ ...g, left: left(m.id, g.gid), members: T().profiles.filter(p => g.match(p) && !left(p.id, g.gid)) })).filter(g => all || !g.left);
  }
  const groupsList = all => groupsOf(meP(), all);

  /* =================== routing =================== */
  const route = () => {
    // czyste adresy: /app, /app/post/ID, /app/groups/c … (stare linki z # też działają)
    const pth = location.pathname.replace(/^\/app(\.html)?\/?/, "").replace(/\/+$/, "");
    const h = decodeURIComponent(pth ? pth.replace("/", "-") : (location.hash.slice(1) || "home"));
    const [v, ...rest] = h.split("-"); return { v, arg: rest.join("-") };
  };
  // v24.2: krótki link do posta (gdy post ma kod), inaczej długi
  const postUrl = p => location.origin + (p && p.short ? "/p/" + p.short : "/app/post/" + p.id);
  const pathOf = h => { const i = h.indexOf("-"); return "/app" + (h === "home" ? "" : "/" + (i < 0 ? h : h.slice(0, i) + "/" + h.slice(i + 1))); };
  const go = h => {
    $("layer").innerHTML = ""; U.modalCtx = null;
    const url = pathOf(h);
    if (location.pathname === url && !location.hash) { render(); return; }
    history.pushState(null, "", url); onNav();
  };
  // stary link z # (np. /app#post-1) zamieniamy na czysty adres
  if (location.hash.length > 1) history.replaceState(null, "", pathOf(decodeURIComponent(location.hash.slice(1))));
  window.addEventListener("popstate", () => onNav());
  const onNav = () => { closeMention(); U.confirmDelete = false; U.replyTo = null; U.reply = null; if (U.rec) A.recCancel(); render(); window.scrollTo(0, 0); };

  /* =================== szkielet =================== */
  const NAV = () => {
    const items = [["home", "Strona główna", "home"], ["search", "Szukaj", "search"], ["help", "Szukam pomocy", "hand"], ["events", "Wydarzenia", "cal"], ["groups", "Grupy", "users"], ["dm", "Wiadomości", "chat", unreadDm()], ["notif", "Powiadomienia", "bell", unreadNotif()], ["profile", "Mój profil", "user"], ["saved", "Zapisane", "bookmark"]];
    if (isStaff()) items.push(["admin", isAdmin() ? "Panel admina" : "Panel moda", "shield", T().reports.length + T().posts.filter(p => p.held).length]);
    return items;
  };
  const isOn = (v, r) => v === r.v || (v === "profile" && r.v === "u" && r.arg === ME) || (v === "dm" && (r.v === "chat" || r.v === "gchat")) || (v === "help" && r.v === "helpd");
  function shell(page) {
    const r = route(), m = meP(), th = effectiveTheme();
    const navHTML = NAV().map(([v, l, i, b]) => `<button class="${isOn(v, r) ? "on" : ""}" data-act="${v === "soon" ? "soon" : "go"}" data-v="${v}">${ic(i)}<span>${l}</span>${b ? `<span class="badge-n ${v === "soon" ? "soft" : ""}">${b}</span>` : ""}</button>`).join("");
    const un = unreadNotif(), ud = unreadDm();
    return `
    <div class="app">
      <aside class="side">
        <button class="logo-link" data-act="go" data-v="home" aria-label="Strona główna">${logo()}</button>
        <nav class="nav" aria-label="Menu">${navHTML}</nav>
        <button class="btn primary add-btn" data-act="addSheet">${ic("plus")}<span>Dodaj coś od siebie</span></button>
        <div class="side-foot">
          <button class="me-card" data-act="go" data-v="profile">${av(m)}<div><b><span class="nm">${esc(m.name)}</span>${vf(m)}</b><span>@${esc(m.pseudo)}</span></div></button>
          ${socIcons()}
          <p class="disclaimer">Studnet jest niezależnym projektem studenckim i nie jest powiązany z żadną uczelnią.</p>
        </div>
      </aside>
      <div class="main">
        <header class="top">
          <div class="top-title"><span class="eyebrow">${page.eyebrow || ""}</span><h1>${page.title}</h1></div>
          ${page.head || ""}
          <div class="popwrap"><button class="ib" data-act="pop" data-v="bell" aria-label="Powiadomienia" aria-haspopup="dialog">${ic("bell")}${un ? `<span class="ping"></span>` : ""}</button></div>
          <div class="popwrap"><button class="ib" data-act="pop" data-v="me" aria-label="Menu konta" aria-haspopup="menu" style="width:auto">${av(m, "sm")}</button></div>
        </header>
        <header class="mtop">${page.mtop}</header>
        <div class="content ${page.nonav ? "nonav" : ""}" style="${page.rail ? "" : "grid-template-columns:minmax(0,1fr)"}">
          <div class="col">${page.body}</div>
          ${page.rail ? `<aside class="rail">${page.rail}</aside>` : ""}
        </div>
      </div>
    </div>
    ${page.nonav ? "" : `<nav class="bnav" aria-label="Menu">
      <button class="${isOn("home", r) ? "on" : ""}" data-act="go" data-v="home">${ic("home")}Główna</button>
      <button class="${isOn("help", r) ? "on" : ""}" data-act="go" data-v="help">${ic("hand")}Pomoc</button>
      <button data-act="addSheet" aria-label="Dodaj"><span class="plus">${ic("plus")}</span></button>
      <button class="${isOn("dm", r) ? "on" : ""}" data-act="go" data-v="dm">${ic("chat")}Czat${ud ? `<span class="nb"><span class="badge-n">${ud}</span></span>` : ""}</button>
      <button class="${isOn("profile", r) ? "on" : ""}" data-act="go" data-v="profile">${ic("user")}Profil</button>
    </nav>`}`;
  }
  const mBack = (title, right = "") => `<button class="ib" data-act="back" aria-label="Wróć">${ic("back")}</button><h1>${title}</h1>${right}`;
  const mTitle = (title, right = "") => `<h1>${title}</h1>${right}`;

  /* =================== karty: post, pomoc =================== */
  function quoteHTML(q) {
    if (!q) return `<div class="quote"><span class="muted small">Ten post został usunięty.</span></div>`;
    const a = authorOf(q), img = safeImg(q.img), [t1, t2r] = q.tag ? splitTitle(q.text) : [null, q.text], sg = splitGif(t2r), t2 = sg.text;
    return `<div class="quote" data-open="post-${esc(q.id)}"><div class="qh">${av(a, "xs")}<b>${a ? esc(a.name) : "Anonimowy student"}</b><span>· ${ago(q.created_at)}</span></div>
      ${t1 ? `<b>${esc(t1)}</b>` : ""}${t2 ? `<div class="p-text">${richText(t2)}</div>` : ""}${img ? postMedia(q, img) : q.nsfw ? "" : gifHTML(sg.gif)}</div>`;
  }
  // wydarzenie: kiedy, gdzie, „Biorę udział / Nie idę” z licznikami
  const rsvps = id => T().event_rsvp.filter(r => r.post_id === id);
  function eventHTML(p) {
    if (p.tag !== "Wydarzenie" || !p.event || !p.event.when) return "";
    if (evClosed(p)) return `<div class="event closed"><div class="ev-info"><b>${ic("check")} Wydarzenie zakończone</b><small>Organizator zamknął wydarzenie – grupa i czat wydarzenia zostały usunięte.</small></div></div>`;
    const d = new Date(p.event.when), past = d < Date.now(), rs = rsvps(p.id), mine = rs.find(r => r.user_id === ME);
    const going = rs.filter(r => r.going).length, not = rs.length - going;
    const day = d.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" }), hh = d.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    return `<div class="event"><div class="ev-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString("pl-PL", { month: "short" }).replace(".", "")}</span></div>
      <div class="ev-info"><b>${esc(day)}, ${esc(hh)}</b>${p.event.where ? `<span>${ic("map")} ${esc(p.event.where)}</span>` : ""}<small>${going} ${plural(going, "osoba bierze", "osoby biorą", "osób bierze")} udział${not ? ` · ${not} nie ${not === 1 ? "idzie" : "idą"}` : ""}${past ? " · już się odbyło" : ""}</small></div>
      ${(() => { const g = eventGroups().find(x => x.eid === p.id); return g ? `<div class="ev-grp"><button class="btn sm" data-act="go" data-v="gchat-${esc(g.key)}">${ic("chat")} Czat wydarzenia · ${g.members.length}</button>${p.author === ME ? `<button class="btn sm danger" data-act="evClose" data-id="${esc(p.id)}">Zamknij wydarzenie</button>` : ""}</div>` : ""; })()}
      ${past ? "" : `<div class="ev-btns"><button class="btn sm ${mine && mine.going ? "primary" : ""}" data-act="rsvp" data-id="${esc(p.id)}" data-v="1" aria-pressed="${!!(mine && mine.going)}">${ic("check")} Biorę udział</button><button class="btn sm ${mine && !mine.going ? "on-no" : ""}" data-act="rsvp" data-id="${esc(p.id)}" data-v="0" aria-pressed="${!!(mine && !mine.going)}">Nie idę</button></div>`}</div>`;
  }
  function pollHTML(p) {
    const poll = p.poll; if (!poll || !Array.isArray(poll.options)) return "";
    const votes = T().votes.filter(v => v.post_id === p.id), mine = votes.filter(v => v.user_id === ME).map(v => v.opt);
    const voters = new Set(votes.map(v => v.user_id)).size;
    const ended = poll.ends && new Date(poll.ends) < new Date(), left = poll.ends ? Math.max(0, new Date(poll.ends) - Date.now()) : 0;
    const leftTxt = ended ? "Zakończona" : left > 86400000 ? `Zostało ${Math.ceil(left / 86400000)} dni` : `Zostało ${Math.ceil(left / 3600000)} godz.`;
    const meta = `${voters} ${plural(voters, "głos", "głosy", "głosów")} · ${leftTxt}`;
    if (mine.length || ended) return `<div class="poll">${poll.options.map((o, i) => { const c = votes.filter(v => v.opt === i).length, pct = voters ? Math.round(c / voters * 100) : 0;
      return `<div class="res ${mine.includes(i) ? "mine" : ""}"><i style="width:${pct}%"></i><span>${esc(o)}${mine.includes(i) ? " ✓" : ""}</span><span>${pct}%</span></div>`; }).join("")}
      <div class="pm">${meta}${mine.length && !ended ? ` · <button data-act="unvote" data-id="${esc(p.id)}">Zmień głos</button>` : ""}</div></div>`;
    if (poll.multi) return `<div class="poll">${poll.options.map((o, i) => `<label class="chk"><input type="checkbox" data-pollopt="${esc(p.id)}" value="${i}"> ${esc(o)}</label>`).join("")}
      <button class="btn primary sm" data-act="voteMulti" data-id="${esc(p.id)}" style="align-self:flex-start">Głosuj</button><div class="pm">${meta} · można wybrać kilka</div></div>`;
    return `<div class="poll">${poll.options.map((o, i) => `<button class="opt" data-act="vote" data-id="${esc(p.id)}" data-opt="${i}">${esc(o)}</button>`).join("")}<div class="pm">${meta}</div></div>`;
  }
  function postHTML(p, o = {}) {
    if (!p) return "";
    const a = authorOf(p), img = safeImg(p.img);
    const lc = stat(p.id, "likes"), rc = stat(p.id, "reposts") + stat(p.id, "quotes"), cc = Math.max(stat(p.id, "replies"), replies(p.id).length);
    let ctx = "";
    if (o.by) { const b = P(o.by); ctx = `<div class="p-ctx">${ic("repost")} ${o.by === ME ? "Podałeś dalej" : esc(b ? b.name : "Ktoś") + " podał(a) dalej"}</div>`; }
    else if (p.publish_at && new Date(p.publish_at) > Date.now()) ctx = `<div class="p-ctx pin">${ic("clock")} Zaplanowany na ${esc(new Date(p.publish_at).toLocaleString("pl-PL", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))} · widzisz go tylko Ty${p.author === ME ? ` · <button class="lnk" data-act="schedEdit" data-id="${esc(p.id)}">Zmień</button>` : ""}</div>`;
    else if (o.pinnedProfile) ctx = `<div class="p-ctx pin">${ic("pin")} Przypięty</div>`;
    else if (p.pinned_global && !o.detail) ctx = `<div class="p-ctx pin">${ic("pin")} Przypięte przez adminów</div>`;
    else if (p.official && !o.detail) ctx = `<div class="p-ctx pin">${ic("mega")} Od Studnetu · dla wszystkich</div>`;
    else if (o.pop) ctx = `<div class="p-ctx hot">${ic("chart")} ${esc(o.pop)}</div>`;
    const parent = p.parent_id && !o.detail ? POST(p.parent_id) : null;
    const [title, bodyRaw] = p.tag ? splitTitle(p.text) : [null, p.text], sg = img ? { text: bodyRaw, gif: "" } : splitGif(bodyRaw), body = sg.text;
    const tagLine = p.tag ? `<div class="p-tag"><b class="${p.tag === "Ogłoszenie" ? "ann" : p.tag === "Wydarzenie" ? "ev" : ""}">${ic(p.tag === "Pytanie" ? "help" : p.tag === "Wydarzenie" ? "cal" : "mega")} ${esc(p.tag)}</b><span>· ${a ? "@" + esc(a.pseudo) : "incognito"}</span>${p.best_reply ? `<span class="solved">${ic("check")} Rozwiązane</span>` : ""}</div>`
      : parent ? `<div class="p-tag"><span>W odpowiedzi do <span class="mention">@${esc(authorOf(parent) || { pseudo: "incognito" }).pseudo}</span></span></div>` : "";
    const adminWho = p.anon && isAdmin() ? (() => { const x = anonAuthor(p); return `<div class="admin-who">Widoczne tylko dla adminów: autor @${esc(x ? x.pseudo : "nieznany")}</div>`; })()
      : p.as_team && isAdmin() ? `<div class="admin-who">Widoczne tylko dla adminów: opublikował(a) @${esc((P(p.author) || {}).pseudo || "?")}</div>` : "";
    const heldNote = p.held ? `<div class="held-note">${ic("flag")} Ukryty po zgłoszeniach. Widzisz go tylko Ty${isStaff() ? " i moderacja" : ""}, dopóki moderator go nie sprawdzi.</div>` : "";
    return `<article class="post ${p.tag === "Pytanie" ? "q" : ""} ${o.detail ? "detail" : ""}" data-pid="${esc(p.id)}" ${o.detail ? "" : `data-open="post-${esc(p.id)}"`}>
      ${ctx}
      ${heldNote}
      <div class="p-head">${a ? `<span data-act="openUser" data-id="${esc(a.id)}" style="cursor:pointer">${av(a)}</span>` : av(a)}
        <div class="who"><b>${a ? esc(a.name) + " " + vf(a) : "Anonimowy student"}</b><span>${authorLine(p)} · ${ago(p.created_at)}${p.edited_at ? " · edytowano" : ""}</span></div>
        <button class="ib" data-act="postMenu" data-id="${esc(p.id)}" aria-label="Więcej opcji">${ic("dots")}</button></div>
      ${tagLine}
      <div class="p-body">
        ${title ? `<h3 class="p-title">${esc(title)}</h3>` : ""}
        ${body ? `<div class="p-text">${richText(body)}</div>` : ""}
        ${img ? postMedia(p, img, "Zdjęcie w poście") : sg.gif ? (p.nsfw ? nsfwMedia(p.id, sg.gif) : gifHTML(sg.gif)) : embHTML((o.detail ? "d:" : "") + p.id, body)}
        ${pollHTML(p)}
        ${eventHTML(p)}
        ${p.quote_id ? quoteHTML(POST(p.quote_id)) : ""}
        ${p.note ? `<div class="note-box"><div class="nb">${ic("info")} Sprostowanie od adminów</div><p>${esc(p.note)}</p></div>` : ""}
        ${adminWho}
        ${o.detail ? `<div class="p-meta-full">${esc(fullDate(p.created_at))} · ${n(views(p.id))} wyświetleń${POLICY[p.reply_policy] && p.reply_policy !== "all" ? " · " + POLICY[p.reply_policy][0] : ""}</div>` : ""}
      </div>
      <div class="p-acts">
        <button class="act like ${liked(p.id) ? "on" : ""}" data-act="like" data-id="${esc(p.id)}" aria-pressed="${liked(p.id)}">${ic("thumb")}<span class="lbl">Zaliczam</span><b>${lc || ""}</b></button>
        <button class="act ${p.reply_policy === "none" ? "off" : ""}" data-act="reply" data-id="${esc(p.id)}" aria-label="${p.reply_policy === "none" ? "Komentarze wyłączone" : "Komentarze"}">${ic(p.reply_policy === "none" ? "lock" : "chat")}<span>${cc || ""}</span></button>
        <button class="act rp ${reposted(p.id) ? "on" : ""}" data-act="repostMenu" data-id="${esc(p.id)}" aria-label="Podaj dalej">${ic("repost")}<span>${rc || ""}</span></button>
        <span class="act views" title="Wyświetlenia">${ic("eye")}<span>${n(views(p.id))}</span></span>
        <span class="spacer"></span>
        <button class="act bm ${saved(p.id) ? "on" : ""}" data-act="bookmark" data-id="${esc(p.id)}" aria-label="${saved(p.id) ? "Usuń z zapisanych" : "Zapisz"}" aria-pressed="${saved(p.id)}">${ic("bookmark")}</button>
        <button class="act" data-act="share" data-id="${esc(p.id)}" aria-label="Udostępnij">${ic("share")}</button>
      </div></article>`;
  }
  function helpFeedCard(h) {
    const a = P(h.author);
    return `<div class="helpcard" data-open="helpd-${esc(h.id)}"><div class="row"><span class="pill purple">Szukam pomocy</span>${ic("arrow", "arr")}</div>
      <h3>${esc(h.title)}</h3><div class="row"><span class="muted">${esc([h.subject, a && a.kier].filter(Boolean).join(" · "))}</span>${helpDone(h) ? HELP_DONE : h.author === ME ? "" : `<button class="can" data-act="offer" data-id="${esc(h.id)}">Mogę pomóc ${ic("arrow")}</button>`}</div></div>`;
  }
  const helpDone = h => h.status === "done";
  const helpActive = h => !helpDone(h) && Date.now() - new Date(h.created_at).getTime() < 14 * 86400000;
  const HELP_DONE = `<span class="h-done">${"✓"} Pomoc znaleziona</span>`;
  function helpCard(h) {
    const a = P(h.author), mine = h.author === ME;
    return `<article class="card hcard" data-open="helpd-${esc(h.id)}">
      <div class="row" style="justify-content:space-between"><span class="pill purple">${esc(catName(h.cat))}</span><span class="status ${helpActive(h) ? "" : "off"}">${helpActive(h) ? "Aktualne" : helpDone(h) ? "Nieaktualne" : "Archiwalne"}</span></div>
      <h3>${esc(h.title)}</h3>
      ${h.descr ? `<p class="hdesc">${esc(h.descr.length > 150 ? h.descr.slice(0, 150) + "…" : h.descr)}</p>` : ""}
      <div class="row">${av(a, "sm")}<b style="font-weight:600">${esc(a ? a.name : "?")}</b><span class="spacer"></span><span class="faint small">${ago(h.created_at)}</span></div>
      <div class="hfoot"><span class="muted small">${esc(a ? `${subline(a)}` : "")}</span>
        ${helpDone(h) ? HELP_DONE : mine ? `<span class="muted small">${T().help_offers.filter(o => o.help_id === h.id).length} chętnych</span>` : `<button class="can" data-act="offer" data-id="${esc(h.id)}">Mogę pomóc ${ic("arrow")}</button>`}</div>
    </article>`;
  }
  function personRow(p, chev = true) {
    if (isOff(p)) { const t = teamP(), fol = isFollowing(ME, p.id);
      return `<div class="prow" data-open="u-${esc(p.id)}">${av(t, "lg")}<div class="pi"><b>Studnet <span class="vf" aria-label="Oficjalne konto">${ic("check")}</span></b><span>@${esc(p.pseudo)} · Oficjalne konto</span></div>
        ${p.id === ME ? "" : chev ? ic("chev", "chev") : fol ? `<button class="btn sm following" data-act="unfollow" data-id="${esc(p.id)}">Obserwujesz</button>` : `<button class="btn sm primary" data-act="follow" data-id="${esc(p.id)}">Obserwuj</button>`}</div>`; }
    const fol = isFollowing(ME, p.id);
    return `<div class="prow" data-open="u-${esc(p.id)}">${av(p, "lg")}<div class="pi"><b>${esc(p.name)} ${vf(p)}</b><span>@${esc(p.pseudo)}${isFollowing(p.id, ME) && p.id !== ME ? " · obserwuje Cię" : ""}</span><span>${esc(subline(p))}</span></div>
      ${p.id === ME ? "" : chev ? ic("chev", "chev") : fol ? `<button class="btn sm following" data-act="unfollow" data-id="${esc(p.id)}">Obserwujesz</button>` : `<button class="btn sm primary" data-act="follow" data-id="${esc(p.id)}">Obserwuj</button>`}</div>`;
  }

  /* =================== prawa kolumna =================== */
  // v24 (koncept 37 A): „Ludzie, których możesz kojarzyć” – miks: Twój kierunek/rok, popularni na uczelni, często odwiedzane profile.
  // 3 osoby losowo z ~15 najlepiej dopasowanych; co odświeżenie (i po ↻) inne.
  U.sugSeed = U.sugSeed || Math.floor(Math.random() * 1e9);
  let popRank = null, popAsk = 0;
  const loadPop = () => { if (popAsk && Date.now() - popAsk < 10 * 60000) return; popAsk = Date.now();
    DB.rpc("popular_profiles", {}).then(r => { const L = Array.isArray(r) ? r : (r && r.data) || []; const first = !popRank; popRank = new Map(L.map((x, i) => [typeof x === "string" ? x : x.popular_profiles || x.profile, i])); if (first && L.length) render(); }).catch(() => { popRank = popRank || new Map(); }); };
  function suggestPeople(fol, m) {
    loadPop(); const bl = blockedIds(), pr = popRank || new Map();
    const C = T().profiles.filter(p => p.id !== ME && !fol.has(p.id) && !bl.has(p.id) && !p.banned && !isOff(p) && (p.pseudo || "").toLowerCase() !== "studnet").map(p => {
      const sameK = p.kier && p.kier === m.kier, sameR = sameK && String(p.rok) === String(m.rok), sameU = p.uni && p.uni === m.uni, fl = followers(p.id).length, rank = pr.has(p.id) ? pr.get(p.id) : -1;
      const score = (sameR ? 6 : sameK ? 4.5 : 0) + (sameU ? 2 : 0) + (rank >= 0 ? 3.5 * (1 - rank / 100) : 0) + Math.min(3, fl / 4) + (p.city && p.city === m.city ? .5 : 0);
      // popularni (często odwiedzani albo z obserwującymi): „🔥 Popularne”; reszta: kierunek i rok
      const why = (rank >= 0 && rank < 30) || fl >= 3 ? "🔥 Popularne" : isStudent(p) ? `🎓 ${esc(p.kier || "Studnet")}${p.rok ? " · " + esc(String(p.rok)) + " rok" : ""}` : esc(subline(p));
      return { p, why, score };
    }).filter(x => x.score > 0 || T().profiles.length < 40).sort((a, b) => b.score - a.score || a.p.id.localeCompare(b.p.id)).slice(0, 15);
    let seed = U.sugSeed; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const pool = C.slice(); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const out = pool.slice(0, 3).sort((a, b) => b.score - a.score); out.more = C.length > 3; return out;
  }
  function railDefault() {
    const fol = following(ME), m = meP();
    const sug = suggestPeople(fol, m);
    const tr = trending();
    return `
      <div class="promo"><span class="eyebrow">Dobrze być razem</span><div class="art">${ic("hand")}</div>
        <h3>Mała pomoc. Duża różnica.</h3><p>Masz notatki albo ogarniasz temat? Ktoś właśnie tego potrzebuje.</p>
        <button class="btn" data-act="go" data-v="help">${ic("arrow")}<span>Zobacz prośby</span></button></div>
      <div class="stack" style="gap:6px"><div class="sec-h"><h3>Twoje grupy</h3><button class="link-btn" data-act="go" data-v="groups">Wszystkie ${ic("arrow")}</button></div>
        ${groupsList().slice(0, 2).map(g => `<button class="rail-item" data-act="go" data-v="groups-${g.key}"><span class="gicon ${g.cls}">${ic(g.icon)}</span><div><b>${esc(g.name)}</b><span>${g.members.length} ${plural(g.members.length, "student", "studentów", "studentów")}</span></div></button>`).join("")}</div>
      ${tr.length ? `<div class="rail-sep"></div><div class="stack" style="gap:6px"><h3 style="font-size:1.15rem;font-weight:800">Na czasie na uczelni</h3>
        ${tr.map(([w, c]) => `<button class="rail-item" data-act="searchFor" data-q="${esc(w)}"><div><b>${esc(w)}</b><span>${c} ${plural(c, "post", "posty", "postów")}</span></div></button>`).join("")}</div>` : ""}
      ${sug.length ? `<div class="rail-sep"></div><div class="stack" style="gap:6px"><div class="sug-h"><div><h3 style="font-size:1.15rem;font-weight:800">Ludzie, których możesz kojarzyć</h3><p class="muted small">Co odświeżenie – inne osoby</p></div>${sug.more ? `<button class="sug-sh" data-act="sugShuffle" aria-label="Pokaż innych" title="Pokaż innych">${ic("refresh")}</button>` : ""}</div>
        ${sug.map(({ p, why }) => `<div class="rail-item" data-open="u-${esc(p.id)}" style="cursor:pointer">${av(p)}<div><b>${esc(p.name)} ${vf(p)}</b><span class="sug-why">${why}</span></div><button class="btn sm primary" data-act="follow" data-id="${esc(p.id)}">Obserwuj</button></div>`).join("")}</div>` : ""}
      <div class="rail-sep"></div><div class="closed">${ic("shield")}<span>Społeczność studentów.<br>Zero hejtu, sami swoi.</span></div>`;
  }

  /* =================== strony =================== */
  function storyCards() {
    const gs = storyGroups();
    const hasOwn = gs.some(g => g.own);
    const tile = (g, i) => { const s = g.last, img = safeImg(s.img);
      const label = g.own ? "Twoja relacja" : g.who.name;
      return `<button class="story ${g.unseen ? "new" : ""}" data-act="openStoryGroup" data-g="${i}" style="${img ? "" : `background:${STORY_BG[i % STORY_BG.length]}`}">${img ? thumbHTML(img) : `<span class="mark">${esc(((s.title || s.text || "S").match(/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/) || ["S"])[0].toUpperCase())}</span>`}
        <span class="sav">${av(g.who, "xs")}</span>${g.stories.length > 1 ? `<span class="cnt">${g.stories.length}</span>` : ""}
        <span class="st">${g.popular ? `<span class="pop">Popularne</span>` : ""}<b>${esc(label)}</b><span>${ago(s.created_at, true)}</span></span></button>`; };
    return `${hasOwn ? "" : `<button class="story add" data-act="newStory"><span class="plus-c">${ic("plus")}</span><b>Dodaj<br>relację</b><span>Na 24 h</span></button>`}${gs.map(tile).join("")}`;
  }
  // relacje jak na IG: kółka z avatarem, podpis pod spodem
  function storyCircles() {
    const gs = storyGroups(), m = meP(), own = gs.findIndex(g => g.own);
    const add = own < 0 ? `<button class="sc add" data-act="newStory"><span class="ring">${av(m)}<i>${ic("plus")}</i></span><b>Twoja relacja</b></button>` : "";
    return add + gs.map((g, i) => `<button class="sc ${g.unseen && !g.own ? "new" : ""}" data-act="openStoryGroup" data-g="${i}" title="${esc(g.who.name)}"><span class="ring">${av(g.who)}${g.stories.length > 1 ? `<em>${g.stories.length}</em>` : ""}${g.own ? `<i class="sc-plus" data-act="newStory" role="button" aria-label="Dodaj kolejną relację" title="Dodaj kolejną relację">${ic("plus")}</i>` : ""}</span><b>${g.own ? "Twoja relacja" : esc(g.who.pseudo || g.who.name)}</b>${g.popular ? `<small>Popularne</small>` : ""}</button>`).join("");
  }
  // v20: Discord i Instagram w aplikacji (ten sam wygląd co na stronie logowania)
  const SOC_SVG = { dc: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.3 5.4A16.6 16.6 0 0 0 15.2 4l-.5 1a15.3 15.3 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.4C2.1 9.3 1.4 13 1.8 16.7a16.7 16.7 0 0 0 5 2.6l1.1-1.7a10.8 10.8 0 0 1-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.6 16.6 0 0 0 5-2.6c.5-4.3-.8-8-2.9-11.3ZM8.7 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/></svg>`, ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none"/></svg>` };
  const socUrl = k => (window.STUDNET_CONFIG || {})[k === "dc" ? "DISCORD_URL" : "INSTAGRAM_URL"] || "";
  const dcSoon = () => !socUrl("dc");
  const dcLinkAttr = cls => dcSoon() ? `class="${cls} soon" role="button" tabindex="0" data-act="dcSoon" data-tip="Discord Studnetu – wkrótce"` : `class="${cls}" href="${esc(socUrl("dc"))}" target="_blank" rel="noopener"`;
  const socIcons = () => `<div class="side-soc"><a ${dcLinkAttr("lsoc dc")} aria-label="Discord Studnetu">${SOC_SVG.dc}</a><a class="lsoc ig" href="${esc(socUrl("ig"))}" target="_blank" rel="noopener" aria-label="Instagram Studnetu" title="Instagram">${SOC_SVG.ig}</a><span>Dołącz do nas</span></div>`;
  const dcLink = () => (T().discord_links || []).find(l => l.user_id === ME);
  function socCardHTML() {
    if (dcSoon()) return `<div class="card set soc-set"><h3>Społeczność Studnetu</h3>
        <div class="soc-row"><span class="soc-ic dc">${SOC_SVG.dc}</span><div><b>Discord <span class="soon-pill">Wkrótce</span></b><span class="muted small">Nasz serwer na Discordzie jest prawie gotowy. Niedługo połączysz tu konto i wejdziesz jednym kliknięciem – z pseudonimem i rolami ze Studnetu.</span></div></div></div>`;
    const l = dcLink();
    return `<div class="card set soc-set"><h3>Społeczność Studnetu</h3>
        <div class="soc-row"><span class="soc-ic dc">${SOC_SVG.dc}</span><div><b>Discord</b>${l
          ? `<span class="muted small"><span class="dc-on">● Połączono</span> jako <b>${esc(l.discord_name || "konto Discord")}</b>. Nick i role ustawiają się same według profilu.</span>`
          : `<span class="muted small">Połącz konto, a serwer odblokuje się sam – z Twoim pseudonimem i rolami (Student, miasto, Korepetytor).</span>`}</div></div>
        <div class="soc-btns">${l
          ? `<a class="btn dc-btn" href="${esc(socUrl("dc"))}" target="_blank" rel="noopener">${SOC_SVG.dc} Otwórz serwer</a><button class="btn" data-act="dcUnlink">Odłącz</button>`
          : `<button class="btn dc-btn" data-act="dcConnect">${SOC_SVG.dc} Połącz z Discordem</button><a class="btn" href="${esc(socUrl("dc"))}" target="_blank" rel="noopener">Otwórz serwer</a>`}</div>
      </div>`;
  }
  function mobileMenu() {
    modal(`<div class="modal-b" style="padding-top:20px"><div class="sheet-h"><div><span class="eyebrow">Menu</span><h2>Gdzie idziemy?</h2></div><button class="xbtn" data-act="closeModal" aria-label="Zamknij">${ic("x")}</button></div>
      <nav class="mmenu">${NAV().filter(([v]) => v !== "profile" && v !== "home").map(([v, l, i, b]) => `<button data-act="${v === "soon" ? "soon" : "go"}" data-v="${v}">${ic(i)}<span>${l}</span>${b ? `<span class="badge-n ${v === "soon" ? "soft" : ""}">${b}</span>` : ""}</button>`).join("")}
        </nav>
      <div class="mm-soc"><a ${dcLinkAttr("mm-sb dc")}>${SOC_SVG.dc}<span><b>Discord</b><small>${dcSoon() ? "Serwer społeczności · wkrótce" : "Serwer społeczności"}</small></span></a></div></div>`);
  }
  // szybki post jak na X: wąski pasek, po kliknięciu rozwija się w miejscu (tylko komputer)
  U.ic = { open: false, img: null, anon: false };
  function icompHTML() {
    const m = meP(), c = U.ic;
    if (!c.open) return `<div class="icomp" data-act="icOpen" role="button" tabindex="0" aria-label="Napisz post">${av(m, "sm")}<span class="ql">Co słychać?</span>${ic("image")}</div>`;
    const img = c.img;
    return `<form class="icomp open" data-form="ipost">${c.anon ? av(null, "sm") : av(m, "sm")}<div class="ic-main">
      <label class="sr" for="ic-text">Treść posta</label><textarea id="ic-text" data-mention="1" rows="3" maxlength="${MAX}" placeholder="${c.anon ? "Piszesz incognito…" : "Co słychać na kampusie?"}"></textarea>
      ${img ? `<div class="preview">${isVid(img) ? mediaHTML(img) : `<img src="${img}" alt="Podgląd">`}<button type="button" class="x" data-act="icRmImg" aria-label="Usuń">${ic("x")}</button><button type="button" class="nsfw-tog on-img ${c.nsfw ? "on" : ""}" data-act="icNsfw" aria-pressed="${!!c.nsfw}" title="Rozmyj dla innych: treść 18+">18+</button></div>` : ""}
      <div class="ic-bar"><label class="ib" for="ic-file" title="Zdjęcie, GIF albo wideo" aria-label="Dodaj zdjęcie, GIF albo wideo">${ic("image")}</label><input id="ic-file" type="file" accept="image/*,video/mp4,video/webm,video/quicktime" class="sr" data-file="post" data-k="inline">
        <button type="button" class="ib" data-act="icMore" data-v="Pytanie" title="Pytanie" aria-label="Pytanie">${ic("help")}</button>
        <button type="button" class="ib" data-act="icMore" data-v="Wydarzenie" title="Wydarzenie" aria-label="Wydarzenie">${ic("cal")}</button>
        <button type="button" class="ib" data-act="icMore" data-v="poll" title="Ankieta" aria-label="Ankieta">${ic("poll")}</button>
        <button type="button" class="ib ${c.anon ? "on" : ""}" data-act="icAnon" title="Incognito" aria-label="Incognito" aria-pressed="${c.anon}">${ic("mask")}</button>
        <span class="spacer"></span><button type="button" class="btn sm ghost ic-sched" data-act="icMore" data-v="sched" aria-label="Zaplanuj post">${ic("clock")} Zaplanuj</button><button class="btn primary sm" type="submit">Opublikuj</button></div></div></form>`;
  }
  const icSwap = () => { const el = document.querySelector(".icomp"); if (!el) return; const t = ($("ic-text") || {}).value || ""; el.outerHTML = icompHTML(); const x = $("ic-text"); if (x) { x.value = t; x.focus(); x.setSelectionRange(t.length, t.length); } };
  function homePage(force) {
    const tab = force || (lsGet("studnet.tab") === "following" ? "following" : "foryou");
    const kind = U.kind || "all";
    const sort = lsGet("studnet.sort") === "pop" ? "pop" : "new"; // domyślnie najnowsze
    const list = timeline(tab, kind), ann = announcement(), m = meP();
    // sortowanie: Popularne (algorytm / zaangażowanie) albo Najnowsze
    const engOf = p => stat(p.id, "likes") + 2 * stat(p.id, "reposts") + 1.5 * stat(p.id, "replies");
    if (sort === "new") list.sort((a, b) => b.ts.localeCompare(a.ts));
    else if (tab === "following") list.sort((a, b) => engOf(b.p) - engOf(a.p) || b.ts.localeCompare(a.ts));
    const helpPick = T().help.filter(h => h.author !== ME && helpActive(h) && !blockedIds().has(h.author) && !wordMuted(h.title, h.descr)).sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
    // feed porcjami: najpierw 25 postów, kolejne po dojściu do końca
    const N = U.feedN || 25, items = list.slice(0, N).map(e => U.justHid && U.justHid.has(e.p.id) ? hiddenCardHTML(e.p) : postHTML(e.p, { by: e.by, pop: e.pop }));
    if (helpPick && tab === "foryou" && kind === "all") items.splice(Math.min(1, items.length), 0, helpFeedCard(helpPick));
    const adEv = feedAdEvery();
    if (adEv) { const out = []; let slot = 0; items.forEach((h, i) => { out.push(h); if ((i + 1) % adEv === 0 && i < items.length - 1) { const a = adAt("feed", slot); if (a) out.push(adFeedHTML(a, slot)); slot++; } }); items.splice(0, items.length, ...out); }
    const [at, ab] = ann ? splitTitle(ann.text) : ["", ""];
    const tabs = cls => `<div class="feed-tabs ${cls}" role="tablist">${[["foryou", "Dla Ciebie"], ["following", "Obserwowani"]].map(([id, l]) => `<button role="tab" class="${tab === id ? "on" : ""}" data-act="tab" data-v="${id}" aria-selected="${tab === id}">${l}</button>`).join("")}</div>`;
    const roc = groupsList().find(g => g.chat), soonDates = roc ? gDates(roc.gid).filter(e => new Date(e.at) - Date.now() < 3 * 86400000) : [];
    const body = `
      ${tabs("only-m")}
      ${installBannerHTML()}
      ${dnd() ? `<div class="dnd-bar">${ic("moon")}<span><b>Tryb sesji</b> Powiadomienia wyciszone. Zostają terminy i czat rocznika.</span><button class="btn sm" data-act="toggleDnd">Wyłącz</button></div>` : ""}
      ${soonDates.length ? `<button class="soon-dates" data-act="openNotif" data-t="go:groups-${roc.key}" data-tab="dates">${ic("cal")}<div><b>${soonDates.length === 1 ? "Najbliższy termin" : `Najbliższe terminy · ${soonDates.length}`}</b><span>${soonDates.slice(0, 2).map(e => `${esc(e.title)} (${untilTxt(e.at)})`).join(" · ")}</span></div>${ic("chev", "chev")}</button>` : ""}
      <div class="sbar" aria-label="Relacje">${storyCircles()}</div>
      ${ann ? `<button class="announce" data-act="go" data-v="post-${esc(ann.id)}">${ic("mega")}<div><b>${esc(at)}</b>${ab ? `<span>${esc(ab)}</span>` : ""}</div>${ic("chev", "chev")}</button>` : ""}
      ${icompHTML()}
      <div class="chips feed-chips">${KINDS.map(([id, l]) => `<button class="chip hide-m ${kind === id ? "on" : ""}" data-act="kind" data-v="${id}" aria-pressed="${kind === id}">${l}</button>`).join("")}<button class="chip on only-m kind-cycle" data-act="kindNext" aria-label="Pokaż: ${esc((KINDS.find(k => k[0] === kind) || KINDS[0])[1])}. Dotknij, żeby zmienić.">${esc((KINDS.find(k => k[0] === kind) || KINDS[0])[1])}${ic("repost")}</button><div class="popwrap sortwrap"><button class="sortbtn" data-act="pop" data-v="sort" aria-haspopup="menu" aria-label="Sortowanie: ${sort === "new" ? "najnowsze" : "popularne"}">${ic("sortic")}</button></div></div>
      ${items.length ? items.join("") + (list.length > N ? `<div class="feed-more" id="feed-more"><span class="spin"></span> Ładuję kolejne posty…</div>` : `<p class="feed-end">${ic("check")} To wszystko z ostatnich 3 dni. Starsze posty znajdziesz na profilach i w wyszukiwarce.</p>`) : tab === "following"
        ? `<div class="card empty"><b>Nikogo jeszcze nie obserwujesz</b>Zaobserwuj kogoś z „Ludzie, których możesz kojarzyć” albo z wyszukiwarki, a jego posty pojawią się tutaj.<br><button class="btn primary" data-act="go" data-v="search">Znajdź ludzi</button></div>`
        : `<div class="card empty"><b>Pusto</b>Wrzuć pierwszy post.<br><button class="btn primary" data-act="compose">Dodaj post</button></div>`}`;
    const hour = new Date().getHours();
    return { eyebrow: "", title: "",
      mtop: `<button class="logo-link" data-act="go" data-v="home" aria-label="Strona główna">${logo("sm")}</button><span class="spacer"></span><button class="ib" data-act="go" data-v="notif" aria-label="Powiadomienia">${ic("bell")}${unreadNotif() ? `<span class="ping"></span>` : ""}</button><button class="ib" data-act="mmenu" aria-label="Menu">${ic("menu")}</button>`,
      head: tabs("in-top"), body, rail: railDefault() };
  }
  function relacjePage() {
    return { eyebrow: "Relacje", title: `Kampus w 24 godziny<b class="dot">.</b>`, mtop: mBack("Relacje"),
      body: `<div class="row" style="justify-content:space-between"><p class="muted">Każda relacja znika po 24 godzinach.</p><button class="btn primary sm" data-act="newStory">${ic("plus")} Dodaj relację</button></div>
        <div class="stories" style="flex-wrap:wrap;overflow:visible">${storyCards()}</div>
        <p class="muted small">Twoje relacje widzą osoby, które Cię obserwują. Gdy relacja zbierze ${STORY_POPULAR}+ reakcji, trafia też do innych jako „Popularne”. Relacje Studnet ekipy widzą wszyscy.</p>`,
      rail: railDefault() };
  }
  function postPage(id) {
    if (!POST(id)) ensure("post:" + id, () => DB.morePosts({ ids: [id] }));
    else if (replies(id).length < stat(id, "replies")) ensure("thread:" + id, () => DB.morePosts({ parent: id, limit: 200 }));
    const p = POST(id);
    if (!p) return { title: "Post", mtop: mBack("Post"), body: `<div class="card empty"><b>Ten post nie istnieje</b>Mógł zostać usunięty.</div>`, rail: railDefault() };
    const chain = []; let cur = p.parent_id ? POST(p.parent_id) : null;
    while (cur && chain.length < 10) { chain.unshift(cur); cur = cur.parent_id ? POST(cur.parent_id) : null; }
    let rs = replies(p.id).filter(r => !hidden(r)).sort((a, b) => a.created_at.localeCompare(b.created_at));
    if (U.cmSort === "new") rs = rs.reverse();
    if (p.best_reply) rs.sort((a, b) => (b.id === p.best_reply) - (a.id === p.best_reply));
    U.cmRoot = p;
    const total = rs.length + rs.reduce((s, r) => s + replies(r.id).length, 0);
    const rt = U.replyTo ? POST(U.replyTo) : null, ra = rt ? (authorOf(rt)) : null;
    const can = canReply(p);
    const body = `
      ${chain.length ? `<div class="stack">${chain.map(c => postHTML(c)).join("")}</div>` : ""}
      ${postHTML(p, { detail: true })}
      <div class="cm-head"><h2>Komentarze<span>${total}</span></h2>
        <label class="sr" for="cmsort">Sortowanie</label><select id="cmsort" data-act-change="cmSort"><option value="old" ${U.cmSort === "old" ? "selected" : ""}>Najstarsze</option><option value="new" ${U.cmSort === "new" ? "selected" : ""}>Najnowsze</option></select></div>
      <div class="cmts">${rs.length ? rs.map(r => commentHTML(r, 0)).join("") : `<p class="muted">Jeszcze nikt nie skomentował. Bądź pierwszy.</p>`}</div>
      <div class="cbar">${can ? `<div style="flex:1">
        ${rt ? `<div class="reply-chip">Odpowiadasz <b>@${esc(ra ? ra.pseudo : "incognito")}</b><button data-act="cancelReplyTo">Anuluj</button></div>` : ""}
        <form data-form="comment" data-parent="${esc(rt ? rt.id : p.id)}">${av(meP(), "sm")}<label class="sr" for="cm-text">Komentarz</label><input id="cm-text" class="input" data-mention="1" placeholder="${rt ? "Napisz odpowiedź…" : "Napisz komentarz…"}" maxlength="${MAX}" autocomplete="off"><button class="send" aria-label="Wyślij">${ic("send")}</button></form></div>`
        : `<div class="lock-note" style="flex:1">${ic("lock")} ${esc(policyLock[p.reply_policy] || "")}</div>`}</div>`;
    return { eyebrow: "Post", title: "Rozmowa", mtop: mBack("Post", `<button class="ib" data-act="postMenu" data-id="${esc(p.id)}" aria-label="Więcej">${ic("dots")}</button>`), body, rail: railDefault(), nonav: true };
  }
  function commentHTML(c, depth) {
    const a = authorOf(c), img = safeImg(c.img), sg = img ? { text: c.text, gif: "" } : splitGif(c.text), lc = stat(c.id, "likes"), kids = replies(c.id).filter(r => !hidden(r)).sort((x, y) => x.created_at.localeCompare(y.created_at));
    const root = U.cmRoot && c.parent_id === U.cmRoot.id ? U.cmRoot : null, isBest = root && root.best_reply === c.id;
    const canMark = root && depth === 0 && isMine(root) && !isMine(c);
    return `<div class="cm ${isBest ? "best" : ""}" data-pid="${esc(c.id)}">${isBest ? `<span class="best-tag">${ic("check")} Najlepsza odpowiedź</span>` : ""}${a ? `<span data-act="openUser" data-id="${esc(a.id)}" style="cursor:pointer">${av(a)}</span>` : av(a)}
      <div class="cb"><div class="bubble"><b>${a ? esc(a.name) + " " + vf(a) : "Anonimowy student"}</b>${sg.text ? `<div class="p-text">${richText(sg.text)}</div>` : ""}${img ? postMedia(c, img) : sg.gif ? gifHTML(sg.gif) : embHTML("c:" + c.id, sg.text)}
        ${c.note ? `<div class="note-box"><div class="nb">${ic("info")} Sprostowanie od adminów</div><p>${esc(c.note)}</p></div>` : ""}</div>
        <div class="cm-acts"><span>${ago(c.created_at)}${c.edited_at ? " · edytowano" : ""}</span><button data-act="replyTo" data-id="${esc(c.id)}">Odpowiedz</button><button data-act="quote" data-id="${esc(c.id)}">Cytuj</button>${canMark ? `<button class="mark-best ${isBest ? "on" : ""}" data-act="bestReply" data-id="${esc(root.id)}" data-c="${esc(c.id)}">${ic("check")} ${isBest ? "Najlepsza" : "To mi pomogło"}</button>` : ""}
          <button class="like ${liked(c.id) ? "on" : ""}" data-act="like" data-id="${esc(c.id)}" aria-pressed="${liked(c.id)}" aria-label="Zaliczam">${ic("thumb")} ${lc || ""}</button>
          <button data-act="postMenu" data-id="${esc(c.id)}" aria-label="Więcej">${ic("dots")}</button></div>
        ${kids.length ? depth === 0 ? `<div class="cm-kids">${kids.map(k => commentHTML(k, 1)).join("")}</div>` : `<button class="more-replies" data-act="go" data-v="post-${esc(c.id)}">Pokaż odpowiedzi (${kids.length})</button>` : ""}
      </div></div>`;
  }
  // v19: korepetytorzy w „Szukam pomocy” – filtr miasto / przedmiot / zdalnie
  function tutorsHTML() {
    const all = T().profiles.filter(p => isTutor(p) && !p.banned && !blockedIds().has(p.id));
    if (!all.length) return "";
    const f = U.tf || {}, cities = [...new Set(all.flatMap(p => p.tutor_cities || []))].sort((a, b) => a.localeCompare(b, "pl")), subs = [...new Set(all.flatMap(p => p.tutor_subjects || []))].sort((a, b) => a.localeCompare(b, "pl"));
    const list = all.filter(p => (!f.city || (p.tutor_cities || []).includes(f.city)) && (!f.sub || (p.tutor_subjects || []).includes(f.sub)) && (!f.remote || p.tutor_remote))
      .sort((a, b) => (b.tutor_verified - a.tutor_verified) || ((T().tutor_recs || []).filter(r => r.tutor === b.id && r.status === "published").length - (T().tutor_recs || []).filter(r => r.tutor === a.id && r.status === "published").length));
    return `<div class="sec-h" id="tutors"><h2 style="display:flex;align-items:center;gap:10px">Korepetytorzy <span class="badge-n soft">${list.length}</span></h2></div>
      <div class="tf-row"><select class="input" data-act-change="tfCity"><option value="">Każde miasto</option>${cities.map(c => `<option ${f.city === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <select class="input" data-act-change="tfSub"><option value="">Każdy przedmiot</option>${subs.map(c => `<option ${f.sub === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <button class="chip ${f.remote ? "on" : ""}" data-act="tfRemote" aria-pressed="${!!f.remote}">Zdalnie</button></div>
      ${list.length ? `<div class="card" style="padding:0 18px">${list.slice(0, 40).map(p => { const n = (T().tutor_recs || []).filter(r => r.tutor === p.id && r.status === "published").length;
        return `<div class="prow tutor-row" data-open="u-${esc(p.id)}">${av(p, "lg")}<div class="pi"><b>${esc(p.name)} ${tutorBadge(p)}</b><span>${esc((p.tutor_subjects || []).join(", "))}</span><span class="muted small">${esc(tutorWhere(p))}${n ? ` · ${n} ${plural(n, "rekomendacja", "rekomendacje", "rekomendacji")}` : ""}</span></div>${p.id === ME ? "" : `<button class="btn sm" data-act="dmUser" data-id="${esc(p.id)}">${ic("chat")} Napisz</button>`}</div>`; }).join("")}</div>` : `<div class="card empty"><b>Nikogo z tymi filtrami</b>Zmień miasto albo przedmiot.</div>`}`;
  }
  // ===== v20: reklamy (bez śledzenia: kierowanie tylko po mieście/uczelni z profilu, statystyki zbiorcze) =====
  const todayISO = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const adCreatives = c => (T().ad_creatives || []).filter(k => k.campaign_id === c.id && safeImg(k.url));
  const adTarget = c => { const m = meP() || {};
    if (c.target === "city") return fold(m.study_city || "") === fold(c.target_val) || (m.tutor_cities || []).some(x => fold(x) === fold(c.target_val));
    if (c.target === "uni") return (m.uni || "") === c.target_val; return true; };
  const adLive = c => c.active && c.starts <= todayISO() && (!c.ends || c.ends >= todayISO());
  const adsFor = place => (T().ad_campaigns || []).filter(c => adLive(c) && (c.places || []).includes(place) && adTarget(c) && adCreatives(c).length).sort((a, b) => a.created_at.localeCompare(b.created_at));
  U.adSeed = Math.floor(Math.random() * 997);
  function adAt(place, slot) {
    const L = adsFor(place); if (!L.length) return null;
    const n = slot + U.adSeed, c = L[n % L.length], ks = adCreatives(c);
    return { c, k: ks[Math.floor(n / L.length) % ks.length] };
  }
  const adSeen = new Set();
  const adHit = (id, place, click) => { if (isAdmin() && !click) return; DB.rpc("ad_hit", { p_campaign: id, p_place: place, p_click: !!click }).catch(() => {}); };
  const adMedia = (k, cls = "") => k.kind === "video" ? `<video class="${cls}" src="${esc(safeImg(k.url))}" muted autoplay loop playsinline preload="metadata"></video>` : `<img class="${cls}" src="${esc(safeImg(k.url))}" alt="" loading="lazy">`;
  // reklamodawca: konto w Studnecie (avatar, nazwa, znaczek, klik = profil) albo sama nazwa z inicjałem
  const adP = c => c.profile_id ? P(c.profile_id) : null;
  const adAv = c => { const p = adP(c); return p ? `<span class="sp-pav" data-act="adProfile" data-id="${esc(p.id)}" role="button" tabindex="0">${av(p)}</span>`
    : safeImg(c.logo) ? `<span class="sp-av img" aria-hidden="true"><img src="${esc(safeImg(c.logo))}" alt=""></span>` : `<span class="sp-av" aria-hidden="true">${esc((c.advertiser || "?").trim().charAt(0).toUpperCase())}</span>`; };
  const adName = c => { const p = adP(c); return p ? `<b class="sp-pn" data-act="adProfile" data-id="${esc(p.id)}" role="button" tabindex="0">${esc(c.advertiser || p.name)} ${vf(p)}</b>` : `<b>${esc(c.advertiser)}</b>`; };
  const adBtn = (c, place, cls) => c.url ? `<button class="${cls}" data-act="adClick" data-c="${esc(c.id)}" data-p="${place}" data-u="${esc(c.url)}">${esc(c.cta || "Sprawdź")} ${ic("arrow")}</button>` : "";
  function adFeedHTML(a, slot) {
    const { c, k } = a;
    return `<article class="card sppost" data-spv="${esc(c.id)}|feed|${slot}"><div class="sp-h">${adAv(c)}<div>${adName(c)}<span class="sp-tag">Sponsorowane</span></div></div>
      ${c.title || c.body ? `<div class="sp-tx">${c.title ? `<b>${esc(c.title)}</b>` : ""}${c.body ? `<span>${esc(c.body)}</span>` : ""}</div>` : ""}
      ${adFeedMedia(k)}${adBtn(c, "feed", "btn sp-cta")}</article>`;
  }
  // v26: reklama w feedzie – cały kadr (9:16 też), wysokość dopasowana do ekranu, rozmyte tło po bokach; film z dźwiękiem wg ustawienia relacji
  const adSndOn = () => svSoundOn() && svVol() > 0;
  const adFeedMedia = k => { const src = esc(safeImg(k.url)), v = k.kind === "video", on = adSndOn();
    return `<div class="sp-media fit" data-adm="${v ? "v" : "i"}">${v ? `<video class="sp-main" src="${src}" muted loop playsinline preload="metadata"></video>` : `<img class="sp-main" src="${src}" alt="" loading="lazy">`}${v ? `<div class="sp-volw"><input type="range" class="sp-vol" min="0" max="1" step="0.05" value="${on ? svVol() : 0}" aria-label="Głośność reklamy"><button type="button" class="sp-snd" data-act="adSnd" aria-label="${on ? "Wycisz reklamę" : "Włącz dźwięk"}">${ic(on ? "vol" : "volx")}</button></div><button type="button" class="sp-tap" data-act="adSndOn" hidden>${ic("volx")} Dotknij, żeby włączyć dźwięk</button>` : ""}</div>`; };
  function adMediaFit(m) {
    if (m.dataset.ok) return; m.dataset.ok = "1";
    const el = m.querySelector(".sp-main"); if (!el) return;
    const fit = () => { const w = el.videoWidth || el.naturalWidth, h = el.videoHeight || el.naturalHeight; if (!w || !h) return;
      m.style.aspectRatio = `${w} / ${h}`;
      requestAnimationFrame(() => { if (m.querySelector(".sp-blur") || m.clientWidth - m.clientHeight * w / h < 8) return;
        const b = el.cloneNode(); b.className = "sp-blur"; b.removeAttribute("loading"); b.setAttribute("aria-hidden", "true");
        if (b.tagName === "VIDEO") { b.muted = true; b.preload = "auto"; } m.insertBefore(b, el); if (b.tagName === "VIDEO" && !el.paused) b.play().catch(() => {}); }); };
    if (el.tagName === "VIDEO") { if (el.readyState >= 1) fit(); else el.addEventListener("loadedmetadata", fit, { once: true }); }
    else if (el.complete) fit(); else el.addEventListener("load", fit, { once: true });
    const r = m.querySelector(".sp-vol"); if (r) r.oninput = () => { lsSet("studnet.vol", String(+r.value)); lsSet("studnet.sound", +r.value > 0 ? "1" : "0"); adSndApply(true); };
  }
  function adTap(m, show) { const t = m.querySelector(".sp-tap"); if (t) t.hidden = !show; }
  function adPlay(v) {
    document.querySelectorAll("video.sp-main").forEach(x => { if (x !== v && !x.paused) { x.pause(); const b = x.parentNode.querySelector("video.sp-blur"); if (b) b.pause(); } });
    const m = v.parentNode, on = adSndOn(), bl = m.querySelector("video.sp-blur");
    v.volume = svVol(); v.muted = !on;
    adTap(m, !on && lsGet("studnet.sound") !== "0");
    v.play().then(() => { if (bl) { bl.currentTime = v.currentTime; bl.play().catch(() => {}); } }).catch(() => { v.muted = true; adTap(m, true); v.play().catch(() => {}); if (bl) bl.play().catch(() => {}); });
  }
  function adStop(v) { v.pause(); const b = v.parentNode && v.parentNode.querySelector("video.sp-blur"); if (b) b.pause(); }
  function adSndApply(fromSlider) {
    const on = adSndOn();
    document.querySelectorAll("[data-adm=v]").forEach(m => { const v = m.querySelector("video.sp-main"), b = m.querySelector(".sp-snd"), r = m.querySelector(".sp-vol");
      if (b) { b.innerHTML = ic(on ? "vol" : "volx"); b.setAttribute("aria-label", on ? "Wycisz reklamę" : "Włącz dźwięk"); }
      if (r && !fromSlider) r.value = on ? svVol() : 0;
      if (v) { v.volume = svVol(); if (!v.paused) { v.muted = !on; if (on) v.play().catch(() => { v.muted = true; adTap(m, true); }); } adTap(m, !on && !v.paused && lsGet("studnet.sound") !== "0"); } });
  }
  function adHelpHTML() {
    const a = adAt("help", 0); if (!a) return ""; const { c, k } = a;
    return `<div class="card sp-help" data-spv="${esc(c.id)}|help|0"><div class="sp-thumb">${adMedia(k)}</div><div class="sp-ht"><span class="sp-tag">Sponsorowane</span><b>${esc(c.title || c.advertiser)}</b>${c.body ? `<small>${esc(c.body)}</small>` : ""}</div>${c.url ? `<button class="btn sm" data-act="adClick" data-c="${esc(c.id)}" data-p="help" data-u="${esc(c.url)}">Zobacz</button>` : ""}</div>`;
  }
  // panel admina → Reklamy
  const AD_PL = { story: "Relacje (9:16)", feed: "Feed – post sponsorowany", help: "Szukam pomocy" };
  const fmtD = d => d ? d.slice(8, 10) + "." + d.slice(5, 7) + "." + d.slice(0, 4) : "";
  function adStatus(c) { if (!c.active) return ["off", "Wyłączona"]; if (c.starts > todayISO()) return ["plan", "Zaplanowana"]; if (c.ends && c.ends < todayISO()) return ["end", "Zakończona"]; return ["on", "Aktywna"]; }
  function adsAdminHTML() {
    const L = (T().ad_campaigns || []).slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
    const st = c => (T().ad_stats || []).filter(x => x.campaign_id === c.id).reduce((o, x) => (o.v += x.views, o.c += x.clicks, o), { v: 0, c: 0 });
    return `<div class="card card-p sp-adm"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3 class="st-h">${ic("mega")} Reklamy</h3><p class="muted small">Kampanie reklamodawców. Kilka kreacji w kampanii wyświetla się na zmianę. Bez śledzenia – kierowanie tylko po mieście albo uczelni z profilu.</p></div><button class="btn primary sm" data-act="adNew">${ic("plus")} Nowa reklama</button></div>
      ${L.length ? L.map(c => { const k = adCreatives(c)[0], s2 = st(c), [sc, sl] = adStatus(c), n = adCreatives(c).length;
        return `<div class="sp-row"><div class="sp-rthumb">${k ? adMedia(k) : ""}</div><div class="sp-ri"><b>${esc(c.advertiser)}${c.title ? " · " + esc(c.title) : ""}${adP(c) ? ` <span class="muted small">· konto @${esc(adP(c).pseudo)}</span>` : ""}</b>
          <span>${(c.places || []).map(p => ({ story: "Relacje", feed: "Feed", help: "Szukam pomocy" })[p]).join(" · ")} · ${fmtD(c.starts)}${c.ends ? " – " + fmtD(c.ends) : " – bez końca"}${(c.places || []).includes("story") ? ` · co ${c.story_every}. przejście` : ""}${(c.places || []).includes("feed") ? ` · feed: ${c.feed_every ? "co " + c.feed_every + " postów" : "auto"}` : ""}${c.target !== "all" ? ` · tylko: ${esc(c.target_val)}` : ""} · ${n} ${plural(n, "kreacja", "kreacje", "kreacji")}</span>
          <span><b>${s2.v.toLocaleString("pl-PL")}</b> wyświetleń · <b>${s2.c.toLocaleString("pl-PL")}</b> kliknięć · <b>${s2.v ? (100 * s2.c / s2.v).toFixed(1).replace(".", ",") : "0"}%</b> CTR</span></div>
          <span class="sp-st ${sc}">${sl}</span>
          <div class="sp-ra"><button class="btn sm" data-act="adPrev" data-id="${esc(c.id)}">${ic("eye")} Podgląd</button><button class="btn sm" data-act="adEdit" data-id="${esc(c.id)}">${ic("pen")} Edytuj</button><button class="toggle" data-act="adToggle" data-id="${esc(c.id)}" aria-pressed="${c.active}" aria-label="Włączona"></button></div></div>`; }).join("")
        : `<div class="empty" style="padding:30px 0"><b>Brak kampanii</b>Dodaj pierwszą reklamę – np. nasz spot „Tu może być Twoja reklama”.</div>`}</div>`;
  }
  // podgląd reklamy w panelu: każde miejsce osobno, każda kreacja; bez liczenia wyświetleń i kliknięć
  function adPrevHTML() {
    const pv = U.adPv, c = (T().ad_campaigns || []).find(x => x.id === pv.id); if (!c) return "";
    const ks = adCreatives(c), k = ks[pv.k % Math.max(1, ks.length)], pls = (c.places || []).filter(p => AD_PL[p]);
    const pl = pls.includes(pv.place) ? pv.place : pls[0];
    const strip = h => h.replace(/ data-spv="[^"]*"/g, "").replace(/data-act="adClick"/g, 'data-act="adPrevNo"');
    let body = "";
    if (!k) body = `<div class="empty"><b>Brak kreacji</b>Dodaj zdjęcie albo film w Edytuj.</div>`;
    else if (pl === "story") body = `<div class="stage sp-stage sp-prev">${k.kind === "video" ? `<video class="bg" src="${esc(safeImg(k.url))}" playsinline muted autoplay loop></video>` : `<img class="bg" src="${esc(safeImg(k.url))}" alt="">`}<div class="shade"></div>
        <div class="bars"><i><b style="width:40%"></b></i></div>
        <div class="v-head">${strip(adAv(c)).replace(/data-act="adProfile"/g, "")}<div>${strip(adName(c)).replace(/data-act="adProfile"/g, "")}<span><em class="sp-tag">Sponsorowane</em> reklama</span></div></div>
        <div class="sp-foot">${c.title ? `<h3>${esc(c.title)}</h3>` : ""}${c.body ? `<p>${esc(c.body)}</p>` : ""}${strip(adBtn(c, "story", "sp-cta-w"))}<span class="sp-hint">${svTouch() ? "Przesuń palcem w lewo, żeby pominąć" : "Strzałka w prawo – pomiń"}</span></div></div>`;
    else if (pl === "feed") body = `<div class="sp-prev-feed">${strip(adFeedHTML({ c, k }, 0)).replace(/data-act="adProfile"/g, "")}</div>`;
    else body = `<div class="sp-prev-feed">${strip(`<div class="card sp-help"><div class="sp-thumb">${adMedia(k)}</div><div class="sp-ht"><span class="sp-tag">Sponsorowane</span><b>${esc(c.title || c.advertiser)}</b>${c.body ? `<small>${esc(c.body)}</small>` : ""}</div>${c.url ? `<button class="btn sm" data-act="adClick">Zobacz</button>` : ""}</div>`)}</div>`;
    return `${pls.length > 1 ? `<div class="seg sp-prev-seg">${pls.map(p => `<button type="button" class="${p === pl ? "on" : ""}" data-act="adPvPl" data-v="${p}">${({ story: "Relacje", feed: "Feed", help: "Szukam pomocy" })[p]}</button>`).join("")}</div>` : ""}
      ${ks.length > 1 ? `<div class="row sp-prev-k"><button class="ib" data-act="adPvK" data-d="-1" aria-label="Poprzednia kreacja">${ic("back")}</button><span class="muted small">Kreacja ${pv.k % ks.length + 1} z ${ks.length}</span><button class="ib" data-act="adPvK" data-d="1" aria-label="Następna kreacja">${ic("chev")}</button></div>` : ""}
      ${body}<p class="muted small" style="text-align:center;margin:12px 0 0">Tak zobaczą to studenci. Podgląd nie liczy wyświetleń ani kliknięć.</p>`;
  }
  function adPreview(id) { U.adPv = { id, place: "", k: 0 }; modal(`${mHead("Podgląd reklamy")}<div class="modal-b" id="sp-pv">${adPrevHTML()}</div>`); adObserve(); }
  function adModal(id) {
    const c = id ? (T().ad_campaigns || []).find(x => x.id === id) : null;
    U.adF = { pid: c ? c.profile_id || null : null, logo: c ? c.logo || null : null, logoNew: null, id: c ? c.id : null, keep: c ? adCreatives(c).map(k => k.id) : [], files: [] };
    const pl = c ? c.places : ["story"], tg = c ? c.target : "all";
    const unis = Object.keys(UNI_CITY).sort((a, b) => a.localeCompare(b, "pl"));
    modal(`${mHead(c ? "Edytuj reklamę" : "Nowa reklama")}<form class="modal-b sp-form" data-form="adSave">
      <div class="field"><label for="sp-adv">Reklamodawca</label><input id="sp-adv" class="input" maxlength="60" required value="${esc(c ? c.advertiser : "")}" placeholder="np. Kawiarnia Ziarno"></div>
      <div class="field"><label for="sp-pq">Konto w Studnecie <span class="muted small">(opcjonalnie – w reklamie pokaże się jego avatar i nazwa, kliknięcie otwiera profil)</span></label>
        <div id="sp-pbox">${adPBox()}</div></div>
      <div class="field"><label for="sp-title">Nagłówek</label><input id="sp-title" class="input" maxlength="80" value="${esc(c ? c.title : "")}" placeholder="np. -20% na kawę z legitymacją"></div>
      <div class="field"><label for="sp-body">Opis <span class="muted small">(opcjonalnie)</span></label><textarea id="sp-body" class="input" rows="2" maxlength="220" placeholder="Krótko: co, gdzie, dla kogo">${esc(c ? c.body : "")}</textarea></div>
      <div class="field"><span class="label">Kreacje <span class="muted small">9:16 (1080×1920), zdjęcie albo film do 15 s · kilka = na zmianę</span></span><div class="sp-cre" id="sp-cre">${adCreHTML()}</div></div>
      <p class="muted small" style="margin:-4px 0 0">Przycisk jest opcjonalny – bez linku reklama nie ma przycisku (gdy jest konto, można wejść w profil).</p>
      <div class="row2"><div class="field"><label for="sp-cta">Tekst przycisku</label><input id="sp-cta" class="input" maxlength="30" value="${esc(c ? c.cta : "Sprawdź ofertę")}"></div>
        <div class="field"><label for="sp-url">Link (https://)</label><input id="sp-url" class="input" maxlength="300" value="${esc(c ? c.url : "")}" placeholder="https://"></div></div>
      <div class="field"><span class="label">Gdzie wyświetlać</span><div class="sp-pl">${Object.entries(AD_PL).map(([k, l]) => `<label class="sp-chk"><input type="checkbox" name="adpl" value="${k}" ${pl.includes(k) ? "checked" : ""}><span>${l}</span></label>`).join("")}</div></div>
      <div class="row3"><div class="field"><label for="sp-from">Od</label><input id="sp-from" type="date" class="input" value="${esc(c ? c.starts : todayISO())}"></div>
        <div class="field"><label for="sp-to">Do <span class="muted small">(puste = bez końca)</span></label><input id="sp-to" type="date" class="input" value="${esc(c && c.ends ? c.ends : "")}"></div>
        <div class="field"><label for="sp-se">Relacje: co które przejście</label><input id="sp-se" type="number" min="2" max="20" class="input" value="${c ? c.story_every : 4}"></div></div>
      <div class="field"><label for="sp-fe">Feed: co ile postów</label><select id="sp-fe" class="input"><option value="0">Automatycznie (im więcej postów, tym rzadziej)</option>${[6, 8, 10, 12, 15, 20, 25, 30].map(n => `<option value="${n}" ${c && c.feed_every === n ? "selected" : ""}>co ${n} postów</option>`).join("")}</select></div>
      <div class="field"><span class="label">Kto widzi</span><div class="seg" id="sp-tg">${[["all", "Wszyscy"], ["city", "Miasto"], ["uni", "Uczelnia"]].map(([k, l]) => `<button type="button" class="${tg === k ? "on" : ""}" data-act="adTg" data-v="${k}">${l}</button>`).join("")}</div>
        <select id="sp-tv-city" class="input" style="margin-top:8px" ${tg === "city" ? "" : "hidden"}>${CITIES.map(x => `<option ${c && c.target === "city" && c.target_val === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>
        <select id="sp-tv-uni" class="input" style="margin-top:8px" ${tg === "uni" ? "" : "hidden"}>${unis.map(x => `<option ${c && c.target === "uni" && c.target_val === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></div>
      <p class="err" id="sp-err" hidden></p>
      <div class="row" style="justify-content:space-between">${c ? `<button type="button" class="btn danger" data-act="adDel" data-id="${esc(c.id)}">Usuń</button>` : "<span></span>"}<button class="btn primary" type="submit">${c ? "Zapisz" : "Zapisz i włącz"}</button></div>
    </form>`);
  }
  function adPBox() {
    const f = U.adF || {}, p = f.pid ? P(f.pid) : null;
    if (p) return `<div class="sp-pchip">${av(p, "sm")}<div class="sp-pt"><b>${esc(p.name)} ${vf(p)}</b><small>@${esc(p.pseudo)}</small></div><button type="button" class="ib" data-act="adPClear" aria-label="Odepnij konto">${ic("x")}</button></div>`;
    const q = fold(f.pq || ""), L = q.length < 2 ? [] : T().profiles.filter(x => fold(x.name + " " + x.pseudo).includes(q)).slice(0, 6);
    const lg = f.logoNew || safeImg(f.logo || "");
    return `<input id="sp-pq" class="input" data-live="adpq" placeholder="Szukaj: nazwa albo @nick (puste = bez konta)" autocomplete="off" value="${esc(f.pq || "")}">${L.length ? `<div class="sp-plist">${L.map(x => `<button type="button" data-act="adPPick" data-id="${esc(x.id)}">${av(x, "sm")}<div class="sp-pt"><b>${esc(x.name)} ${vf(x)}</b><small>@${esc(x.pseudo)}</small></div></button>`).join("")}</div>` : ""}
      <div class="sp-logo">${lg ? `<span class="sp-av img"><img src="${esc(lg)}" alt=""></span>` : `<span class="sp-av">${esc(((($("sp-adv") || {}).value || "?").trim().charAt(0) || "?").toUpperCase())}</span>`}
        <div class="sp-lt"><b>Logo reklamodawcy</b><small>Bez konta w Studnecie – w reklamie pokaże się to logo (kwadrat, przytniemy sami). Bez logo: pierwsza litera nazwy.</small></div>
        <label class="btn sm">${ic("image")} ${lg ? "Zmień" : "Dodaj logo"}<input type="file" id="sp-logo-file" accept="image/jpeg,image/png,image/webp" hidden></label>${lg ? `<button type="button" class="ib" data-act="adLogoRm" aria-label="Usuń logo">${ic("x")}</button>` : ""}</div>`;
  }
  function adCreHTML() {
    const f = U.adF; if (!f) return "";
    const old = (T().ad_creatives || []).filter(k => f.keep.includes(k.id));
    return old.map(k => `<div class="sp-ct">${adMedia(k)}<button type="button" class="x" data-act="adCreRm" data-id="${esc(k.id)}" aria-label="Usuń kreację">${ic("x")}</button></div>`).join("")
      + f.files.map((x, i) => `<div class="sp-ct new">${x.type.startsWith("video/") ? `<video src="${x.url}" muted autoplay loop playsinline></video>` : `<img src="${x.url}" alt="">`}<button type="button" class="x" data-act="adCreRm" data-new="${i}" aria-label="Usuń kreację">${ic("x")}</button></div>`).join("")
      + `<label class="sp-add">${ic("plus")}<span>Dodaj plik</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" multiple hidden id="sp-file"></label>`;
  }
  // feed: im więcej postów dziennie, tym rzadziej (względem liczby postów); admin może ustawić stałą wartość
  function feedAdEvery() {
    const L = adsFor("feed"); if (!L.length) return 0;
    const man = L.map(c => c.feed_every).filter(x => x > 0); if (man.length) return Math.max(...man);
    const p24 = T().posts.filter(p => !p.parent_id && Date.now() - new Date(p.created_at).getTime() < 864e5).length;
    return Math.min(30, 8 + Math.floor(p24 / 40));
  }
  // v20.1: przewijane zakładki (np. panel admina) – strzałki po bokach, kółko myszy przewija w bok, przewinięcie do aktywnej
  function tabArrows() {
    root.querySelectorAll(".tabs.scroll-x").forEach(t => {
      if (t.parentElement.classList.contains("tabs-wrap")) return;
      const w = document.createElement("div"); w.className = "tabs-wrap"; t.before(w); w.appendChild(t);
      w.insertAdjacentHTML("afterbegin", `<button type="button" class="tab-arr l" aria-label="Przewiń w lewo">${ic("back")}</button>`);
      w.insertAdjacentHTML("beforeend", `<button type="button" class="tab-arr r" aria-label="Przewiń w prawo">${ic("chev")}</button>`);
      const upd = () => { w.classList.toggle("can-l", t.scrollLeft > 4); w.classList.toggle("can-r", t.scrollLeft + t.clientWidth < t.scrollWidth - 4); };
      w.querySelector(".l").onclick = () => t.scrollBy({ left: -t.clientWidth * .7, behavior: "smooth" });
      w.querySelector(".r").onclick = () => t.scrollBy({ left: t.clientWidth * .7, behavior: "smooth" });
      t.addEventListener("scroll", upd, { passive: true });
      t.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && t.scrollWidth > t.clientWidth) { e.preventDefault(); t.scrollLeft += e.deltaY; } }, { passive: false });
      const on = t.querySelector("button.on"); if (on) t.scrollLeft = Math.max(0, on.offsetLeft - t.clientWidth / 2 + on.offsetWidth / 2);
      upd();
    });
  }
  let adIO = null, adVIO = null;
  document.addEventListener("visibilitychange", () => { if (document.hidden) document.querySelectorAll("video.sp-main").forEach(adStop); });
  function adObserve() {
    if (!("IntersectionObserver" in window)) return;
    if (!adIO) adIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const key = e.target.dataset.spv; adIO.unobserve(e.target); if (adSeen.has(key)) return; adSeen.add(key); const [id, place] = key.split("|"); adHit(id, place); }), { threshold: .5 });
    root.querySelectorAll("[data-spv]").forEach(el => adIO.observe(el));
    if (!adVIO) adVIO = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector("video.sp-main"); if (!v) return; if (e.intersectionRatio >= .6 && !document.hidden && $("viewer").hidden) adPlay(v); else adStop(v); }), { threshold: [0, .6] });
    document.querySelectorAll("[data-adm]").forEach(m => { adMediaFit(m); if (m.dataset.adm === "v" && !m.dataset.io) { m.dataset.io = "1"; adVIO.observe(m); } });
  }
  function helpPage() {
    const list = T().help.filter(h => (U.helpFilter === "all" || h.cat === U.helpFilter) && (h.author === ME || (!blockedIds().has(h.author) && !wordMuted(h.title, h.descr)))).sort((a, b) => (helpActive(b) - helpActive(a)) || b.created_at.localeCompare(a.created_at));
    const mineList = T().help.filter(h => h.author === ME);
    const body = `
      <section class="help-hero"><span class="eyebrow">Nikt nie ogarnia wszystkiego</span><h2>Razem łatwiej zaliczyć<b class="dot">.</b></h2><p>Notatki, projekt, trudny temat? Tu znajdziesz swoich ludzi.</p>
        <button class="btn primary" data-act="newHelp">${ic("plus")} Poproś o pomoc</button><div class="art" aria-hidden="true">${ic("hand")}<i>${ic("plus")}</i></div></section>
      <div class="chips">${CATS.map(([id, l]) => `<button class="chip ${U.helpFilter === id ? "on" : ""}" data-act="helpFilter" data-v="${id}" aria-pressed="${U.helpFilter === id}">${l}</button>`).join("")}</div>
      ${adHelpHTML()}
      <div class="sec-h"><h2 style="display:flex;align-items:center;gap:10px">Aktualne prośby <span class="badge-n soft">${list.filter(helpActive).length}</span></h2></div>
      ${list.length ? list.map(helpCard).join("") : `<div class="card empty"><b>Pusto w tej kategorii</b>Dodaj pierwszą prośbę.<br><button class="btn primary" data-act="newHelp">Poproś o pomoc</button></div>`}
      ${tutorsHTML()}`;
    const rail = `<div class="card card-p stack"><span class="eyebrow">Jak to działa</span>
        <div class="closed">${ic("hand")}<span><b style="color:var(--ink)">1. Dodajesz prośbę</b><br>Przedmiot, termin, co oferujesz w zamian.</span></div>
        <div class="closed">${ic("chat")}<span><b style="color:var(--ink)">2. Ktoś klika „Mogę pomóc”</b><br>Przyjmujesz pomoc i rozmawiacie w wiadomościach.</span></div>
        <div class="closed">${ic("heart")}<span><b style="color:var(--ink)">3. „To było pomocne”</b><br>Pomoc trafia na licznik pomagającego, a prośba znika z aktualnych.</span></div></div>
      <div class="stack" style="gap:6px"><h3 style="font-size:1.15rem;font-weight:800">Twoje prośby</h3>
        ${mineList.length ? mineList.map(h => `<button class="rail-item" data-act="go" data-v="helpd-${esc(h.id)}"><span class="gicon p">${ic("hand")}</span><div><b>${esc(h.title)}</b><span>${T().help_offers.filter(o => o.help_id === h.id).length} chętnych · ${ago(h.created_at)}</span></div></button>`).join("") : `<p class="muted small">Nie masz jeszcze próśb.</p>`}</div>`;
    return { eyebrow: "Szukam pomocy", title: `Razem łatwiej zaliczyć<b class="dot">.</b>`, mtop: mTitle("Szukam pomocy", `<button class="ib" data-act="go" data-v="search" aria-label="Szukaj">${ic("search")}</button>`), body, rail };
  }
  function helpDetailPage(id) {
    const h = T().help.find(x => x.id === id);
    if (!h) return { title: "Prośba o pomoc", mtop: mBack("Prośba o pomoc"), body: `<div class="card empty"><b>Tej prośby już nie ma</b></div>` };
    const a = P(h.author), mine = h.author === ME, offers = T().help_offers.filter(o => o.help_id === h.id).length;
    const first = a ? a.name.split(" ")[0] : "autorem";
    const body = `<div class="hd stack" style="gap:22px;max-width:760px">
      <div class="row"><span class="pill purple">${esc(catName(h.cat))}</span><span class="status ${helpActive(h) ? "" : "off"}">${helpActive(h) ? "Aktualne" : "Archiwalne"}</span><span class="spacer"></span><span class="muted">${ago(h.created_at, true)}</span></div>
      <h1>${esc(h.title)}</h1>
      ${h.subject || a ? `<div class="hsub">${ic("book")}<span>${esc([h.subject, a && a.kier].filter(Boolean).join(" · "))}</span></div>` : ""}
      <div class="sep"></div>
      <div class="row" data-open="u-${esc(h.author)}" style="cursor:pointer;flex-wrap:nowrap">${av(a, "lg")}<div><b style="display:flex;gap:7px;align-items:center;font-size:1.08rem">${esc(a ? a.name : "?")} ${vf()}</b><span class="muted">${esc(a ? `${subline(a)} · ${a.tryb}` : "")}</span></div></div>
      <div class="sep"></div>
      ${h.descr ? `<p class="hbody">${richText(h.descr)}</p><div class="sep"></div>` : ""}
      <div class="hmeta"><div>${ic("users")}Widoczne dla studentów z Twojego kampusu</div>${h.deadline ? `<div>${ic("clock")}${esc(h.deadline)}</div>` : ""}<div>${ic("hand")}${offers} ${plural(offers, "osoba chce", "osoby chcą", "osób chce")} pomóc</div></div>
      ${mine ? "" : `<div class="diff">${ic("heart")}<div><b>Masz chwilę? Zrób różnicę.</b><p>Kliknij „Mogę pomóc”, żeby napisać do ${esc(first)}. Gdy autor oceni ją jako pomocną, trafi na licznik na Twoim profilu.</p></div></div>`}
      <div class="bottom-cta">${mine ? `<button class="btn danger lg" data-act="delHelp" data-id="${esc(h.id)}">${ic("trash")} Usuń prośbę</button>` : `${!mine && isStaff() ? `<button class="btn sm ghost danger" data-act="modDel" data-t="help" data-id="${esc(h.id)}">${ic("trash")} Usuń jako moderator</button>` : ""}${helpDone(h) ? `<span class="h-done lg">${ic("check")} Nieaktualne · pomoc znaleziona</span>` : `<button class="btn primary lg" data-act="offer" data-id="${esc(h.id)}">${ic("chat")} Mogę pomóc</button><span class="muted small">Rozpoczniesz prywatną rozmowę z ${esc(first)}.</span>`}`}</div>
    </div>`;
    return { eyebrow: "Szukam pomocy", title: "Prośba o pomoc", mtop: mBack("Prośba o pomoc"), body, nonav: true };
  }
  // oficjalny profil Studnetu: tło, logo, opis i wszystkie posty „jako Studnet”
  // oficjalny profil Studnetu: tło, logo, opis, obserwowanie i wszystkie posty „jako Studnet”
  // bez daty dołączenia, uczelni, kierunku, licznika pomocy i plakietek
  function teamPage() {
    const r = OFF(), t = teamP(), own = r && r.id === ME;
    const posts = T().posts.filter(x => !x.parent_id && !hidden(x) && (x.as_team || (r && x.author === r.id && !x.anon))).sort((a, b) => b.created_at.localeCompare(a.created_at));
    const gs = storyGroups(), gi = gs.findIndex(g => g.team);
    const avHTML = gi < 0 ? (r && userStoryGroup(r.id) ? `<button class="pav-ring new" data-act="openUserStories" data-id="${esc(r.id)}" aria-label="Zobacz relację Studnetu">${av(t, "xl")}</button>` : av(t, "xl")) : `<button class="pav-ring ${gs[gi].unseen ? "new" : "seen"}" data-act="openStoryGroup" data-g="${gi}" aria-label="Zobacz relację Studnetu">${av(t, "xl")}</button>`;
    const fol = r && isFollowing(ME, r.id);
    const btns = !r ? "" : own ? `<button class="btn" data-act="editProfile">${ic("pen")} Edytuj profil</button>`
      : fol ? `<button class="btn following" data-act="unfollow" data-id="${esc(r.id)}">Obserwujesz</button>` : `<button class="btn primary" data-act="follow" data-id="${esc(r.id)}">Obserwuj</button>`;
    const body = `<div class="pcover has-img team-cover"><img src="${esc(t.cover)}" alt=""></div>
      <div class="ptop">${avHTML}<div class="row"><span class="pill official">${ic("shield")} Oficjalne konto</span>${btns}</div></div>
      <div class="stack" style="gap:10px"><h2 class="pname">Studnet <span class="vf" tabindex="0" aria-label="Oficjalne konto" data-tip="Użytkownik zweryfikowany przez Studnet">${ic("check")}</span></h2><div class="row"><span class="phandle">@${esc(r ? r.pseudo : "studnet")}</span>${isStaff() && r && uidOf(r.id) ? `<span class="uid">UID: ${esc(String(uidOf(r.id)))}</span>` : ""}</div></div>
      <p class="pbio">${richText(t.bio)}</p>
      <div class="pstats"><div><b>${posts.length}</b><span>${plural(posts.length, "post", "posty", "postów")}</span></div>
        ${r ? `<button data-act="followList" data-id="${esc(r.id)}" data-kind="followers"><b>${followers(r.id).length}</b><span>obserwujących</span></button>
        <button data-act="followList" data-id="${esc(r.id)}" data-kind="following"><b>${following(r.id).size}</b><span>obserwowanych</span></button>` : ""}</div>
      ${r ? socialsHTML(r) : ""}
      <div class="tabs"><button class="on">Posty</button></div>
      ${posts.length ? posts.map(x => postHTML(x)).join("") : `<div class="card empty"><b>Jeszcze nic tu nie ma</b>Oficjalne posty Studnetu pojawią się tutaj.</div>`}`;
    return { eyebrow: own ? "Mój profil" : "Profil", title: "Studnet", mtop: own ? mTitle("Studnet", `<button class="ib" data-act="go" data-v="settings" aria-label="Ustawienia">${ic("gear")}</button>`) : mBack("Studnet"), body, rail: railDefault() };
  }
  // ===== v19: korepetytor (odznaka, rekomendacje) i starosta rocznika =====
  const tutorWhere = p => [...(p.tutor_cities || []), p.tutor_remote ? "zdalnie" : ""].filter(Boolean).join(", ") || "—";
  const CAP_IC = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>`;
  function tutorBadge(p) {
    if (!isTutor(p)) return "";
    const ok = !!p.tutor_verified;
    return `<span class="pbadge tutor ${ok ? "ok" : ""} has-tip" tabindex="0">${CAP_IC}Korepetytor${ok ? `<i>${ic("check")}</i>` : ""}<span class="b-tip"><b>Korepetytor <em class="${ok ? "ok" : "no"}">· ${ok ? "zweryfikowany przez Studnet" : "niezweryfikowany"}</em></b>${esc((p.tutor_subjects || []).join(", "))} · ${esc(tutorWhere(p))}</span></span>`;
  }
  // starosta: wskazany (group_roles), a jeśli go nie ma w roczniku – osoba najdłużej w grupie
  // v20.6: czat i terminy rocznika od 3 osób – a raz otwarte zostają (group_roles.chat_open), nawet gdy ktoś odejdzie
  const rocOpen = g => !!g && (g.members.length >= 3 || (T().group_roles || []).some(r => r.gid === g.gid && r.chat_open));
  function starostaOf(g) {
    if (!g || !g.members || !g.members.length) return null;
    const r = (T().group_roles || []).find(x => x.gid === g.gid);
    if (r && r.starosta && g.members.some(m => m.id === r.starosta)) return r.starosta;
    return g.members.slice().sort((a, b) => a.created_at.localeCompare(b.created_at))[0].id;
  }
  const CROWN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></svg>`;
  const starBadge = g => { const [, uni, kier, rok, tryb] = g.gid.split("|"); return `<span class="pbadge star has-tip" tabindex="0">${CROWN}Starosta<span class="b-tip"><b>👑 Starosta rocznika</b>${esc(kier)} · ${esc(rok)} rok · ${esc((TRYB.find(([v]) => v === tryb) || ["", tryb])[1].toLowerCase())}<br>${esc(uni)}</span></span>`; };
  function recCard(r, canDel) {
    const s2 = P(r.student);
    return `<div class="card rc"><div class="rc-h">${av(s2, "sm")}<div><b>${esc(s2 ? s2.name : "Uczeń")}</b><span>${esc(r.subject)} · ${ago(r.published_at || r.created_at)}</span></div>${canDel ? `<button class="ib" data-act="recDel" data-id="${esc(r.id)}" aria-label="Usuń rekomendację">${ic("trash")}</button>` : ""}</div><p>${esc(r.text || "")}</p></div>`;
  }
  function recsTabHTML(p, own, recs) {
    const mine = (T().tutor_recs || []).filter(r => r.tutor === p.id);
    const pend = mine.filter(r => r.status === "invited");
    const subs = p.tutor_subjects || [];
    const q = (U.recQ || "").trim().toLowerCase();
    const found = q.length >= 2 ? T().profiles.filter(x => x.id !== ME && !isOff(x) && (x.name + " " + x.pseudo).toLowerCase().includes(q)).slice(0, 5) : [];
    const delOk = r => isStaff() || r.student === ME;
    return `<div class="recs">${own ? `<div class="card inv"><b>Zaproś ucznia do rekomendacji</b><span class="muted small">Wybierz przedmiot, z którego uczyłeś tę osobę. Tylko zaproszeni mogą wystawić opinię.</span>
        <div class="top-search" style="width:100%">${ic("search")}<input placeholder="Szukaj osoby" data-live="recq" value="${esc(U.recQ || "")}" autocomplete="off"></div>
        ${found.map(x => `<div class="inv-r">${av(x, "sm")}<div><b>${esc(x.name)}</b><span>@${esc(x.pseudo)}</span></div><select class="input subj" id="rs-${esc(x.id)}">${subs.map(su => `<option>${esc(su)}</option>`).join("")}</select><button class="btn sm primary" data-act="recInvite" data-id="${esc(x.id)}">Zaproś</button></div>`).join("")}
        ${q.length >= 2 && !found.length ? `<span class="muted small">Nikogo nie znaleziono.</span>` : ""}</div>
      ${pend.length ? `<div class="sec-h"><span>Czekają na opinię</span></div>${pend.map(r => { const x = P(r.student); return `<div class="pend">${av(x, "xs")}<span><b>${esc(x ? x.name : "?")}</b> · ${esc(r.subject)} · ${ago(r.created_at)}</span><span class="spacer"></span><button class="link-btn" data-act="recDel" data-id="${esc(r.id)}">Cofnij</button></div>`; }).join("")}` : ""}
      <div class="sec-h"><span>Rekomendacje</span></div>` : ""}
      ${recs.length ? recs.map(r => recCard(r, delOk(r))).join("") : `<div class="card empty"><b>${own ? "Jeszcze bez rekomendacji" : "Brak rekomendacji"}</b>${own ? "Zaproś uczniów, z którymi już pracowałeś." : "Ten korepetytor nie ma jeszcze opinii."}</div>`}</div>`;
  }
  function recWriteModal(r) {
    const t = P(r.tutor);
    modal(`${mHead("Twoja rekomendacja")}<div class="modal-b"><span class="muted small">Dla: ${esc(t ? t.name : "")} · Korepetytor</span>
      <div class="field"><span class="label">Przedmiot <em class="mk-mut">wybrany przez korepetytora</em></span><div class="fixed-subj">${CAP_IC}${esc(r.subject)}</div></div>
      <div class="field"><label for="rw-t">Co myślisz o nauczaniu?</label><textarea id="rw-t" class="input" rows="5" maxlength="500" placeholder="Np. ogarnęliśmy całki przed kolosem w dwa spotkania…"></textarea><span class="hint">Do 500 znaków. Bez danych osobowych i wulgaryzmów.</span></div>
      <label class="check"><input type="checkbox" id="rw-ok"><span>Rekomendacja będzie widoczna na profilu z moim imieniem. Mogę ją usunąć w każdej chwili.</span></label>
      <button class="btn primary lg" data-act="recPublish" data-id="${esc(r.id)}">Opublikuj rekomendację</button><button class="btn ghost" data-act="closeModal">Nie teraz</button></div>`, { cls: "sm" });
  }
  function profilePage(id) {
    const aid = id === "__team" ? (OFF() || {}).id : (id || ME); if (aid) ensure("author:" + aid, () => DB.morePosts({ author: aid, limit: 60 }));
    if (id === "__team" || isOff(P(id || ME))) return teamPage();
    const p = P(id || ME);
    if (!p) return { title: "Profil", mtop: mBack("Profil"), body: `<div class="card empty"><b>Nie ma takiego konta</b></div>` };
    if (p.id !== ME) { const k = "studnet.pv." + new Date().toISOString().slice(0, 10); let seen = []; try { seen = JSON.parse(localStorage.getItem(k) || "[]"); } catch (e) {}
      if (!seen.includes(p.id)) { seen.push(p.id); try { Object.keys(localStorage).filter(x => x.startsWith("studnet.pv.") && x !== k).forEach(x => localStorage.removeItem(x)); localStorage.setItem(k, JSON.stringify(seen.slice(-300))); } catch (e) {} DB.rpc("profile_visit", { p_profile: p.id }).catch(() => {}); } }
    const own = p.id === ME, fol = isFollowing(ME, p.id), folMe = isFollowing(p.id, ME), cover = safeImg(p.cover);
    if (!own && blockedIds().has(p.id)) return { title: "Profil", mtop: mBack("Profil"), rail: railDefault(), body: `<div class="card empty"><b>${iBlocked(p.id) ? `Zablokowałeś @${esc(p.pseudo)}` : "Ten profil jest niedostępny"}</b>${iBlocked(p.id) ? `Nie widzicie nawzajem swoich treści.<br><button class="btn" data-act="unblock" data-id="${esc(p.id)}">Odblokuj</button>` : ""}</div>` };
    const posts = T().posts.filter(x => x.author === p.id && !x.anon && !x.as_team);
    const tab = U.profTabFor === p.id && U.profTab ? U.profTab : isTutor(p) ? "recs" : "posts";
    const recs = (T().tutor_recs || []).filter(r => r.tutor === p.id && r.status === "published").sort((a, b) => (b.published_at || "").localeCompare(a.published_at || ""));
    const og = T().profiles.filter(x => !isOff(x)).sort((a, b) => a.created_at.localeCompare(b.created_at)).slice(0, 1000).some(x => x.id === p.id); // OG: pierwsze 1000 kont
    const hc = helpedCount(p.id);
    let list = "";
    if (tab === "recs") list = recsTabHTML(p, own, recs);
    else if (tab === "replies") list = posts.filter(x => x.parent_id).sort((a, b) => b.created_at.localeCompare(a.created_at)).map(x => postHTML(x)).join("");
    else if (tab === "help") list = T().help.filter(h => h.author === p.id).sort((a, b) => b.created_at.localeCompare(a.created_at)).map(helpCard).join("");
    else {
      const top = posts.filter(x => !x.parent_id).map(x => ({ p: x, ts: x.created_at, by: null }));
      T().reposts.filter(r => r.user_id === p.id).forEach(r => { const x = POST(r.post_id); if (x) top.push({ p: x, ts: r.created_at, by: p.id }); });
      const pinned = p.pinned_post ? POST(p.pinned_post) : null;
      list = (pinned ? postHTML(pinned, { pinnedProfile: true }) : "") + top.sort((a, b) => b.ts.localeCompare(a.ts)).filter(e => !pinned || e.p.id !== pinned.id || e.by).map(e => postHTML(e.p, { by: e.by && e.p.author !== p.id ? e.by : null })).join("");
    }
    const joined = new Date(p.created_at).toLocaleDateString("pl-PL", { month: "long", year: "numeric" });
    const topCount = posts.filter(x => !x.parent_id).length;
    const body = `
      <div class="pcover ${cover ? "has-img" : ""}">${cover ? `<img src="${cover}" alt="">` : ""}</div>
      <div class="ptop">${(() => { const gs = storyGroups(), gi = gs.findIndex(g => g.key === p.id); if (gi < 0) { const ug = userStoryGroup(p.id); return ug ? `<button class="pav-ring ${ug.unseen ? "new" : "seen"}" data-act="openUserStories" data-id="${esc(p.id)}" aria-label="Zobacz relację: ${esc(p.name)}">${av(p, "xl")}</button>` : av(p, "xl"); } const g = gs[gi];
        return `<button class="pav-ring ${g.unseen ? "new" : "seen"}" data-act="openStoryGroup" data-g="${gi}" aria-label="Zobacz relację: ${esc(p.name)}">${av(p, "xl")}</button>`; })()}<div class="row">
        ${own ? `<button class="btn" data-act="editProfile">${ic("pen")} Edytuj profil</button>` : `
          <button class="btn" data-act="profMenu" data-id="${esc(p.id)}" aria-label="Więcej">${ic("dots")}</button>
          <button class="btn" data-act="dmUser" data-id="${esc(p.id)}" aria-label="Wiadomość">${ic("chat")}</button>
          ${fol ? `<button class="btn following" data-act="unfollow" data-id="${esc(p.id)}">Obserwujesz</button>` : `<button class="btn primary" data-act="follow" data-id="${esc(p.id)}">${folMe ? "Obserwuj też" : "Obserwuj"}</button>`}`}
      </div></div>
      <div class="stack" style="gap:10px"><h2 class="pname">${esc(p.name)} ${vf(p)}</h2><div class="row"><span class="phandle">@${esc(p.pseudo)}</span>${isStaff() && uidOf(p.id) ? `<span class="uid" title="">UID: ${esc(String(uidOf(p.id)))}</span>` : ""}${folMe && !own ? `<span class="follows-you">Obserwuje Cię</span>` : ""}</div><div class="pbadges under">${isOther(p) ? `<span class="pbadge ns">Nie studiuje</span>` : ""}${hasBadge(p.id, "ambassador") ? `<span class="pbadge amb">${ic("sparkle")}Ambasador rocznika</span>` : ""}${og ? `<span class="pbadge og has-tip" tabindex="0">${ic("crown")}OG<span class="b-tip"><b>⭐ OG</b>Jedna z pierwszych 1000 osób na Studnecie. Odznaka zostaje na zawsze.</span></span>` : ""}${(() => {
          // v20.4: odznakę ma tylko autor AKTUALNEGO topu (ostatnie ogłoszenie „Topowy post tygodnia”); po kolejnym poniedziałku przechodzi dalej
          const lastTop = T().posts.filter(x => x.official && x.as_team && x.quote_id && /^Topowy post tygodnia/.test(x.text || "")).sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
          const top = (() => { const q = lastTop && POST(lastTop.quote_id); return !!(q && q.author === p.id && !q.anon); })();
          const org = T().posts.some(x => x.author === p.id && x.tag === "Wydarzenie" && rsvps(x.id).filter(r => r.going).length >= 50);
          const roc = groupsOf(p).find(g => g.chat), founder = roc && starostaOf(roc) === p.id;
          const invited = T().profiles.filter(x => x.invited_by === p.id).length;
          return tutorBadge(p) + (founder ? starBadge(roc) : "") + (invited >= 3 ? `<span class="pbadge inv">${ic("users")}Ściągnął ${invited} ${plural(invited, "osobę", "osoby", "osób")}</span>` : "") + (top ? `<span class="pbadge topw has-tip" tabindex="0">${ic("flame")}Top tygodnia<span class="b-tip"><b>🔥 Topowy post tygodnia</b>Najlepszy post minionego tygodnia na Studnecie. Odznaka przechodzi na autora kolejnego topu.</span></span>` : "") + (org ? `<span class="pbadge org">${ic("cal")}Organizator</span>` : "");
        })()}${hc >= 10 ? `<span class="pbadge help">${ic("hand")}Ratownik</span>` : hc >= 3 ? `<span class="pbadge help">Pomocny</span>` : ""}</div></div>
      <div class="pstats">
        <div><b>${topCount}</b><span>${plural(topCount, "post", "posty", "postów")}</span></div>
        <button data-act="followList" data-id="${esc(p.id)}" data-kind="followers"><b>${followers(p.id).length}</b><span>obserwujących</span></button>
        <button data-act="followList" data-id="${esc(p.id)}" data-kind="following"><b>${following(p.id).size}</b><span>obserwowanych</span></button>
        <div class="helped">${ic("hand")}<div><b>${hc}</b><span>razy pomógł(a)</span></div></div>
      </div>
      ${p.bio ? `<p class="pbio">${richText(p.bio)}</p>` : own ? `<p class="muted">Dodaj bio w edycji profilu, żeby ludzie wiedzieli, w czym jesteś dobry.</p>` : ""}
      <div class="pfacts">${isStudent(p) ? `<div>${ic("cap")}${esc(subline(p))} · ${esc(p.tryb === "Zjazdy weekendowe" ? "Niestacjonarne" : p.tryb)}${p.stopien ? ` · ${esc(p.stopien)}` : ""}</div>` : isFuture(p) ? `<div>${ic("sparkle")}Przyszły student · ${esc(p.kier)}${p.stopien ? ` · ${esc(p.stopien)}` : ""}</div>` : ""}${p.uni ? `<div>${ic("map")}${esc(p.uni)}</div>` : ""}${isTutor(p) ? `<div>${ic("book")}Korepetycje: ${esc((p.tutor_subjects || []).join(", "))} · ${esc(tutorWhere(p))}</div>` : ""}<div>${ic("cal")}Dołączył(a): ${esc(joined)}</div></div>
      ${socialsHTML(p)}
      <div class="tabs">${[...(isTutor(p) ? [["recs", `Rekomendacje${recs.length ? " · " + recs.length : ""}`]] : []), ["posts", "Posty"], ["replies", "Odpowiedzi"], ["help", "Prośby o pomoc"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="profTab" data-v="${k}">${l}</button>`).join("")}</div>
      ${list || `<div class="card empty"><b>${own ? "Nic tu jeszcze nie ma" : "Brak wpisów"}</b>${own && tab === "posts" ? `<br><button class="btn primary" data-act="compose">Dodaj pierwszy post</button>` : ""}</div>`}`;
    return { eyebrow: own ? "Mój profil" : "Profil", title: esc(p.name), mtop: own ? mTitle("Mój profil", `<button class="ib" data-act="go" data-v="settings" aria-label="Ustawienia">${ic("gear")}</button>`) : mBack(esc(p.name)), body, rail: railDefault() };
  }
  // czaty grupowe: każda grupa (kierunek, rok, uczelnia, tryb) ma swój czat
  const chatLeft = gid => T().chat_leaves.some(x => x.user_id === ME && x.gid === gid);
  const gMsgs = gid => T().group_messages.filter(m => m.gid === gid).sort((a, b) => a.created_at.localeCompare(b.created_at));
  const GM_EMO = ["👍", "😂", "❤️", "😮", "😢", "🔥"];
  // czaty (k: "g" = rocznik, "d" = rozmowa prywatna): odpowiedzi, reakcje, przypinanie, zdjęcia na pełnym ekranie, głosówki
  const MSG_T = { g: "group_messages", d: "messages" }, RX_T = { g: "gm_reacts", d: "dm_reacts" };
  const msgOf = (k, id) => (T()[MSG_T[k]] || []).find(x => x.id === id);
  const msgSnip = m => m ? (m.text ? (splitGif(m.text).text || "GIF").slice(0, 90) : m.audio ? "Wiadomość głosowa" : m.img ? "Zdjęcie" : m.poll ? "Ankieta" : "") : "";
  const voiceURL = s => typeof s === "string" && (DB.isMediaUrl(s) || /^blob:/.test(s)) ? s : "";
  function msgRx(k, m) {
    const rs = (T()[RX_T[k]] || []).filter(r => r.msg_id === m.id); if (!rs.length) return "";
    const by = new Map(); rs.forEach(r => by.set(r.e, (by.get(r.e) || 0) + 1)); const mine = (rs.find(r => r.user_id === ME) || {}).e;
    return `<div class="gm-rx ${m.sender === ME ? "me" : ""}">${[...by.entries()].map(([e, c]) => `<button class="${mine === e ? "on" : ""}" data-act="msgReact" data-k="${k}" data-id="${esc(m.id)}" data-e="${e}">${e} ${c}</button>`).join("")}</div>`;
  }
  function msgQuote(k, m) {
    if (!m.reply_to) return ""; const q = msgOf(k, m.reply_to), w = q ? P(q.sender) : null;
    return `<button type="button" class="gm-q" data-act="msgJump" data-id="${esc(m.reply_to)}"><b>${esc(q ? (q.sender === ME ? "Ty" : (w ? w.name.split(" ")[0] : "?")) : "Wiadomość usunięta")}</b><span>${esc(msgSnip(q))}</span></button>`;
  }
  function msgBody(k, m) {
    const mi = safeImg(m.img), au = voiceURL(m.audio), sg = mi ? { text: m.text, gif: "" } : splitGif(m.text);
    return `${msgQuote(k, m)}${mi ? `<button type="button" class="bub-img" data-act="lightbox" data-src="${esc(mi)}" aria-label="Powiększ">${isVid(mi) ? `<video src="${mi}#t=0.1" muted playsinline preload="metadata"></video><span class="bub-play">${ic("play")}</span>` : `<img src="${mi}" alt="Zdjęcie" loading="lazy">`}</button>` : ""}`
      + `${au ? `<div class="voice">${ic("mic")}<audio controls preload="metadata" src="${esc(au)}"></audio></div>` : ""}`
      + `${sg.gif ? `<button type="button" class="bub-img gif" data-act="lightbox" data-src="${esc(sg.gif)}"><img class="bub-gif" src="${esc(sg.gif)}" alt="GIF" loading="lazy" referrerpolicy="no-referrer"></button>` : ""}${sg.text ? (k === "g" ? richText(sg.text) : esc(sg.text)) : ""}`;
  }
  // wiadomość: dymek + na komputerze przyciski po najechaniu (odpowiedz, reakcja, więcej); na telefonie dotknięcie dymka otwiera menu
  function msgHTML(k, m, inner, extra = "", cls = "") {
    const me = m.sender === ME;
    return `<div class="msg ${me ? "me" : ""}" data-mid="${esc(m.id)}"><div class="bub ${me ? "me" : ""} ${cls} ${m.pinned ? "pinned" : ""}" data-act="msgMenu" data-k="${k}" data-id="${esc(m.id)}">${m.pinned ? `<span class="pin-tag">${ic("pin")} Przypięta</span>` : ""}${inner}<span class="bt">${hhmm(m.created_at)}${extra}</span></div>
      <div class="mtools"><button type="button" data-act="msgReplyTo" data-k="${k}" data-id="${esc(m.id)}" aria-label="Odpowiedz" title="Odpowiedz">${ic("reply")}</button><button type="button" data-act="msgEmo" data-k="${k}" data-id="${esc(m.id)}" aria-label="Reakcja" title="Reakcja">${ic("smile")}</button><button type="button" data-act="msgMenu" data-k="${k}" data-id="${esc(m.id)}" aria-label="Więcej" title="Więcej">${ic("dots")}</button></div></div>${msgRx(k, m)}`;
  }
  function pinBar(k, list) {
    const p = list.filter(m => m.pinned).sort((a, b) => b.created_at.localeCompare(a.created_at))[0]; if (!p) return "";
    const w = P(p.sender);
    return `<div class="pin-bar"><button type="button" class="pb-main" data-act="msgJump" data-id="${esc(p.id)}">${ic("pin")}<div><b>Przypięta${w ? " · " + esc(p.sender === ME ? "Ty" : w.name.split(" ")[0]) : ""}</b><span>${esc(msgSnip(p))}</span></div></button><button type="button" class="ib" data-act="msgPin" data-k="${k}" data-id="${esc(p.id)}" aria-label="Odepnij" title="Odepnij">${ic("x")}</button></div>`;
  }
  // pasek nad polem wiadomości: odpowiadasz na… / nagrywanie głosówki
  function chatStrips(k) {
    let h = "";
    const r = U.reply && U.reply.k === k ? msgOf(k, U.reply.id) : null;
    if (r) { const w = P(r.sender); h += `<div class="c-strip">${ic("reply")}<div><b>Odpowiadasz ${esc(r.sender === ME ? "sobie" : (w ? w.name.split(" ")[0] : ""))}</b><span>${esc(msgSnip(r))}</span></div><button type="button" class="ib" data-act="msgReplyOff" aria-label="Anuluj odpowiedź">${ic("x")}</button></div>`; }
    if (U.rec && U.rec.k === k) h += `<div class="c-strip rec"><span class="rec-dot"></span><div><b>Nagrywanie</b><span id="rec-t">0:00</span></div><button type="button" class="btn sm" data-act="recCancel">Anuluj</button><button type="button" class="btn sm primary" data-act="recSend">${ic("send")} Wyślij</button></div>`;
    return h;
  }
  const gUnread = g => { const r = lsJson("studnet.gRead." + ME, {})[g.gid] || "1970"; return chatLeft(g.gid) ? 0 : gMsgs(g.gid).filter(m => m.sender !== ME && m.created_at > r).length; };
  // v19: prywatne czaty grupowe
  function pgModal() {
    const st = U.pg, q = (st.q || "").trim().toLowerCase(), already = st.add ? new Set((T().pgroup_members || []).filter(m => m.pgroup_id === st.add).map(m => m.user_id)) : new Set();
    const ppl = T().profiles.filter(p => p.id !== ME && !isOff(p) && !p.banned && !blockedIds().has(p.id) && !already.has(p.id) && (!q || (p.name + " " + p.pseudo).toLowerCase().includes(q)))
      .sort((a, b) => (mutual(ME, b.id) - mutual(ME, a.id)) || a.name.localeCompare(b.name, "pl")).slice(0, 60);
    modal(`${mHead(st.add ? "Dodaj osoby" : "Stwórz grupę")}<div class="modal-b">
      ${st.add ? "" : `<div class="field"><label for="pg-n">Nazwa grupy</label><input id="pg-n" class="input" maxlength="40" placeholder="Np. Projekt z baz danych" value="${esc(st.name || "")}"></div>`}
      <div class="top-search" style="width:100%">${ic("search")}<input id="pg-q" placeholder="Szukaj osób (też tych, których nie obserwujesz)" data-live="pgq" value="${esc(st.q || "")}" autocomplete="off"></div>
      ${st.sel.size ? `<div class="chips" style="flex-wrap:wrap;margin-top:10px">${[...st.sel].map(id => { const x = P(id); return x ? `<button class="chip on" data-act="pgPick" data-id="${esc(id)}">${esc(x.name.split(" ")[0])} ×</button>` : ""; }).join("")}</div>` : ""}
      <div class="pg-list">${ppl.map(p => `<button class="pg-row" data-act="pgPick" data-id="${esc(p.id)}">${av(p, "sm")}<span><b>${esc(p.name)}</b><small>@${esc(p.pseudo)}${mutual(ME, p.id) ? " · obserwujecie się" : " · dostanie zaproszenie"}</small></span><i class="mk-cb ${st.sel.has(p.id) ? "on" : ""}">${st.sel.has(p.id) ? ic("check") : ""}</i></button>`).join("") || `<p class="muted">Nikogo nie znaleziono.</p>`}</div>
      <button class="btn primary lg" style="width:100%" data-act="pgCreate">${st.add ? "Dodaj" : "Utwórz"}${st.sel.size ? ` · ${st.sel.size}` : ""}</button>
      <p class="hint" style="margin-top:8px">Grupa jest prywatna – widzą ją tylko dodane osoby. Kto nie obserwuje się z Tobą nawzajem, najpierw dostaje zaproszenie (Akceptuj / Ignoruj / Zablokuj).</p></div>`, { cls: "sm" });
  }
  function privGroups() {
    return (T().pgroups || []).map(pg => { const ms = (T().pgroup_members || []).filter(m => m.pgroup_id === pg.id), me = ms.find(m => m.user_id === ME);
      if (!me || me.status === "ignored") return null;
      const joined = ms.filter(m => m.status === "joined").map(m => P(m.user_id)).filter(Boolean);
      return { key: "p" + pg.id, gid: "p|" + pg.id, pid: pg.id, name: pg.name, kind: "Grupa prywatna", icon: "users", cls: "p", chat: true, private: true, my: me.status, owner: pg.owner, addedBy: me.added_by, members: joined, invited: ms.filter(m => m.status === "invited").length };
    }).filter(Boolean);
  }
  // v20: grupy wydarzeniowe – organizator + osoby „Biorę udział”; po zamknięciu wydarzenia grupa i czat znikają
  const evClosed = p => !!(p && p.event && p.event.closed);
  function eventGroups() {
    return T().posts.filter(p => p.tag === "Wydarzenie" && p.event && p.event.when && !evClosed(p) && !hidden(p)).map(p => {
      const going = rsvps(p.id).filter(r => r.going).map(r => r.user_id), ids = [...new Set([p.author, ...going])].filter(Boolean);
      if (!ids.includes(ME)) return null;
      return { key: "e" + p.id, gid: "e|" + p.id, eid: p.id, post: p, name: splitTitle(p.text)[0] || "Wydarzenie", kind: "Grupa wydarzenia", icon: "cal", cls: "e", chat: true, event: true, owner: p.author, members: ids.map(P).filter(Boolean), when: p.event.when };
    }).filter(Boolean).sort((a, b) => a.when.localeCompare(b.when));
  }
  function eventGroupCard(g) {
    const o = P(g.owner), d = new Date(g.when), mine = g.owner === ME;
    return `<div class="card evg"><div class="evg-h"><span class="ev-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString("pl-PL", { month: "short" }).replace(".", "")}</span></span>
        <div class="evg-t"><b>${esc(g.name)}</b><span>${esc(d.toLocaleDateString("pl-PL", { weekday: "long" }))}, ${esc(d.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }))}${g.post.event.where ? " · " + esc(g.post.event.where) : ""}</span></div></div>
      <div class="evg-o">${av(o, "xs")}<span>Organizator: <b>${esc(o ? o.name : "?")}</b>${mine ? " (Ty)" : ""}</span></div>
      <div class="evg-m"><div class="av-stack">${g.members.slice(0, 6).map(m => av(m, "xs")).join("")}</div><span>${g.members.length} ${plural(g.members.length, "osoba", "osoby", "osób")} w grupie</span></div>
      <div class="evg-b"><button class="btn primary sm" data-act="go" data-v="gchat-${esc(g.key)}">${ic("chat")} Dołącz do czatu wydarzenia</button><button class="btn sm" data-act="go" data-v="post-${esc(g.eid)}">Zobacz wydarzenie</button>${mine ? `<button class="btn sm danger" data-act="evClose" data-id="${esc(g.eid)}">Zamknij wydarzenie</button>` : ""}</div></div>`;
  }
  function groupChatPane(g) {
    if (g.private && g.my === "invited") { const w = P(g.addedBy) || P(g.owner);
      return `<div class="chat-h">${gIcon(g, 44)}<div><b>${esc(g.name)}</b><span>Zaproszenie · ${g.members.length} ${plural(g.members.length, "osoba", "osoby", "osób")}</span></div></div>
        <div class="empty" style="margin:auto"><b>${esc(w ? w.name : "Ktoś")} dodał(a) Cię do grupy „${esc(g.name)}”</b>Nie obserwujecie się nawzajem, więc najpierw zdecyduj. Dopóki nie zaakceptujesz, nie widzisz wiadomości.</div>
        <div class="req-bar"><div class="rb-bt"><button class="btn primary" data-act="pgMe" data-id="${esc(g.pid)}" data-a="join">${ic("check")} Akceptuj</button><button class="btn" data-act="pgMe" data-id="${esc(g.pid)}" data-a="ignore">Ignoruj</button><button class="btn danger" data-act="block" data-id="${esc(g.addedBy || g.owner)}">Zablokuj</button></div></div>`; }
    if (g.left) return `<div class="empty" style="margin:auto"><b>Nie jesteś w tej grupie</b>Wróć do grupy, a wrócisz też do jej czatu.<br><button class="btn primary" data-act="joinGroup" data-gid="${esc(g.gid)}">Dołącz ponownie</button></div>`;
    if (chatLeft(g.gid)) return `<div class="empty" style="margin:auto"><b>Wyszedłeś z czatu ${esc(g.name)}</b>Nadal jesteś w grupie, tylko nie widzisz czatu.<br><button class="btn primary" data-act="joinChat" data-gid="${esc(g.gid)}">Wróć do czatu</button></div>`;
    const ms = gMsgs(g.gid), gStar = g.event ? g.owner : starostaOf(g); let lastDay = "", prev = "";
    const r = lsJson("studnet.gRead." + ME, {}); if (ms.length) { r[g.gid] = ms[ms.length - 1].created_at; lsSet("studnet.gRead." + ME, JSON.stringify(r)); }
    const thread = ms.map(m => { const d = dayLabel(m.created_at), me = m.sender === ME, who = P(m.sender), mi = safeImg(m.img); let sep = "";
      if (d !== lastDay) { lastDay = d; prev = ""; sep = `<div class="dsep">${esc(d)}, ${hhmm(m.created_at)}</div>`; }
      const head = !me && prev !== m.sender ? `<span class="gm-who" data-act="openUser" data-id="${esc(m.sender)}">${av(who, "xs")}<b>${esc(who ? who.name : "?")}</b>${m.sender === gStar ? `<span class="gm-star">${g.event ? ic("cal") + "Organizator" : CROWN + "Starosta"}</span>` : ""}</span>` : ""; prev = m.sender;
      if (m.poll && Array.isArray(m.poll.options)) {
        const vs = T().gm_votes.filter(v => v.msg_id === m.id), mine = vs.find(v => v.user_id === ME), tot = vs.length;
        return `${sep}${head}` + msgHTML("g", m, `<span class="gp-cap">${ic("poll")} Ankieta</span><b class="gp-q">${esc(m.text)}</b>
          ${m.poll.options.map((o, i) => { const c = vs.filter(v => v.opt === i).length, pc = tot ? Math.round(c * 100 / tot) : 0; return `<button class="gp-opt ${mine && mine.opt === i ? "on" : ""}" data-act="gmVote" data-id="${esc(m.id)}" data-opt="${i}"><span class="gp-bar" style="width:${mine ? pc : 0}%"></span><span class="gp-l">${esc(o)}</span>${mine ? `<span class="gp-p">${pc}%</span>` : ""}</button>`; }).join("")}
          <span class="gp-tot">${tot} ${plural(tot, "głos", "głosy", "głosów")}</span>`, "", "gpoll");
      }
      return `${sep}${head}${msgHTML("g", m, msgBody("g", m))}`; }).join("");
    const img = (U.comp.gm || {}).img;
    return `<div class="chat-h">${gIcon(g, 44)}<div><b>${esc(g.name)}</b><span>${esc(g.kind)} · ${g.members.length} ${plural(g.members.length, "osoba", "osoby", "osób")}</span></div>
        ${chatMuted("g:" + g.gid) ? `<span class="mute-ic" title="Wyciszony">${ic("mute")}</span>` : ""}${g.private ? "" : `<button class="ib" data-act="go" data-v="groups-${g.key}" aria-label="Szczegóły grupy" title="Szczegóły grupy">${ic("info")}</button>`}<button class="ib" data-act="chatMenu" data-chat="g:${esc(g.gid)}" aria-label="Opcje czatu" title="Opcje czatu">${ic("vdots")}</button></div>
      ${pinBar("g", ms)}
      <div class="thread" id="thread">${thread || `<div class="empty">Tu jeszcze cisza. Przywitaj się z ekipą z ${esc(g.name)}.</div>`}</div>
      ${img ? `<div class="dm-prev"><div class="preview" style="max-width:160px">${thumbHTML(img)}<button type="button" class="x" data-act="rmImg" data-k="gm" aria-label="Usuń zdjęcie">${ic("x")}</button></div></div>` : ""}
      ${U.gmPoll ? `<div class="gp-form"><div class="row" style="justify-content:space-between"><b>${ic("poll")} Nowa ankieta</b><button type="button" class="ib" data-act="gmPoll" aria-label="Zamknij ankietę">${ic("x")}</button></div>
        <input id="gp-q" class="input" maxlength="140" placeholder="Pytanie, np. Przesuwamy kolosa na czwartek?">
        <div class="gp-opts">${[0, 1, 2, 3].map(i => `<input id="gp-o${i}" class="input" maxlength="40" placeholder="Opcja ${i + 1}${i > 1 ? " (opcjonalnie)" : ""}">`).join("")}</div>
        <button type="button" class="btn primary" data-act="gmPollSend" data-gid="${esc(g.gid)}">Wyślij ankietę</button></div>` : ""}
      ${chatStrips("g")}
      <form class="composer-bar" data-form="gmsg" data-gid="${esc(g.gid)}"><button type="button" class="ib" data-act="gmPoll" aria-label="Ankieta">${ic("poll")}</button><label class="ib" for="gm-file" aria-label="Dodaj zdjęcie albo GIF">${ic("plus")}</label><input id="gm-file" type="file" accept="image/*" class="sr" data-file="post" data-k="gm">
        <label class="sr" for="gm-text">Wiadomość do grupy</label><input id="gm-text" class="input" data-mention="1" placeholder="Napisz do grupy…" maxlength="1000" autocomplete="off"><button type="button" class="ib mic" data-act="recStart" data-k="g" aria-label="Nagraj wiadomość głosową" title="Wiadomość głosowa">${ic("mic")}</button><button class="send fill" aria-label="Wyślij">${ic("send")}</button></form>`;
  }
  // zapis odczytania na serwerze (druga osoba widzi „Odczytane”); bez zbędnych zapisów
  function markDmRead(id, iso) {
    const cur = (T().dm_reads.find(r => r.user_id === ME && r.other === id) || {}).last_read;
    if (cur && cur >= iso) return;
    const row = { user_id: ME, other: id, last_read: iso };
    const i = T().dm_reads.findIndex(r => r.user_id === ME && r.other === id); if (i >= 0) T().dm_reads[i] = row; else T().dm_reads.push(row);
    DB.ups("dm_reads", row, "user_id,other").catch(() => {});
  }
  // ===== v19: pomoc w rozmowie (karta, przyjęcie, ocena) i prośby o rozmowę =====
  function helpCtxOf(other) {
    const list = T().help_offers.map(o => ({ o, h: T().help.find(h => h.id === o.help_id) })).filter(x => x.h && ((x.h.author === ME && x.o.user_id === other) || (x.h.author === other && x.o.user_id === ME)));
    if (!list.length) return null;
    const x = list.sort((a, b) => b.o.created_at.localeCompare(a.o.created_at))[0];
    return { ...x, mine: x.h.author === ME };
  }
  function helpStHTML(hx, p) {
    const { o, mine } = hx, who = "@" + esc(p.pseudo);
    return o.rating === "good" ? `<span class="hc-st ok">${ic("check")} ${mine ? "Oceniono: to było pomocne" : "To było pomocne"} · +1 pomoc dla ${mine ? who : "Ciebie"}</span>`
      : o.rating === "bad" ? `<span class="hc-st">${mine ? "Oceniono: nie przydało się" : "Pomoc oceniona"}</span>`
      : o.status === "accepted" ? `<span class="hc-st ok">${ic("check")} Pomoc przyjęta</span>${mine ? `<span class="hc-note">Oceń ją rączką u góry, gdy skończycie.</span>` : ""}`
      : o.status === "declined" ? `<span class="hc-st">${mine ? "Nie przyjęto pomocy" : "Autor nie przyjął pomocy"}</span>`
      : mine ? "" : `<span class="hc-st">Czekasz, aż autor przyjmie pomoc</span>`;
  }
  function helpCardHTML(hx, p) {
    const { h } = hx, cat = catName(h.cat), st = helpStHTML(hx, p);
    return `<div class="help-pin"><button class="hp-main" data-act="go" data-v="helpd-${esc(h.id)}"><span class="hp-ic">${ic("hand")}</span><span class="hp-t"><small>Rozmowa z prośby o pomoc</small><b>${esc(h.title)}</b><small>${esc(cat)}${helpDone(h) ? " · nieaktualna" : ""}</small></span><span class="hp-lk">Zobacz ›</span></button>${st ? `<div class="hp-st">${st}</div>` : ""}</div>`;
  }
  // v20: prośba jako załącznik do pierwszej wiadomości (karta w wątku)
  function helpAttCard(m, me, p, hx) {
    const h = T().help.find(x => x.id === m.help_id), a = h ? P(h.author) : null;
    if (!h) return `<div class="hatt ${me ? "me" : ""}"><div class="hatt-c off"><span class="hp-ic">${ic("hand")}</span><span class="hp-t"><small>Prośba o pomoc</small><b>Prośba została usunięta</b></span></div></div>`;
    const st = hx && hx.h.id === h.id ? helpStHTML(hx, p) : "";
    return `<div class="hatt ${me ? "me" : ""}"><button class="hatt-c" data-act="go" data-v="helpd-${esc(h.id)}"><span class="hp-ic">${ic("hand")}</span><span class="hp-t"><small>Prośba o pomoc · ${esc(catName(h.cat))}</small><b>${esc(h.title)}</b><small>@${esc(a ? a.pseudo : "")}${helpDone(h) ? " · nieaktualna" : ""}</small></span></button>
      <button class="hatt-l" data-act="go" data-v="helpd-${esc(h.id)}">Zobacz prośbę ›</button>${st ? `<div class="hatt-st">${st}</div>` : ""}</div>`;
  }
  const helpAttChip = p => { const h = T().help.find(x => x.id === U.helpAtt.id); return h ? `<div class="hatt-chip"><span class="hp-ic">${ic("hand")}</span><span class="hp-t"><small>Załącznik · prośba o pomoc</small><b>${esc(h.title)}</b></span><button type="button" class="ib" data-act="helpAttRm" aria-label="Odepnij prośbę">${ic("x")}</button></div><p class="hatt-note">Prośba jest dołączona do wiadomości – @${esc(p.pseudo)} od razu wie, czego dotyczy. Możesz ją odpiąć (×).</p>` : ""; };
  const helpRateBtn = hx => hx.o.rating ? "" : `<button class="ib hp-rate" data-act="helpRate" data-h="${esc(hx.h.id)}" data-u="${esc(hx.o.user_id)}" aria-label="Oceń pomoc" title="Oceń pomoc">${ic("hand")}</button>`;
  function helpBarHTML(hx, p) {
    return `<div class="req-bar"><div class="rb-who">${av(p)}<div><b>${esc(p.name.split(" ")[0])} chce Ci pomóc</b><small>@${esc(p.pseudo)} · z Twojej prośby „${esc(hx.h.title)}”${hx.o.via === "discord" ? " · odpowiedź z Discorda" : ""}</small></div></div>${hx.o.via === "discord" && hx.o.note ? `<q class="rb-dc">${esc(hx.o.note)}</q>` : ""}
      <div class="rb-bt two"><button class="btn primary" data-act="helpDo" data-h="${esc(hx.h.id)}" data-u="${esc(p.id)}" data-a="accept">${ic("check")} Przyjmij pomoc</button><button class="btn" data-act="helpDo" data-h="${esc(hx.h.id)}" data-u="${esc(p.id)}" data-a="decline">Nie przyjmuj</button></div>
      <p class="rb-note">Przyjmij = rozmowa zaakceptowana. Nie przyjmuj = rozmowa zignorowana (bez powiadomienia dla ${esc(p.name.split(" ")[0])}).</p></div>`;
  }
  function reqBarHTML(p) {
    return `<div class="req-bar"><div class="rb-who">${av(p)}<div><b>${esc(p.name.split(" ")[0])} chce z Tobą pisać</b><small>@${esc(p.pseudo)} · nie obserwujecie się</small></div></div>
      <p class="rb-note">Dopóki nie zaakceptujesz, nie zobaczy, że przeczytałeś wiadomość.</p>
      <div class="rb-bt"><button class="btn primary" data-act="dmAccept" data-id="${esc(p.id)}">${ic("check")} Akceptuj</button><button class="btn" data-act="dmIgnore" data-id="${esc(p.id)}">Ignoruj</button><button class="btn danger" data-act="block" data-id="${esc(p.id)}">Zablokuj</button></div></div>`;
  }
  // moderacja: „Usuń jako moderator” – powód, powiadomienie autora, wpis w dzienniku
  const MOD_REASONS = ["Spam albo reklama", "Hejt lub obraźliwe treści", "Dane osobowe / wizerunek bez zgody", "Treść nieodpowiednia", "Inny powód"];
  const MOD_T = { post: "Post", story: "Relacja", help: "Prośba o pomoc", review: "Opinia o prowadzącym", material: "Materiał", gm: "Wiadomość w czacie", rec: "Rekomendacja" };
  function modDelModal(t, id) {
    const it = t === "post" ? POST(id) : t === "story" ? T().stories.find(x => x.id === id) : t === "help" ? T().help.find(x => x.id === id) : t === "review" ? T().subject_reviews.find(x => x.id === id) : t === "material" ? T().materials.find(x => x.id === id) : t === "gm" ? T().group_messages.find(x => x.id === id) : (T().tutor_recs || []).find(x => x.id === id);
    if (!it) { toast("Tej treści już nie ma."); return; }
    const a = P(it.author || it.sender || it.student), ex = (it.text || it.title || it.descr || "").slice(0, 120);
    modal(`${mHead("Usuń jako moderator")}<div class="modal-b"><div class="md-it"><b>${MOD_T[t] || "Treść"}${a ? ` · @${esc(a.pseudo)}` : ""}</b>${ex ? `<span class="muted">„${esc(ex)}”</span>` : ""}</div>
      <span class="label" style="display:block;margin:12px 0 8px">Powód</span><div class="md-r" id="md-r">${MOD_REASONS.map((r, i) => `<label><input type="radio" name="mdr" value="${esc(r)}" ${i ? "" : "checked"}><span>${esc(r)}</span></label>`).join("")}</div>
      <input id="md-o" class="input" maxlength="100" placeholder="Własny powód (gdy „Inny powód”)" style="margin-top:8px">
      <label class="check" style="margin-top:12px"><input type="checkbox" id="md-n" checked><span>Powiadom autora o usunięciu i powodzie</span></label>
      <button class="btn danger lg" style="width:100%;margin-top:12px" data-act="modDelOk" data-t="${t}" data-id="${esc(id)}">${ic("trash")} Usuń</button>
      <p class="hint" style="text-align:center;margin-top:8px">Wpis trafi do dziennika moderacji w panelu admina.</p></div>`, { cls: "sm" });
  }
  function dmPage(openId, gkey) {
    const cs = conversations(), main = cs.filter(c => c.main), other = cs.filter(c => !c.main);
    const gAll = [...groupsList(true).filter(g => g.chat), ...privGroups(), ...eventGroups()], gOpen = gkey ? gAll.find(g => g.key === gkey) : null;
    if (gkey) U.dmTab = "groups";
    const q = U.dmQ.trim().toLowerCase();
    const gList = gAll.filter(g => !g.left && (g.private || rocOpen(g)) && (!q || g.name.toLowerCase().includes(q)));
    const gLocked = gAll.find(g => !g.left && !g.private && !rocOpen(g));
    const gCnt = gAll.filter(g => !g.left).reduce((s2, g) => s2 + gUnread(g), 0);
    const list = (U.dmTab === "main" ? main : other).filter(c => !q || (P(c.id).name + " " + P(c.id).pseudo).toLowerCase().includes(q));
    const cnt = a => a.reduce((s, c) => s + c.unread, 0);
    const p = openId ? P(openId) : null;
    if (p) { const c = cs.find(x => x.id === openId); if (c && !c.request) { const r = lsJson("studnet.dmRead." + ME, {}); r[openId] = c.last.created_at; lsSet("studnet.dmRead." + ME, JSON.stringify(r)); c.unread = 0; markDmRead(openId, c.last.created_at); } }
    const c = p ? cs.find(x => x.id === openId) : null, msgs = c ? c.msgs : [];
    const hx = p ? helpCtxOf(openId) : null, helpCtx = hx ? hx.h : null;
    let lastDay = "";
    const lastMine = [...msgs].reverse().find(m => m.sender === ME);
    const thread = msgs.map(m => { const d = dayLabel(m.created_at), me = m.sender === ME; let sep = "";
      if (d !== lastDay) { lastDay = d; sep = `<div class="dsep">${esc(d)}, ${hhmm(m.created_at)}</div>`; }
      const seen = me && seenBy(openId, m.created_at);
      return `${sep}${m.help_id ? helpAttCard(m, me, p, hx) : ""}${msgHTML("d", m, msgBody("d", m), me ? (seen ? " ✓✓" : " ✓") : "")}${m === lastMine ? `<span class="seen-st">${seen ? "Odczytane" : "Wysłane"}</span>` : ""}`; }).join("") + `<div class="typing" id="typing" hidden><i></i><i></i><i></i></div>`;
    const img = (U.comp.dm || {}).img;
    const body = `<div class="card dm ${p || gOpen ? "open" : ""}">
      <div class="dm-list">
        <div class="dm-lh"><h2 class="hide-m">Wiadomości ${cnt(cs) ? `<span class="badge-n">${cnt(cs)}</span>` : ""}<span class="spacer"></span><button class="ib" data-act="newDm" aria-label="Nowa wiadomość">${ic("pen")}</button></h2>
          <div class="top-search" style="width:100%"><label class="sr" for="dm-q">Szukaj rozmowy</label>${ic("search")}<input id="dm-q" placeholder="Szukaj rozmowy" autocomplete="off" data-live="dmq" value="${esc(U.dmQ)}"></div>
          <div class="tabs" style="border:0">${[["main", "Główne", cnt(main)], ["groups", "Grupy", gCnt], ["other", "Inne", cnt(other) + other.filter(x => x.request && !x.unread).length]].map(([k, l, nn]) => `<button class="${U.dmTab === k ? "on" : ""}" data-act="dmTab" data-v="${k}">${l}${nn ? ` <span class="cnt">· ${nn}</span>` : ""}</button>`).join("")}</div></div>
        <div class="dm-scroll">${U.dmTab === "groups" ? `<button class="new-pg" data-act="pgNew">${ic("plus")}<span><b>Stwórz grupę</b><small>Prywatny czat z wybranymi osobami</small></span></button>` : ""}${U.dmTab === "groups" ? (gList.length ? gList.map(g => { const ms = gMsgs(g.gid), l = ms[ms.length - 1], un = gUnread(g), lc = chatLeft(g.gid); return `<button class="conv ${gOpen && gOpen.key === g.key ? "on" : ""}" data-act="go" data-v="gchat-${g.key}">${gIcon(g, 48)}<div><div class="ct"><b>${esc(g.name)}</b><span>${l ? (dayLabel(l.created_at) === "Dzisiaj" ? hhmm(l.created_at) : esc(dayLabel(l.created_at))) : ""}</span></div><div class="cs"><span>${g.my === "invited" ? "Zaproszenie – zdecyduj" : lc ? "Wyszedłeś z czatu" : l ? esc(((P(l.sender) || {}).name || "").split(" ")[0] + ": " + msgSnip(l)) : esc(g.kind)}</span>${un ? `<span class="badge-n">${un}</span>` : ""}</div></div></button>`; }).join("") : `${gLocked ? `<div class="empty"><b>Czat rocznika jest zablokowany</b>Odblokuje się, gdy w ${esc(gLocked.name)} będą 3 osoby (teraz ${gLocked.members.length}/3).<br><button class="btn primary" data-act="invite">Zaproś ludzi z rocznika</button></div>` : `<div class="empty"><b>Brak czatu rocznika</b>Czat ma tylko Twój rocznik (uczelnia, kierunek, rok i tryb). Wróć do niego w Grupach.</div>`}`) : U.dmTab === "other" ? `<p class="hint" style="padding:0 22px 10px">Rozmowy z osobami, z którymi nie obserwujecie się nawzajem.</p>` : ""}${U.dmTab === "groups" ? "" : `
          ${list.length ? list.map(c2 => { const pp = P(c2.id), l = c2.last; return `<button class="conv ${c2.id === openId ? "on" : ""} ${c2.request ? "req" : ""}" data-act="go" data-v="chat-${esc(c2.id)}">${av(pp)}<div><div class="ct"><b>${esc(pp.name)}</b><span>${dayLabel(l.created_at) === "Dzisiaj" ? hhmm(l.created_at) : esc(dayLabel(l.created_at))}</span></div><div class="cs"><span>${l.sender === ME ? "Ty: " : ""}${esc(msgSnip(l))}</span>${c2.unread ? `<span class="badge-n">${c2.unread}</span>` : ""}</div></div></button>`; }).join("")
            : `<div class="empty"><b>${U.dmTab === "main" ? "Brak rozmów" : "Pusto"}</b>${U.dmTab === "main" ? "Gdy obserwujecie się z kimś nawzajem, wasze rozmowy lądują tutaj." : ""}<br><button class="btn primary" data-act="newDm">Nowa wiadomość</button></div>`}`}</div>
        <div class="dm-priv">${ic("lock")}<span>${U.dmTab === "groups" ? "Czat grupowy widzą tylko członkowie grupy. Nie przeglądamy go – zaglądamy tylko po zgłoszeniu." : "Rozmowę widzicie tylko Wy. Nie przeglądamy wiadomości – zaglądamy tylko po zgłoszeniu."}</span></div>
      </div>
      <div class="chat">${gOpen ? groupChatPane(gOpen) : p ? `
        <div class="chat-h">${av(p)}<div><b>${esc(p.name)} ${vf(p)}</b><span>${esc(subline(p))}</span></div>${hx && hx.mine && hx.o.status === "accepted" ? helpRateBtn(hx) : ""}${chatMuted("dm:" + p.id) ? `<span class="mute-ic" title="Wyciszona">${ic("mute")}</span>` : ""}<button class="ib" data-act="chatMenu" data-chat="dm:${esc(p.id)}" aria-label="Opcje rozmowy">${ic("vdots")}</button><button class="ib" data-act="openUser" data-id="${esc(p.id)}" aria-label="Profil">${ic("user")}</button></div>
        ${hx ? (msgs.some(m => m.help_id === hx.h.id) ? "" : helpCardHTML(hx, p)) : !mutual(ME, openId) && !(c && (c.request || c.main)) ? (dmLimited(openId) && !dmLocked(openId) ? `<div class="ctx-banner blue">${ic("info")}<span><b>Możesz wysłać jedną wiadomość.</b> Kolejne napiszesz, gdy @${esc(p.pseudo)} odpisze, zaakceptuje rozmowę albo zaczniecie się nawzajem obserwować. Napisz więc wszystko w jednej.</span></div>` : dmLocked(openId) ? "" : `<div class="ctx-banner blue">${ic("info")}<span>Nie obserwujecie się nawzajem, więc ta rozmowa jest w zakładce „Inne”.</span></div>`) : ""}
        ${pinBar("d", msgs)}
        <div class="thread" id="thread">${thread || `<div class="empty">Napisz pierwszą wiadomość do ${esc(p.name.split(" ")[0])}.</div>`}</div>
        ${img ? `<div class="dm-prev"><div class="preview" style="max-width:160px">${thumbHTML(img)}<button type="button" class="x" data-act="rmImg" data-k="dm" aria-label="Usuń zdjęcie">${ic("x")}</button></div></div>` : ""}
        ${hx && hx.mine && hx.o.status === "pending" ? helpBarHTML(hx, p) : c && c.request ? reqBarHTML(p) : ""}
        ${c && c.request || (hx && hx.mine && hx.o.status === "pending") ? "" : chatStrips("d")}
        ${c && c.request || (hx && hx.mine && hx.o.status === "pending") ? "" : dmLocked(p.id) ? `<div class="dm-lock">${ic("lock")}<span>Wysłałeś już wiadomość. Kolejne napiszesz, gdy <b>@${esc(p.pseudo)}</b> zaakceptuje rozmowę albo zaczniecie się nawzajem obserwować.</span></div>` : `${U.helpAtt && U.helpAtt.to === p.id ? helpAttChip(p) : ""}<form class="composer-bar" data-form="dm" data-to="${esc(p.id)}"><label class="ib" for="dm-file" title="Dodaj zdjęcie">${ic("plus")}</label><input id="dm-file" type="file" accept="image/*" class="sr" data-file="post" data-k="dm">
          <label class="sr" for="dm-text">Wiadomość</label><input id="dm-text" class="input" data-typing="${esc(p.id)}" placeholder="${U.helpAtt && U.helpAtt.to === p.id ? "Napisz, jak możesz pomóc…" : dmLimited(p.id) ? "Jedna wiadomość – napisz wszystko naraz…" : "Napisz wiadomość…"}" maxlength="1000" autocomplete="off"><button type="button" class="ib mic" data-act="recStart" data-k="d" data-to="${esc(p.id)}" aria-label="Nagraj wiadomość głosową" title="Wiadomość głosowa">${ic("mic")}</button><button class="send fill" aria-label="Wyślij">${ic("send")}</button></form>`}`
        : `<div class="empty" style="margin:auto"><b>Wybierz rozmowę</b>albo zacznij nową.</div>`}</div></div>`;
    const mtop = p ? `<button class="ib" data-act="go" data-v="dm" aria-label="Wróć">${ic("back")}</button>${av(p, "sm")}<div style="flex:1;min-width:0;cursor:pointer" data-act="openUser" data-id="${esc(p.id)}"><b style="display:flex;gap:6px;align-items:center">${esc(p.name)} ${vf(p)}</b><span class="muted small">${esc(subline(p))}</span></div>${hx && hx.mine && hx.o.status === "accepted" ? helpRateBtn(hx) : ""}<button class="ib" data-act="chatMenu" data-chat="dm:${esc(p.id)}" aria-label="Opcje rozmowy">${ic("vdots")}</button>`
      : mTitle("Wiadomości", `<button class="ib" data-act="newDm" aria-label="Nowa wiadomość">${ic("pen")}</button>`);
    const mtopG = gOpen ? `<button class="ib" data-act="go" data-v="dm" aria-label="Wróć">${ic("back")}</button><span class="gicon ${gOpen.cls}" style="width:36px;height:36px">${ic(gOpen.icon)}</span><div style="flex:1;min-width:0"><b>${esc(gOpen.name)}</b><span class="muted small" style="display:block">${esc(gOpen.kind)}${gOpen.private ? ` · ${gOpen.members.length} ${plural(gOpen.members.length, "osoba", "osoby", "osób")}` : ""}</span></div>${gOpen.my === "invited" || gOpen.left ? "" : `<button class="ib" data-act="chatMenu" data-chat="g:${esc(gOpen.gid)}" aria-label="Opcje czatu">${ic("vdots")}</button>`}` : null;
    return { eyebrow: "Studnet chat", title: `Dobrze być w kontakcie<b class="dot">.</b>`, mtop: mtopG || mtop, body, nonav: !!(p || gOpen) };
  }
  function searchPage() {
    const q = U.q.trim().toLowerCase(), tab = U.searchTab, m = meP();
    const blk = blockedIds(); let people = T().profiles.filter(p => !blk.has(p.id) && (!q || (p.name + " " + p.pseudo + " " + p.kier + " " + p.rok + " rok").toLowerCase().includes(q)) && (!U.fKier || p.kier === U.fKier) && (!U.fRok || String(p.rok) === U.fRok));
    if (!q && !U.fKier && !U.fRok) people = people.filter(p => p.kier === m.kier);
    const hq = q.startsWith("#") ? new RegExp("(^|[\\s(])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-ząćęłńóśźż0-9_])", "i") : null;
    const posts = q ? T().posts.filter(p => (hq ? hq.test(p.text || "") : (p.text || "").toLowerCase().includes(q)) && !hidden(p)).sort((a, b) => b.created_at.localeCompare(a.created_at)) : [];
    const gs = groupsList().filter(g => !q || g.name.toLowerCase().includes(q));
    const myG = groupsList()[0] || { key: "", icon: "users", name: "Grupy", members: [] };
    let res = "";
    if (tab === "people") res = `<div class="filters-row"><label class="sr" for="fk">Kierunek</label><select id="fk" class="input" data-act-change="fKier"><option value="">Każdy kierunek</option>${KIER.map(k => `<option ${U.fKier === k ? "selected" : ""}>${k}</option>`).join("")}</select>
        <label class="sr" for="fr">Rok</label><select id="fr" class="input" data-act-change="fRok"><option value="">Każdy rok</option>${[1, 2, 3, 4, 5].map(r => `<option value="${r}" ${U.fRok === String(r) ? "selected" : ""}>${r} rok</option>`).join("")}</select></div>
      <div class="sec-h"><h3>${q || U.fKier || U.fRok ? "Twoi ludzie są tutaj" : "Ludzie z Twojego kierunku"}</h3><span class="muted">${people.length} ${plural(people.length, "wynik", "wyniki", "wyników")}</span></div>
      <div class="card" style="padding:0 20px">${people.length ? people.map(p => personRow(p)).join("") : `<div class="empty"><b>Nikogo nie znaleziono</b>Spróbuj innego słowa albo filtra.</div>`}</div>
      <button class="seegroup" data-act="go" data-v="groups-${myG.key}">${ic(myG.icon)}<b>Zobacz też swoją grupę</b><span>${esc(myG.name)} · ${myG.members.length} ${plural(myG.members.length, "student", "studentów", "studentów")}</span></button>`;
    else if (tab === "posts") res = q ? (posts.length ? posts.map(p => postHTML(p)).join("") : `<div class="card empty"><b>Brak postów z „${esc(U.q)}”</b></div>`) : `<div class="card empty"><b>Wpisz, czego szukasz</b>Szukamy w treści wszystkich postów.</div>`;
    else if (tab === "subj") {
      const fq = fold(U.q.trim()), myU = m.uni || "";
      const subs = (fq ? T().subjects.filter(x => fold(x.name + " " + x.kier).includes(fq)) : mySubjects()).sort((a, b) => ((b.uni === myU) - (a.uni === myU)) || ((b.kier === m.kier) - (a.kier === m.kier)) || a.name.localeCompare(b.name, "pl")).slice(0, 40);
      const tmap = new Map(); if (fq) T().subject_reviews.filter(r => r.teacher && fold(r.teacher).includes(fq)).forEach(r => { const k = r.teacher.trim() + "|" + r.subject_id; if (!tmap.has(k)) tmap.set(k, { t: r.teacher.trim(), sid: r.subject_id, rs: [] }); tmap.get(k).rs.push(r.rating); });
      const teachers = [...tmap.values()].filter(x => T().subjects.some(y => y.id === x.sid)).slice(0, 20);
      const subRow = x => { const rv = subjRev(x.id), avg2 = rv.length ? rv.reduce((a, r) => a + r.rating, 0) / rv.length : 0; return `<div class="prow" data-open="subj-${esc(x.id)}"><span class="gicon p" style="width:52px;height:52px">${ic("book")}</span><div class="pi"><b>${esc(x.name)}</b><span>${esc(x.kier)}${x.uni ? " · " + esc(x.uni) : ""}</span><span>${rv.length ? `${stars(avg2)} ${avg2.toFixed(1)} · ${rv.length} ${plural(rv.length, "opinia", "opinie", "opinii")}` : "Brak opinii"}</span></div>${ic("chev", "chev")}</div>`; };
      res = `${teachers.length ? `<div class="sec-h"><h3>Prowadzący</h3></div><div class="card" style="padding:0 20px">${teachers.map(x => { const sb = T().subjects.find(y => y.id === x.sid), a2 = x.rs.reduce((a, b) => a + b, 0) / x.rs.length; return `<div class="prow" data-open="subj-${esc(x.sid)}"><span class="gicon" style="width:52px;height:52px">${ic("cap")}</span><div class="pi"><b>${esc(x.t)}</b><span>${esc(sb.name)} · ${esc(sb.kier)}</span><span>${stars(a2)} ${a2.toFixed(1)} · ${x.rs.length} ${plural(x.rs.length, "opinia", "opinie", "opinii")}</span></div>${ic("chev", "chev")}</div>`; }).join("")}</div>` : ""}
        ${teachers.length && !subs.length ? "" : `<div class="sec-h"><h3>${fq ? "Przedmioty" : "Przedmioty z Twojego kierunku"}</h3><span class="muted">${subs.length}</span></div>`}
        ${teachers.length && !subs.length ? "" : subs.length ? `<div class="card" style="padding:0 20px">${subs.map(subRow).join("")}</div>` : `<div class="card empty"><b>${fq ? "Nic nie znaleziono" : "Brak przedmiotów"}</b>${fq ? "Spróbuj nazwy przedmiotu albo nazwiska prowadzącego." : "Dodaj przedmioty w grupie kierunku albo rocznika (zakładka Przedmioty)."}</div>`}`;
    }
    else res = `<div class="card" style="padding:0 20px">${gs.map(g => `<div class="prow" data-open="groups-${g.key}"><span class="gicon ${g.cls}" style="width:56px;height:56px">${ic(g.icon)}</span><div class="pi"><b>${esc(g.name)}</b><span>${esc(g.kind)} · ${g.members.length} ${plural(g.members.length, "student", "studentów", "studentów")}</span></div>${ic("chev", "chev")}</div>`).join("") || `<div class="empty">Brak grup.</div>`}</div>`;
    const body = `<div class="searchbox">${ic("search", "s")}<label class="sr" for="main-q">Szukaj</label><input id="main-q" placeholder="${tab === "subj" ? "Przedmiot albo prowadzący, np. Mikroekonomia, dr Kowalska" : "Imię, @nick, kierunek, przedmiot albo tekst"}" autocomplete="off" data-live="search" value="${esc(U.q)}">${U.q ? `<button class="ib clr" data-act="clearSearch" aria-label="Wyczyść">${ic("x")}</button>` : ""}</div>
      <div class="tabs scroll-x">${[["people", "Ludzie"], ["posts", "Posty"], ["subj", "Przedmioty"], ["groups", "Grupy"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="searchTab" data-v="${k}">${l}</button>`).join("")}</div>${res}`;
    return { eyebrow: "Szukaj", title: `Znajdź swoich ludzi<b class="dot">.</b>`, mtop: mBack("Szukaj"), body, rail: railDefault() };
  }
  function notifPage() {
    const all = notifications(), seen = notifSeen(), tab = U.notifTab, rd = nRead();
    const list = tab === "unread" ? all.filter(x => isUn(x, seen, rd)) : tab === "men" ? all.filter(x => /men$/.test(x.k)) : all;
    const unread = all.filter(x => isUn(x, seen, rd)).length;
    let lastDay = "", html = "";
    list.forEach(x => {
      const d = dayLabel(x.ts); if (d !== lastDay) { if (html) html += `</div>`; html += `<span class="nday">${esc(d)}</span><div class="card nlist">`; lastDay = d; }
      html += notifRow(x, seen);
    });
    if (html) html += `</div>`;
    const body = `<div class="sec-h" style="align-items:flex-end;flex-wrap:wrap"><div><h2 style="font-size:2.3rem;letter-spacing:-.045em">Co nowego?</h2><p class="muted" style="margin-top:6px">Wszystko, co dotyczy Ciebie.</p></div>
        ${unread ? `<button class="link-btn" data-act="markRead">${ic("check")} Oznacz jako przeczytane</button>` : ""}</div>
      <div class="tabs">${[["all", "Wszystkie"], ["unread", `Nieprzeczytane${unread ? " · " + unread : ""}`], ["men", "Wzmianki"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="notifTab" data-v="${k}">${l}</button>`).join("")}</div>
      ${html || `<div class="card empty"><b>Cisza</b>Tu zobaczysz komentarze, zaliczenia, wzmianki, nowych obserwujących i relacje.</div>`}
`;
    return { eyebrow: "Twoje powiadomienia", title: `Nic ważnego Ci nie umknie<b class="dot">.</b>`, mtop: mBack("Powiadomienia"), body, rail: railDefault() };
  }
  function notifRow(x, seen) {
    const un = isUn(x, seen), nk = esc(nKey(x));
    if (x.k === "date") {
      const e = x.ev, d = new Date(e.at), [l] = DKIND[e.kind] || DKIND.inne;
      return `<button class="nitem ${un ? "unread" : ""}" data-act="openNotif" data-nk="${nk}" data-t="go:groups-${esc(x.g)}" data-tab="dates"><span class="nav-av"><span class="gicon g" style="width:44px;height:44px">${ic("cal")}</span><i class="date">${ic("clock")}</i></span>
        <span class="nt"><span><b>${untilTxt(e.at) === "jutro" ? "Jutro" : "Wkrótce"}: ${esc(e.title)}</b> · ${esc(l.toLowerCase())}</span><span class="snip">${esc(d.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" }))}, ${d.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })} · kalendarz rocznika</span><small>${untilTxt(e.at)}</small></span>${un ? `<span class="udot"></span>` : ""}</button>`;
    }
    const icon = { evclose: ["cal", ""], recinv: ["sparkle", "like"], recpub: ["sparkle", "like"], mod: ["shield", ""], hoff: ["hand", "like"], hgood: ["hand", "like"], like: ["thumb", "like"], rp: ["repost", "rp"], reply: ["chat", ""], quote: ["quote", ""], men: ["at", ""], gmen: ["users", ""], smen: ["at", "story"], sgmen: ["users", "story"], fol: ["user", ""], story: ["sparkle", "story"], sshare: ["repost", "story"], vok: ["check", "like"], vno: ["info", ""] };
    const label = { evclose: `zamknął(-ęła) wydarzenie, w którym brałeś udział. Grupa i czat wydarzenia zostały usunięte.`, recinv: `zaprasza Cię do wystawienia rekomendacji za korepetycje: <b>${esc(x.sub || "")}</b>.`, recpub: `wystawił(a) Ci rekomendację: <b>${esc(x.sub || "")}</b>.`, mod: x.tt === "ostrzeżenie" ? `wysłał(a) Ci ostrzeżenie: <b>${esc(x.note || "")}</b>. Kolejne naruszenia regulaminu mogą skończyć się blokadą konta.` : `usunął(-ęła) Twoją treść (${esc(x.tt || "")}). Powód: <b>${esc(x.note || "")}</b>.`, hoff: `chce Ci pomóc${x.dc ? " (odpisał(a) na Discordzie)" : ""}: <b>${esc(x.ht || "")}</b>.`, hgood: `ocenił(a) Twoją pomoc jako pomocną: <b>${esc(x.ht || "")}</b>. +1 na Twoim profilu!`, like: "zalicza Twój post.", rp: "podał(a) dalej Twój post.", reply: "skomentował(a) Twój post.", quote: "zacytował(a) Twój post.", men: "oznaczył(a) Cię w poście.", gmen: `oznaczył(a) grupę <b>${esc(x.g || "")}</b> w poście.`, smen: "oznaczył(a) Cię w relacji.", sshare: "udostępnił(a) Twoją relację.", vok: "Twój wniosek o weryfikację został przyjęty. Masz niebieski znaczek.", vno: `Twój wniosek o weryfikację został odrzucony.${x.note ? " Powód: " + esc(x.note) : ""}`, sgmen: `oznaczył(a) grupę <b>${esc(x.g || "")}</b> w relacji.`, fol: "zaczął(ęła) Cię obserwować.", story: "dodał(a) relację." };
    const w = x.who === "__team" || isOff(P(x.who)) ? teamP() : x.who ? P(x.who) : null, p = x.post ? POST(x.post) : null, s = x.story ? T().stories.find(y => y.id === x.story) : null;
    const target = x.k === "recinv" ? `rec:${x.rid}` : x.k === "recpub" ? "go:profile" : x.k === "mod" ? "go:notif" : x.k === "hoff" ? `go:chat-${x.who}` : x.k === "hgood" ? "go:profile" : x.k === "vok" || x.k === "vno" ? "go:settings" : x.k === "fol" ? `go:u-${x.who}` : x.story ? `story:${x.story}` : `go:post-${x.post}`;
    const who = w ? w.name : "Anonimowy student";
    const snip = x.k === "mod" ? (x.ex || "") : x.story ? (s ? (s.text || s.title) : "") : p ? (p.text || "") : "";
    return `<button class="nitem ${un ? "unread" : ""}" data-act="openNotif" data-nk="${nk}" data-t="${esc(target)}"><span class="nav-av">${av(w)}<i class="${icon[x.k][1]}">${ic(icon[x.k][0])}</i></span>
        <span class="nt"><span><b>${esc(who)}</b> ${label[x.k]}</span>${snip ? (x.k === "reply" || x.k === "men" || x.k === "gmen" || x.k === "quote" ? `<q>${esc(snip)}</q>` : `<span class="snip">${esc(snip)}</span>`) : ""}<small>${ago(x.ts, true)}</small></span>${un ? `<span class="udot"></span>` : ""}</button>`;
  }
  // okienka pod dzwonkiem i avatarem (komputer)
  function bellPop() {
    const all = notifications(), seen = notifSeen(), last = all.slice(0, 3);
    return `<div class="pop pop-bell" role="dialog" aria-label="Ostatnie powiadomienia"><div class="pop-h"><b>Powiadomienia</b>${all.some(x => isUn(x, seen)) ? `<button class="link-btn" data-act="markRead">Oznacz jako przeczytane</button>` : ""}</div>
      ${last.length ? `<div class="nlist">${last.map(x => notifRow(x, seen)).join("")}</div>` : `<p class="muted pop-empty">Cisza. Tu zobaczysz komentarze, zaliczenia i nowych obserwujących.</p>`}
      <button class="pop-more" data-act="go" data-v="notif">Zobacz więcej ${ic("arrow")}</button></div>`;
  }
  function mePop() {
    const m = meP();
    return `<div class="pop pop-me" role="menu"><div class="pop-who">${av(m)}<div><b>${esc(m.name)}</b><span>@${esc(m.pseudo)}</span></div></div>
      <button role="menuitem" data-act="go" data-v="profile">${ic("user")} Pokaż profil</button>
      <button role="menuitem" data-act="go" data-v="settings">${ic("gear")} Ustawienia</button>
      ${!isStandalone() && U.installEv ? `<button role="menuitem" data-act="installApp">${ic("download")} Zainstaluj aplikację</button>` : ""}
      <button role="menuitemcheckbox" aria-checked="${dnd()}" class="pop-dnd" data-act="toggleDnd">${ic("moon")} Tryb sesji<span class="mini-tog ${dnd() ? "on" : ""}"></span></button>
      <div class="pop-sep"></div>
      <button role="menuitem" class="pop-out" data-act="logout">${ic("out")} Wyloguj</button></div>`;
  }
  function sortPop() {
    const cur = lsGet("studnet.sort") === "pop" ? "pop" : "new";
    return `<div class="pop pop-me pop-sort" role="menu"><span class="pop-cap">Sortuj posty</span>${[["new", "Najnowsze", "clock", "Od najświeższych"], ["pop", "Popularne", "flame", "Najwięcej zaliczeń i komentarzy"]].map(([v, l, i, d]) => `<button role="menuitemradio" aria-checked="${cur === v}" class="${cur === v ? "on" : ""}" data-act="setSort" data-v="${v}">${ic(i)}<span><b>${l}</b><small>${d}</small></span>${cur === v ? ic("check") : ""}</button>`).join("")}</div>`;
  }
  const closePops = () => document.querySelectorAll(".pop").forEach(x => x.remove());

  /* ---------- podpowiedzi @oznaczeń (posty, komentarze, relacje) ---------- */
  const fold = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[łŁ]/g, "l").toLowerCase();
  const MB = { el: null, i: 0, items: [] };
  const closeMention = () => { if (MB.box) MB.box.remove(); MB.box = null; MB.el = null; MB.items = []; };
  function mentionToken(el) {
    const pos = el.selectionStart, before = el.value.slice(0, pos);
    const m = before.match(/(^|[^A-Za-z0-9._@])@([^\s@]{0,40})$/);
    return m ? { start: pos - m[2].length - 1, end: pos, q: m[2] } : null;
  }
  function mentionUpdate(el) {
    const tk = mentionToken(el); if (!tk) return closeMention();
    const q = fold(tk.q), starts = s => fold(s).startsWith(q), wordStart = s => fold(s).split(/[^a-z0-9]+/).some(w => w.startsWith(q));
    const fol = following(ME);
    const people = T().profiles.filter(p => p.id !== ME && (!q || starts(p.pseudo) || wordStart(p.name)))
      .sort((a, b) => (fol.has(b.id) - fol.has(a.id)) || (starts(b.pseudo) - starts(a.pseudo)) || a.name.localeCompare(b.name, "pl")).slice(0, 6)
      .map(p => ({ v: p.pseudo, html: `${av(p, "sm")}<span><b>${esc(p.name)}</b><small>@${esc(p.pseudo)}</small></span>` }));
    const groups = groupsList().filter(g => !q || starts(g.tag) || wordStart(g.name)).slice(0, 4)
      .map(g => ({ v: g.tag, html: `<span class="gicon ${g.cls}">${ic(g.icon)}</span><span><b>${esc(g.name)}</b><small>${esc(g.kind)} · @${esc(g.tag)}</small></span>` }));
    MB.items = [...people, ...groups];
    if (!MB.items.length) return closeMention();
    MB.el = el; MB.tk = tk; MB.i = Math.min(MB.i, MB.items.length - 1);
    if (!MB.box) { MB.box = document.createElement("div"); MB.box.className = "mbox"; MB.box.setAttribute("role", "listbox"); document.body.appendChild(MB.box); }
    MB.box.innerHTML = (people.length ? `<span class="mh">Osoby</span>` : "") + people.map((x, i) => `<button type="button" class="${i === MB.i ? "on" : ""}" data-act="mpick" data-i="${i}">${x.html}</button>`).join("")
      + (groups.length ? `<span class="mh">Grupy</span>` : "") + groups.map((x, j) => { const i = people.length + j; return `<button type="button" class="${i === MB.i ? "on" : ""}" data-act="mpick" data-i="${i}">${x.html}</button>`; }).join("");
    const r = el.getBoundingClientRect(), w = Math.min(340, Math.max(260, r.width)), up = r.top > window.innerHeight * 0.55;
    Object.assign(MB.box.style, { left: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px", width: w + "px", top: up ? "" : (r.bottom + 6) + "px", bottom: up ? (window.innerHeight - r.top + 6) + "px" : "" });
  }
  window.addEventListener("resize", () => closeMention());
  function mentionPick(b) {
    const x = MB.items[+b.dataset.i], el = MB.el; if (!x || !el) return closeMention();
    const tk = mentionToken(el) || MB.tk, ins = "@" + x.v + " ";
    el.value = el.value.slice(0, tk.start) + ins + el.value.slice(tk.end);
    const c = tk.start + ins.length; el.focus(); el.setSelectionRange(c, c); closeMention(); el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function prefsHTML() {
    const pr = nprefs();
    const allOn = Object.values(pr).every(Boolean), anyOn = Object.values(pr).some(Boolean);
    return `<div class="nprefs"><span class="bell">${ic("bell")}</span><h3>Ty wybierasz, co słyszysz.</h3><p>Wszystko jest domyślnie włączone. Wyłącz to, czego nie chcesz.</p>
      <div class="pref master"><span><b>Powiadomienia</b></span><button class="toggle" data-act="prefAll" aria-pressed="${anyOn}" aria-label="Wszystkie powiadomienia"></button></div>
      ${[["replies", "Komentarze i cytaty"], ["likes", "Zaliczenia i podania dalej"], ["mentions", "Oznaczenia"], ["follows", "Nowi obserwujący"], ["stories", "Relacje"]].map(([k, l]) => `<div class="pref"><span>${l}</span><button class="toggle" data-act="pref" data-k="${k}" aria-pressed="${pr[k]}" aria-label="${l}"></button></div>`).join("")}
      <div class="closed">${ic("shield")}<span>Ważne informacje o koncie i moderacji są zawsze włączone.</span></div></div>`;
  }
  // terminy rocznika: kolokwia, egzaminy, oddanie projektów
  const DKIND = { kolokwium: ["Kolokwium", "file"], egzamin: ["Egzamin", "cap"], projekt: ["Projekt / oddanie", "pen"], inne: ["Inne", "cal"] };
  const gDates = gid => T().group_events.filter(e => e.gid === gid && new Date(e.at) > Date.now() - 3600000).sort((a, b) => a.at.localeCompare(b.at));
  function untilTxt(iso) {
    const ms = new Date(iso) - Date.now(), d = Math.floor(ms / 86400000);
    if (ms < 0) return "trwa"; if (d === 0) return ms < 3600000 ? "za chwilę" : "dziś"; if (d === 1) return "jutro"; return `za ${d} ${plural(d, "dzień", "dni", "dni")}`;
  }
  function datesHTML(g) {
    if (g.left) return `<div class="card empty"><b>Nie jesteś w tej grupie</b></div>`;
    const ds = gDates(g.gid);
    return `<form class="card card-p dform" data-form="gdate" data-gid="${esc(g.gid)}"><h3>Dodaj termin</h3>
        <div class="dgrid"><div class="field"><label for="gd-t">Co</label><input id="gd-t" class="input" maxlength="80" placeholder="Np. Anatomia, kolokwium z kości"></div>
        <div class="field"><label for="gd-k">Rodzaj</label><select id="gd-k" class="input">${Object.entries(DKIND).map(([k, [l]]) => `<option value="${k}">${l}</option>`).join("")}</select></div>
        <div class="field"><label for="gd-at">Kiedy</label><input id="gd-at" class="input" type="datetime-local"></div></div>
        <button class="btn primary">${ic("plus")} Dodaj do kalendarza</button><p class="muted small">Termin zobaczy cały rocznik. Każdy może dodać, usunąć możesz swój.</p></form>
      ${ds.length ? `<div class="card dlist">${ds.map(e => { const d = new Date(e.at), [l, i] = DKIND[e.kind] || DKIND.inne, a = P(e.author);
        return `<div class="drow"><div class="ev-date ${e.kind}"><b>${d.getDate()}</b><span>${d.toLocaleDateString("pl-PL", { month: "short" }).replace(".", "")}</span></div>
          <div class="dinfo"><b>${esc(e.title)}</b><span>${ic(i)} ${l} · ${esc(d.toLocaleDateString("pl-PL", { weekday: "long" }))}, ${d.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })}</span><small>dodał(a) ${esc(a ? a.name : "?")}</small></div>
          <span class="dleft ${new Date(e.at) - Date.now() < 3 * 86400000 ? "soon" : ""}">${untilTxt(e.at)}</span>${e.author === ME || isAdmin() ? `<button class="ib" data-act="delDate" data-id="${esc(e.id)}" aria-label="Usuń termin">${ic("trash")}</button>` : ""}</div>`; }).join("")}</div>`
        : `<div class="card empty"><b>Kalendarz jest pusty</b>Dodaj pierwsze kolokwium albo egzamin, żeby nikt nie zaspał.</div>`}`;
  }
  // wydarzenia: nadchodzące, najpopularniejsze (najwięcej „Biorę udział”) albo najbliższe
  function eventsPage() {
    const tab = U.evTab || "pop", now = Date.now();
    let evs = T().posts.filter(p => p.tag === "Wydarzenie" && p.event && p.event.when && new Date(p.event.when) > now - 3 * 3600000 && !hidden(p) && (!evClosed(p) || (tab === "mine" && p.author === ME)));
    const going = p => rsvps(p.id).filter(r => r.going).length;
    if (tab === "mine") evs = evs.filter(p => rsvps(p.id).some(r => r.user_id === ME && r.going) || p.author === ME);
    evs.sort(tab === "soon" || tab === "mine" ? (a, b) => a.event.when.localeCompare(b.event.when) : (a, b) => going(b) - going(a) || a.event.when.localeCompare(b.event.when));
    const body = `<div class="sec-h" style="align-items:flex-end;flex-wrap:wrap"><div><h2 style="font-size:2.3rem;letter-spacing:-.045em">Co się dzieje?</h2><p class="muted" style="margin-top:6px">Imprezy, spotkania i akcje na uczelniach. Dołączasz jednym kliknięciem.</p></div>
        <button class="btn primary sm" data-act="compose" data-type="Wydarzenie">${ic("plus")} Dodaj wydarzenie</button></div>
      <div class="tabs">${[["pop", "Najpopularniejsze"], ["soon", "Najbliższe"], ["mine", "Moje"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="evTab" data-v="${k}">${l}</button>`).join("")}</div>
      ${evs.length ? evs.map(p => postHTML(p)).join("") : `<div class="card empty"><b>${tab === "mine" ? "Nie bierzesz jeszcze udziału w żadnym wydarzeniu" : "Na razie nic się nie dzieje"}</b>${tab === "mine" ? "Kliknij „Biorę udział” przy wydarzeniu, a pojawi się tutaj." : "Zrób pierwsze wydarzenie i zaproś ludzi."}</div>`}`;
    return { eyebrow: "Wydarzenia", title: `Ludzie, miejsca, akcje<b class="dot">.</b>`, mtop: mBack("Wydarzenia"), body, rail: railDefault() };
  }
  // rocznik działa od 3 osób; do tego czasu: zaproś ludzi
  const b64u = str => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const inviteLink = () => { const m = meP() || {}; return `${location.origin}/?ref=${encodeURIComponent(m.pseudo || "")}&roc=${b64u(JSON.stringify([m.uni || "", m.kier, m.rok, m.tryb, m.stopien || ""]))}`; };
  // rocznik z linku zaproszenia (zapisany na stronie logowania): [uczelnia, kierunek, rok, tryb, stopień]
  const inviteRoc = () => { const r = lsJson("studnet.roc", null); return Array.isArray(r) && r.length >= 4 && r.slice(0, 2).every(x => typeof x === "string" && x.length <= 80) && +r[2] >= 1 && +r[2] <= 6 && TRYB.some(([v]) => v === r[3]) ? r : null; };
  function lockedRocznikHTML(g) {
    const n2 = g.members.length;
    return `<div class="card lockcard"><div class="lk-ic">${ic("lock")}</div><div class="lk-b"><b>Rocznik odblokuje się przy 3 osobach</b><span>Jest Was ${n2}/3. Gdy dołączą jeszcze ${3 - n2} ${plural(3 - n2, "osoba", "osoby", "osób")} z ${esc(g.name)}, dostaniecie czat i wspólny kalendarz terminów.</span>
      <div class="lk-bar"><i style="width:${Math.round(n2 * 100 / 3)}%"></i></div></div><button class="btn primary" data-act="invite">${ic("users")} Zaproś ludzi z rocznika</button></div>`;
  }
  // ściąga: rozwiązane pytania ludzi z grupy (z najlepszą odpowiedzią)
  function sciagaHTML(g, ids) {
    const qs = T().posts.filter(p => p.tag === "Pytanie" && p.best_reply && !hidden(p) && (ids.has(p.author) || mentionsIn(p.text, g.tag))).sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (!qs.length) return `<div class="card empty"><b>Ściąga jest jeszcze pusta</b>Tu trafiają pytania ludzi z grupy, w których autor zaznaczył najlepszą odpowiedź. Zadaj pytanie, a gdy ktoś pomoże, kliknij „To mi pomogło”.</div>`;
    return `<p class="muted small">Najczęstsze sprawy w jednym miejscu. Każde pytanie ma odpowiedź, która naprawdę pomogła.</p>` + qs.map(q => { const best = POST(q.best_reply), ba = best ? authorOf(best) : null;
      return `<div class="card sciaga" data-open="post-${esc(q.id)}"><b class="sq">${ic("help")} ${esc(splitTitle(q.text)[0])}</b>${best ? `<div class="sa"><span class="best-tag">${ic("check")} Najlepsza odpowiedź · ${esc(ba ? ba.name : "Anonim")}</span><p>${esc((best.text || "").slice(0, 220))}${(best.text || "").length > 220 ? "…" : ""}</p></div>` : ""}</div>`; }).join("");
  }
  // przedmioty kierunku: opinie o prowadzących (anonimowe) i materiały
  const mySubjects = () => { const m = meP(); return T().subjects.filter(x => x.uni === (m.uni || "") && x.kier === m.kier).sort((a, b) => a.name.localeCompare(b.name, "pl")); };
  const subjRev = id => T().subject_reviews.filter(r => r.subject_id === id);
  const stars = v => `<span class="stars" aria-label="${v.toFixed(1)} na 5">${[1, 2, 3, 4, 5].map(i => `<i class="${v >= i - 0.25 ? "on" : v >= i - 0.75 ? "half" : ""}">★</i>`).join("")}</span>`;
  function subjectsHTML() {
    const ss = mySubjects();
    return `<form class="card card-p row subj-add" data-form="subject" style="flex-wrap:nowrap"><label class="sr" for="sb-n">Nazwa przedmiotu</label><input id="sb-n" class="input" maxlength="80" placeholder="Dodaj przedmiot, np. Mikroekonomia"><button class="btn primary">${ic("plus")} Dodaj</button></form>
      ${ss.length ? `<div class="card" style="padding:0 20px">${ss.map(x => { const rv = subjRev(x.id), avg = rv.length ? rv.reduce((a, r) => a + r.rating, 0) / rv.length : 0, mats = T().materials.filter(mm => mm.subject_id === x.id).length;
        return `<div class="prow" data-open="subj-${esc(x.id)}"><span class="gicon p" style="width:52px;height:52px">${ic("book")}</span><div class="pi"><b>${esc(x.name)}</b><span>${rv.length ? `${stars(avg)} ${avg.toFixed(1)} · ${rv.length} ${plural(rv.length, "opinia", "opinie", "opinii")}` : "Brak opinii"} · ${mats} ${plural(mats, "materiał", "materiały", "materiałów")}</span></div>${ic("chev", "chev")}</div>`; }).join("")}</div>`
        : `<div class="card empty"><b>Nie ma jeszcze przedmiotów</b>Dodaj pierwszy, a potem opinie o prowadzących i notatki.</div>`}`;
  }
  function subjectPage(id) {
    const x = T().subjects.find(y => y.id === id);
    if (!x) return { title: "Przedmiot", mtop: mBack("Przedmiot"), body: `<div class="card empty"><b>Nie ma takiego przedmiotu</b></div>`, rail: railDefault() };
    const rv = subjRev(id), byT = new Map(); rv.forEach(r => { const k = r.teacher || "Bez nazwiska"; if (!byT.has(k)) byT.set(k, []); byT.get(k).push(r); });
    const mats = T().materials.filter(m => m.subject_id === id).map(m => ({ m, n: T().material_likes.filter(l => l.material_id === m.id).length })).sort((a, b) => b.n - a.n || b.m.created_at.localeCompare(a.m.created_at));
    const qs = T().posts.filter(p => !p.parent_id && !hidden(p) && fold(p.text).includes(fold(x.name))).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5);
    const R2 = U.revRating || 0;
    const body = `<div class="card card-p subj-head"><span class="eyebrow">${esc(x.kier)}${x.uni ? " · " + esc(x.uni) : ""}</span><h2>${esc(x.name)}</h2>${rv.length ? `<div class="row">${stars(rv.reduce((a, r) => a + r.rating, 0) / rv.length)}<span class="muted">${(rv.reduce((a, r) => a + r.rating, 0) / rv.length).toFixed(1)} z ${rv.length} ${plural(rv.length, "opinii", "opinii", "opinii")}</span></div>` : ""}</div>
      <div class="sec-h"><h3>Prowadzący</h3></div>
      ${byT.size ? [...byT.entries()].map(([t, list]) => { const avg = list.reduce((a, r) => a + r.rating, 0) / list.length;
        return `<div class="card card-p teacher"><div class="row" style="justify-content:space-between"><b>${esc(t)}</b><span class="row" style="gap:8px">${stars(avg)}<span class="muted small">${avg.toFixed(1)} · ${list.length}</span></span></div>
          ${list.sort((a, b) => b.created_at.localeCompare(a.created_at)).map(r => `<div class="rev">${stars(r.rating)}${r.text ? `<p>${esc(r.text)}</p>` : ""}<small>Anonimowo · ${ago(r.created_at)}${isStaff() ? ` · <button class="link-btn" data-act="delReview" data-id="${esc(r.id)}">Usuń</button>` : T().review_authors.some(a => a.review_id === r.id && a.author === ME) ? ` · <button class="link-btn" data-act="delReview" data-id="${esc(r.id)}">Usuń moją</button>` : ""}</small></div>`).join("")}</div>`; }).join("") : `<div class="card empty"><b>Brak opinii</b>Bądź pierwszy. Opinie są anonimowe.</div>`}
      <form class="card card-p stack" data-form="review" data-id="${esc(id)}"><h3 style="font-size:1.1rem;font-weight:800">Oceń prowadzącego</h3>
        <div class="incog-note">${ic("mask")}<div><b>Twoja opinia jest incognito</b><span>Inni widzą tylko „Anonimowo”. Prowadzący ani nikt z uczelni nie dowie się, kto ją napisał. Autora zna tylko administracja Studnetu, na wypadek łamania zasad.</span></div></div>
        <div class="field"><label for="rv-t">Prowadzący</label><input id="rv-t" class="input" maxlength="60" placeholder="Np. dr Kowalska"></div>
        <div class="field"><span class="label">Ocena</span><div class="star-pick">${[1, 2, 3, 4, 5].map(i => `<button type="button" class="${R2 >= i ? "on" : ""}" data-act="revStar" data-v="${i}" aria-label="${i} na 5">★</button>`).join("")}</div></div>
        <div class="field"><label for="rv-x">Opinia (opcjonalnie)</label><textarea id="rv-x" class="input" maxlength="500" placeholder="Wymagający, ale fair. Kolokwia z wykładów, warto chodzić."></textarea><span class="hint">Bez wyzwisk, gróźb i danych prywatnych prowadzącego: takie opinie usuwamy.</span></div>
        <button class="btn primary">Dodaj opinię</button></form>
      <div class="sec-h"><h3>Materiały</h3><span class="muted small">Notatki, PDF-y, zdjęcia tablicy</span></div>
      <form class="card card-p mat-add" data-form="material" data-id="${esc(id)}"><label class="sr" for="mt-t">Tytuł</label><input id="mt-t" class="input" maxlength="80" placeholder="Np. Notatki z wykładów 1–5">
        <label class="btn" for="mt-f">${ic("file")} ${U.matFile ? "Plik wybrany" : "Wybierz PDF albo zdjęcie"}</label><input id="mt-f" type="file" accept="application/pdf,image/*" class="sr" data-file="material"><button class="btn primary">Wrzuć</button></form>
      ${mats.length ? `<div class="card" style="padding:0 20px">${mats.map(({ m, n: k }) => { const a = P(m.author), liked2 = T().material_likes.some(l => l.material_id === m.id && l.user_id === ME), url = safeImg(m.url) || (DB.isMediaUrl(m.url) ? m.url : "");
        return `<div class="prow mat"><span class="gicon" style="width:48px;height:48px">${ic(/\.pdf$/i.test(m.url) ? "file" : "image")}</span><div class="pi"><b>${esc(m.title)}</b><span>${esc(a ? a.name : "?")} · ${ago(m.created_at)}</span></div>
          ${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">Otwórz</a>` : ""}<button class="btn sm ${liked2 ? "primary" : ""}" data-act="matLike" data-id="${esc(m.id)}">${ic("thumb")} ${k || ""} Pomogło</button>${m.author === ME || isStaff() ? `<button class="ib" data-act="delMat" data-id="${esc(m.id)}" aria-label="Usuń">${ic("trash")}</button>` : ""}</div>`; }).join("")}</div>`
        : `<div class="card empty"><b>Brak materiałów</b>Wrzuć notatki, a ktoś Ci podziękuje przed sesją.</div>`}
      ${qs.length ? `<div class="sec-h"><h3>Posty o tym przedmiocie</h3></div>${qs.map(p => postHTML(p)).join("")}` : ""}`;
    return { eyebrow: "Przedmiot", title: esc(x.name), mtop: mBack(esc(x.name)), body, rail: railDefault() };
  }
  // wygląd grupy rocznika: ambasador rocznika (ranga) albo admin
  const gIcon = (g, sz) => { const a = safeImg((T().group_meta.find(x => x.gid === g.gid) || {}).avatar); return `<span class="gicon ${g.cls}" style="width:${sz}px;height:${sz}px;overflow:hidden">${a ? `<img src="${a}" alt="" style="width:100%;height:100%;object-fit:cover">` : ic(g.icon)}</span>`; };
  const canStyle = g => isAdmin() || (g.chat && !g.left && hasBadge(ME, "ambassador"));
  function groupsPage(key) {
    const gs = groupsList(), gone = groupsList(true).filter(g => g.left);
    if (!key) {
      const body = (gs.length ? "" : `<div class="card empty"><b>Nie jesteś w żadnej grupie</b>Możesz wrócić do grup poniżej.</div>`) + gs.map(g => `<div class="card hcard" data-open="groups-${g.key}"><div class="row" style="flex-wrap:nowrap;gap:16px"><span class="gicon ${g.cls}" style="width:60px;height:60px;border-radius:18px">${ic(g.icon)}</span><div style="flex:1;min-width:0"><span class="eyebrow">${esc(g.kind)}</span><h3 style="font-size:1.35rem;margin-top:4px">${esc(g.name)}</h3><span class="muted small">${g.members.length} ${plural(g.members.length, "student", "studentów", "studentów")} · dołączasz automatycznie</span></div>${ic("chev", "chev")}</div></div>`).join("")
        + (gone.length ? `<div class="sec-h"><h3>Grupy, z których wyszedłeś</h3></div><div class="card" style="padding:0 20px">${gone.map(g => `<div class="prow"><span class="gicon ${g.cls}" style="width:56px;height:56px">${ic(g.icon)}</span><div class="pi"><b>${esc(g.name)}</b><span>${esc(g.kind)}</span></div><button class="btn sm" data-act="joinGroup" data-gid="${esc(g.gid)}">Dołącz ponownie</button></div>`).join("")}</div>` : "")
        + (() => { const eg = eventGroups(); return eg.length ? `<div class="sec-h"><h3>Grupy wydarzeniowe</h3></div><p class="muted small" style="margin-top:-6px">Powstają same, gdy dołączasz do wydarzenia. Znikają razem z czatem, gdy organizator zamknie wydarzenie.</p>${eg.map(eventGroupCard).join("")}` : ""; })()
        + `<p class="muted small">Do grup dołączasz automatycznie na podstawie profilu. Z każdej możesz wyjść, wtedy nie dostaniesz oznaczeń tej grupy.</p>`;
      return { eyebrow: "Twoje grupy", title: `Swoi ludzie. Wspólne tematy<b class="dot">.</b>`, mtop: mBack("Grupy"), body, rail: railDefault() };
    }
    const g = gs.find(x => x.key === key) || gone.find(x => x.key === key);
    if (!g) return { title: "Grupy", mtop: mBack("Grupy"), body: `<div class="card empty"><b>Nie ma takiej grupy</b></div>` };
    const ids = new Set(g.members.map(p => p.id));
    const posts = T().posts.filter(p => !p.parent_id && !p.anon && !p.as_team && ids.has(p.author) && !hidden(p)).sort((a, b) => b.created_at.localeCompare(a.created_at));
    const tab = U.groupTab;
    const info = `<div class="ginfo"><div class="gi">${ic("lock")}<div><b>Grupa zamknięta</b><span>Tylko zalogowani na Studnecie</span></div></div>
      <div class="gi">${ic("users")}<div><b>Dołączasz automatycznie</b><span>Na podstawie profilu. Możesz wyjść w każdej chwili.</span></div></div>
      <div class="gi">${ic("map")}<div><b>${esc((meP() || {}).uni || "Studnet")}</b><span>Twoja uczelnia</span></div></div></div>`;
    const gm = T().group_meta.find(x => x.gid === g.gid) || {};
    const glyph = g.icon === "code" ? "{ }&nbsp;&lt;/&gt;" : esc(initials(g.name));
    const body = `<div class="card" style="overflow:hidden">
        <div class="gcover ${gm.cover ? "has-img" : ""}">${safeImg(gm.cover) ? `<img src="${safeImg(gm.cover)}" alt="">` : `<div class="glyph">${glyph}</div>`}<span class="crumb">STUDNET / TWOJA EKIPA</span>${canStyle(g) ? `<button class="btn sm gstyle-btn" data-act="groupStyle" data-gid="${esc(g.gid)}">${ic("image")} Wygląd grupy</button>` : ""}</div>
        <div class="ghead"><span class="gbig">${safeImg(gm.avatar) ? `<img src="${safeImg(gm.avatar)}" alt="">` : ic(g.icon)}</span><div class="gt"><span class="eyebrow">${esc(g.kind)}</span><h2 class="${g.name.length > 26 ? "long" : ""}">${esc(g.name)}</h2><div class="gm">${ic("lock")} Grupa zamknięta · ${g.members.length} ${plural(g.members.length, "student", "studentów", "studentów")}</div></div>${g.left ? `<button class="btn sm primary" data-act="joinGroup" data-gid="${esc(g.gid)}">Dołącz ponownie</button>` : `<div class="gact"><span class="ingroup">${ic("check")} Jesteś w grupie</span>${g.chat && rocOpen(g) ? `<button class="btn sm primary" data-act="go" data-v="gchat-${g.key}">${ic("chat")} ${chatLeft(g.gid) ? "Wróć do czatu" : "Czat grupowy"}</button>` : ""}${chatMuted("gp:" + g.gid) ? `<span class="ingroup muted-g">${ic("mute")} Wyciszona</span>` : ""}<button class="btn sm ghost" data-act="groupMenu" data-gid="${esc(g.gid)}" aria-label="Więcej opcji grupy">${ic("vdots")}</button></div>`}</div>
        <div class="gtag">Oznacz całą grupę w poście lub relacji: <b>@${esc(g.tag)}</b></div></div>
      ${g.chat && !rocOpen(g) && !g.left ? lockedRocznikHTML(g) : ""}
      <div class="tabs scroll-x">${[["talk", "Dyskusja"], ...(g.chat && rocOpen(g) ? [["dates", `Terminy${gDates(g.gid).length ? " · " + gDates(g.gid).length : ""}`]] : []), ["sciaga", "Ściąga"], ...(g.key === "k" || g.key === "c" ? [["subj", "Przedmioty"]] : []), ["members", `Członkowie · ${g.members.length}`], ["info", "Informacje"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="groupTab" data-v="${k}">${l}</button>`).join("")}</div>
      ${tab === "sciaga" ? sciagaHTML(g, ids) : tab === "subj" && (g.key === "k" || g.key === "c") ? subjectsHTML() : tab === "dates" && g.chat && rocOpen(g) ? datesHTML(g) : tab === "members" ? `${g.chat ? (() => { const st = starostaOf(g), sp = P(st); return sp ? `<div class="card star-card">${CROWN}<div><b>Starosta: ${esc(sp.name)}</b><span>Pierwsza osoba w roczniku albo wybrana przez poprzedniego starostę.</span></div>${st === ME || isAdmin() ? `<button class="btn sm" data-act="starPass">${st === ME ? "Przekaż rangę" : "Zmień starostę"}</button>` : ""}</div>` : ""; })() : ""}<div class="card" style="padding:0 20px">${g.members.map(p => personRow(p, false)).join("")}</div>`
        : tab === "info" ? `<div class="card card-p stack"><p>${esc(g.desc)}</p>${info}</div>`
        : `<button class="quick" data-act="compose">${av(meP())}<span class="ql">Co słychać w grupie?</span>${ic("image")}</button>${posts.length ? posts.map(p => postHTML(p)).join("") : `<div class="card empty"><b>Brak postów</b>Nikt z tej grupy jeszcze nic nie wrzucił.</div>`}`}`;
    const rail = `<div class="stack"><h3 style="font-size:1.2rem;font-weight:800">O grupie</h3><p class="muted">${esc(g.desc)}</p>${info}</div><div class="rail-sep"></div>
      <div class="card card-p stack" style="background:var(--accent-soft);border:0"><span style="color:var(--accent-text)">${ic("hand").replace("<svg", '<svg width="34" height="34"')}</span><h3 style="font-size:1.35rem;font-weight:800">Potrzebujesz wsparcia?</h3><p class="muted">Dodaj prośbę w Pomocy. Łatwiej znajdzie ją ktoś, kto ogarnia temat.</p><button class="btn" data-act="newHelp" style="align-self:flex-start;color:var(--accent-text)">${ic("arrow")} Poproś o pomoc</button></div>`;
    return { eyebrow: "Twoje grupy", title: `Swoi ludzie. Wspólne tematy<b class="dot">.</b>`, mtop: mBack(esc(g.name)), body, rail };
  }
  function savedPage() {
    const list = T().bookmarks.filter(b => b.user_id === ME).sort((a, b) => b.created_at.localeCompare(a.created_at)).map(b => POST(b.post_id)).filter(Boolean);
    return { eyebrow: "Zapisane", title: `Na później<b class="dot">.</b>`, mtop: mBack("Zapisane"), body: list.length ? list.map(p => postHTML(p)).join("") : `<div class="card empty"><b>Nic tu nie ma</b>Kliknij zakładkę pod postem, żeby zapisać go na później. Widzisz to tylko Ty.</div>`, rail: railDefault() };
  }
  const FAQ = [
    ["Nie mogę zalogować się kontem uczelnianym", "<p>Uczelnie blokują logowanie do zewnętrznych aplikacji, dopóki ich nie zatwierdzą. Zaloguj się kontem Google albo prywatnym kontem Microsoft (Outlook, Hotmail). Uczelnię i kierunek wybierasz potem w profilu.</p>"],
    ["Nie widzę czatu rocznika", "<p>Czat i kalendarz rocznika włączają się, gdy w roczniku są co najmniej 3 osoby z tą samą uczelnią, kierunkiem, rokiem i trybem – a raz włączone już zostają. Sprawdź w <b>Edytuj profil</b>, czy dane się zgadzają, i zaproś ludzi z roku przyciskiem w grupie rocznika.</p>"],
    ["Nie dostaję powiadomień", "<p>Sprawdź przełączniki powiadomień wyżej w Ustawieniach i czy nie masz włączonego <b>Trybu sesji</b> (menu pod avatarem). Włącz je w sekcji <b>Powiadomienia push</b> w Ustawieniach. Na iPhonie działają tylko w zainstalowanej aplikacji (Safari → Udostępnij → Do ekranu początkowego, iOS 16.4 lub nowszy). Wyciszone rozmowy nie wysyłają powiadomień.</p>"],
    ["Jak zmienić uczelnię, kierunek albo rok?", "<p>Wejdź w <b>Mój profil → Edytuj profil</b>. Po zmianie automatycznie trafisz do nowych grup i nowego rocznika.</p>"],
    ["Ktoś mnie nęka albo widzę coś złego", "<p>Kliknij <b>„…”</b> przy poście albo na profilu: możesz <b>wyciszyć</b>, <b>zablokować</b> (nie zobaczycie się nawzajem i nie napisze do Ciebie) albo <b>zgłosić</b>. Zgłoszenia sprawdzają admini.</p>"]
  ];
  // weryfikacja (niebieski znaczek) na wniosek, jak na Instagramie
  const VCATS = ["Twórca / influencer", "Samorząd studencki", "Koło naukowe", "Organizacja studencka", "Media studenckie", "Korepetytor / edukacja", "Sportowiec", "Artysta / muzyk", "Firma / marka", "Uczelnia / jednostka uczelni", "Inne"];
  function verifyCardHTML() {
    if (isOff(meP())) return "";
    const mine = T().verify_requests.filter(v => v.user_id === ME).sort((a, b) => b.created_at.localeCompare(a.created_at)), last = mine[0];
    const body = hasBadge(ME, "verified") ? `<div class="vstate ok">${ic("check")}<span><b>Masz niebieski znaczek</b>Twój profil jest zweryfikowany.</span></div>`
      : last && last.status === "pending" ? `<div class="vstate">${ic("clock")}<span><b>Wniosek czeka na decyzję</b>Złożony ${ago(last.created_at, true)} · ${esc(last.category)}. Damy znać w powiadomieniach.</span></div>`
      : `${last && last.status === "rejected" ? `<div class="vstate no">${ic("info")}<span><b>Ostatni wniosek odrzucony</b>${last.note ? esc(last.note) : "Możesz złożyć go ponownie, gdy profil będzie bardziej rozpoznawalny."}</span></div>` : ""}
        <p class="muted small">Niebieski znaczek dostają osoby i organizacje znane w społeczności studenckiej: samorządy, koła, media studenckie, twórcy, korepetytorzy. Znaczek potwierdza, że profil należy do tego, za kogo się podaje.</p>
        <button class="btn primary" data-act="verifyForm">${ic("check")} Złóż podanie o weryfikację</button>`;
    return `<div class="card set"><h3>Weryfikacja profilu</h3>${body}</div>`;
  }
  // ===== v19: aplikacja (PWA) i powiadomienia push =====
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIOSSafari = () => isIOS() && !/crios|fxios|edgios|opios|gsa\/|instagram|fban|fbav/i.test(navigator.userAgent);
  const isPhone = () => matchMedia("(max-width: 999px) and (pointer: coarse)").matches;
  function installBannerHTML() {
    if (isStandalone() || !isPhone() || Date.now() - (+lsGet("studnet.installHide") || 0) < 30 * 86400000) return "";
    return `<div class="inst-banner"><img src="/img/icon-192.png" alt=""><div><b>Studnet jako aplikacja</b><small>Szybciej i z powiadomieniami.</small></div><button class="btn sm primary" data-act="installApp">${ic("download")} Zainstaluj</button><button class="ib x" data-act="hideInstall" aria-label="Zamknij, nie pokazuj przez 30 dni">${ic("x")}</button></div>`;
  }
  const SHARE_IC = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/></svg>`;
  function installHelp() {
    const step = (n, t, ico) => `<div class="inst-step"><b>${n}</b><span>${t}</span>${ico || ""}</div>`;
    const body = isIOS() && !isIOSSafari()
      ? `<p class="muted">Na iPhonie aplikację instaluje się tylko z <b>Safari</b>.</p>${step(1, "Skopiuj adres <b>studnet.com.pl</b> i otwórz go w Safari.")}${step(2, "Dotknij <b>Udostępnij</b> na dole ekranu.", SHARE_IC)}${step(3, "Wybierz <b>Do ekranu początkowego</b> i <b>Dodaj</b>.", ic("plus"))}`
      : isIOS()
      ? `${step(1, "Dotknij <b>Udostępnij</b> na dole ekranu (kwadrat ze strzałką).", SHARE_IC)}${step(2, "Przewiń i wybierz <b>Do ekranu początkowego</b>.", ic("plus"))}${step(3, "Dotknij <b>Dodaj</b>. Ikona Studnetu pojawi się na ekranie.", ic("check"))}<p class="muted small">Potem otwieraj Studnet z ikony, a w Ustawieniach włącz powiadomienia (iOS 16.4 lub nowszy).</p>`
      : `${step(1, "Otwórz menu przeglądarki (⋮ albo ☰).")}${step(2, "Wybierz <b>Zainstaluj aplikację</b> albo <b>Dodaj do ekranu głównego</b>.", ic("download"))}${step(3, "Potwierdź. Studnet otworzy się jak zwykła aplikacja.", ic("check"))}`;
    modal(`${mHead("Zainstaluj Studnet")}<div class="modal-b"><div class="inst-head"><img src="/img/icon-192.png" alt=""><div><b>Studnet</b><span class="muted small">Ikona na ekranie, pełny ekran, powiadomienia.</span></div></div><div class="inst-steps">${body}</div><button class="btn primary lg" data-act="closeModal">Rozumiem</button></div>`, { cls: "sm" });
  }
  const pushOK = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && !!(window.STUDNET_CONFIG || {}).VAPID_PUBLIC_KEY;
  const b64u8 = b => { const s2 = atob((b + "=".repeat((4 - b.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(s2, c => c.charCodeAt(0)); };
  async function pushCheck() {
    U.pushOn = false; if (!pushOK() || Notification.permission !== "granted") return;
    try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(); if (!sub) return; U.pushOn = true;
      // raz dziennie przypisz urządzenie do zalogowanego konta (zmiana konta, odnowiona subskrypcja)
      const k = "studnet.pushClaim." + ME, d = new Date().toDateString(); if (lsGet(k) !== d) { const j = sub.toJSON(); await DB.rpc("push_claim", { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_ua: navigator.userAgent.slice(0, 300) }); lsSet(k, d); }
    } catch (e) {}
  }
  async function pushEnable() {
    if (!pushOK()) { toast("Ta przeglądarka nie obsługuje powiadomień push."); return false; }
    if (isIOS() && !isStandalone()) { installHelp(); toast("Na iPhonie najpierw zainstaluj Studnet, potem włącz powiadomienia w aplikacji."); return false; }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { toast(perm === "denied" ? "Powiadomienia są zablokowane. Zmień to w ustawieniach przeglądarki albo telefonu." : "Nie włączono powiadomień."); return false; }
    const reg = await navigator.serviceWorker.ready, key = b64u8(window.STUDNET_CONFIG.VAPID_PUBLIC_KEY);
    let sub = await reg.pushManager.getSubscription();
    if (sub) { const old = sub.options && sub.options.applicationServerKey; if (old && new Uint8Array(old).join() !== key.join()) { await sub.unsubscribe().catch(() => {}); sub = null; } }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    const j = sub.toJSON();
    await DB.rpc("push_claim", { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_ua: navigator.userAgent.slice(0, 300) });
    lsSet("studnet.pushClaim." + ME, new Date().toDateString()); U.pushOn = true; return true;
  }
  async function pushDisable() {
    if (!pushOK()) return;
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    if (sub) { await DB.delWhere("push_subscriptions", "endpoint", sub.endpoint).catch(() => {}); await sub.unsubscribe().catch(() => {}); }
    U.pushOn = false;
  }
  function pushAsk() {
    modal(`<div class="modal-b push-ask"><img src="/img/icon-192.png" alt=""><h2>Włączyć powiadomienia?</h2><p class="muted">Dostaniesz znać o nowych wiadomościach, oznaczeniach i pomocy – nawet gdy Studnet jest zamknięty. Zmienisz to w Ustawieniach.</p><button class="btn primary lg" data-act="pushAskYes">Włącz powiadomienia</button><button class="btn lg" data-act="pushAskNo">Nie teraz</button></div>`, { cls: "sm" });
  }
  const PUSH_KINDS = [["dm", "Wiadomości prywatne", "od osób i z próśb o pomoc"], ["groups", "Czaty grupowe", "wyciszone czaty pomijamy"], ["mentions", "Oznaczenia i odpowiedzi", "@wzmianki, komentarze pod Twoimi postami"], ["help", "Pomoc", "ktoś chce Ci pomóc, ocena pomocy"], ["requests", "Prośby o rozmowę i zaproszenia", "wiadomości, grupy, rekomendacje"], ["follows", "Nowi obserwujący", ""], ["likes", "Polubienia i reakcje", ""]];
  const pushPrefs = () => { const r = (T().push_prefs || []).find(x => x.user_id === ME) || {}; const d = { dm: true, groups: true, mentions: true, help: true, requests: true, follows: false, likes: false }; Object.keys(d).forEach(k => { if (typeof r[k] === "boolean") d[k] = r[k]; }); return d; };
  function pushCardHTML() {
    const ok = pushOK(), perm = "Notification" in window ? Notification.permission : "default", pr = pushPrefs();
    const dev = isIOS() ? "iPhone" : /android/i.test(navigator.userAgent) ? "Android" : "komputer";
    const status = !ok ? (isIOS() && !isStandalone() ? "Na iPhonie działają w zainstalowanej aplikacji (iOS 16.4+). Zainstaluj Studnet niżej." : "Ta przeglądarka nie obsługuje powiadomień push.")
      : isIOS() && !isStandalone() ? "Na iPhonie działają tylko w zainstalowanej aplikacji. Zainstaluj Studnet niżej."
      : perm === "denied" ? "Zablokowane w ustawieniach przeglądarki / telefonu." : U.pushOn ? `Włączone · ${dev}${isStandalone() ? " (aplikacja Studnet)" : ""}` : "Wyłączone";
    const canToggle = ok && perm !== "denied" && !(isIOS() && !isStandalone());
    return `<div class="card set push-set"><h3>Powiadomienia push</h3><p class="muted small">Wybierz, z czym telefon ma Cię zaczepiać, gdy Studnet jest zamknięty.</p>
      <div class="push-head ${U.pushOn ? "on" : ""}"><div><b>Powiadomienia na tym urządzeniu</b><span>${status}</span></div>${canToggle ? `<button class="toggle" data-act="pushToggle" aria-pressed="${!!U.pushOn}" aria-label="Powiadomienia na tym urządzeniu"></button>` : ""}</div>
      <div class="push-lbl">Wysyłaj mi</div>
      <div class="push-list">${PUSH_KINDS.map(([k, l, d]) => `<div class="pref"><span>${l}${d ? `<small>${d}</small>` : ""}</span><button class="toggle" data-act="pushPref" data-k="${k}" aria-pressed="${pr[k]}" aria-label="${l}"></button></div>`).join("")}</div>
      <p class="muted small" style="margin:10px 0 0">Wybór rodzajów działa na wszystkich Twoich urządzeniach. Wyciszona rozmowa nie wysyła powiadomień. Dźwięk powiadomienia ustawia telefon.</p></div>`;
  }
  function settingsPage() {
    const th = lsGet("studnet.theme") || "dark", mm = myMutes();
    const words = mm.filter(m => m.kind === "word"), users = mm.filter(m => m.kind === "user");
    const body = `
      <div class="card set only-m"><h3>Skróty</h3><div class="menu" style="padding:0">
        ${[["search", "Szukaj", "search"], ["notif", "Powiadomienia", "bell"], ["groups", "Grupy", "users"], ["saved", "Zapisane", "bookmark"], ...(isStaff() ? [["admin", isAdmin() ? "Panel admina" : "Panel moda", "shield"]] : [])].map(([v, l, i]) => `<button data-act="go" data-v="${v}">${ic(i)} ${l}</button>`).join("")}
</div></div>
      ${socCardHTML()}
      <div class="card set"><h3>Język / Language</h3><div class="seg" role="group" aria-label="Język">${[["pl", "Polski"], ["en", "English"]].map(([id, l]) => `<button class="${(window.STUDNET_LANG || "pl") === id ? "on" : ""}" data-act="setLang" data-v="${id}">${l}</button>`).join("")}</div><p class="muted small" style="margin:8px 0 0">English: pełna wersja. Regulamin i polityka prywatności – wiążąca jest wersja polska.</p></div>
      <div class="card set"><h3>Wygląd</h3><div class="seg" role="group" aria-label="Motyw">${[["system", "Jak w telefonie", "grid"], ["light", "Jasny", "sun"], ["dark", "Ciemny", "moon"]].map(([id, l, i]) => `<button class="${th === id ? "on" : ""}" data-act="theme" data-v="${id}">${ic(i)} ${l}</button>`).join("")}</div></div>
      <div class="card set"><h3>Tryb sesji</h3><div class="pref"><span>Wycisz powiadomienia i wiadomości. Zostają przypomnienia o terminach i czat rocznika.</span><button class="toggle" data-act="toggleDnd" aria-pressed="${dnd()}" aria-label="Tryb sesji"></button></div></div>
      <div class="card">${prefsHTML()}</div>
      <div class="card set"><h3>Wyciszone słowa i tematy</h3><p class="muted small">Posty, komentarze, relacje i prośby o pomoc z tym słowem w ogóle się nie pokażą – jak od zablokowanej osoby. Np. „polityka”, „spoiler”, tytuł serialu.</p>
        <form class="mw-form" data-form="muteWord"><label class="sr" for="mw">Słowo</label><input id="mw" class="input" maxlength="30" placeholder="np. spoiler"><label class="sr" for="mw-t">Na jak długo</label><select id="mw-t" class="input"><option value="1">1 dzień</option><option value="7">7 dni</option><option value="30">30 dni</option><option value="0" selected>Na zawsze</option></select><button class="btn">Wycisz</button></form>
        ${words.length ? `<div class="chips-del">${words.map(w => `<button data-act="unmute" data-kind="word" data-v="${esc(w.value)}">${esc(w.value)}${w.until ? `<small> · do ${esc(new Date(w.until).toLocaleDateString("pl-PL", { day: "numeric", month: "numeric" }))}</small>` : ""} ${ic("x")}</button>`).join("")}</div>` : ""}</div>
      <div class="card set"><h3>Liczniki</h3><div class="pref"><span>Ukryj liczby zaliczeń, komentarzy, podań dalej i wyświetleń. Skup się na treści, nie na liczbach. (Tylko u Ciebie.)</span><button class="toggle" data-act="hideCounts" aria-pressed="${lsGet("studnet.hideCounts") === "1"}" aria-label="Ukryj liczniki"></button></div></div>
      <div class="card set"><h3>Wyciszone osoby</h3>${users.length ? `<div class="chips-del">${users.map(u => { const p = P(u.value); return `<button data-act="unmute" data-kind="user" data-v="${esc(u.value)}">@${esc(p ? p.pseudo : "?")} ${ic("x")}</button>`; }).join("")}</div>` : `<p class="muted small">Nikogo. Wyciszysz kogoś z menu „…” przy jego poście.</p>`}</div>
      <div class="card set"><h3>Zablokowane osoby</h3>${T().blocks.filter(x => x.blocker === ME).length ? `<div class="chips-del">${T().blocks.filter(x => x.blocker === ME).map(x => { const p = P(x.blocked); return `<button data-act="unblock" data-id="${esc(x.blocked)}">@${esc(p ? p.pseudo : "?")} ${ic("x")}</button>`; }).join("")}</div>` : `<p class="muted small">Nikogo nie blokujesz. Zablokować możesz w menu „…” przy poście albo na profilu.</p>`}</div>
      ${verifyCardHTML()}
      ${pushCardHTML()}
      <div class="card set"><h3>Studnet jako aplikacja</h3>
        <div class="pref"><span><span class="muted small">${isStandalone() ? "Już działa jako aplikacja na tym urządzeniu." : "Ikona na ekranie głównym, pełny ekran, bez paska przeglądarki i z powiadomieniami."}</span></span>${isStandalone() ? "" : `<button class="btn sm" data-act="installApp">${ic("download")} Zainstaluj</button>`}</div></div>
      <div class="card set help-set"><h3>Pomoc</h3>
        ${FAQ.map(([q, a], i) => `<details class="faq"><summary>${ic("help")}<span>${q}</span>${ic("chevd", "chev")}</summary><div class="faq-a">${a}</div></details>`).join("")}
        <details class="faq"><summary>${ic("chat")}<span>Inny problem</span>${ic("chevd", "chev")}</summary><div class="faq-a"><p>Masz problem z czymś innym? Napisz do nas, odpowiemy na Twojego maila.</p><button class="btn primary" data-act="contact">${ic("send")} Skontaktuj się z nami</button></div></details></div>
      <div class="card set"><h3>Konto</h3><p class="muted small">Zalogowano jako <b>${esc(DB.user.email)}</b>. Logowanie przez Google albo Microsoft, dane w bazie Studnetu.</p>
        <div class="row"><button class="btn" data-act="logout">${ic("out")} Wyloguj</button><button class="btn" data-act="exportData">${ic("download")} Pobierz moje dane</button><button class="btn danger" data-act="askDelete">${ic("trash")} Usuń konto i dane</button></div>
        ${U.confirmDelete ? `<div class="confirm"><b>Na pewno usunąć konto?</b><span class="small">Znikną Twoje posty, zaliczenia, obserwacje i wiadomości. Tego nie da się cofnąć.</span><div class="row"><button class="btn danger" data-act="doDelete">Tak, usuń wszystko</button><button class="btn" data-act="cancelDelete">Anuluj</button></div></div>` : ""}</div>
      <p class="disclaimer">Studnet jest niezależnym projektem studenckim i nie jest powiązany z żadną uczelnią.</p>`;
    return { eyebrow: "Ustawienia", title: `Po Twojemu<b class="dot">.</b>`, mtop: mBack("Ustawienia"), body, rail: railDefault() };
  }
  // aktywność: „teraz” = ostatnie 5 minut, dni aktywności z tabeli active_days (widzi tylko obsługa)
  const activeNow = () => (T().presence || []).filter(x => Date.now() - new Date(x.last_seen).getTime() < 5 * 60000).length;
  // ===== v23: „Od bota” – StudBot przegląda publiczne treści i TYLKO zgłasza; decyzja należy do moderacji =====
  const BF_KIND = { post: ["Post", "file"], comment: ["Komentarz", "chat"], story: ["Relacja", "sparkle"], help: ["Prośba o pomoc", "hand"], profile: ["Opis profilu", "user"], discord_ban: ["Ban na Discordzie", "shield"] };
  const BF_RULE_IC = r => /telefon|PESEL|konta|e-mail|adres/i.test(r) ? "🕵️" : /link/i.test(r) ? "🎣" : /spam|zalew|powt/i.test(r) ? "🔁" : /groź|hejt|wyzw/i.test(r) ? "😡" : /Discord/i.test(r) ? "🚫" : "⚠️";
  function bfTarget(f) {
    if (f.kind === "post" || f.kind === "comment") { const p = POST(f.ref_id); return p ? { go: "post-" + p.id, live: true } : { live: false }; }
    if (f.kind === "story") { const st = T().stories.find(x => x.id === f.ref_id); return st ? { story: st.id, live: true } : { live: false }; }
    if (f.kind === "help") { const h = T().help.find(x => x.id === f.ref_id); return h ? { go: "helpd-" + h.id, live: true } : { live: false }; }
    if (f.author) return { go: "u-" + f.author, live: !!P(f.author) };
    return { live: false };
  }
  function bfRow(f) {
    const [kl, ki] = BF_KIND[f.kind] || ["Treść", "file"], a = P(f.author), t = bfTarget(f), done = f.status !== "pending";
    const st = { removed: "Usunięte", warned: "Ostrzeżono", dismissed: "Fałszywy alarm" }[f.status], by = f.decided_by ? P(f.decided_by) : null;
    const canDel = ["post", "comment", "story", "help"].includes(f.kind) && t.live;
    return `<div class="bf-row ${done ? "done" : ""}"><span class="bf-ic">${BF_RULE_IC(f.rule)}</span><div class="bf-b">
      <div class="bf-h"><b>${esc(f.rule.replace(/^./, c => c.toUpperCase()))}</b><span class="pill plain">${ic(ki)} ${kl}</span>${a ? `<span class="muted small">@${esc(a.pseudo)}${a.banned ? " · zablokowany" : ""}</span>` : ""}<span class="muted small">· ${ago(f.created_at, true)}</span></div>
      ${f.excerpt ? `<q>${esc(f.excerpt)}</q>` : ""}${f.detail ? `<p class="muted small">${esc(f.detail)}</p>` : ""}
      ${done ? `<p class="bf-st">${ic("check")} ${st}${by ? " · @" + esc(by.pseudo) : ""}${f.decided_at ? " · " + ago(f.decided_at, true) : ""}</p>`
        : `<div class="row bf-bt">${t.go ? `<button class="btn sm" data-act="go" data-v="${esc(t.go)}">Otwórz</button>` : t.story ? `<button class="btn sm" data-act="modStoryPreview" data-id="${esc(t.story)}">${ic("eye")} Podgląd</button>` : `<span class="muted small">Treść już usunięta</span>`}
          ${canDel ? `<button class="btn sm danger" data-act="bfDo" data-id="${esc(f.id)}" data-a="remove">${ic("trash")} Usuń</button>` : ""}
          ${f.kind === "discord_ban" && a && canBan(a) && !a.banned ? `<button class="btn sm danger" data-act="setBan" data-id="${esc(a.id)}" data-v="1">${ic("shield")} Zablokuj konto</button>` : ""}
          ${f.author && f.kind !== "discord_ban" ? `<button class="btn sm" data-act="bfDo" data-id="${esc(f.id)}" data-a="warn">Ostrzeż</button>` : ""}
          <button class="btn sm ghost" data-act="bfDo" data-id="${esc(f.id)}" data-a="dismiss">Odrzuć${f.kind === "discord_ban" ? "" : " – fałszywy alarm"}</button></div>`}</div></div>`;
  }
  function botFlagsHTML() {
    const all = (T().bot_flags || []).slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
    const pend = all.filter(f => f.status === "pending"), done = all.filter(f => f.status !== "pending").slice(0, 30);
    return `<div class="card card-p bf-intro"><span class="bf-bot">🤖</span><div><b>StudBot przegląda publiczne treści Studnetu</b><p class="muted small">Posty, komentarze, relacje, prośby o pomoc i opisy profili – szuka cudzych danych (telefon, PESEL, adres, konto), linków-pułapek, spamu, gróźb i hejtu. <b>Sam niczego nie usuwa</b> – Ty decydujesz. Prywatnych wiadomości nie czyta. Bany z Discorda trafiają tu tylko do sprawdzenia.</p></div></div>
      <div class="sec-h"><h3>Czeka na decyzję${pend.length ? " · " + pend.length : ""}</h3></div>
      ${pend.length ? `<div class="card" style="overflow:hidden">${pend.map(bfRow).join("")}</div>` : `<div class="card empty"><b>Czysto ✨</b>Bot nic nie znalazł. Nowe znaleziska pojawią się tu od razu.</div>`}
      ${done.length ? `<div class="sec-h"><h3>Załatwione</h3><span class="muted small">ostatnie ${done.length}</span></div><div class="card" style="overflow:hidden">${done.map(bfRow).join("")}</div>` : ""}`;
  }
  // ===== v23: Pomysły i błędy z forów Discorda =====
  const FB_ST = { idea: [["new", "Nowy"], ["planned", "W planach"], ["done", "Zrobione"], ["rejected", "Odrzucone"]], bug: [["new", "Nowy"], ["confirmed", "Potwierdzony"], ["fixed", "Naprawiony"], ["rejected", "Odrzucone"]] };
  function feedbackHTML() {
    const f = U.fbTab || "idea", L = (T().discord_feedback || []).filter(x => x.forum === f), flt = U.fbSt || "open";
    const shown = L.filter(x => flt === "all" || (flt === "open" ? !["done", "fixed", "rejected"].includes(x.status) : x.status === flt))
      .sort((a, b) => f === "idea" ? (b.votes - a.votes) || b.created_at.localeCompare(a.created_at) : b.created_at.localeCompare(a.created_at));
    const n = k => L.filter(x => x.status === k).length;
    return `<div class="card card-p"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><div><h3 class="st-h">${ic("sparkle")} Pomysły i błędy z Discorda</h3><p class="muted small">Wątki z forów #pomysły i #błędy. Zmiana statusu od razu ustawia tag na Discordzie i StudBot pisze w wątku.</p></div>
      <div class="seg"><button class="${f === "idea" ? "on" : ""}" data-act="fbTab" data-v="idea">💡 Pomysły · ${(T().discord_feedback || []).filter(x => x.forum === "idea").length}</button><button class="${f === "bug" ? "on" : ""}" data-act="fbTab" data-v="bug">🐞 Błędy · ${(T().discord_feedback || []).filter(x => x.forum === "bug").length}</button></div></div>
      <div class="chips" style="margin-top:12px">${[["open", "Otwarte"], ...FB_ST[f], ["all", "Wszystkie"]].map(([k, l]) => `<button class="chip ${flt === k ? "on" : ""}" data-act="fbSt" data-v="${k}">${l}${k !== "open" && k !== "all" ? ` · ${n(k)}` : ""}</button>`).join("")}</div></div>
      ${shown.length ? `<div class="card" style="overflow:hidden">${shown.map(x => { const u = x.user_id ? P(x.user_id) : null;
        return `<div class="fb-row"><div class="fb-v">${f === "idea" ? `<b>${x.votes}</b><small>👍</small>` : "🐞"}</div><div class="fb-b"><b>${esc(x.title)}</b>${x.body ? `<p>${esc(x.body)}</p>` : ""}
          <small class="muted">${u ? "@" + esc(u.pseudo) : esc(x.author_name || "ktoś z Discorda")} · ${ago(x.created_at, true)} · <a href="https://discord.com/channels/${esc(CFG.DISCORD_GUILD_ID || "@me")}/${esc(x.thread_id)}" target="_blank" rel="noopener">Otwórz na Discordzie ↗</a></small>
          <div class="fb-st">${FB_ST[f].map(([k, l]) => `<button class="chip ${x.status === k ? "on " + k : ""}" data-act="fbSet" data-id="${esc(x.thread_id)}" data-v="${k}">${l}</button>`).join("")}</div></div></div>`; }).join("")}</div>`
        : `<div class="card empty"><b>Pusto</b>${L.length ? "Nic w tym filtrze." : f === "idea" ? "Pomysły z forum #pomysły pojawią się tu same." : "Zgłoszenia z forum #błędy pojawią się tu same."}</div>`}`;
  }
  function adminPage() {
    if (!isStaff()) return { eyebrow: "Administracja", title: "Panel", mtop: mBack("Panel"), body: `<div class="card empty"><b>Brak dostępu</b>Ten panel jest tylko dla administracji i moderatorów.</div>` };
    const adm = isAdmin(), label = adm ? "Panel admina" : "Panel moda";
    const held = T().posts.filter(p => p.held);
    const npPend = (T().note_proposals || []).filter(x => x.status === "pending" && POST(x.post_id));
    const openRep = T().reports.length + npPend.length;
    const vPend = T().verify_requests.filter(v => v.status === "pending").length;
    const bfPend = (T().bot_flags || []).filter(f => f.status === "pending").length, fbNew = (T().discord_feedback || []).filter(f => f.status === "new").length;
    const cnt = n => n ? " · " + n : "";
    // od najważniejszych: to, co czeka na decyzję, na początku
    const TABS = adm ? [["reports", `Zgłoszenia${cnt(openRep + held.length)}`], ["bot", `Od bota${cnt(bfPend)}`], ["help", "Pomoc"], ["verify", `Prośby o weryfikację${cnt(vPend)}`], ["users", "Użytkownicy"], ["stories", "Relacje"], ["modlog", "Dziennik moderacji"], ["overview", "Przegląd"], ["feedback", `Pomysły i błędy${cnt(fbNew)}`], ["ranks", "Rangi"], ["ads", "Reklamy"], ["testers", "Testerzy"]]
      : [["reports", `Zgłoszenia${cnt(openRep + held.length)}`], ["bot", `Od bota${cnt(bfPend)}`], ["help", "Pomoc"], ["users", "Użytkownicy"], ["modlog", "Dziennik moderacji"], ["overview", "Przegląd"], ["feedback", `Pomysły i błędy${cnt(fbNew)}`]];
    if (!TABS.some(([k]) => k === U.adminTab)) U.adminTab = TABS[0][0];
    const tab = U.adminTab, openT = T().support_tickets.filter(x => !x.done).length;
    const tabs = `<div class="tabs scroll-x">${TABS.map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="adminTab" data-v="${k}">${k === "help" && openT ? `${l} · ${openT}` : l}</button>`).join("")}</div>`;
    const day = 86400000, now = Date.now();
    const dayKey = d => { const x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
    const active7 = new Set(); T().posts.forEach(p => { if (now - new Date(p.created_at) < 7 * day && p.author) active7.add(p.author); });
    ["likes", "votes", "reposts"].forEach(tb => T()[tb].forEach(x => { if (now - new Date(x.created_at) < 7 * day) active7.add(x.user_id); }));
    (T().active_days || []).forEach(x => { if (now - new Date(x.day + "T12:00:00").getTime() < 7 * day) active7.add(x.user_id); });
    (T().presence || []).forEach(x => { if (now - new Date(x.last_seen) < 7 * day) active7.add(x.user_id); });
    let body = "";
    if (tab === "overview") {
      const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i)); return d; });
      const actBy = d => { const s0 = d.getTime(), e = s0 + day, u = new Set(), k = dayKey(d);
        T().posts.forEach(p => { const t = new Date(p.created_at).getTime(); if (t >= s0 && t < e && p.author) u.add(p.author); });
        ["likes", "votes", "reposts", "help_offers"].forEach(tb => T()[tb].forEach(x => { const t = new Date(x.created_at).getTime(); if (t >= s0 && t < e) u.add(x.user_id); }));
        (T().active_days || []).forEach(x => { if (x.day === k) u.add(x.user_id); });
        return u.size; };
      const inDay = (arr, d) => arr.filter(x => { const t = new Date(x.created_at).getTime(); return t >= d.getTime() && t < d.getTime() + day; }).length;
      const kpiMod = `<div class="kpis">
          <div class="card kpi"><span class="ki g">${ic("eye")}</span><b>${activeNow()}</b><strong>Aktywni teraz</strong><span>Na stronie w ostatnich 5 minutach</span></div>
          <div class="card kpi"><span class="ki">${ic("users")}</span><b>${active7.size}</b><strong>Aktywni w 7 dni</strong><span>${T().profiles.length ? Math.round(active7.size / T().profiles.length * 100) : 0}% społeczności</span></div>
          <div class="card kpi"><span class="ki p">${ic("file")}</span><b>${T().posts.filter(p => !p.parent_id).length}</b><strong>Posty</strong><span>+${T().posts.filter(p => now - new Date(p.created_at) < day).length} dziś (z komentarzami)</span></div>
          <div class="card kpi"><span class="ki r">${ic("flag")}</span><b>${openRep}</b><strong>Zgłoszenia</strong><span>Czekają na decyzję</span></div></div>`;
      if (!adm) {
        body = `${tabs}<div><span class="eyebrow">${new Date().toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" })}</span><h2 style="font-size:2.1rem;letter-spacing:-.045em;margin-top:8px">Dzięki, że pilnujesz porządku<b class="dot">.</b></h2><p class="muted" style="margin-top:6px">Moderator: usuwasz treści, blokujesz konta, przeglądasz zgłoszenia i wiadomości do pomocy.</p></div>
          ${kpiMod}
          <div class="card attn"><span class="eyebrow">Do zrobienia</span>
            <button class="attn-row" data-act="adminTab" data-v="reports"><span class="gicon" style="background:var(--red-soft);color:var(--red)">${ic("flag")}</span><div><b>Zgłoszenia i ukryte posty</b><span>Sprawdź, usuń albo odrzuć</span></div><strong>${openRep + held.length}</strong>${ic("chev", "chev")}</button>
            <button class="attn-row" data-act="adminTab" data-v="help"><span class="gicon p">${ic("help")}</span><div><b>Wiadomości do pomocy</b><span>Odpisz mailem i oznacz jako załatwione</span></div><strong>${openT}</strong>${ic("chev", "chev")}</button>
            <button class="attn-row" data-act="adminTab" data-v="bot"><span class="gicon" style="background:var(--accent-soft)">🤖</span><div><b>Od bota</b><span>Znaleziska StudBota w publicznych treściach</span></div><strong>${bfPend}</strong>${ic("chev", "chev")}</button></div>`;
      } else {
        const S = [
          { k: "act", l: "Aktywni", c: "var(--accent)", v: days.map(actBy) },
          { k: "reg", l: "Nowe konta", c: "var(--green)", v: days.map(d => inDay(T().profiles, d)) },
          { k: "pst", l: "Posty", c: "#a26bd6", v: days.map(d => inDay(T().posts, d)) }];
        const max = Math.max(4, ...S.flatMap(x => x.v));
        const W = 620, H = 230, px = i => 40 + i * ((W - 60) / 6), py = v => H - 34 - (v / max) * (H - 64);
        const ticks = [0, Math.round(max / 2), max];
        const lbl = days.map(d => d.toLocaleDateString("pl-PL", { weekday: "short", day: "numeric", month: "short" }));
        U.chart = { lbl, S };
        const ann = announcement(), [at, ab] = ann ? splitTitle(ann.text) : ["", ""];
        const top = (arr, n2 = 5) => { const m2 = new Map(); arr.filter(Boolean).forEach(x => m2.set(x, (m2.get(x) || 0) + 1)); return [...m2.entries()].sort((a, b) => b[1] - a[1]).slice(0, n2); };
        const bars = (list, total) => list.length ? list.map(([k, c]) => `<div class="sbar-row"><span class="sb-l" title="${esc(k)}">${esc(k)}</span><span class="sb-t"><i style="width:${Math.max(4, Math.round(c * 100 / Math.max(1, total)))}%"></i></span><b>${c}</b></div>`).join("") : `<p class="muted small">Jeszcze brak danych.</p>`;
        const inv = top(T().profiles.map(p => p.invited_by)).map(([id, c]) => [(P(id) || {}).pseudo ? "@" + P(id).pseudo : "?", c]);
        const invited = T().profiles.filter(p => p.invited_by).length;
        body = `${tabs}
        <div class="row" style="justify-content:space-between;align-items:flex-end"><div><span class="eyebrow">${new Date().toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" })}</span><h2 style="font-size:2.3rem;letter-spacing:-.045em;margin-top:8px">Dobry dzień na dobry kampus<b class="dot">.</b></h2><p class="muted" style="margin-top:6px">Oto co dzieje się na Studnecie.</p></div><span class="pill" style="background:var(--green-soft);color:var(--green)">● ${activeNow()} teraz</span></div>
        <div class="kpis">
          <div class="card kpi"><span class="ki">${ic("users")}</span><b>${T().profiles.length}</b><strong>Użytkownicy</strong><span>${T().profiles.filter(p => now - new Date(p.created_at) < 7 * day).length} nowych w tym tygodniu</span></div>
          <div class="card kpi"><span class="ki g">${ic("chart")}</span><b>${active7.size}</b><strong>Aktywni w ostatnich 7 dniach</strong><span>${T().profiles.length ? Math.round(active7.size / T().profiles.length * 100) : 0}% społeczności · ${activeNow()} teraz</span></div>
          <div class="card kpi"><span class="ki p">${ic("file")}</span><b>${T().posts.length}</b><strong>Opublikowane posty</strong><span>+${T().posts.filter(p => now - new Date(p.created_at) < 7 * day).length} w tym tygodniu</span></div>
          <div class="card kpi"><span class="ki r">${ic("flag")}</span><b>${openRep}</b><strong>Zgłoszenia</strong><span>Czekają na decyzję</span></div></div>
        <div class="card card-p row" style="justify-content:space-between;gap:16px"><div style="flex:1;min-width:240px"><h3 style="font-size:1.2rem;font-weight:800">Publikuj do wszystkich</h3><p class="muted small" style="margin-top:4px">Post albo relacja z panelu trafia do każdego studenta, nie tylko do obserwujących. Wybierasz, czy publikujesz jako Studnet, czy ze swojego konta.</p></div>
          <div class="row"><button class="btn primary" data-act="adminPost">${ic("pen")} Post do wszystkich</button><button class="btn" data-act="adminStory">${ic("sparkle")} Relacja do wszystkich</button></div></div>
        <div class="adm-grid">
          <div class="card chartbox" id="chartbox"><div class="sec-h"><div><h3>Życie na kampusie</h3><p class="muted small">Najedź na dzień, żeby zobaczyć liczby</p></div><span class="pill plain">Ostatnie 7 dni</span></div>
            <div class="ch-leg">${S.map(x => `<span><i style="background:${x.c}"></i>${x.l}</span>`).join("")}</div>
            <div class="ch-wrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wykres: aktywni, nowe konta i posty z ostatnich 7 dni" id="chart">
              ${ticks.map(t => `<line x1="40" x2="${W - 20}" y1="${py(t)}" y2="${py(t)}" stroke="currentColor" stroke-opacity=".18" stroke-dasharray="4 6"/><text x="30" y="${py(t) + 4}" text-anchor="end" font-size="12" fill="currentColor">${t}</text>`).join("")}
              <path d="${S[0].v.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(" ")} L${px(6)},${H - 34} L${px(0)},${H - 34} Z" fill="var(--accent)" fill-opacity=".12"/>
              ${S.map((x, si) => `<path d="${x.v.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(" ")}" fill="none" stroke="${x.c}" stroke-width="${si ? 2.2 : 3}" stroke-linejoin="round" stroke-linecap="round" ${si ? 'stroke-dasharray="1 0"' : ""}/>${x.v.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="${si ? 3 : 4}" fill="${x.c}"/>`).join("")}`).join("")}
              <line id="ch-x" x1="0" x2="0" y1="20" y2="${H - 34}" stroke="currentColor" stroke-opacity=".35" visibility="hidden"/>
              ${days.map((d, i) => `<text x="${px(i)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="currentColor">${d.toLocaleDateString("pl-PL", { weekday: "short", day: "numeric" })}</text>`).join("")}
              ${days.map((d, i) => `<rect class="ch-hit" data-i="${i}" x="${px(i) - (W - 60) / 12}" y="0" width="${(W - 60) / 6}" height="${H}" fill="transparent"/>`).join("")}
            </svg><div class="ch-tip" id="ch-tip" hidden></div></div></div>
          <div class="card attn"><span class="eyebrow">Wymaga Twojej uwagi</span><h3>Spokojnie, ogarniemy.</h3>
            <button class="attn-row" data-act="adminTab" data-v="stories"><span class="gicon p">${ic("sparkle")}</span><div><b>Aktywne relacje</b><span>Znikną po 24 godzinach</span></div><strong>${activeStories().length}</strong>${ic("chev", "chev")}</button>
            <button class="attn-row" data-act="adminTab" data-v="reports"><span class="gicon" style="background:var(--red-soft);color:var(--red)">${ic("flag")}</span><div><b>Zgłoszenia i ukryte posty</b><span>Czekają na decyzję</span></div><strong>${openRep + held.length}</strong>${ic("chev", "chev")}</button>
            <button class="attn-row" data-act="adminTab" data-v="help"><span class="gicon">${ic("help")}</span><div><b>Wiadomości do pomocy</b><span>Nieodpisane</span></div><strong>${openT}</strong>${ic("chev", "chev")}</button>
            <button class="attn-row" data-act="adminTab" data-v="bot"><span class="gicon" style="background:var(--accent-soft)">🤖</span><div><b>Od bota</b><span>Znaleziska StudBota</span></div><strong>${bfPend}</strong>${ic("chev", "chev")}</button></div>
        </div>
        <div class="stat-grid">
          <div class="card card-p"><h3 class="st-h">${ic("map")} Najwięcej osób z uczelni</h3>${bars(top(T().profiles.map(p => p.uni)), T().profiles.length)}</div>
          <div class="card card-p"><h3 class="st-h">${ic("cap")} Najpopularniejsze kierunki</h3>${bars(top(T().profiles.map(p => p.kier)), T().profiles.length)}</div>
          <div class="card card-p"><h3 class="st-h">${ic("users")} Skąd przychodzą ludzie</h3><p class="muted small" style="margin:-4px 0 10px">${invited} z ${T().profiles.length} kont z linku zaproszenia. Najwięcej osób ściągnęli:</p>${bars(inv, Math.max(1, invited))}</div>
        </div>
        <div class="card ann-card">${ic("mega")}<span class="eyebrow blue">${ann ? "Aktywny komunikat" : "Brak komunikatu"}</span>
          ${ann ? `<h3>${esc(at)}${ab ? "\n" + esc(ab) : ""}</h3><p class="muted">Wisi na samej górze strony głównej u wszystkich, dopóki go nie zdejmiesz.</p><div class="row"><button class="btn" data-act="go" data-v="post-${esc(ann.id)}">Otwórz</button><button class="btn danger" data-act="pinGlobal" data-id="${esc(ann.id)}">Zdejmij komunikat</button></div>` : `<p class="muted">Komunikat to jedna ważna informacja przypięta nad feedem u wszystkich studentów (np. „Sala 214 zamknięta, zajęcia w 108”). Nowy komunikat zastępuje poprzedni.</p>`}
          <form class="stack" data-form="announce" style="gap:10px"><label class="sr" for="an-t">Tytuł komunikatu</label><input id="an-t" class="input" maxlength="80" placeholder="Np. Mała zmiana, ważna sprawa"><label class="sr" for="an-x">Treść</label><input id="an-x" class="input" maxlength="300" placeholder="Np. Sala 214 zamknięta. Zajęcia dziś w 108."><button class="btn primary">${ic("mega")} Opublikuj komunikat</button></form></div>`;
      }
    } else if (tab === "stories" && adm) {
      const st = activeStories();
      body = `${tabs}<div class="row" style="justify-content:space-between"><div><h2 style="font-size:2rem;letter-spacing:-.045em">Relacje</h2><p class="muted">Daj kampusowi głos. Zadbaj o granice.</p></div><button class="btn primary" data-act="adminStory">${ic("plus")} Relacja do wszystkich</button></div>
        <div class="card" style="overflow:hidden">${st.length ? st.map((s2, i) => { const img = safeImg(s2.img); return `<div class="qrow"><span class="qt" style="background:${STORY_BG[i % STORY_BG.length]}">${img ? thumbHTML(img) : ic("file").replace("<svg", '<svg width="30" height="30"')}</span><div class="qi"><b>${esc(s2.as_team ? "Studnet" : ((P(s2.author) || {}).name || "?"))}${s2.official ? " · do wszystkich" : ""}${s2.nsfw ? " · 18+" : ""}</b><span>${esc(s2.text || s2.title || "")}</span><br><span class="faint small">${ago(s2.created_at, true)} · zniknie za ${Math.max(1, Math.ceil((new Date(s2.created_at).getTime() + day - now) / 3600000))} godz. · ${T().story_reactions.filter(r => r.story_id === s2.id).length} reakcji</span></div><button class="btn sm danger" data-act="delStory" data-id="${esc(s2.id)}">Usuń</button></div>`; }).join("") : `<div class="empty"><b>Brak aktywnych relacji</b></div>`}</div>`;
    } else if (tab === "reports") {
      const reps = T().reports.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
      body = `${tabs}
        ${held.length ? `<div class="sec-h"><h3>Ukryte posty</h3><span class="muted small">Ukryte we wcześniejszej wersji. Przywróć albo usuń.</span></div>
          <div class="card" style="overflow:hidden">${held.map(p => { const a = authorOf(p) || anonAuthor(p), n2 = new Set(T().reports.filter(r => r.target_id === p.id).map(r => r.reporter)).size;
            return `<div class="qrow" style="flex-wrap:wrap"><span class="gicon" style="background:var(--red-soft);color:var(--red)">${ic("eye")}</span><div class="qi"><b>„${esc((p.text || "zdjęcie").slice(0, 90))}”</b><span>${a ? "@" + esc(a.pseudo || "studnet") : "incognito"} · ${n2} ${plural(n2, "zgłoszenie", "zgłoszenia", "zgłoszeń")} · ${ago(p.created_at)}</span></div>
              <div class="row"><button class="btn sm" data-act="go" data-v="post-${esc(p.id)}">Otwórz</button><button class="btn sm" data-act="restoreHeld" data-id="${esc(p.id)}">Przywróć</button><button class="btn sm danger" data-act="adminDelPost" data-id="${esc(p.id)}">Usuń post</button></div></div>`; }).join("")}</div>` : ""}
        ${npPend.length ? `<div class="sec-h"><h3>Propozycje sprostowań · ${npPend.length}</h3><span class="muted small">Od użytkowników. Przyjęte pojawia się pod postem jako „Sprostowanie od adminów”.</span></div>
          <div class="card" style="overflow:hidden">${[...new Set(npPend.map(x => x.post_id))].map(pid => { const tp = POST(pid), a = authorOf(tp), L = npPend.filter(x => x.post_id === pid);
            return `<div class="np-row"><div class="np-h"><b>Post ${a ? "@" + esc(a.pseudo || "studnet") : "incognito"}</b><button class="btn sm" data-act="go" data-v="post-${esc(pid)}">Otwórz</button></div><q>${esc((tp.text || "zdjęcie").slice(0, 200))}</q>${tp.note ? `<p class="muted small">Pod postem jest już sprostowanie: „${esc(tp.note.slice(0, 120))}”</p>` : ""}
              ${L.map(x => { const who = P(x.user_id); return `<div class="np-prop"><span class="np-l">Proponowane sprostowanie</span><p>${esc(x.text)}</p><small class="muted">${x.source ? `Źródło: <a href="${esc(x.source)}" target="_blank" rel="noopener">${esc(x.source.replace(/^https?:\/\/(www\.)?/, "").slice(0, 60))}</a> · ` : ""}zaproponował(a) @${esc(who ? who.pseudo : "?")} · ${ago(x.created_at)}</small>
                <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn sm primary" data-act="npAccept" data-id="${esc(x.id)}">Przyjmij jako sprostowanie</button><button class="btn sm" data-act="npEdit" data-id="${esc(x.id)}">Edytuj i przyjmij</button><button class="btn sm" data-act="npReject" data-id="${esc(x.id)}">Odrzuć</button></div></div>`; }).join("")}
              ${L.length > 1 ? `<p class="muted small" style="margin:6px 0 0">${L.length} osoby zaproponowały sprostowanie tego posta.</p>` : ""}</div>`; }).join("")}</div>` : ""}
        <div class="sec-h"><h3>Zgłoszenia</h3></div>
        <div class="card" style="overflow:hidden">${reps.length ? reps.map(r => { const rp = P(r.reporter), tp = r.target_type === "post" ? POST(r.target_id) : null, ts = r.target_type === "story" ? T().stories.find(x => x.id === r.target_id) : null, tu = r.target_type === "profile" ? P(r.target_id) : null;
        return `<div class="qrow" style="flex-wrap:wrap"><span class="gicon" style="background:var(--red-soft);color:var(--red)">${ic("flag")}</span><div class="qi"><b>${esc(String(r.reason || "").replace(/:\s*$/, ""))}</b><span>${tp ? `Post: „${esc((tp.text || "zdjęcie").slice(0, 70))}”${tp.held ? " · ukryty" : ""}` : ts ? `Relacja ${(() => { const a = ts.as_team ? teamP() : P(ts.author); return a ? "@" + esc(a.pseudo) : ""; })()}${ts.title || ts.text ? ": „" + esc((ts.title || ts.text).slice(0, 60)) + "”" : ""}${ts.img ? (isVid(ts.img) ? " · film" : " · zdjęcie") : ""}` : tu ? `Profil @${esc(tu.pseudo)}${tu.banned ? " · zablokowany" : ""}` : "Treść już usunięta"} · zgłosił(a) @${esc(rp ? rp.pseudo : "?")} · ${ago(r.created_at)}</span></div>
          <div class="row">${tp ? `<button class="btn sm" data-act="go" data-v="post-${esc(tp.id)}">Otwórz</button><button class="btn sm danger" data-act="adminDelPost" data-id="${esc(tp.id)}" data-r="${esc(r.id)}">Usuń post</button>` : ""}${ts ? `<button class="btn sm" data-act="modStoryPreview" data-id="${esc(ts.id)}">${ic("eye")} Podgląd</button><button class="btn sm danger" data-act="delStory" data-id="${esc(ts.id)}">Usuń relację</button>` : ""}${tu ? `<button class="btn sm" data-act="go" data-v="u-${esc(tu.id)}">Profil</button>${canBan(tu) ? `<button class="btn sm ${tu.banned ? "" : "danger"}" data-act="setBan" data-id="${esc(tu.id)}" data-v="${tu.banned ? "0" : "1"}">${tu.banned ? "Odblokuj" : "Zablokuj konto"}</button>` : ""}` : ""}<button class="btn sm" data-act="dismissReport" data-id="${esc(r.id)}">Odrzuć</button></div></div>`; }).join("") : `<div class="empty"><b>Brak zgłoszeń</b>Tak trzymać.</div>`}</div>`;
    } else if (tab === "verify" && adm) {
      const reqs = T().verify_requests.slice().sort((a, b) => ((a.status !== "pending") - (b.status !== "pending")) || b.created_at.localeCompare(a.created_at));
      const linkify = t2 => esc(t2).split(/\n+/).filter(Boolean).map(l => { const u = l.trim().replace(/^(?!https?:\/\/)/, "https://"); return /^https:\/\/[\w.-]+\.[a-z]{2,}(\/[^\s"'<>]*)?$/i.test(u) ? `<a href="${u}" target="_blank" rel="noopener noreferrer nofollow">${l.trim()}</a>` : l; }).join("<br>");
      const verified = T().profiles.filter(p => hasBadge(p.id, "verified") && !isOff(p));
      const tutors = T().profiles.filter(p => isTutor(p) && !p.banned).sort((x, y) => (x.tutor_verified - y.tutor_verified) || y.created_at.localeCompare(x.created_at));
      body = `${tabs}<div class="card set"><h3>Korepetytorzy</h3><p class="muted small">Fioletowy ptaszek przy odznace „Korepetytor”. Sprawdź rekomendacje (pierwsza zakładka profilu) i zatwierdź. Zmiana przedmiotów kasuje weryfikację.</p>
        ${tutors.length ? tutors.map(p => { const n = (T().tutor_recs || []).filter(r => r.tutor === p.id && r.status === "published").length; return `<div class="prow"><span data-open="u-${esc(p.id)}" style="cursor:pointer">${av(p)}</span><div class="pi" data-open="u-${esc(p.id)}" style="cursor:pointer"><b>${esc(p.name)} ${tutorBadge(p)}</b><span>${esc((p.tutor_subjects || []).join(", "))} · ${n} ${plural(n, "rekomendacja", "rekomendacje", "rekomendacji")}</span></div><button class="btn sm ${p.tutor_verified ? "" : "primary"}" data-act="tutorVerify" data-id="${esc(p.id)}" data-v="${p.tutor_verified ? "0" : "1"}">${p.tutor_verified ? "Cofnij" : `${ic("check")} Zweryfikuj`}</button></div>`; }).join("") : `<p class="muted small">Nikt jeszcze nie wybrał roli Korepetytor.</p>`}</div>
        <p class="muted small">Podania z Ustawień → Weryfikacja profilu. Zatwierdzenie nadaje niebieski znaczek. Osoba dostaje powiadomienie o decyzji.</p>
        <div class="card set"><h3>Nadaj lub odbierz znaczek</h3><p class="muted small">Wyszukaj osobę po nicku, imieniu i nazwisku albo numerze UID.</p>
          <div class="top-search" style="width:100%">${ic("search")}<label class="sr" for="vq-q">Szukaj osoby</label><input id="vq-q" placeholder="Np. Julian, @hul9io albo 3" autocomplete="off" data-live="verq" value="${esc(U.verQ || "")}"></div>
          ${(() => { const q = fold(U.verQ || ""); if (q.length < 2) return ""; const l = T().profiles.filter(p => !isOff(p) && fold(p.name + " " + p.pseudo + " " + (uidOf(p.id) || "")).includes(q)).slice(0, 20);
            return l.length ? `<div style="margin-top:8px">${l.map(p => { const on = hasBadge(p.id, "verified"); return `<div class="prow" data-open="u-${esc(p.id)}">${av(p)}<div class="pi"><b>${esc(p.name)} ${vf(p)}</b><span>@${esc(p.pseudo)} · UID ${esc(String(uidOf(p.id) || "?"))}</span></div>${on ? `<button class="btn sm danger" data-act="verifyRevoke" data-id="${esc(p.id)}">Odbierz</button>` : `<button class="btn sm primary" data-act="verifyGrant" data-id="${esc(p.id)}">${ic("check")} Przyznaj weryfikację</button>`}</div>`; }).join("")}</div>` : `<p class="muted small" style="margin-top:8px">Nikogo nie znaleziono.</p>`; })()}</div>
        ${reqs.length ? reqs.map(v => { const a = P(v.user_id); return `<div class="card card-p ticket vreq ${v.status !== "pending" ? "done" : ""}"><div class="row" style="justify-content:space-between"><div class="row" style="flex-wrap:nowrap;cursor:pointer" data-open="u-${esc(v.user_id)}">${av(a, "sm")}<div><b>${esc(a ? a.name : "?")}</b> <span class="muted small">@${esc(a ? a.pseudo : "?")} · UID ${esc(String(uidOf(v.user_id) || "?"))}</span><br><span class="pill plain">${esc(v.category)}</span> ${v.display_name ? `<span class="muted small">jako „${esc(v.display_name)}”</span>` : ""}</div></div><span class="muted small">${ago(v.created_at, true)}${v.status === "approved" ? " · zatwierdzony" : v.status === "rejected" ? " · odrzucony" : ""}</span></div>
          <div class="vlinks">${linkify(v.links)}</div><p>${esc(v.reason)}</p>${v.note ? `<p class="muted small">Powód odrzucenia: ${esc(v.note)}</p>` : ""}
          ${v.status === "pending" ? `<div class="row"><button class="btn sm primary" data-act="verifyDecide" data-id="${esc(v.id)}" data-v="1">${ic("check")} Zatwierdź</button><button class="btn sm danger" data-act="verifyDecide" data-id="${esc(v.id)}" data-v="0">Odrzuć</button></div>` : ""}</div>`; }).join("") : `<div class="card empty"><b>Brak podań</b>Tu pojawią się prośby o niebieski znaczek.</div>`}
        <div class="sec-h"><h3>Zweryfikowani</h3><span class="muted small">${verified.length}</span></div>
        ${verified.length ? `<div class="card" style="padding:0 20px">${verified.map(p => `<div class="prow" data-open="u-${esc(p.id)}">${av(p)}<div class="pi"><b>${esc(p.name)} ${vf(p)}</b><span>@${esc(p.pseudo)}</span></div><button class="btn sm danger" data-act="verifyRevoke" data-id="${esc(p.id)}">Odbierz znaczek</button></div>`).join("")}</div>` : `<p class="muted small">Na razie tylko oficjalne konto @studnet ma znaczek.</p>`}`;
    } else if (tab === "ranks" && adm) {
      const q = fold(U.rankQ || ""), list = q.length < 2 ? [] : T().profiles.filter(p => fold(p.name + " " + p.pseudo + " " + (uidOf(p.id) || "")).includes(q)).slice(0, 30);
      body = `${tabs}<div class="card set"><h3>Rangi</h3><p class="muted small">Wyszukaj osobę po nicku, imieniu i nazwisku albo numerze UID. Kliknij osobę, żeby otworzyć jej profil. Rangi zmieniasz przyciskiem obok.</p>
          <div class="top-search" style="width:100%">${ic("search")}<label class="sr" for="rk-q">Szukaj osoby</label><input id="rk-q" placeholder="Np. Julian, @hul9io albo 3" autocomplete="off" data-live="rankq" value="${esc(U.rankQ || "")}"></div>
          <div class="chips">${RANKS.filter(([k]) => k !== "verified").map(([k, l, i]) => `<span class="pbadge ${k}">${ic(i)}${l}</span>`).join("")}<span class="muted small" style="align-self:center">Moderator i Admin nie mają plakietki na profilu. Automatyczne: OG, Top tygodnia, Organizator, Pomocny, Ratownik, Założyciel rocznika, Ściągnął X osób</span></div></div>
        ${q.length < 2 ? `<div class="card empty"><b>Wpisz co najmniej 2 znaki</b></div>` : list.length ? `<div class="card" style="padding:0 20px">${list.map(p => `<div class="prow" data-open="u-${esc(p.id)}"><span>${av(p)}</span><div class="pi"><b>${esc(p.name)} ${vf(p)}</b><span>@${esc(p.pseudo)} · UID ${esc(String(uidOf(p.id) || "?"))} · ${esc(p.kier)}, ${p.rok} rok${p.uni ? " · " + esc(p.uni) : ""}</span>
            <span class="rk-cur">${p.is_admin ? `<em class="pbadge adm">Admin</em>` : ""}${RANKS.filter(([k]) => hasBadge(p.id, k)).map(([k, l]) => `<em class="pbadge ${k}">${l}</em>`).join("") || (p.is_admin ? "" : `<em class="muted small">brak rang</em>`)}</span></div><button class="btn sm" data-act="editRanks" data-id="${esc(p.id)}">${ic("pen")} Edytuj rangi</button></div>`).join("")}</div>` : `<div class="card empty"><b>Nikogo nie znaleziono</b></div>`}`;
    } else if (tab === "ads") {
      body = `${tabs}${adsAdminHTML()}`;
    } else if (tab === "bot") {
      body = `${tabs}${botFlagsHTML()}`;
    } else if (tab === "feedback") {
      body = `${tabs}${feedbackHTML()}`;
    } else if (tab === "modlog") {
      const L = (T().mod_log || []).slice().sort((x, y) => y.created_at.localeCompare(x.created_at));
      body = `${tabs}<div class="card card-p"><h3 class="st-h">${ic("shield")} Dziennik moderacji</h3><p class="muted small">Każde usunięcie przez admina albo moderatora: kto, co, czyje i dlaczego.</p>
        ${L.length ? `<div class="mlog">${L.map(m => { const md = P(m.mod_id), au = P(m.author); return `<div class="ml-row"><span class="ml-t">${esc(m.target_type)}</span><div><b>${md ? "@" + esc(md.pseudo) : "?"}</b> ${m.target_type === "ostrzeżenie" ? "ostrzegł(a)" : "usunął(-ęła) treść"} ${au ? "<b>@" + esc(au.pseudo) + "</b>" : "anonimową"} · <span class="muted">${esc(m.reason)}</span>${m.excerpt ? `<q>${esc(m.excerpt)}</q>` : ""}<small>${ago(m.created_at, true)}${m.notify ? "" : " · bez powiadomienia autora"}</small></div></div>`; }).join("")}</div>` : `<p class="muted">Pusto. Tu pojawią się usunięcia przez „Usuń jako moderator”.</p>`}</div>`;
    } else if (tab === "help") {
      const ts = T().support_tickets.slice().sort((a, b) => (a.done - b.done) || b.created_at.localeCompare(a.created_at));
      body = `${tabs}${ts.length ? ts.map(t2 => { const a = P(t2.author); return `<div class="card card-p ticket ${t2.done ? "done" : ""}"><div class="row" style="justify-content:space-between"><b>${esc(t2.topic)}</b><span class="muted small">${ago(t2.created_at, true)}</span></div>
          <p>${esc(t2.body)}</p><span class="muted small">${esc(a ? a.name + " · @" + a.pseudo : "?")}${t2.email ? " · " + esc(t2.email) : ""}</span>
          <div class="row">${t2.email ? `<a class="btn sm" href="mailto:${esc(t2.email)}?subject=${encodeURIComponent("Studnet: " + t2.topic)}">${ic("send")} Odpisz mailem</a>` : ""}<button class="btn sm ${t2.done ? "" : "primary"}" data-act="ticketDone" data-id="${esc(t2.id)}" data-v="${t2.done ? "0" : "1"}">${t2.done ? "Otwórz ponownie" : "Załatwione"}</button></div></div>`; }).join("") : `<div class="card empty"><b>Brak wiadomości</b>Tu trafiają wiadomości z „Pomoc → Skontaktuj się z nami”.</div>`}`;
    } else if (tab === "users") {
      const q = fold(U.userQ || "");
      const list = T().profiles.filter(p => !q || fold(p.name + " " + p.pseudo + " " + p.kier + " " + (p.uni || "") + " " + (uidOf(p.id) || "")).includes(q)).sort((a, b) => b.created_at.localeCompare(a.created_at));
      const role = p => p.is_admin ? `<span class="pbadge adm">Admin</span>` : hasBadge(p.id, "moderator") ? `<span class="pbadge mod">Moderator</span>` : p.banned ? `<span class="pbadge adm">Zablokowany</span>` : `<span class="muted">Student</span>`;
      body = `${tabs}<div class="top-search" style="width:100%">${ic("search")}<label class="sr" for="us-q">Szukaj użytkownika</label><input id="us-q" placeholder="Imię, @nick, kierunek, uczelnia albo UID" autocomplete="off" data-live="userq" value="${esc(U.userQ || "")}"><span class="muted small" style="white-space:nowrap">${list.length} z ${T().profiles.length}</span></div>
        <div class="card tbl-wrap"><table class="tbl"><thead><tr><th>Osoba</th><th>Kierunek</th><th>Posty</th><th>Rola</th><th></th></tr></thead><tbody>
        ${list.slice(0, 200).map(p => `<tr><td><div class="row" style="flex-wrap:nowrap;cursor:pointer" data-open="u-${esc(p.id)}">${av(p, "sm")}<div><b>${esc(p.name)}</b><br><span class="muted small">@${esc(p.pseudo)}${uidOf(p.id) ? " · UID " + esc(String(uidOf(p.id))) : ""}</span></div></div></td><td class="muted">${esc(subline(p))}</td><td>${T().posts.filter(x => x.author === p.id).length}</td><td>${role(p)}</td>
          <td>${p.id === ME ? `<span class="faint small">To Ty</span>` : `<div class="row" style="gap:6px;flex-wrap:nowrap">${adm ? `<button class="btn sm" data-act="setAdmin" data-id="${esc(p.id)}" data-v="${p.is_admin ? "0" : "1"}">${p.is_admin ? "Odbierz admina" : "Nadaj admina"}</button>` : ""}${canBan(p) ? `<button class="btn sm ${p.banned ? "" : "danger"}" data-act="setBan" data-id="${esc(p.id)}" data-v="${p.banned ? "0" : "1"}">${p.banned ? "Odblokuj" : "Zablokuj"}</button>` : ""}</div>`}</td></tr>`).join("")}</tbody></table>${list.length > 200 ? `<p class="muted small" style="padding:12px 20px">Pokazano 200 najnowszych. Zawęź wyszukiwanie.</p>` : ""}${list.length ? "" : `<div class="empty">Nikogo nie znaleziono.</div>`}</div>`;
    } else {
      body = `${tabs}<div class="card empty"><b>Funkcja wyłączona</b>Logowanie jest otwarte dla każdego konta Microsoft, więc lista testerów nie jest już potrzebna.</div>`;
    }
    const names = Object.fromEntries(TABS.map(([k, l]) => [k, l.split(" · ")[0]]));
    return { eyebrow: (adm ? "Administracja / " : "Moderacja / ") + names[tab], title: tab === "overview" ? (adm ? "Puls społeczności" : "Panel moda") : `Zadbaj o to, co idzie dalej<b class="dot">.</b>`, mtop: mBack(label), body };
  }
  // moderator nie zablokuje admina ani innego moderatora
  const canBan = p => p && p.id !== ME && !p.is_admin && (isAdmin() || (isMod() && !hasBadge(p.id, "moderator")));

  /* =================== onboarding =================== */
  // v19: wspólne pola „Kim jesteś?”, studia (miasto → uczelnia) i korepetycje – rejestracja i edycja profilu
  const ROLE_DEF = [["student", "Student", "Studiuję teraz", "cap"], ["future", "Przyszły student", "Dopiero wybieram studia", "sparkle"], ["tutor", "Korepetytor", "Daję korepetycje", "board"]];
  const SUBJECTS = ["Matematyka", "Fizyka", "Chemia", "Biologia", "Programowanie", "Angielski", "Niemiecki", "Hiszpański", "Polski", "Historia", "Geografia", "Ekonomia", "Statystyka", "Rachunkowość", "Prawo", "Anatomia", "Informatyka", "Elektrotechnika", "Mechanika", "Rysunek techniczny"];
  function rolesFieldHTML(px, roles) {
    const tile = ([k, t, d, i]) => `<button type="button" class="role ${k === "other" ? "ns " : ""}${roles.includes(k) ? "on" : ""}" data-act="obRole" data-px="${px}" data-v="${k}" aria-pressed="${roles.includes(k)}"><span class="ri">${ic(i === "board" ? "book" : i)}</span><span class="rt"><b>${t}</b><small>${d}</small></span><span class="rc">${ic("check")}</span></button>`;
    return `<div class="field"><span class="label">Kim jesteś? <em class="mk-mut">możesz wybrać dwie</em></span><div class="roles" id="${px}-roles">${ROLE_DEF.map(tile).join("")}<div class="sep">albo</div>${tile(["other", "Nie jestem studentem", "Tylko obserwuję, piszę i pomagam", "user"])}</div>
      <span class="hint" id="${px}-rh">Student i Przyszły student wykluczają się – możesz połączyć jedno z nich z Korepetytorem. „Nie jestem studentem” nie łączy się z niczym.</span></div>
      <div class="ns-info" id="${px}-ns" hidden>${ic("info")}<div><b>Konto bez studiów</b><p>Nie podajesz miasta, uczelni ani kierunku. Nie trafiasz do rocznika ani czatu kierunku.</p><ul><li>obserwujesz ludzi, piszesz posty i komentarze</li><li>szukasz pomocy i możesz pomagać innym</li><li>zmienisz to w każdej chwili w profilu</li></ul></div></div>`;
  }
  function cityUniHTML(px, city, uni) {
    const c = city || (uni && UNI_CITY[uni]) || "", list = c ? unisIn(c) : [];
    return `<div class="field"><label for="${px}-c">Miasto</label><select id="${px}-c" class="input" data-live="obcity">${c ? "" : `<option value="" selected disabled>Wybierz miasto</option>`}${CITIES.map(x => `<option ${x === c ? "selected" : ""}>${esc(x)}</option>`).join("")}<option value="${OTHER}" ${c && !CITIES.includes(c) ? "selected" : ""}>Inne miasto (wpiszę uczelnię sam/a)</option></select></div>
      <div id="${px}-uw">${pickHTML(px + "-u", `Uczelnia${c && CITIES.includes(c) ? ` <em class="mk-mut">tylko z: ${esc(c)}</em>` : ""}`, list, uni || "", "Inna uczelnia (wpiszę sam/a)", "Pełna nazwa uczelni", 80)}</div>`;
  }
  function tutorFieldsHTML(px, m) {
    const cities = (m && m.tutor_cities) || [], subs = (m && m.tutor_subjects) || [];
    return `<div class="field"><span class="label">Gdzie uczysz</span><div class="tchips" id="${px}-tc">${cities.map(x => `<span class="chip on" data-v="${esc(x)}">${esc(x)} <button type="button" data-act="tChipDel" aria-label="Usuń">×</button></span>`).join("")}</div>
        <div class="row" style="flex-wrap:nowrap"><input class="input" id="${px}-tci" list="dl-cities" maxlength="40" placeholder="Dodaj miasto, np. Poznań"><button type="button" class="btn" data-act="tChipAdd" data-t="${px}-tc" data-i="${px}-tci">Dodaj</button></div>
        <label class="check" style="margin-top:4px"><input type="checkbox" id="${px}-trem" ${m && m.tutor_remote ? "checked" : ""}><span><b>Zdalnie</b> – uczę też online (cała Polska)</span></label></div>
      <div class="field"><span class="label">Przedmioty</span><div class="tchips" id="${px}-ts">${subs.map(x => `<span class="chip on" data-v="${esc(x)}">${esc(x)} <button type="button" data-act="tChipDel" aria-label="Usuń">×</button></span>`).join("")}</div>
        <div class="row" style="flex-wrap:nowrap"><input class="input" id="${px}-tsi" list="dl-subj" maxlength="30" placeholder="Dodaj przedmiot, np. Chemia"><button type="button" class="btn" data-act="tChipAdd" data-t="${px}-ts" data-i="${px}-tsi">Dodaj</button></div></div>
      <datalist id="dl-cities">${CITIES.map(x => `<option value="${esc(x)}">`).join("")}</datalist><datalist id="dl-subj">${SUBJECTS.map(x => `<option value="${esc(x)}">`).join("")}</datalist>`;
  }
  // studia: kierunek, stopień, rok, tryb (rok i tryb tylko dla Studenta)
  function studyFieldsHTML(px, m, roc) {
    const tryb = m ? m.tryb : roc ? roc[3] : "Stacjonarne";
    return `${pickHTML(px + "-k", "Kierunek studiów", KIER, m ? m.kier : roc ? roc[1] : "", "Inny kierunek (wpiszę sam/a)", "Nazwa kierunku", 60)}
      <div class="st-grid"><div class="field"><label for="${px}-s">Stopień</label><select id="${px}-s" class="input" data-live="study" data-v="${esc(m ? m.stopien || "" : roc && roc[4] ? roc[4] : "")}"><option>${LIC}</option></select><span class="hint" id="${px}-sh"></span></div>
        <div class="field only-st"><label for="${px}-r">Rok studiów</label><select id="${px}-r" class="input" data-live="obgroups" data-v="${m ? m.rok : roc ? +roc[2] : 1}"><option value="1">1 rok</option></select></div></div>
      <div class="field only-st"><span class="label">Tryb studiów</span><div class="seg" id="${px}-t" role="group" aria-label="Tryb studiów">${TRYB.map(([v, l]) => `<button type="button" class="${(tryb === v || (tryb === "Zjazdy weekendowe" && v === "Niestacjonarne")) ? "on" : ""}" data-act="obTryb" data-px="${px}" data-v="${v}">${l}</button>`).join("")}</div><span class="hint" id="${px}-g"></span></div>
      <span class="hint only-fu">Rok studiów wybierzesz w profilu, gdy zaczniesz studia.</span>`;
  }
  // pokazuje sekcje zależnie od zaznaczonych ról
  function rolesSync(px) {
    const box = $(px + "-roles"); if (!box) return;
    const r = [...box.querySelectorAll(".role.on")].map(x => x.dataset.v), form = box.closest("form") || document;
    const st = r.includes("student"), fu = r.includes("future"), tu = r.includes("tutor"), ot = r.includes("other");
    const ns = $(px + "-ns"); if (ns) ns.hidden = !ot;
    form.querySelectorAll(".sec-study").forEach(x => x.hidden = !(st || fu));
    form.querySelectorAll(".sec-tutor").forEach(x => x.hidden = !tu);
    form.querySelectorAll(".only-st").forEach(x => x.hidden = !st);
    form.querySelectorAll(".only-fu").forEach(x => x.hidden = !fu);
    const h = form.querySelector(".sec-study .sec-h span"); if (h) h.textContent = fu ? "Gdzie chcesz studiować" : "Twoje studia";
  }
  const rolesVal = px => [...(($(px + "-roles") || document).querySelectorAll(".role.on"))].map(x => x.dataset.v);
  const chipsVal = id => [...(($(id) || document).querySelectorAll(".chip"))].map(x => x.dataset.v);
  // wspólna walidacja i odczyt pól (rejestracja i edycja)
  function readRoleFields(px) {
    const roles = rolesVal(px), st = roles.includes("student"), fu = roles.includes("future"), tu = roles.includes("tutor");
    if (!roles.length) return { err: "Wybierz, kim jesteś: Student, Przyszły student, Korepetytor albo „Nie jestem studentem”." };
    if (roles.includes("other")) return { roles: ["other"], tutor_cities: [], tutor_subjects: [], tutor_remote: false, uni: null, kier: "Nie studiuje", stopien: null, rok: 1, tryb: "Online", study_city: null };
    const out = { roles, tutor_cities: [], tutor_subjects: [], tutor_remote: false };
    if (st || fu) {
      const cSel = $(px + "-c"), city = cSel && cSel.value !== OTHER ? cSel.value : "";
      const uni = pickVal(px + "-u"), kier = pickVal(px + "-k");
      if (uni.length < 3) return { err: "Wybierz miasto i uczelnię z listy albo wpisz nazwę uczelni." };
      if (kier.length < 2) return { err: "Wybierz kierunek z listy albo wpisz jego nazwę." };
      const stopien = normStop($(px + "-s").value, kier);
      Object.assign(out, { uni, kier, stopien, study_city: city || UNI_CITY[uni] || null,
        rok: st ? Math.min(+$(px + "-r").value || 1, maxRok(stopien, kier)) : 1,
        tryb: st ? (($(px + "-t").querySelector(".on") || {}).dataset || {}).v || "Stacjonarne" : "Stacjonarne" });
    } else Object.assign(out, { uni: null, kier: "Korepetycje", stopien: null, rok: 1, tryb: "Online", study_city: null });
    if (tu) {
      out.tutor_cities = chipsVal(px + "-tc"); out.tutor_subjects = chipsVal(px + "-ts"); out.tutor_remote = !!($(px + "-trem") && $(px + "-trem").checked);
      if (!out.tutor_cities.length && !out.tutor_remote) return { err: "Korepetytor: dodaj miasto albo zaznacz „Zdalnie”." };
      if (!out.tutor_subjects.length) return { err: "Korepetytor: dodaj co najmniej jeden przedmiot." };
    }
    return out;
  }
  function onboardingHTML() {
    const sug = (DB.user.email.split("@")[0] || "").replace(/[^A-Za-z0-9._]/g, "").slice(0, 20);
    const roc = inviteRoc(), inviter = lsGet("studnet.ref");
    return `<main class="onb"><form class="onb-in" data-form="onboard">
      <div class="onb-head"><h2>Twój profil</h2><span style="color:var(--muted)">${ic("shield").replace("<svg", '<svg width="30" height="30"')}</span></div>
      <div class="steps"><i></i><i></i><i></i><span class="eyebrow">Ostatni krok</span></div>
      <div class="stack" style="gap:8px"><h1>Daj się poznać<b class="dot">.</b></h1><p class="muted" style="font-size:1.1rem">Jeszcze chwila i jesteś u siebie.</p></div>
      <div class="idcard"><span class="av lg" style="background:${gradOf(ME)}">${esc(initials(DB.user.name))}</span><div><b>${esc(DB.user.name)} ${vf()}</b><span>Imię i nazwisko z Twojego konta</span></div>${ic("lock")}</div>
      <div class="field"><label for="ob-p">Pseudonim</label><input id="ob-p" class="input" value="${esc(sug.length >= 3 ? sug : "")}" maxlength="20" autocomplete="off" data-live="pseudo"><span class="hint" id="ob-ph">3–20 znaków: litery, cyfry, kropka, podkreślnik.</span></div>
      ${roc ? `<div class="inv-roc">${ic("users")}<div><b>Zaproszenie do rocznika${inviter ? " od @" + esc(inviter) : ""}</b><span>${esc(roc[1])} · ${+roc[2]} rok · ${esc((TRYB.find(([v]) => v === roc[3]) || ["", roc[3]])[1])}${roc[0] ? " · " + esc(roc[0]) : ""}. Zostaw te dane, a od razu wylądujesz w tej samej grupie.</span></div></div>` : ""}
      ${rolesFieldHTML("ob", ["student"])}
      <div class="sec-study"><div class="sec-h"><span>Twoje studia</span></div>${cityUniHTML("ob", "", roc ? roc[0] : "")}${studyFieldsHTML("ob", null, roc)}</div>
      <div class="sec-tutor" hidden><div class="sec-h"><span>Korepetycje</span></div>${tutorFieldsHTML("ob", null)}</div>
      <label class="check"><input type="checkbox" id="ob-ok1"><span>Akceptuję <a href="#" data-act="rules">regulamin Studnetu</a>: zero hejtu, nikogo nie wrzucam bez zgody.</span></label>
      <label class="check"><input type="checkbox" id="ob-ok2"><span>Akceptuję <a href="#" data-act="privacy">politykę prywatności</a>.</span></label>
      <span class="err" id="ob-err" hidden></span>
      <button class="btn primary lg" type="submit">${ic("arrow")} Wchodzę do Studnetu</button>
      <p class="hint" style="text-align:center">Wszystko zmienisz później w profilu. Pseudonim zostaje.</p>
    </form></main>`;
  }
  function photoStepHTML() {
    const m = meP(); U.edit = { avatar: undefined, cover: undefined };
    return `<main class="onb" id="ph-root"><div class="onb-in">
      <div class="onb-head"><h2>Twój profil</h2><button class="link-btn" data-act="obSkip">Pomiń</button></div>
      <div class="steps"><i></i><i></i><i></i><i></i><span class="eyebrow">Opcjonalnie</span></div>
      <div class="stack" style="gap:8px"><h1>Pokaż się<b class="dot">.</b></h1><p class="muted" style="font-size:1.1rem">Dodaj zdjęcie profilowe i tło. Możesz to zrobić też później w profilu.</p></div>
      <div><div class="ph-cover" id="ep-cv"></div><div class="ph-av"><span id="ep-av">${av(m, "lg")}</span></div></div>
      <div class="row"><label class="btn" for="ep-avatar">${ic("image")} Zdjęcie profilowe</label><input id="ep-avatar" type="file" accept="image/jpeg,image/png,image/webp,image/gif" class="sr" data-file="avatar">
        <label class="btn" for="ep-cover">${ic("image")} Tło profilu</label><input id="ep-cover" type="file" accept="image/jpeg,image/png,image/webp,image/gif" class="sr" data-file="cover"></div>
      <div class="field"><label for="ph-ig">Instagram (opcjonalnie)</label><input id="ph-ig" class="input" maxlength="60" placeholder="twoj.nick" autocomplete="off"><span class="hint">Sam nick, bez @. Pojawi się jako link na Twoim profilu.</span></div>
      <span class="err" id="ph-err" hidden></span>
      <button class="btn primary lg" data-act="obPhotoSave">${ic("arrow")} Gotowe</button>
      <button class="btn ghost" data-act="obSkip">Pomiń na razie</button>
    </div></main>`;
  }
  // krok „Pokaż się”: przełącznik powiadomień (domyślnie włączony)
  function obSaveNotif() {
    const t = $("ob-notif"); if (!t) return; const on = t.getAttribute("aria-pressed") === "true";
    lsSet("studnet.nprefs." + ME, JSON.stringify({ replies: on, likes: on, mentions: on, follows: on, stories: on }));
  }
  // nick z Instagrama: akceptuje „nick”, „@nick” i link; false = błędny
  // TikTok: nick; LinkedIn: końcówka adresu /in/…; Spotify: user|artist|playlist|show/id. false = błędne
  function normTt(v) { const x = String(v || "").trim().replace(/^https?:\/\/(www\.|m\.)?tiktok\.com\//i, "").replace(/^@/, "").replace(/[/?#].*$/, ""); if (!x) return ""; return /^[A-Za-z0-9._]{2,24}$/.test(x) ? x : false; }
  function normLi(v) { const x = String(v || "").trim().replace(/^https?:\/\/([a-z]{2,3}\.)?(www\.)?linkedin\.com\/in\//i, "").replace(/[/?#].*$/, ""); if (!x) return ""; return /^[A-Za-z0-9\-_%]{3,100}$/.test(x) ? x : false; }
  function normSp(v) { const x = String(v || "").trim().replace(/^https?:\/\/open\.spotify\.com\/(intl-[a-z]+\/)?/i, "").replace(/[?#].*$/, "").replace(/\/$/, ""); if (!x) return ""; return /^(user|artist|playlist|show)\/[A-Za-z0-9._-]{1,64}$/.test(x) ? x : false; }
  function socialsHTML(p) {
    const items = [
      p.ig && ["ig", "Instagram", "@" + p.ig, `https://www.instagram.com/${encodeURIComponent(p.ig)}/`], // v20.6: pełny adres – bez przekierowań, na których IG potrafi wisieć
      p.tiktok && ["tiktok", "TikTok", "@" + p.tiktok, `https://www.tiktok.com/@${encodeURIComponent(p.tiktok)}`],
      p.linkedin && ["linkedin", "LinkedIn", decodeURIComponent(p.linkedin).replace(/-[a-z0-9]{6,}$/i, ""), `https://www.linkedin.com/in/${p.linkedin}`],
      p.spotify && ["spotify", "Spotify", { user: "Profil", artist: "Artysta", playlist: "Playlista", show: "Podcast" }[p.spotify.split("/")[0]] || "Spotify", `https://open.spotify.com/${p.spotify}`]
    ].filter(Boolean);
    if (!items.length) return "";
    return `<div class="socials"><span class="eyebrow">Sociale</span><div class="soc-row">${items.map(([k, l, sub, url]) => `<a class="soc ${k}" href="${esc(url)}" target="_blank" rel="noopener" referrerpolicy="origin" title="${l}">${ic(k)}<span><b>${l}</b><small>${esc(sub)}</small></span></a>`).join("")}</div></div>`;
  }
  function normIg(v) {
    const x = String(v || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/[/?#].*$/, "");
    if (!x) return "";
    return /^[A-Za-z0-9._]{1,30}$/.test(x) ? x : false;
  }
  function obUpdate() {
    const r = $("ob-r"); if (!$("ob-k") || !r) return;
    const k = pickVal("ob-k");
    const tr = (($("ob-t") || {}).querySelector && ($("ob-t").querySelector(".on") || {}).textContent) || "";
    $("ob-g").textContent = k ? `Twój rocznik: ${k} · ${r.value} rok · ${tr.toLowerCase()}. Tam jest czat i kalendarz terminów.` : "";
    const ps = $("ob-p").value.trim(), h = $("ob-ph");
    if (!ps) { h.className = "hint"; h.textContent = "3–20 znaków: litery, cyfry, kropka, podkreślnik."; return; }
    if (!PSEUDO_RE.test(ps)) { h.className = "hint bad"; h.textContent = "Tylko litery, cyfry, kropka i podkreślnik, 3–20 znaków."; return; }
    const taken = T().profiles.some(p => p.pseudo.toLowerCase() === ps.toLowerCase());
    h.className = "hint " + (taken ? "bad" : "ok"); h.textContent = taken ? `@${ps} jest już zajęty` : `✓ @${ps} jest dostępny`;
  }

  /* =================== render =================== */
  function render() {
    if (meP()) lsSet("studnet.hasProfile." + ME, "1");
    if (!meP()) { if (!$("ob-p")) { root.innerHTML = onboardingHTML(); syncStudy("ob"); rolesSync("ob"); obUpdate(); } return; }
    if (U.photoStep) { if (!$("ph-root")) root.innerHTML = photoStepHTML(); return; }
    const keep = {}; let focusId = null, sel = null;
    root.querySelectorAll("input[id],textarea[id],select[id]").forEach(el => { if (el.type === "file") return; keep[el.id] = el.type === "checkbox" ? el.checked : el.value; });
    const ae = document.activeElement;
    if (ae && ae.id && root.contains(ae)) { focusId = ae.id; try { sel = [ae.selectionStart, ae.selectionEnd]; } catch (e) {} }
    const { v, arg } = route();
    // v20: na telefonie wątek przewija całe okno, na komputerze – sam wątek
    const mob = innerWidth <= 760, th = $("thread");
    const atBottom = !th || (mob ? innerHeight + scrollY >= document.documentElement.scrollHeight - 140 : th.scrollHeight - th.scrollTop - th.clientHeight < 80);
    const tkey = v === "chat" || v === "gchat" ? v + ":" + arg : null, freshChat = !!tkey && tkey !== U.lastThread; U.lastThread = tkey;
    const pages = { home: homePage, relacje: relacjePage, post: () => postPage(arg), u: () => profilePage(arg), profile: () => profilePage(ME), notif: notifPage, search: searchPage, saved: savedPage, dm: () => dmPage(null), gchat: () => dmPage(null, arg), chat: () => dmPage(arg), help: helpPage, helpd: () => helpDetailPage(arg), groups: () => groupsPage(arg), subj: () => subjectPage(arg), events: eventsPage, settings: settingsPage, admin: adminPage };
    root.innerHTML = shell((pages[v] || homePage)());
    setTimeout(embMount, 0);
    Object.entries(keep).forEach(([id, val]) => {
      if (U.noKeep.has(id)) return;
      const el = $(id); if (!el || el.type === "file") return;
      if (el.type === "checkbox") el.checked = val; else if (el.tagName !== "SELECT") el.value = val;
    });
    U.noKeep.clear();
    if (focusId && $(focusId)) { const el = $(focusId); el.focus({ preventScroll: true }); if (sel && sel[0] != null) try { el.setSelectionRange(sel[0], sel[1]); } catch (e) {} }
    const th2 = $("thread");
    if (th2 && (atBottom || freshChat)) {
      const down = () => { const t = $("thread"); if (!t) return; t.scrollTop = t.scrollHeight; if (innerWidth <= 760) window.scrollTo(0, document.documentElement.scrollHeight); };
      down();
      // nowo otwarta rozmowa: zawsze ostatnia wiadomość, także gdy zdjęcia i filmy doładują się później
      if (freshChat) { const t0 = Date.now(), late = () => { if (Date.now() - t0 < 4000 && U.lastThread === tkey) down(); };
        th2.querySelectorAll("img").forEach(m => { if (!m.complete) m.addEventListener("load", late, { once: true }); });
        th2.querySelectorAll("video").forEach(m => m.addEventListener("loadedmetadata", late, { once: true }));
        requestAnimationFrame(late); setTimeout(late, 350); }
    }
    if (v === "chat" && U.dmDraft && $("dm-text")) { $("dm-text").value = U.dmDraft; U.dmDraft = ""; $("dm-text").focus(); }
    trackViews(); watchMore(); adObserve(); tabArrows();
    // karta przeglądarki: „(3) Studnet”
    const nUn = unreadNotif() + unreadDm(); document.title = (nUn ? `(${nUn > 99 ? "99+" : nUn}) ` : "") + "Studnet";
  }
  // doczytywanie: feed przy dojściu do końca, wątek i profil, gdy czegoś brakuje w pamięci
  let moreObs = null;
  function watchMore() {
    if (moreObs) moreObs.disconnect(); const el = $("feed-more"); if (!el || !("IntersectionObserver" in window)) return;
    moreObs = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { moreObs.disconnect(); U.feedN = (U.feedN || 25) + 25; render(); } }, { rootMargin: "600px" });
    moreObs.observe(el);
  }
  const fetched = new Set();
  function ensure(key, fn) { if (fetched.has(key)) return; fetched.add(key); fn().then(rows => { if (rows && rows.length) render(); }).catch(() => {}); }
  let viewTimer;
  function trackViews() {
    clearTimeout(viewTimer);
    viewTimer = setTimeout(async () => {
      const mine = new Set(T().views.filter(x => x.user_id === ME).map(x => x.post_id));
      const ids = [...new Set([...root.querySelectorAll("[data-pid]")].map(e => e.dataset.pid))].filter(id => !mine.has(id) && !U.viewed.has(id));
      if (!ids.length) return;
      ids.forEach(id => U.viewed.add(id));
      const rows = ids.map(id => ({ post_id: id, user_id: ME }));
      try { await DB.insMany("views", rows); rows.forEach(r => T().views.push({ ...r, created_at: new Date().toISOString() })); } catch (e) {}
    }, 800);
  }

  /* =================== modale =================== */
  function modal(html, opts = {}) {
    $("layer").innerHTML = `<div class="modal-bg" ${opts.locked ? "" : 'data-act="closeBg"'}><div class="modal ${opts.cls || ""}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;
    const f = $("layer").querySelector("[autofocus]"); if (f) f.focus();
  }
  const mHead = (title, left = "x") => `<div class="modal-h"><button class="ib" data-act="closeModal" aria-label="${left === "back" ? "Wróć" : "Zamknij"}">${ic(left)}</button><h2>${title}</h2></div>`;
  function confirmBox(title, text, okLabel, fn) {
    U.confirmFn = fn;
    modal(`<div class="modal-b" style="padding-top:24px"><h2 style="font-size:1.45rem;font-weight:800;letter-spacing:-.03em">${esc(title)}</h2><p class="muted">${esc(text)}</p>
      <div class="row" style="justify-content:flex-end;gap:10px"><button class="btn" data-act="closeModal">Anuluj</button><button class="btn danger" data-act="confirmOk">${esc(okLabel)}</button></div></div>`);
  }
  function closeModal() {
    // okno otwarte z szybkiego posta: po zamknięciu wszystko wraca do paska (tekst, zdjęcie, GIF, incognito)
    if (U.modalCtx && U.modalCtx.fromInline && !U.posting) {
      const c = comp(), t = (($("cmp-title") || {}).value || "").trim(), b = (($("cmp-text") || {}).value || "").trim(), txt = [t, b].filter(Boolean).join("\n");
      closeMention(); $("layer").innerHTML = ""; U.modalCtx = null; delete U.comp.modal;
      U.ic = { open: !!(txt || c.img), img: c.img || null, anon: !!c.anon };
      const el = document.querySelector(".icomp"); if (el) { el.outerHTML = icompHTML(); const x = $("ic-text"); if (x) { x.value = txt; x.focus(); } }
      return;
    }
    if (U.modalCtx && !U.posting) { const t = ($("cmp-title") || {}).value || "", b = ($("cmp-text") || {}).value || ""; const txt = [t.trim(), b.trim()].filter(Boolean).join("\n"); if (txt) { saveDraft(txt); toast("Zapisano jako szkic."); } }
    closeMention(); $("layer").innerHTML = ""; U.modalCtx = null; delete U.comp.modal;
  }
  // v20.6 (koncept 33b): pozycje, "-" = separator, ["__sub", "Moderacja", ikona, [pozycje]] = podmenu; na PC rozwija się przy przycisku
  // propozycja → tekst sprostowania (ze źródłem, max 300 znaków)
  const npText = x => { const src = x.source ? ` Źródło: ${x.source}` : ""; return (x.text.slice(0, 300 - src.length) + src).slice(0, 300); };
  async function npDecide(x, text) {
    try {
      await DB.upd("posts", { id: x.post_id }, { note: text });
      await DB.upd("note_proposals", { id: x.id }, { status: "accepted", decided_by: ME });
      for (const o of (T().note_proposals || []).filter(y => y.post_id === x.post_id && y.id !== x.id && y.status === "pending")) await DB.upd("note_proposals", { id: o.id }, { status: "rejected", decided_by: ME });
      DB.mark("posts", "note_proposals"); await DB.reload(); closeModal(); render(); toast("Sprostowanie dodane pod postem.");
    } catch (e) { toast(niceErr(e)); }
  }
  function menu(items, anchor) {
    const btn = ([act, label, icon, data = {}, cls = ""]) => `<button class="${cls}" data-act="${act}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${ic(icon)} ${esc(label)}</button>`;
    const clean = L => L.filter((x, i, a) => x !== "-" || (i > 0 && i < a.length - 1 && a[i - 1] !== "-"));
    const desk = anchor && innerWidth > 760 && anchor.getBoundingClientRect;
    if (!desk) {
      const flat = clean(items.flatMap(x => x[0] === "__sub" ? (x[3].length ? ["-", ["__lbl", x[1]], ...x[3]] : []) : [x]));
      modal(`<div class="menu">${flat.map(x => x === "-" ? `<div class="pop-sep"></div>` : x[0] === "__lbl" ? `<span class="pm-lbl">${esc(x[1])}</span>` : btn(x)).join("")}</div>`, { cls: "sm" });
      return;
    }
    const L = clean(items.filter(x => x[0] !== "__sub" || x[3].length));
    const html = L.map(x => x === "-" ? `<hr>` : x[0] === "__sub" ? `<div class="pm-sub"><button type="button" class="pm-subbtn" data-act="pmSub">${ic(x[2])} ${esc(x[1])}${ic("chev", "pm-chev")}</button><div class="pmenu pm2" role="menu"><span class="pm-lbl">${esc(x[1])}</span>${x[3].map(y => y === "-" ? "<hr>" : btn(y)).join("")}</div></div>` : btn(x)).join("");
    $("layer").innerHTML = `<div class="pm-bg" data-act="closeBg"></div><div class="pmenu" role="menu" id="pmenu">${html}</div>`;
    const m = $("pmenu"), r = anchor.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
    const left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)), below = r.bottom + 6 + h < innerHeight - 8;
    m.style.left = left + "px"; m.style.top = (below ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + "px";
    m.querySelectorAll(".pm2").forEach(s2 => { if (left + w + s2.offsetWidth + 12 > innerWidth) s2.classList.add("left"); });
    const f = m.querySelector("button"); if (f) f.focus({ preventScroll: true });
  }
  function addSheet() {
    modal(`<div class="modal-b" style="padding-top:20px"><div class="sheet-h"><div><span class="eyebrow">Twoje miejsce na kampusie</span><h2>Co dziś dodajesz?</h2><p>Mała rzecz może komuś zrobić dzień.</p></div><button class="xbtn" data-act="closeModal" aria-label="Zamknij">${ic("x")}</button></div>
      <button class="opt-card" data-act="compose"><span class="oi">${ic("pen")}</span><div><b>Dodaj post</b><span>Zapytaj, podziel się, daj znać.</span></div>${ic("chev")}</button>
      <button class="opt-card purple" data-act="newHelp"><span class="oi">${ic("hand")}</span><div><b>Poproś o pomoc</b><span>Razem łatwiej ogarnąć studia.</span></div>${ic("chev")}</button>
      <button class="opt-card red" data-act="newStory"><span class="oi">${ic("sparkle")}</span><div><b>Wyślij relację</b><span>Kampus Twoimi oczami. Na 24 h.</span></div>${ic("chev")}</button>
      ${isAdmin() ? `<button class="opt-card" data-act="adminPost"><span class="oi">${ic("mega")}</span><div><b>Post do wszystkich</b><span>Jako Studnet albo z Twojego konta.</span></div>${ic("chev")}</button>` : ""}
      <p class="sheet-foot">${ic("shield")} W gronie zweryfikowanych studentów.</p></div>`);
  }

  /* kompozytor */
  const comp = () => (U.comp.modal = U.comp.modal || { type: "Post", img: null, poll: null, anon: false, asTeam: true, policy: lsGet("studnet.policy") || "all" });
  function composeModal(ctx = {}) {
    U.modalCtx = ctx; delete U.comp.modal; const c = comp();
    if (ctx.type) c.type = ctx.type;
    if (ctx.parent) c.type = "Post";
    modal(composeInner(), { cls: "full" });
    const f = $("cmp-title") || $("cmp-text"); if (f) f.focus();
  }
  function composeInner() {
    const ctx = U.modalCtx || {}, c = comp(), m = meP();
    const p = ctx.parent ? POST(ctx.parent) : null, pa = p ? (authorOf(p)) : null;
    const titled = c.type !== "Post";
    const typeLabel = { Post: "post", Pytanie: "pytanie", "Ogłoszenie": "ogłoszenie", "Wydarzenie": "wydarzenie" }[c.type];
    const isEv = c.type === "Wydarzenie";
    const asTeam = !!ctx.official && c.asTeam;
    return `${mHead(ctx.official ? "Post do wszystkich" : ctx.parent ? "Odpowiedź" : ctx.quote ? ((POST(ctx.quote) || {}).parent_id ? "Cytuj komentarz" : "Cytuj post") : "Nowy post", "back")}
      <form class="modal-b" data-form="post" id="cmp-form" style="flex:1">
        <div class="cmp-author">${c.anon ? av(null, "lg") : asTeam ? av(teamP(), "lg") : av(m, "lg")}<div><b>${c.anon ? "Anonimowy student" : asTeam ? "Studnet " + vf() : esc(m.name) + " " + vf(m)}</b><span>${c.anon ? "Incognito: admini widzą autora" : asTeam ? "Oficjalne konto" : `${esc(subline(m))}`}</span></div>
          ${ctx.official ? "" : `<button type="button" class="anon-pill ${c.anon ? "on" : ""}" data-act="toggleAnon" aria-pressed="${c.anon}" title="Inni nie zobaczą Twojego imienia">${ic("mask")} Incognito</button>`}</div>
        ${ctx.official ? `<div class="offi"><span class="label">Publikuj jako</span><div class="seg">${[["team", "Studnet"], ["me", "@" + m.pseudo]].map(([v, l]) => `<button type="button" class="${(v === "team") === !!c.asTeam ? "on" : ""}" data-act="cmpAs" data-v="${v}">${esc(l)}</button>`).join("")}</div><p>Post z panelu admina trafia do wszystkich studentów, nie tylko do obserwujących.</p></div>` : ""}
        ${p ? `<div class="reply-ctx">Odpowiadasz <b>@${esc(pa ? pa.pseudo : "incognito")}</b>: ${esc((p.text || "").slice(0, 120))}</div>` : `
        <div class="field"><span class="label">Co chcesz opublikować?</span><div class="seg" role="group">${[["Post", "file"], ["Pytanie", "help"], ["Ogłoszenie", "mega"], ["Wydarzenie", "cal"]].map(([t, i]) => `<button type="button" class="${c.type === t ? "on" : ""}" data-act="cmpType" data-v="${t}">${ic(i)} ${t}</button>`).join("")}</div></div>`}
        ${titled ? `<label class="sr" for="cmp-title">Tytuł</label><textarea id="cmp-title" class="cmp-title" rows="2" maxlength="140" placeholder="${c.type === "Pytanie" ? "Zajęcia w sobotę są stacjonarnie czy online?" : isEv ? "Nazwa wydarzenia, np. Integracja pierwszego roku" : "Mała zmiana, ważna sprawa"}" data-count="1"></textarea>` : ""}
        ${c.type === "Pytanie" && !p ? `<div id="similar" class="similar" aria-live="polite"></div>` : ""}
        ${isEv ? `<div class="ev-fields"><div class="field"><label for="cmp-when">Kiedy</label><input id="cmp-when" class="input" type="datetime-local"></div><div class="field"><label for="cmp-where">Gdzie</label><input id="cmp-where" class="input" maxlength="80" placeholder="Np. Klub Pod Minogą, sala 214"></div></div>` : ""}
        <label class="sr" for="cmp-text">Treść</label><textarea id="cmp-text" class="cmp-text" data-mention="1" rows="4" placeholder="${titled ? "Dodaj szczegóły…" : p ? "Napisz odpowiedź…" : ctx.quote ? "Dodaj coś od siebie: komentarz, zdjęcie albo GIF…" : "Co słychać na kampusie?"}" data-count="1"></textarea>
        <div class="cmp-count" id="cmp-count">0 / ${MAX}</div>
        ${c.img ? `<div class="preview">${isVid(c.img) ? mediaHTML(c.img) : `<img src="${c.img}" alt="Podgląd zdjęcia">`}<button type="button" class="x" data-act="rmImg" data-k="modal" aria-label="Usuń zdjęcie">${ic("x")}</button><span class="pc">${ic("image")} ${isVid(c.img) ? "Wideo" : MT.get(c.img) === "image/gif" ? "GIF" : "1 zdjęcie"}</span></div>` : ""}
        ${ctx.quote ? quoteHTML(POST(ctx.quote)) : ""}
        ${c.poll ? `<div class="poll-edit">${c.poll.options.map((o, i) => `<input class="input" id="modal-opt${i}" maxlength="25" placeholder="Opcja ${i + 1}${i > 1 ? " (opcjonalnie)" : ""}">`).join("")}
          <div class="row">${c.poll.options.length < 4 ? `<button type="button" class="btn sm" data-act="addOpt">${ic("plus")} Opcja</button>` : ""}<label class="sr" for="modal-days">Czas trwania</label><select id="modal-days" class="input" style="width:auto;padding:9px 40px 9px 14px"><option value="1">1 dzień</option><option value="3">3 dni</option><option value="7">7 dni</option></select><label class="check" style="align-items:center"><input type="checkbox" id="modal-multi"> Wiele odpowiedzi</label></div></div>` : ""}
        <div class="cmp-tools"><label class="add-photo" for="modal-file">${ic("image")} Zdjęcie, GIF, wideo <small>${c.img ? 1 : 0}/1</small></label><input id="modal-file" type="file" accept="image/*,video/mp4,video/webm,video/quicktime" class="sr" data-file="post" data-k="modal">
          <span class="spacer"></span>
          ${ctx.quote || isEv ? "" : `<button type="button" class="ib ${c.poll ? "on" : ""}" data-act="togglePoll" title="Ankieta" aria-label="Ankieta" aria-pressed="${!!c.poll}">${ic("poll")}</button>`}
          ${c.img ? `<button type="button" class="nsfw-tog ${c.nsfw ? "on" : ""}" data-act="cmpNsfw" aria-pressed="${!!c.nsfw}" title="Rozmyj dla innych: treść 18+">18+</button>` : ""}
          <button type="button" class="ib" data-act="drafts" title="Szkice" aria-label="Szkice">${ic("file")}</button></div>
        ${c.img && c.nsfw ? `<div class="anon-on nsfw-on">${ic("eye")} Oznaczone jako 18+: inni zobaczą rozmycie i pytanie, czy chcą wyświetlić.</div>` : ""}
        ${c.anon ? `<div class="anon-on">${ic("mask")} Incognito: inni zobaczą „Anonimowy student”. Admini widzą autora.</div>` : ""}
        ${p ? "" : (() => { const pol = POLICY[c.policy] && (c.policy !== "none" || ctx.official) ? c.policy : "all";
          return `<div class="vis-card">${ic(pol === "none" ? "lock" : "users")}<div><b>${POLICY[pol][0]}</b><span>${POLICY[pol][1]}</span></div>${ic("chevd", "chev")}<label class="sr" for="cmp-pol">Kto może odpowiadać</label><select id="cmp-pol" data-field="policy">${Object.entries(POLICY).filter(([k]) => k !== "none" || ctx.official).map(([k, [l]]) => `<option value="${k}" ${pol === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>`; })()}
        ${c.type === "Pytanie" ? `<p class="tip">${ic("sparkle")} Konkretne pytanie to szybsza odpowiedź. Dodaj przedmiot albo nazwę zajęć.</p>` : ""}
      </form>
      ${c.sched && !p ? `<div class="sched-row">${ic("clock")}<label for="cmp-sched">Opublikuj</label><input id="cmp-sched" class="input" type="datetime-local" value="${esc(c.schedVal || "")}"><button type="button" class="ib" data-act="schedOff" aria-label="Anuluj planowanie">${ic("x")}</button></div>` : ""}
      <div class="modal-f"><div class="mf-row"><button class="btn primary lg" type="submit" form="cmp-form">${ic(c.sched && !p ? "clock" : "arrow")} ${p ? "Opublikuj odpowiedź" : c.sched ? "Zaplanuj " + typeLabel : "Opublikuj " + typeLabel}</button>${p || c.sched ? "" : `<button type="button" class="btn lg sched-btn" data-act="schedOn">${ic("clock")} Zaplanuj</button>`}</div><span class="muted small">Publikujesz jako ${c.anon ? "Anonimowy student" : asTeam ? "Studnet" : esc(m.name)}${ctx.official ? " · do wszystkich" : ""}</span></div>`;
  }
  // „Ktoś już o to pytał”: podobne pytania (najpierw rozwiązane) podczas pisania tytułu
  const SIM_STOP = new Set("czy jest jak gdzie kiedy ktos ktoś może mozna można jaki jaka jakie ten tego tej dla przez albo oraz jutro dzisiaj zajęcia zajecia".split(" "));
  // rdzeń słowa (polska odmiana): sala/salę → „sal”, kolokwium/kolokwia → „kolokw”; liczby (np. sala 214) też się liczą
  const stem = w => /^\d+$/.test(w) ? w : w.length <= 4 ? w.slice(0, 3) : w.slice(0, Math.max(4, w.length - 2));
  const simWords = t => [...new Set(fold(t).split(/[^a-z0-9]+/).filter(w => (w.length >= 4 || /^\d{2,}$/.test(w)) && !SIM_STOP.has(w)).map(stem))];
  function updateSimilar() {
    const box = $("similar"), t = $("cmp-title"); if (!box || !t) return;
    const ws = simWords(t.value); if (ws.length < 1 || t.value.trim().length < 8) { box.innerHTML = ""; return; }
    const res = T().posts.filter(p => p.tag === "Pytanie" && !p.parent_id && !hidden(p)).map(p => {
      const pw = [...new Set(simWords(p.text))]; const hit = ws.filter(w => pw.some(x => x === w || (w.length >= 4 && x.length >= 4 && (x.startsWith(w) || w.startsWith(x))))).length;
      return { p, hit };
    }).filter(x => x.hit >= Math.min(2, ws.length)).sort((a, b) => (b.hit - a.hit) || (!!b.p.best_reply - !!a.p.best_reply)).slice(0, 3);
    box.innerHTML = res.length ? `<span class="sim-cap">${ic("sparkle")} Ktoś już o to pytał</span>${res.map(({ p }) => `<button type="button" class="sim" data-act="simOpen" data-id="${esc(p.id)}"><b>${esc(splitTitle(p.text)[0])}</b><span>${p.best_reply ? `<em>${ic("check")} Rozwiązane</em> · ` : ""}${replies(p.id).length} ${plural(replies(p.id).length, "odpowiedź", "odpowiedzi", "odpowiedzi")} · ${ago(p.created_at)}</span></button>`).join("")}` : "";
  }
  function rerenderCompose() {
    const keep = {}; $("layer").querySelectorAll("input[id],textarea[id],select[id]").forEach(el => { if (el.type !== "file") keep[el.id] = el.type === "checkbox" ? el.checked : el.value; });
    const modalEl = $("layer").querySelector(".modal"); if (!modalEl) return;
    modalEl.innerHTML = `<div class="grab"></div>` + composeInner();
    Object.entries(keep).forEach(([id, v]) => { const el = $(id); if (el && id !== "cmp-pol") { if (el.type === "checkbox") el.checked = v; else el.value = v; } });
    if (!$("cmp-title") && keep["cmp-title"] && $("cmp-text")) $("cmp-text").value = [keep["cmp-title"], keep["cmp-text"]].filter(Boolean).join("\n");
    updCount();
  }
  function updCount() {
    const c = $("cmp-count"); if (!c) return;
    const t = (($("cmp-title") || {}).value || "").trim(), b = (($("cmp-text") || {}).value || "").trim();
    const len = [t, b].filter(Boolean).join("\n").length;
    c.textContent = `${len} / ${MAX}`; c.classList.toggle("over", len > MAX);
  }

  /* szkice */
  const draftsKey = () => "studnet.drafts." + ME;
  const drafts = () => lsJson(draftsKey(), []);
  function saveDraft(text) { const d = drafts(); d.unshift({ id: Date.now().toString(36), text: text.slice(0, MAX), ts: new Date().toISOString() }); lsSet(draftsKey(), JSON.stringify(d.slice(0, 20))); }

  function editProfileModal() {
    const p = meP(); U.edit = { avatar: undefined, cover: undefined };
    modal(`${mHead("Edytuj profil")}<form class="modal-b" data-form="profile" id="pf-form">
      <div class="field"><span class="label">Zdjęcie w tle</span><div class="cover-prev" id="ep-cv">${safeImg(p.cover) ? `<img src="${safeImg(p.cover)}" alt="">` : ""}</div>
        <div class="row"><label class="btn sm" for="ep-cover">${ic("image")} Zmień tło</label><input id="ep-cover" type="file" accept="image/*" class="sr" data-file="cover"><button type="button" class="btn sm ghost" data-act="clearImg" data-v="cover">Usuń tło</button></div></div>
      <div class="row" style="gap:16px"><span id="ep-av">${av(p, "lg")}</span><label class="btn sm" for="ep-avatar">${ic("image")} Zmień zdjęcie</label><input id="ep-avatar" type="file" accept="image/*" class="sr" data-file="avatar"><button type="button" class="btn sm ghost" data-act="clearImg" data-v="avatar">Usuń</button></div>
      <div class="idcard"><span class="av" style="background:${gradOf(p.id)}">${esc(initials(p.name))}</span><div><b>${esc(p.name)} ${vf(p)}</b><span>Z Twojego konta, nie da się zmienić</span></div>${ic("lock")}</div>
      <div class="field"><label for="pf-p">Pseudonim</label><input id="pf-p" class="input" value="${esc(p.pseudo)}" maxlength="20" autocomplete="off"><span class="hint">Można zmieniać raz na 30 dni.</span></div>
      <div class="field"><label for="pf-ig">Instagram</label><input id="pf-ig" class="input" value="${esc(p.ig || "")}" maxlength="60" placeholder="twoj.nick" autocomplete="off"><span class="hint">Sam nick, bez @. Zostaw puste, żeby usunąć.</span></div>
      <div class="field"><label for="pf-tt">TikTok</label><input id="pf-tt" class="input" value="${esc(p.tiktok || "")}" maxlength="80" placeholder="twoj.nick albo link" autocomplete="off"></div>
      <div class="field"><label for="pf-li">LinkedIn</label><input id="pf-li" class="input" value="${esc(p.linkedin ? "linkedin.com/in/" + decodeURIComponent(p.linkedin) : "")}" maxlength="160" placeholder="linkedin.com/in/jan-kowalski" autocomplete="off"></div>
      <div class="field"><label for="pf-sp">Spotify</label><input id="pf-sp" class="input" value="${esc(p.spotify ? "open.spotify.com/" + p.spotify : "")}" maxlength="160" placeholder="Link do profilu, artysty albo playlisty" autocomplete="off"><span class="hint">Wklej link skopiowany ze Spotify.</span></div>
      <div class="field"><label for="pf-b">Bio</label><textarea id="pf-b" class="input" maxlength="160" placeholder="Kod, kawa i projekty na ostatnią chwilę…">${esc(p.bio || "")}</textarea></div>
      ${rolesFieldHTML("pf", rolesOf(p))}
      <div class="sec-study"><div class="sec-h"><span>Twoje studia</span></div>${cityUniHTML("pf", p.study_city || "", p.uni || "")}${studyFieldsHTML("pf", p, null)}</div>
      <div class="sec-tutor"><div class="sec-h"><span>Korepetycje</span></div>${tutorFieldsHTML("pf", p)}${p.tutor_verified ? `<span class="hint">Zmiana przedmiotów wymaga ponownej weryfikacji przez Studnet.</span>` : ""}</div>
      <span class="err" id="pf-err" hidden></span></form>
      <div class="modal-f"><button class="btn primary lg" type="submit" form="pf-form">Zapisz</button></div>`, { cls: "full" });
    syncStudy("pf"); rolesSync("pf");
  }
  function newHelpModal() {
    modal(`${mHead("Poproś o pomoc")}<form class="modal-b" data-form="help" id="help-form">
      <div class="stack" style="gap:6px"><span class="eyebrow blue">Szukam pomocy</span><h2 style="font-size:2rem;font-weight:800;letter-spacing:-.045em">Razem łatwiej zaliczyć<b class="dot">.</b></h2></div>
      <div class="field"><span class="label">Kategoria</span><div class="chips" id="hc">${CATS.slice(1).map(([id, l], i) => `<button type="button" class="chip ${i === 0 ? "on" : ""}" data-act="hcat" data-v="${id}">${l}</button>`).join("")}</div></div>
      <div class="field"><label for="ht">Czego potrzebujesz?</label><input id="ht" class="input" maxlength="80" placeholder="Szukam notatek z wykładu 3" autofocus></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><div class="field"><label for="hs">Przedmiot</label><input id="hs" class="input" maxlength="60" placeholder="Bazy danych"></div><div class="field"><label for="hdl">Na kiedy</label><input id="hdl" class="input" maxlength="60" placeholder="Przed piątkiem"></div></div>
      <div class="field"><label for="hd">Szczegóły</label><textarea id="hd" class="input" maxlength="400" placeholder="Czego dokładnie brakuje i co oferujesz w zamian"></textarea></div></form>
      <div class="modal-f"><button class="btn primary lg" type="submit" form="help-form">${ic("arrow")} Dodaj prośbę</button><span class="muted small">Prośba będzie widoczna dla studentów z Twojego kampusu.</span></div>`, { cls: "full" });
  }
  /* =================== edytor relacji (jak na Instagramie) =================== */
  // warstwy: {t:"text"|"men"|"tag", s, id, f, c, b, a, x, y, z, r} – x/y środek jako ułamek kadru 9:16, z = rozmiar czcionki jako ułamek szerokości kadru
  const SE_FONTS = [["klasyk", "Klasyczny"], ["mod", "Nowoczesny"], ["typ", "Maszyna"], ["ser", "Elegancki"], ["neon", "Neon"]];
  const SE_COLORS = ["#ffffff", "#0e1424", "#2f6bff", "#ff4d5a", "#ffd23f", "#3ad18f", "#b69cff", "#ff8fc7", "#ff9f1c"];
  const SE_MAX = 12;
  const seRid = () => "o" + Math.random().toString(36).slice(2, 9);
  const seLight = c => { const h = (c || "#fff").replace("#", ""); const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };
  // jedna warstwa jako HTML – ta sama funkcja w edytorze i w odtwarzaczu (wygląda identycznie)
  // dane z bazy – wszystko przepuszczamy przez białe listy i liczby, zanim trafi do HTML/CSS
  function ovClean(o) {
    const n = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
    return { id: o.id, t: ["text", "men", "tag"].includes(o.t) ? o.t : "text", s: String(o.s ?? "").slice(0, 200), uid: typeof o.uid === "string" ? o.uid : "",
      f: SE_FONTS.some(([k]) => k === o.f) ? o.f : "klasyk", c: /^#[0-9a-f]{6}$/i.test(o.c || "") ? o.c : "#ffffff", b: [0, 1, 2].includes(+o.b) ? +o.b : 0, a: ["c", "l", "r"].includes(o.a) ? o.a : "c",
      x: n(o.x, -.1, 1.1, .5), y: n(o.y, -.1, 1.1, .5), z: n(o.z, .02, .35, .08), r: Math.round(n(o.r, -360, 360, 0)) };
  }
  function ovItemHTML(o0, edit) {
    const o = ovClean(o0);
    const st = `left:${(o.x * 100).toFixed(2)}%;top:${(o.y * 100).toFixed(2)}%;font-size:${(o.z * 100).toFixed(2)}cqw;transform:translate(-50%,-50%) rotate(${o.r}deg)`;
    const da = edit ? `data-oid="${esc(o.id)}"` : "";
    if (o.t === "men") { const p = P(o.uid); const nick = p ? p.pseudo : (o.s || "?"); return edit ? `<div class="ovi ov-men" ${da} style="${st}">@${esc(nick)}</div>` : `<button class="ovi ov-men" data-act="svUser" data-id="${esc(o.uid)}" style="${st}">@${esc(nick)}</button>`; }
    if (o.t === "tag") return `<div class="ovi ov-tag" ${da} style="${st}">#${esc(o.s)}</div>`;
    const c = o.c || "#ffffff", bgm = o.b || 0;
    const col = bgm === 1 ? (seLight(c) ? "#0e1424" : "#ffffff") : c, bgc = bgm === 1 ? c : bgm === 2 ? "rgba(0,0,0,.55)" : "transparent";
    return `<div class="ovi ov-text f-${esc(o.f || "klasyk")} b${bgm} a-${esc(o.a || "c")}" ${da} style="${st};color:${col};--ovb:${bgc}"><span>${esc(o.s).replace(/\n/g, "<br>")}</span></div>`;
  }
  const ovLayerHTML = s => (Array.isArray(s.overlays) ? s.overlays : []).filter(o => o && typeof o === "object" && o.t && o.t !== "media").map(o => ovItemHTML(o, false)).join("");
  // kadrowanie zdjęcia/filmu: przesunięcie (ułamek kadru), skala, obrót; „mute” = autor wyłączył dźwięk filmu
  const ovMediaOf = s => { const m = (Array.isArray(s.overlays) ? s.overlays : []).find(o => o && o.t === "media") || {}; const n = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
    return { x: n(m.x, -1, 1, 0), y: n(m.y, -1, 1, 0), z: n(m.z, .3, 5, 1), r: Math.round(n(m.r, -360, 360, 0)), mute: m.mute === true }; };
  const ovMT = m => `transform:translate(${(m.x * 100).toFixed(2)}%,${(m.y * 100).toFixed(2)}%) scale(${m.z.toFixed(3)}) rotate(${m.r}deg)`;
  const isOvStory = s => Array.isArray(s.overlays) && (s.overlays.length > 0 || s.bg != null);

  function newStoryModal(official) {
    const off = !!official && isAdmin(); $("layer").innerHTML = "";
    U.se = { media: null, mt: { x: 0, y: 0, z: 1, r: 0 }, mute: false, bg: Math.floor(Math.random() * STORY_BG.length), items: [], edit: null, nsfw: false, nsfwTouched: false, ok: false, off, as: "team", sheet: null, tq: "" };
    let el = $("se"); if (!el) { el = document.createElement("div"); el.id = "se"; document.body.appendChild(el); }
    el.className = "se"; el.hidden = false; document.body.style.overflow = "hidden";
    el.innerHTML = `<div class="se-wrap"><div class="se-box ov-box" id="se-box"><div class="se-media" id="se-media"></div><div class="se-items" id="se-items"></div>
        <div class="se-hint" id="se-hint">${ic("pen")}<b>Dotknij, żeby pisać</b><span>albo dodaj zdjęcie lub film</span></div>
        <div class="se-trash" id="se-trash" hidden>${ic("trash")}</div></div>
      <div class="se-top" id="se-top"></div><div class="se-bot" id="se-bot"></div><div class="se-sheet" id="se-sheet" hidden></div><div class="se-edit" id="se-edit" hidden></div></div>`;
    seMedia(); seDraw(); seBind();
  }
  function seClose(force) {
    const S = U.se; if (!S) return;
    if (!force && (S.media || S.items.length)) { confirmBox("Odrzucić relację?", "Twoje zmiany przepadną.", "Odrzuć", () => { $("layer").innerHTML = ""; seClose(true); }); return; }
    const el = $("se"); if (el) { el.hidden = true; el.innerHTML = ""; } U.se = null; document.body.style.overflow = "";
  }
  function seMedia() {
    const S = U.se, box = $("se-box"), m = $("se-media"); if (!S || !m) return;
    box.style.background = S.media ? "#000" : STORY_BG[S.bg % STORY_BG.length];
    m.innerHTML = S.media ? (isVid(S.media) ? `<div class="ov-mw" id="se-mw" style="${ovMT(S.mt)}"><video src="${S.media}" autoplay loop muted playsinline></video></div>` : `<img class="ov-blur" src="${S.media}" alt=""><div class="ov-mw" id="se-mw" style="${ovMT(S.mt)}"><img src="${S.media}" alt=""></div>`) : "";
    const v = m.querySelector("video"); if (v) { v.muted = !S.listen; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); }
  }
  function seDraw() {
    const S = U.se; if (!S) return;
    $("se-items").innerHTML = S.items.map(o => o.id === S.edit ? "" : ovItemHTML(o, true)).join("");
    $("se-hint").hidden = !!(S.media || S.items.length || S.edit);
    const nm = S.items.filter(o => o.t === "men").length, hasTag = S.items.some(o => o.t === "tag");
    $("se-top").innerHTML = `<button class="se-b" data-act="seX" aria-label="Zamknij">${ic("x")}</button><span class="spacer"></span>
      <button class="se-b" data-act="seText" aria-label="Dodaj tekst" title="Tekst"><span class="se-aa">Aa</span></button>
      <button class="se-b" data-act="seSheet" data-v="men" aria-label="Oznacz osobę" title="Oznacz osobę">${ic("at")}${nm ? `<i>${nm}</i>` : ""}</button>
      <button class="se-b ${hasTag ? "on" : ""}" data-act="seSheet" data-v="tag" aria-label="Hashtag" title="Hashtag"><span class="se-aa">#</span></button>
      ${S.media ? "" : `<button class="se-b" data-act="seBg" aria-label="Zmień tło" title="Tło"><span class="se-dot" style="background:${STORY_BG[(S.bg + 1) % STORY_BG.length]}"></span></button>`}
      <label class="se-b" for="stf" aria-label="${S.media ? "Zmień zdjęcie albo film" : "Dodaj zdjęcie albo film"}" title="Zdjęcie albo film">${ic("image")}</label><input id="stf" type="file" accept="image/*,video/mp4,video/webm,video/quicktime" class="sr" data-file="story">
      ${S.media && isVid(S.media) ? `<button class="se-b ${S.mute ? "on" : ""}" data-act="seMute" aria-label="${S.mute ? "Film bez dźwięku – włącz dźwięk" : "Wyłącz dźwięk filmu w relacji"}" title="${S.mute ? "Relacja bez dźwięku" : "Relacja z dźwiękiem"}">${ic(S.mute ? "volx" : "vol")}</button>` : ""}
      ${S.media ? `<button class="se-b" data-act="seRmMedia" aria-label="Usuń zdjęcie albo film" title="Usuń media">${ic("trash")}</button>` : ""}`;
    const m = meP();
    $("se-bot").innerHTML = `${S.off ? `<div class="se-seg">${[["team", "Studnet"], ["me", "@" + m.pseudo]].map(([v, l]) => `<button class="${S.as === v ? "on" : ""}" data-act="seAs" data-v="${v}">${esc(l)}</button>`).join("")}</div>` : ""}
      ${S.media ? `<div class="se-opts"><button class="se-chip ${S.ok ? "on" : ""}" data-act="seOk">${ic(S.ok ? "check" : "user")} Osoby na ${isVid(S.media) ? "filmie" : "zdjęciu"} zgodziły się</button><button class="se-chip ${S.nsfw ? "on warn" : ""}" data-act="seNsfw">18+</button></div>` : ""}
      <div class="se-pub"><span class="se-who">${S.off && S.as === "team" ? av(teamP(), "xs") : av(m, "xs")}<b>${S.off ? "Do wszystkich" : "Twoja relacja"}</b><small>znika po 24 h</small></span><button class="btn primary" data-act="sePublish">Opublikuj ${ic("arrow")}</button></div>`;
  }
  // tryb pisania: duże pole na środku, nad nim czcionka/kolor/tło/wyrównanie, z boku rozmiar
  function seEditOpen(id) {
    const S = U.se; S.edit = id; const o = S.items.find(x => x.id === id); if (!o) return;
    const e = $("se-edit"); e.hidden = false; e.parentNode.classList.add("editing");
    e.innerHTML = `<div class="se-etop"><button class="se-b" data-act="seAlign" aria-label="Wyrównanie" title="Wyrównanie"><span class="se-al a-${o.a}">${ic("menu")}</span></button>
        <button class="se-b" data-act="seBgMode" aria-label="Tło pod tekstem" title="Tło pod tekstem"><span class="se-aa boxed b${o.b}">A</span></button>
        <span class="spacer"></span><button class="btn sm primary" data-act="seDone">Gotowe</button></div>
      <input type="range" class="se-size" id="se-size" min="0.04" max="0.2" step="0.002" value="${o.z}" aria-label="Rozmiar tekstu">
      <div class="se-ebox ov-box"><div class="se-tx-wrap ov-text f-${o.f} b${o.b} a-${o.a}" id="se-txw" style="font-size:${(o.z * 100).toFixed(2)}cqw;--ovb:${o.b === 1 ? o.c : o.b === 2 ? "rgba(0,0,0,.55)" : "transparent"};color:${o.b === 1 ? (seLight(o.c) ? "#0e1424" : "#fff") : o.c}"><textarea id="se-tx" rows="1" maxlength="160" placeholder="Pisz…" aria-label="Tekst relacji">${esc(o.s)}</textarea></div></div>
      <div class="se-ebot"><div class="se-fonts">${SE_FONTS.map(([k, l]) => `<button class="f-${k} ${o.f === k ? "on" : ""}" data-act="seFont" data-v="${k}">${l}</button>`).join("")}</div>
        <div class="se-cols">${SE_COLORS.map(c => `<button class="${o.c === c ? "on" : ""}" style="background:${c}" data-act="seColor" data-v="${c}" aria-label="Kolor ${c}"></button>`).join("")}</div></div>`;
    seDraw();
    const t = $("se-tx"); seFit(); t.focus(); t.setSelectionRange(t.value.length, t.value.length);
    t.addEventListener("input", () => { o.s = t.value; seFit(); });
    $("se-size").addEventListener("input", ev => { o.z = +ev.target.value; $("se-txw").style.fontSize = (o.z * 100).toFixed(2) + "cqw"; seFit(); });
  }
  function seFit() { const t = $("se-tx"); if (!t) return; t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }
  function seEditRefresh() { const S = U.se, id = S.edit; if (!id) return; const o = S.items.find(x => x.id === id); if (o) o.s = ($("se-tx") || {}).value ?? o.s; seEditOpen(id); }
  function seEditDone() {
    const S = U.se; if (!S || !S.edit) return; const o = S.items.find(x => x.id === S.edit); const t = $("se-tx");
    if (o && t) o.s = t.value.replace(/\s+$/, "");
    if (o && !o.s.trim()) S.items = S.items.filter(x => x !== o);
    S.edit = null; const e = $("se-edit"); e.hidden = true; e.innerHTML = ""; e.parentNode.classList.remove("editing"); seDraw();
  }
  function seAddText(x, y) {
    const S = U.se; if (S.items.length >= SE_MAX) { toast(`Najwyżej ${SE_MAX} elementów na relacji.`); return; }
    const last = [...S.items].reverse().find(o => o.t === "text");
    const o = { id: seRid(), t: "text", s: "", f: last ? last.f : "klasyk", c: last ? last.c : "#ffffff", b: last ? last.b : 0, a: "c", x: x ?? .5, y: y ?? .42, z: .085, r: 0 };
    S.items.push(o); seEditOpen(o.id);
  }
  function seSheetDraw() {
    const S = U.se, sh = $("se-sheet"); if (!S.sheet) { sh.hidden = true; sh.innerHTML = ""; return; }
    sh.hidden = false;
    if (S.sheet === "tag") {
      const cur = (S.items.find(o => o.t === "tag") || {}).s || "";
      sh.innerHTML = `<div class="se-sh-h"><b>Hashtag</b><button class="se-b sm" data-act="seSheetX" aria-label="Zamknij">${ic("x")}</button></div>
        <form class="se-sh-f" data-form="seTag"><span class="se-hash">#</span><input id="se-tagq" class="input" maxlength="30" placeholder="życiestudenta" value="${esc(cur)}" autocomplete="off"><button class="btn primary sm" type="submit">Dodaj</button></form>
        ${cur ? `<button class="link-btn" data-act="seTagRm">${ic("trash")} Usuń hashtag</button>` : ""}`;
      setTimeout(() => { const i = $("se-tagq"); if (i) i.focus(); }, 30); return;
    }
    const ids = S.items.filter(o => o.t === "men").map(o => o.uid), fq = fold(S.tq.trim().replace(/^@+/, "")), fol = following(ME), bl = blockedIds(), selfOk = S.off && S.as === "team";
    const list = T().profiles.filter(x => (x.id !== ME || selfOk) && !bl.has(x.id) && !ids.includes(x.id) && !isOff(x) && (fq ? fold(x.name + " " + x.pseudo).includes(fq) : fol.has(x.id)))
      .sort((a, b) => (fol.has(b.id) - fol.has(a.id)) || a.name.localeCompare(b.name, "pl")).slice(0, 8);
    sh.innerHTML = `<div class="se-sh-h"><b>Oznacz osobę</b><button class="se-b sm" data-act="seSheetX" aria-label="Zamknij">${ic("x")}</button></div>
      <div class="top-search" style="width:100%">${ic("at")}<label class="sr" for="se-tq">Szukaj osoby</label><input id="se-tq" placeholder="Szukaj albo wybierz z obserwowanych" autocomplete="off" value="${esc(S.tq)}"></div>
      <div class="tag-res" id="se-tres">${(fq ? "" : list.length ? `<span class="mh">Obserwujesz</span>` : `<span class="hint">Wpisz imię albo @nick, żeby kogoś znaleźć.</span>`) + list.map(x => `<button type="button" class="tres" data-act="seMen" data-id="${esc(x.id)}">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}</small></span>${fol.has(x.id) ? `<em>obserwujesz</em>` : ""}</button>`).join("") + (fq && !list.length ? `<span class="hint">Nikogo nie znaleziono.</span>` : "")}</div>
      <span class="hint">Oznaczone osoby dostaną powiadomienie i będą mogły udostępnić Twoją relację u siebie. Naklejkę przesuniesz palcem.</span>`;
    const q = $("se-tq"); q.addEventListener("input", () => { S.tq = q.value; const p = q.selectionStart; seSheetDraw(); const q2 = $("se-tq"); q2.focus(); q2.setSelectionRange(p, p); });
    if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => { const i = $("se-tq"); if (i && document.activeElement !== i) i.focus(); }, 30);
  }
  // przeciąganie, szczypanie (rozmiar + obrót + przesuwanie dwoma palcami), kółko myszy, kosz; puste miejsce = kadrowanie zdjęcia/filmu
  function seBind() {
    const box = $("se-box"), ptr = new Map(); let drag = null;
    const frac = ev => { const r = box.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]; };
    const overTrash = ev => { const t = $("se-trash").getBoundingClientRect(); return ev.clientX > t.left - 24 && ev.clientX < t.right + 24 && ev.clientY > t.top - 24 && ev.clientY < t.bottom + 24; };
    const two = () => { const [a, b] = [...ptr.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, ang: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; };
    const paintItem = (o, el) => { el.style.left = (o.x * 100) + "%"; el.style.top = (o.y * 100) + "%"; el.style.fontSize = (o.z * 100) + "cqw"; el.style.transform = `translate(-50%,-50%) rotate(${o.r || 0}deg)`; };
    const paintMedia = () => { const w = $("se-mw"); if (w) w.setAttribute("style", ovMT(U.se.mt)); };
    box.addEventListener("pointerdown", ev => {
      const S = U.se; if (!S || S.edit || S.sheet) { if (S && S.sheet && !ev.target.closest(".se-sheet")) { S.sheet = null; seSheetDraw(); } return; }
      ptr.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      try { box.setPointerCapture(ev.pointerId); } catch (e) {}
      if (ptr.size === 2 && drag && !drag.armed) { drag.cancel = true; return; }
      if (ptr.size === 2 && drag) { const t = two(); drag.pinch = { ...t, z: drag.o ? drag.o.z : S.mt.z, r: drag.o ? (drag.o.r || 0) : S.mt.r, x: drag.o ? drag.o.x : S.mt.x, y: drag.o ? drag.o.y : S.mt.y }; drag.moved = true; return; }
      if (ptr.size > 2) return;
      const it = ev.target.closest("[data-oid]"), [fx, fy] = frac(ev);
      if (it) { const o = S.items.find(x => x.id === it.dataset.oid); if (!o) return; drag = { o, el: it, dx: o.x - fx, dy: o.y - fy, sx: ev.clientX, sy: ev.clientY, t: Date.now(), moved: false }; S.items = S.items.filter(x => x !== o).concat(o); it.parentNode.appendChild(it); }
      else drag = { o: null, sx: ev.clientX, sy: ev.clientY, fx, fy, t: Date.now(), m0: { ...S.mt }, moved: false };
      // telefon: najpierw przytrzymaj (ok. 0,25 s), dopiero wtedy przesuwasz i dokładasz drugi palec – nic się nie rusza przypadkiem
      drag.armed = ev.pointerType !== "touch";
      if (!drag.armed) { const d0 = drag; d0.timer = setTimeout(() => { if (drag !== d0 || d0.cancel) return; d0.armed = true; (d0.el || box).classList.add("armed"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }, 240); }
    });
    box.addEventListener("pointermove", ev => {
      if (!ptr.has(ev.pointerId) || !drag) return; ptr.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); const S = U.se, r = box.getBoundingClientRect();
      if (!drag.armed) { if (Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 10) { drag.cancel = true; clearTimeout(drag.timer); } return; }
      if (drag.pinch && ptr.size >= 2) {
        const t = two(), k = t.d / drag.pinch.d, rot = Math.round(drag.pinch.r + (t.ang - drag.pinch.ang) * 180 / Math.PI), px = (t.mx - drag.pinch.mx) / r.width, py = (t.my - drag.pinch.my) / r.height;
        if (drag.o) { const o = drag.o; o.z = Math.min(.3, Math.max(.03, drag.pinch.z * k)); o.r = rot; o.x = Math.min(1.05, Math.max(-.05, drag.pinch.x + px)); o.y = Math.min(1.05, Math.max(-.05, drag.pinch.y + py)); paintItem(o, drag.el); }
        else if (S.media) { S.mt.z = Math.min(5, Math.max(.3, drag.pinch.z * k)); S.mt.r = rot; S.mt.x = Math.min(1, Math.max(-1, drag.pinch.x + px)); S.mt.y = Math.min(1, Math.max(-1, drag.pinch.y + py)); paintMedia(); }
        return;
      }
      if (Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 6) drag.moved = true; if (!drag.moved) return;
      if (drag.o) { const o = drag.o, [fx, fy] = frac(ev); o.x = Math.min(1.05, Math.max(-.05, fx + drag.dx)); o.y = Math.min(1.05, Math.max(-.05, fy + drag.dy));
        const tr = $("se-trash"); tr.hidden = false; tr.classList.toggle("hot", overTrash(ev)); box.classList.add("dragging"); paintItem(o, drag.el); }
      else if (S.media && drag.m0) { S.mt.x = Math.min(1, Math.max(-1, drag.m0.x + (ev.clientX - drag.sx) / r.width)); S.mt.y = Math.min(1, Math.max(-1, drag.m0.y + (ev.clientY - drag.sy) / r.height)); box.classList.add("dragging"); paintMedia(); }
    });
    const up = ev => {
      if (!ptr.has(ev.pointerId)) return; ptr.delete(ev.pointerId); const S = U.se; if (!S) return;
      if (drag && drag.pinch) { if (ptr.size === 1) { const [p0] = [...ptr.values()]; drag.pinch = null; drag.sx = p0.x; drag.sy = p0.y; drag.m0 = { ...S.mt }; if (drag.o) { const [fx, fy] = frac(p0.x != null ? { clientX: p0.x, clientY: p0.y } : ev); drag.dx = drag.o.x - fx; drag.dy = drag.o.y - fy; } } if (ptr.size) return; }
      if (ptr.size) return;
      const d = drag; drag = null; if (d) { clearTimeout(d.timer); (d.el || box).classList.remove("armed"); if (d.cancel) { $("se-trash").hidden = true; return; } }
      const trash = $("se-trash"), inTrash = !trash.hidden && overTrash(ev); trash.hidden = true; trash.classList.remove("hot"); box.classList.remove("dragging"); if (!d) return;
      if (d.o) {
        if (d.moved && inTrash) { S.items = S.items.filter(x => x !== d.o); seDraw(); return; }
        if (!d.moved && Date.now() - d.t < 400 && d.o.t === "text") { seEditOpen(d.o.id); return; }
        seDraw(); return;
      }
      if (!d.moved && Date.now() - d.t < 400 && !ev.target.closest(".se-sheet,.se-trash")) seAddText(Math.min(.9, Math.max(.1, d.fx)), Math.min(.9, Math.max(.08, d.fy)));
    };
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
    box.addEventListener("wheel", ev => { const S = U.se; if (!S || S.edit) return; const it = ev.target.closest("[data-oid]");
      if (it) { ev.preventDefault(); const o = S.items.find(x => x.id === it.dataset.oid); if (!o) return;
        if (ev.shiftKey) o.r = Math.round((o.r || 0) + (ev.deltaY > 0 ? 4 : -4)); else o.z = Math.min(.3, Math.max(.03, o.z * (ev.deltaY > 0 ? .93 : 1.07))); paintItem(o, it); return; }
      if (!S.media) return; ev.preventDefault();
      if (ev.shiftKey) S.mt.r = Math.round(S.mt.r + (ev.deltaY > 0 ? 3 : -3)); else S.mt.z = Math.min(5, Math.max(.3, S.mt.z * (ev.deltaY > 0 ? .94 : 1.06))); paintMedia(); }, { passive: false });
  }
  async function sePublish() {
    const S = U.se; if (!S) return; if (S.edit) seEditDone();
    const items = S.items.filter(o => o.t !== "text" || o.s.trim());
    if (!S.media && !items.length) { toast("Dodaj zdjęcie, film albo napisz coś na relacji."); return; }
    if (S.media && !S.ok) { toast(`Zaznacz, że osoby na ${isVid(S.media) ? "filmie" : "zdjęciu"} zgodziły się na publikację.`); return; }
    const r3 = n => Math.round(n * 1000) / 1000;
    const mediaO = S.media ? [{ t: "media", x: r3(S.mt.x), y: r3(S.mt.y), z: r3(S.mt.z), r: Math.round(S.mt.r), mute: !!(S.mute && isVid(S.media)) }] : [];
    const overlays = mediaO.concat(items.slice(0, SE_MAX).map(o => o.t === "text" ? { t: "text", s: o.s.slice(0, 160), f: o.f, c: o.c, b: o.b, a: o.a, x: r3(o.x), y: r3(o.y), z: r3(o.z), r: o.r || 0 }
      : o.t === "men" ? { t: "men", uid: o.uid, s: o.s, x: r3(o.x), y: r3(o.y), z: r3(o.z), r: o.r || 0 } : { t: "tag", s: o.s.slice(0, 30), x: r3(o.x), y: r3(o.y), z: r3(o.z), r: o.r || 0 }));
    const text = items.filter(o => o.t === "text").map(o => o.s.trim().replace(/\s+/g, " ")).join(" · ").slice(0, 200);
    const tag = (items.find(o => o.t === "tag") || {}).s || "", tagged = [...new Set(items.filter(o => o.t === "men").map(o => o.uid))].slice(0, 10);
    const btn = document.querySelector('[data-act="sePublish"]'); if (btn) btn.disabled = true;
    try {
      const img = S.media ? await DB.upload(S.media) : null;
      await DB.ins("stories", { author: ME, title: "", text, tag, img, tagged, overlays, bg: S.media ? null : S.bg % STORY_BG.length, official: S.off, as_team: S.off && S.as === "team", nsfw: !!(img && S.nsfw) });
      const off = S.off; seClose(true); await DB.reload(); render(); toast(off ? "Relacja trafiła do wszystkich na 24 h." : "Relacja dodana na 24 h. Widzą ją Twoi obserwujący.");
    } catch (x) { if (btn) btn.disabled = false; toast(niceErr(x)); }
  }
  // oznaczanie w relacji: najpierw obserwowani, po wpisaniu – wszyscy
  function stTagUI(q) {
    const box = $("st-tres"), chips = $("st-tags"); if (!box || !chips) return;
    chips.innerHTML = U.stTags.map(id => { const x = P(id); return x ? `<button type="button" class="tchip" data-act="stUntag" data-id="${esc(id)}">${av(x, "xs")}@${esc(x.pseudo)} ${ic("x")}</button>` : ""; }).join("");
    const fq = fold(q.trim()), fol = following(ME), bl = blockedIds();
    const list = T().profiles.filter(x => x.id !== ME && !bl.has(x.id) && !U.stTags.includes(x.id) && (fq ? fold(x.name + " " + x.pseudo).includes(fq) : fol.has(x.id)))
      .sort((a, b) => (fol.has(b.id) - fol.has(a.id)) || a.name.localeCompare(b.name, "pl")).slice(0, 8);
    box.innerHTML = (fq ? "" : list.length ? `<span class="mh">Obserwujesz</span>` : `<span class="hint">Wpisz imię albo @nick, żeby kogoś znaleźć.</span>`) + list.map(x => `<button type="button" class="tres" data-act="stTag" data-id="${esc(x.id)}">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}</small></span>${fol.has(x.id) ? `<em>obserwujesz</em>` : ""}</button>`).join("") + (fq && !list.length ? `<span class="hint">Nikogo nie znaleziono.</span>` : "");
  }
  function textModal(title, html) { modal(`${mHead(title)}<div class="modal-b">${html}</div>`, { cls: "sm" }); }

  /* =================== relacje (pełny ekran) =================== */
  // v19: telefon – sam głośnik, domyślnie wyciszone (wybór zapamiętany); komputer – suwak, domyślnie z dźwiękiem
  const svTouch = () => matchMedia("(pointer: coarse)").matches;
  const svSoundOn = () => { const v = lsGet("studnet.sound"); return v === "1" ? true : v === "0" ? false : !svTouch(); };
  const svVol = () => { const v = parseFloat(lsGet("studnet.vol")); return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1; };
  const DUR = 6000; const SV = { g: 0, i: 0, el: 0, last: 0, raf: 0, paused: false, groups: [] };
  // nic nieobejrzane: od najstarszej do najnowszej; coś już obejrzane: od najnowszej
  const startIndex = g => { const seen = seenStories(); return g.stories.some(x => seen.has(x.id)) ? g.stories.length - 1 : 0; };
  const curStory = () => { const g = SV.groups[SV.g]; return g ? g.stories[SV.i] : null; };
  function openStoryGroup(gi, si) {
    SV.groups = storyGroups(); const g = SV.groups[gi]; if (!g) return;
    SV.g = gi; SV.i = si != null ? si : startIndex(g);
    $("viewer").hidden = false; document.body.style.overflow = "hidden"; showStory();
  }
  function openStoryById(id) {
    const gs = storyGroups();
    for (let g = 0; g < gs.length; g++) { const i = gs[g].stories.findIndex(x => x.id === id); if (i >= 0) return openStoryGroup(g, i); }
    const st = activeStories().find(x => x.id === id); if (st) return openUserStories(st.as_team ? ((OFF() || {}).id || st.author) : st.author, id);
    toast("Ta relacja już wygasła.");
  }
  function closeStory() { svAudStop(); SV.mod = false; cancelAnimationFrame(SV.raf); $("viewer").hidden = true; $("viewer").innerHTML = ""; document.body.style.overflow = ""; render(); }
  // reklama 9:16 między relacjami RÓŻNYCH osób: co N przejść (z kampanii), max 3 na godzinę, nigdy w środku relacji jednej osoby
  function adBeforeNext() {
    const cur = SV.groups[SV.g]; if (!cur || cur.ad || SV.g >= SV.groups.length - 1 || SV.groups[SV.g + 1].ad) return;
    const L = adsFor("story"); if (!L.length) return;
    SV.trans = (SV.trans || 0) + 1; const every = Math.min(...L.map(c => c.story_every || 4));
    if (SV.trans % every) return;
    const hr = lsJson("studnet.adH." + ME, []).filter(t => Date.now() - t < 3600e3); if (hr.length >= 3) return;
    const a = adAt("story", Math.floor(SV.trans / every)); if (!a) return;
    hr.push(Date.now()); lsSet("studnet.adH." + ME, JSON.stringify(hr));
    SV.groups.splice(SV.g + 1, 0, { ad: true, c: a.c, k: a.k, stories: [{ id: "ad" }], who: {} });
  }
  const dropAdBehind = () => { if (SV.g > 0 && SV.groups[SV.g - 1] && SV.groups[SV.g - 1].ad) { SV.groups.splice(SV.g - 1, 1); SV.g--; } };
  function showAdStory(g) {
    SV.el = 0; SV.paused = false; SV.last = performance.now();
    const { c, k } = g, vid = k.kind === "video", src = esc(safeImg(k.url));
    adHit(c.id, "story");
    $("viewer").innerHTML = `<div class="v-bd" style="background:#0b1024"></div>
      <button class="v-btn v-xd" data-act="svClose" aria-label="Zamknij">${ic("x")}</button>
      <div class="v-wrap"><button class="v-nav" data-act="svPrev" aria-label="Poprzednia" ${SV.g > 0 ? "" : "disabled"}>${ic("back")}</button>
      <div class="stage sp-stage" role="dialog" aria-label="Reklama: ${esc(c.advertiser)}">
        ${vid ? `<video class="bg" id="sv-vid" src="${src}" playsinline muted preload="auto"></video>` : `<img class="bg" src="${src}" alt="">`}<div class="shade"></div>
        <div class="bars"><i><b id="bar"></b></i></div>
        <div class="v-head">${adAv(c)}<div>${adName(c)}<span><em class="sp-tag">Sponsorowane</em> reklama</span></div><span class="spacer" style="flex:1"></span>${vid ? `<div class="sv-volw" id="sv-volw"><button class="v-btn" data-act="svSound" aria-label="Głośność">${ic(adSndOn() ? "vol" : "volx")}</button><input type="range" id="sv-vol" min="0" max="1" step="0.05" value="${adSndOn() ? svVol() : 0}" aria-label="Głośność" tabindex="-1">${svTouch() && !adSndOn() && lsGet("studnet.sound") !== "0" && (+lsGet("studnet.soundHint") || 0) < 3 ? `<span class="sv-shint" id="sv-shint">Dotknij ${ic("volx")}, żeby włączyć dźwięk</span>` : ""}</div>` : ""}<button class="v-btn v-xm" data-act="svClose" aria-label="Zamknij">${ic("x")}</button></div>
        <button class="tap l" data-act="svPrev" aria-label="Poprzednia"></button><button class="tap r" data-act="svNext" aria-label="Następna"></button>
        <div class="sp-foot">${c.title ? `<h3>${esc(c.title)}</h3>` : ""}${c.body ? `<p>${esc(c.body)}</p>` : ""}${adBtn(c, "story", "sp-cta-w")}<span class="sp-hint">${svTouch() ? "Przesuń palcem w lewo, żeby pominąć" : "Strzałka w prawo – pomiń"}</span></div>
      </div>
      <button class="v-nav" data-act="svNext" aria-label="Następna">${ic("chev")}</button></div>`;
    cancelAnimationFrame(SV.raf);
    document.querySelectorAll("video.sp-main").forEach(adStop);
    const v = $("sv-vid"); if (v) { v.onended = () => svNext(); v.volume = svVol(); v.muted = !adSndOn(); v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); }
    SV.raf = requestAnimationFrame(tick);
  }
  function showStory(keepTime) {
    document.querySelectorAll("video.sp-main").forEach(adStop);
    if (SV.groups[SV.g] && SV.groups[SV.g].ad) return showAdStory(SV.groups[SV.g]);
    const g = SV.groups[SV.g], s = curStory(); if (!s) return closeStory();
    const seen = seenStories(); seen.add(s.id); lsSet("studnet.seen." + ME, JSON.stringify([...seen].slice(-300)));
    if (!keepTime) { SV.el = 0; SV.paused = false; } SV.last = performance.now();
    const img = safeImg(s.img), rs = T().story_reactions.filter(r => r.story_id === s.id), my = (rs.find(r => r.user_id === ME) || {}).r;
    const who = g.who, canDel = s.author === ME || isStaff();
    // wyświetlenie zapisujemy w bazie (autor widzi listę), raz na relację
    const authorView = s.author === ME || ((s.as_team || s.official) && isAdmin());
    if (!authorView && !SV.mod && !T().story_views.some(v => v.story_id === s.id && v.user_id === ME)) { const row = { story_id: s.id, user_id: ME, created_at: new Date().toISOString() }; T().story_views.push(row); DB.insMany("story_views", [{ story_id: s.id, user_id: ME }]).catch(() => {}); }
    const nViews = new Set(T().story_views.filter(v => v.story_id === s.id && v.user_id !== s.author).map(v => v.user_id)).size;
    const orig = s.shared_from ? T().stories.find(x => x.id === s.shared_from) : null, origWho = orig ? (orig.as_team || isOff(P(orig.author)) ? teamP() : P(orig.author)) : null;
    const tagsHTML = (s.tagged || []).map(P).filter(Boolean).map(x => `<button data-act="svUser" data-id="${esc(x.id)}">@${esc(x.pseudo)}</button>`).join(", ");
    const hasPrev = SV.g > 0 || SV.i > 0, hasNext = SV.g < SV.groups.length - 1 || SV.i < g.stories.length - 1;
    const bg = STORY_BG[SV.g % STORY_BG.length];
    const crumb = ["STUDNET", (s.title || "").toUpperCase()].filter(Boolean).join(" / ");
    const vid = img && isVid(img), own = s.author === ME && !who.team;
    const veil = s.nsfw && img && !nsfwShown.has(s.id) && !own;
    const ovs = isOvStory(s), om = ovMediaOf(s), noSound = !!(vid && om.mute), sbg = ovs && s.bg != null ? STORY_BG[s.bg % STORY_BG.length] : bg;
    if (veil) SV.paused = true;
    $("viewer").innerHTML = `<div class="v-bd" style="${img && !vid ? `background-image:url('${img}')` : `background:${bg}`}"></div>
      <button class="v-btn v-xd" data-act="svClose" aria-label="Zamknij">${ic("x")}</button>
      <div class="v-wrap"><button class="v-nav" data-act="svPrev" aria-label="Poprzednia" ${hasPrev ? "" : "disabled"}>${ic("back")}</button>
      <div class="stage ${s.style === "top" ? "top-story" : ""} ${s.shared_from ? "shared" : ""} ${ovs ? "ovs" : ""}" role="dialog" aria-label="Relacja: ${esc(who.name)}" style="${img || s.style === "top" || s.shared_from ? "" : `background:${sbg}`}">
        ${ovs ? `<div class="ov-box sv-box">${vid ? `<div class="ov-mw" style="${ovMT(om)}"><video class="bg ${veil ? "veiled" : ""}" id="sv-vid" src="${img}" playsinline preload="auto"></video></div>` : img ? `<img class="ov-blur" src="${img}" alt=""><div class="ov-mw" style="${ovMT(om)}"><img class="bg ${veil ? "veiled" : ""}" src="${img}" alt=""></div>` : ""}${veil ? "" : `<div class="sv-ov">${ovLayerHTML(s)}</div>`}</div>`
          : vid ? `<video class="bg ${veil ? "veiled" : ""}" id="sv-vid" src="${img}" playsinline preload="auto"></video>` : img ? `<img class="bg ${veil ? "veiled" : ""}" src="${img}" alt="">` : ""}<div class="shade"></div>
        ${s.shared_from ? sharedStoryHTML(orig, origWho) : ""}
        ${veil ? `<div class="nsfw-ov sv-veil"><b>NSFW</b><span>Ta relacja może być nieodpowiednia. Na pewno chcesz wyświetlić?</span><div class="row"><button class="btn sm" data-act="svNsfwShow">Pokaż</button><button class="btn sm ghost" data-act="svNext">Pomiń</button></div></div>` : ""}
        <div class="bars">${g.stories.map((x, j) => `<i class="${j < SV.i ? "done" : ""}"><b ${j === SV.i ? 'id="bar"' : ""}></b></i>`).join("")}</div>
        <div class="v-head"><span data-act="svUser" data-id="${esc(who.id)}" style="cursor:pointer">${av(who)}</span><div><b>${esc(who.name)} ${vf(who)}${g.popular ? `<span class="v-pop">Popularne</span>` : ""}</b><span>${ago(s.created_at, true)}${s.official && !who.team ? " · do wszystkich" : " · Relacje"}</span>${tagsHTML ? `<span class="v-tags">z ${tagsHTML}</span>` : ""}</div>
          ${vid ? `<div class="sv-volw ${noSound ? "off" : ""}" id="sv-volw"><button class="v-btn" data-act="svSound" ${noSound ? "disabled" : ""} aria-label="${noSound ? "Relacja bez dźwięku" : "Głośność"}" title="${noSound ? "Autor wyłączył dźwięk" : "Głośność"}">${ic(noSound || !svSoundOn() || svVol() === 0 ? "volx" : "vol")}</button>${noSound ? "" : `<input type="range" id="sv-vol" min="0" max="1" step="0.05" value="${svSoundOn() ? svVol() : 0}" aria-label="Głośność" tabindex="-1">`}${!noSound && svTouch() && !svSoundOn() && (+lsGet("studnet.soundHint") || 0) < 3 ? `<span class="sv-shint" id="sv-shint">Dotknij ${ic("volx")}, żeby włączyć dźwięk</span>` : ""}</div>` : ""}
          <button class="v-btn" data-act="svPause" aria-label="${SV.paused ? "Wznów" : "Pauza"}">${ic(SV.paused ? "play" : "pause")}</button>
          <button class="v-btn" data-act="svMore" aria-label="Więcej opcji">${ic("vdots")}</button>
          <button class="v-btn v-xm" data-act="svClose" aria-label="Zamknij">${ic("x")}</button></div>
        ${s.shared_from || ovs ? "" : s.style === "top" ? topStoryHTML(s) : img ? `<div class="v-cap">${s.text ? `<h3>${richText(s.text)}</h3>${s.text.length > 70 ? `<button class="cap-more" data-act="svCapMore"><span>więcej</span><span>mniej</span></button>` : ""}` : ""}${s.tag ? `<span class="hashtag">#${esc(s.tag)}</span>` : ""}</div>`
          : `<div class="v-mid">${crumb ? `<span class="crumb">${esc(crumb)}</span>` : ""}<span class="qm">”</span><h3>${richText(s.text || s.title)}</h3>${s.tag ? `<span class="hashtag">#${esc(s.tag)}</span>` : ""}</div>`}
        <button class="tap l" data-act="svPrev" aria-label="Poprzednia"></button><button class="tap r" data-act="svNext" aria-label="Następna"></button>
        <div class="v-foot">${who.team ? `<span class="v-anon">${ic("shield")} Od studentów. Dla studentów.</span>` : ""}
          <div class="v-row">${authorView ? `<button class="v-views" data-act="svViews" aria-label="${nViews} ${plural(nViews, "wyświetlenie", "wyświetlenia", "wyświetleń")}" title="Kto obejrzał">${svViewsLabel(s)}</button>` : ""}
          <span class="spacer" style="flex:1"></span>${own ? "" : `<div class="sv-rx" id="sv-rx"><div class="sv-rx-stack" role="menu" aria-label="Reakcje">${REACTS.slice().reverse().map(([r, e]) => `<button role="menuitem" class="${my === r ? "on" : ""}" data-act="svReact" data-r="${r}" title="${r}"><i>${e}</i><span>${r}</span></button>`).join("")}</div><button class="v-btn sv-heart ${my ? "on" : ""}" data-act="svHeart" aria-label="${my ? "Cofnij reakcję" : "Lubię to (stuknij dwa razy, żeby wybrać inną reakcję)"}">${my && my !== "like" ? `<i class="sv-emo">${(REACTS.find(x => x[0] === my) || [])[1] || "❤️"}</i>` : `<svg viewBox="0 0 24 24" fill="${my ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I.heart}</svg>`}</button></div>`}</div>
          <div class="v-bottom"><span>Dotknij boków, żeby przejść dalej</span>${s.author === ME ? "" : `<button data-act="svReport">${ic("flag")} Zgłoś</button>`}</div></div>
        <div id="sv-sheet"></div>

      </div>
      <button class="v-nav" data-act="svNext" aria-label="Następna" ${hasNext ? "" : "disabled"}>${ic("chev")}</button></div>`;
    cancelAnimationFrame(SV.raf);
    if ($("sv-shint") && SV.hintFor !== s.id) { SV.hintFor = s.id; lsSet("studnet.soundHint", String((+lsGet("studnet.soundHint") || 0) + 1)); }
    const v = $("sv-vid");
    if (v) {
      if (veil) v.pause();
      v.onended = () => svNext();
      v.muted = noSound || !svSoundOn() || svVol() === 0; v.volume = svVol();
      const go2 = () => v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
      if (!SV.paused) go2();
    }
    SV.raf = requestAnimationFrame(tick);
  }
  // udostępniona relacja: pomniejszony oryginał na czarnym tle z podpisem „Relacja @nick”
  function sharedStoryHTML(o, w) {
    if (!o || Date.now() - new Date(o.created_at).getTime() > 86400000) return `<div class="sv-shared gone"><span>Ta relacja już wygasła albo została usunięta.</span></div>`;
    const oi = safeImg(o.img), nick = w ? (w.team ? "studnet" : w.pseudo) : "?";
    return `<div class="sv-shared"><button class="sv-card" data-act="svSharedTap" style="${oi ? "" : `background:${STORY_BG[1]}`}">${oi ? (isVid(oi) ? `<video src="${oi}#t=0.1" muted playsinline preload="metadata"></video>` : `<img src="${oi}" alt="">`) : `<span class="sv-ctext">${esc(o.text || o.title || "")}</span>`}
      ${oi && o.text ? `<span class="sv-ccap">${esc(o.text)}</span>` : ""}<span class="sv-chead">${av(w, "xs")}<b>@${esc(nick)}</b></span></button>
      <span class="sv-label">Relacja @${esc(nick)}</span>
      <div class="sv-bubble" id="sv-bubble" hidden><button data-act="svOpenOrig" data-id="${esc(o.id)}">Wyświetl relację użytkownika @${esc(nick)} ${ic("chev")}</button></div></div>`;
  }
  // relacje jednej osoby (też gdy jej nie obserwujesz) – z profilu
  function userStoryGroup(uid) {
    if (blockedIds().has(uid)) return null;
    const off = isOff(P(uid)), st = activeStories().filter(x => off ? (x.as_team || x.author === uid) : (x.author === uid && !x.as_team)).sort((a, b) => a.created_at.localeCompare(b.created_at));
    if (!st.length) return null; const seen = seenStories();
    return { key: off ? "__team" : uid, who: off ? teamP() : P(uid), stories: st, unseen: st.filter(x => !seen.has(x.id)).length, own: uid === ME, team: off, popular: false, last: st[st.length - 1] };
  }
  function openUserStories(uid, storyId) {
    SV.mod = false;
    const g = userStoryGroup(uid); if (!g) { toast("Ta relacja już wygasła."); return; }
    SV.groups = [g]; SV.g = 0; const i = storyId ? g.stories.findIndex(x => x.id === storyId) : -1; SV.i = i >= 0 ? i : startIndex(g);
    $("viewer").hidden = false; document.body.style.overflow = "hidden"; showStory();
  }
  // „niewidoczna wzmianka”: oznaczenie po publikacji, bez naklejki na relacji
  function svTagSheet() {
    svAudStop();
    const st = curStory(); if (!st) return; const fq = fold((U.svTq || "").trim().replace(/^@+/, "")), fol = following(ME), bl = blockedIds(), have = new Set(st.tagged || []);
    const list = T().profiles.filter(x => !bl.has(x.id) && !have.has(x.id) && !isOff(x) && x.id !== st.author && (fq ? fold(x.name + " " + x.pseudo).includes(fq) : fol.has(x.id)))
      .sort((a, b) => (fol.has(b.id) - fol.has(a.id)) || a.name.localeCompare(b.name, "pl")).slice(0, 8);
    const cur = (st.tagged || []).map(P).filter(Boolean);
    svSheet(`<div class="sv-list"><div class="sv-lh"><b>${ic("at")} Oznaczenia</b><button class="v-btn" data-act="svSheetClose" aria-label="Zamknij">${ic("x")}</button></div>
      ${cur.length ? `<span class="mh">Oznaczone · ${cur.length}</span><div class="tag-cur">${cur.map(x => `<div class="tres">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}</small></span><button type="button" class="btn sm" data-act="svUntag" data-id="${esc(x.id)}">Odznacz</button></div>`).join("")}</div><span class="mh">Oznacz kolejną osobę</span>` : ""}
      <p class="sv-note">Bez naklejki na relacji. Osoba dostanie powiadomienie i będzie mogła udostępnić relację u siebie. Odznaczenie usuwa też naklejkę @ tej osoby.</p>
      <div class="top-search sv-q">${ic("search")}<label class="sr" for="sv-tq">Szukaj osoby</label><input id="sv-tq" placeholder="Szukaj albo wybierz z obserwowanych" autocomplete="off" value="${esc(U.svTq || "")}"></div>
      <div class="tag-res">${(fq ? "" : list.length ? `<span class="mh">Obserwujesz</span>` : `<span class="hint">Wpisz imię albo @nick.</span>`) + list.map(x => `<button type="button" class="tres" data-act="svTagPick" data-id="${esc(x.id)}">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}</small></span>${fol.has(x.id) ? `<em>obserwujesz</em>` : ""}</button>`).join("") + (fq && !list.length ? `<span class="hint">Nikogo nie znaleziono.</span>` : "")}</div></div>`);
    const q = $("sv-tq"); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); q.addEventListener("input", () => { U.svTq = q.value; svTagSheet(); }); }
  }
  // głośność relacji: suwak 0–100% i wyciszenie; zapamiętane na urządzeniu (iPhone pozwala tylko wyciszyć – głośność bierze z przycisków telefonu)
  function svVolKeep() { clearTimeout(SV.volT); SV.volT = setTimeout(() => { const w = $("sv-volw"); if (w && !w.matches(":hover")) { w.classList.remove("open"); const r = $("sv-vol"); if (r) r.blur(); } }, 3500); }
  function svVolSet(x) { lsSet("studnet.vol", String(x)); lsSet("studnet.sound", x > 0 ? "1" : "0"); svVolApply(true); }
  function svVolApply(fromSlider) {
    const on = svSoundOn() && svVol() > 0, v = $("sv-vid"); if (v) { v.volume = svVol(); v.muted = !on; if (on && !SV.paused) v.play().catch(() => {}); }
    const b = document.querySelector('[data-act="svSound"]'); if (b) { b.innerHTML = ic(on ? "vol" : "volx"); b.setAttribute("aria-label", on ? "Głośność" : "Dźwięk wyłączony"); }
    const r = $("sv-vol"); if (r && !fromSlider) r.value = on ? svVol() : 0;
  }
  // v20.6: licznik u autora – wyświetlenia + reakcje; odświeżany na żywo przy otwartej relacji
  function svViewsLabel(s) {
    const nv = new Set(T().story_views.filter(v => v.story_id === s.id && v.user_id !== s.author).map(v => v.user_id)).size, nr = T().story_reactions.filter(r => r.story_id === s.id).length;
    return `${ic("eye")} ${nv}${nr ? ` <span class="v-rx">${ic("heart")} ${nr}</span>` : ""}`;
  }
  function svLive() {
    if ($("viewer").hidden) return; const s = curStory(); if (!s) return;
    const b = document.querySelector(".v-views"); if (b) b.innerHTML = svViewsLabel(s);
    if (SV.sheet === "views") A.svViews(true);
  }
  function svAudStop() { clearInterval(SV.audT); SV.audT = null; SV.sheet = null; }
  function svSheet(html) { SV.paused = true; const v = $("sv-vid"); if (v) v.pause(); const el = $("sv-sheet"); if (el) el.innerHTML = `<div class="sv-sheet-bg" data-act="svSheetClose"></div><div class="sv-sheet">${html}</div>`; }
  // relacja „Topowy post tygodnia”: czarne tło, cytat posta i przejście do niego
  function topStoryHTML(s) {
    const p = s.post_id ? POST(s.post_id) : null, a = p ? authorOf(p) : null;
    const [t1, t2] = p && p.tag ? splitTitle(p.text) : [null, p ? p.text : s.text];
    const txt = (t1 ? t1 + " " : "") + (t2 || "");
    const st = p ? [[stat(p.id, "likes"), "zaliczeń"], [stat(p.id, "replies"), "komentarzy"], [stat(p.id, "reposts") + stat(p.id, "quotes"), "podań dalej"]] : [];
    return `<div class="ts"><span class="ts-badge">${ic("crown")} Topowy post tygodnia</span>
      <div class="ts-card">${p ? `<div class="ts-who">${av(a)}<div><b>${a ? esc(a.name) : "Anonimowy student"}</b><span>${a && !a.team ? "@" + esc(a.pseudo) : "incognito"}</span></div></div>` : ""}
        <p>${esc(txt.length > 180 ? txt.slice(0, 177) + "…" : txt)}</p>${p && safeImg(p.img) && !isVid(p.img) ? `<img src="${safeImg(p.img)}" alt="">` : ""}</div>
      ${st.length ? `<div class="ts-stats">${st.map(([n2, l]) => `<div><b>${n2}</b><span>${l}</span></div>`).join("")}</div>` : ""}
      ${p ? `<button class="ts-go" data-act="svGoPost" data-id="${esc(p.id)}">Zobacz post ${ic("arrow")}</button>` : `<span class="muted small">Ten post został usunięty.</span>`}</div>`;
  }
  function tick(t) {
    if (!SV.paused) SV.el += t - SV.last; SV.last = t;
    const v = $("sv-vid");
    // wideo: pasek idzie za filmem, przejście dalej po jego końcu (onended)
    const p = v ? (v.duration ? Math.min(1, v.currentTime / v.duration) : 0) : Math.min(1, SV.el / DUR), b = $("bar"); if (b) b.style.transform = `scaleX(${p})`;
    if (!v && p >= 1) return svNext(); SV.raf = requestAnimationFrame(tick);
  }
  function svNext() {
    const g = SV.groups[SV.g];
    if (SV.i < g.stories.length - 1) { SV.i++; return showStory(); }
    if (SV.g < SV.groups.length - 1) { adBeforeNext(); SV.g++; SV.i = startIndex(SV.groups[SV.g]); return showStory(); }
    closeStory();
  }
  function svPrev() {
    if (SV.i > 0) SV.i--;
    else if (SV.g > 0) { dropAdBehind(); if (SV.g > 0) { SV.g--; SV.i = SV.groups[SV.g].stories.length - 1; } }
    showStory();
  }
  // v20: telefon – przesunięcie palcem przeskakuje całe relacje danej osoby (w lewo = następna osoba, w prawo = poprzednia)
  function svUserStep(d) {
    if (d > 0) adBeforeNext(); else dropAdBehind();
    const ng = SV.g + d;
    if (ng < 0) { SV.i = 0; return showStory(); }
    if (ng >= SV.groups.length) return closeStory();
    SV.g = ng; SV.i = d > 0 ? startIndex(SV.groups[ng]) : 0; showStory();
    const w = $("viewer"); if (w) { w.classList.remove("sv-sl", "sv-sr"); void w.offsetWidth; w.classList.add(d > 0 ? "sv-sl" : "sv-sr"); setTimeout(() => w.classList.remove("sv-sl", "sv-sr"), 320); }
  }
  (function svSwipe() {
    let sx = 0, sy = 0, st = 0, on = false;
    document.addEventListener("touchstart", e => {
      on = false; const vw = $("viewer"); if (!vw || vw.hidden || e.touches.length !== 1 || !vw.contains(e.target) || e.target.closest(".sv-rx,input,textarea,.sv-reply,.modal")) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); on = true;
    }, { passive: true });
    document.addEventListener("touchend", e => {
      if (!on) return; on = false;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st > 700 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      U.svSwiped = Date.now(); svUserStep(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* =================== akcje =================== */
  const A = {
    go: b => { closePops(); if (b.dataset.v === "home" && route().v === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; } go(b.dataset.v); },
    mmenu: () => mobileMenu(),
    evClose: b => confirmBox("Zamknąć wydarzenie?", "Wydarzenie zostanie oznaczone jako zakończone, a grupa i czat wydarzenia usunięte – dla wszystkich uczestników. Tego nie da się cofnąć.", "Zamknij", async () => {
      try { await DB.rpc("event_close", { p_post: b.dataset.id }); DB.mark("posts", "group_messages"); await DB.reload(); if (route().v === "gchat") go("groups"); else render(); toast("Wydarzenie zamknięte. Grupa i czat zostały usunięte."); } catch (x) { toast(niceErr(x)); } }),
    dcSoon: () => toast("Discord Studnetu już wkrótce 🚀"),
    dcConnect: async () => {
      const C = window.STUDNET_CONFIG || {};
      if (!C.DISCORD_CLIENT_ID) { toast("Łączenie z Discordem jeszcze nie działa."); return; }
      let st; try { st = await DB.rpc("discord_state"); } catch (e) { toast("Nie udało się rozpocząć łączenia. Spróbuj za chwilę."); return; }
      const q = new URLSearchParams({ client_id: C.DISCORD_CLIENT_ID, response_type: "code", redirect_uri: C.SUPABASE_URL + "/functions/v1/discord", scope: "identify guilds.join", state: st, prompt: "none" });
      location.href = "https://discord.com/oauth2/authorize?" + q;
    },
    dcUnlink: () => confirmBox("Odłączyć Discorda?", "Wyjdziesz z serwera Studnetu na Discordzie. Możesz połączyć konto ponownie w każdej chwili.", "Odłącz", async () => {
      try { await DB.rpc("discord_unlink"); DB.mark("discord_links"); await DB.reload(); render(); toast("Discord odłączony."); } catch (e) { toast("Nie udało się odłączyć. Spróbuj jeszcze raz."); }
    }),
    icOpen: () => { U.ic.open = true; icSwap(); },
    icAnon: () => { U.ic.anon = !U.ic.anon; icSwap(); },
    icRmImg: () => { U.ic.img = null; U.ic.nsfw = false; icSwap(); },
    icNsfw: () => { U.ic.nsfw = !U.ic.nsfw; U.ic.nsfwTouched = true; icSwap(); },
    cmpNsfw: () => { const c = comp(); c.nsfw = !c.nsfw; c.nsfwTouched = true; rerenderCompose(); },
    nsfwShow: b => { nsfwShown.add(b.dataset.id); nsfwSkipped.delete(b.dataset.id); render(); },
    nsfwSkip: b => { nsfwSkipped.add(b.dataset.id); render(); },
    svNsfwShow: () => { const st = curStory(); if (!st) return; nsfwShown.add(st.id); SV.paused = false; showStory(true); },
    markNsfw: async b => { $("layer").innerHTML = ""; await run(() => DB.upd("posts", { id: b.dataset.id }, { nsfw: true }), "Oznaczone jako 18+. Inni zobaczą rozmycie."); },
    restoreHeld: async b => { const id = b.dataset.id;
      await run(async () => { await DB.upd("posts", { id }, { held: false }); for (const r of T().reports.filter(x => x.target_type === "post" && x.target_id === id)) await DB.del("reports", { id: r.id }); }, "Post przywrócony. Zgłoszenia odrzucone."); },
    // udostępnianie: na telefonie systemowe menu, na komputerze kopiowanie linku
    share: async b => { $("layer").innerHTML = ""; const p = POST(b.dataset.id); if (!p) return;
      const url = postUrl(p), a = authorOf(p), snip = (splitTitle(p.text)[0] || "").slice(0, 90);
      if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: (a ? a.name : "Anonimowy student") + " na Studnecie", text: snip, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(url); toast("Link do posta skopiowany. Otworzą go osoby z kontem na Studnecie."); } catch (e) { toast(url); } },
    // czaty: menu wiadomości (telefon: dotknięcie dymka; komputer: „…” po najechaniu)
    msgMenu: (b, e) => { if (Date.now() - (U.swReply || 0) < 450) return; if (b.classList.contains("bub") && (e.target.closest("button,a,audio,video,.gm-rx") || matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
      const k = b.dataset.k, id = b.dataset.id, m = msgOf(k, id); if (!m) return;
      const mine = (T()[RX_T[k]] || []).find(r => r.msg_id === id && r.user_id === ME), canDel = m.sender === ME || (k === "g" && isAdmin());
      const touch = !matchMedia("(hover: hover) and (pointer: fine)").matches;
      modal(`<div class="modal-b" style="padding-top:20px">${touch ? `<div class="gm-emo">${GM_EMO.map(x => `<button class="${mine && mine.e === x ? "on" : ""}" data-act="msgReact" data-k="${k}" data-id="${esc(id)}" data-e="${x}" aria-label="Reakcja ${x}">${x}</button>`).join("")}</div>` : ""}
        <div class="menu" style="padding:0"><button data-act="msgReplyTo" data-k="${k}" data-id="${esc(id)}">${ic("reply")} Odpowiedz</button><button data-act="msgPin" data-k="${k}" data-id="${esc(id)}">${ic("pin")} ${m.pinned ? "Odepnij" : "Przypnij w rozmowie"}</button>${m.text ? `<button data-act="msgCopy" data-k="${k}" data-id="${esc(id)}">${ic("file")} Kopiuj tekst</button>` : ""}${canDel ? `<button class="danger" data-act="msgDel" data-k="${k}" data-id="${esc(id)}">${ic("trash")} Usuń wiadomość</button>` : ""}</div></div>`, { cls: "sm" }); },
    msgEmo: b => { const was = b.closest(".msg").querySelector(".emo-pop"); closePops(); if (was) return; const k = b.dataset.k, id = b.dataset.id, mine = (T()[RX_T[k]] || []).find(r => r.msg_id === id && r.user_id === ME);
      b.closest(".msg").insertAdjacentHTML("beforeend", `<div class="pop emo-pop">${GM_EMO.map(x => `<button class="${mine && mine.e === x ? "on" : ""}" data-act="msgReact" data-k="${k}" data-id="${esc(id)}" data-e="${x}">${x}</button>`).join("")}</div>`);
      const pp = b.closest(".msg").querySelector(".emo-pop"), sc = pp && pp.closest(".chat-scroll,.msgs,.chat-body,main"), r = pp && pp.getBoundingClientRect(), top = sc ? sc.getBoundingClientRect().top : 0;
      if (pp && r.top < Math.max(top, 64)) pp.classList.add("below"); },
    msgReact: async b => { const k = b.dataset.k, id = b.dataset.id, e2 = b.dataset.e, tb = RX_T[k], mine = (T()[tb] || []).find(r => r.msg_id === id && r.user_id === ME); $("layer").innerHTML = ""; closePops();
      try { if (mine) await DB.del(tb, { msg_id: id, user_id: ME }); if (!mine || mine.e !== e2) await DB.ins(tb, { msg_id: id, user_id: ME, e: e2 }); await DB.reload(); render(); } catch (x) { toast(niceErr(x)); } },
    msgReplyTo: b => { $("layer").innerHTML = ""; closePops(); U.reply = { k: b.dataset.k, id: b.dataset.id }; render(); const f = $(b.dataset.k === "g" ? "gm-text" : "dm-text"); f && f.focus(); },
    msgReplyOff: () => { U.reply = null; render(); },
    msgJump: b => { const el = document.querySelector(`.msg[data-mid="${CSS.escape(b.dataset.id)}"] .bub`); if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1400); } else toast("Ta wiadomość została usunięta."); },
    msgPin: async b => { $("layer").innerHTML = ""; const k = b.dataset.k, m = msgOf(k, b.dataset.id); if (!m) return; await run(() => DB.upd(MSG_T[k], { id: m.id }, { pinned: !m.pinned }), m.pinned ? "Odpięto." : "Przypięte na górze rozmowy."); },
    msgCopy: async b => { $("layer").innerHTML = ""; const m = msgOf(b.dataset.k, b.dataset.id); try { await navigator.clipboard.writeText(m.text || ""); toast("Skopiowano."); } catch (e) { toast("Nie udało się skopiować."); } },
    msgDel: b => { $("layer").innerHTML = ""; const k = b.dataset.k; confirmBox("Usunąć wiadomość?", k === "g" ? "Zniknie z czatu rocznika u wszystkich." : "Zniknie z rozmowy u obu osób.", "Usuń", async () => { await run(() => DB.del(MSG_T[k], { id: b.dataset.id }), "Usunięto."); }); },
    // zdjęcie / GIF / wideo z wiadomości na pełnym ekranie
    lightbox: b => { const src = b.dataset.src; if (!src) return; $("layer").innerHTML = `<div class="lightbox" data-act="closeBg"><button class="v-btn lb-x" data-act="closeModal" aria-label="Zamknij">${ic("x")}</button>${isVid(src) ? `<video src="${esc(src)}" controls autoplay playsinline></video>` : `<img src="${esc(src)}" alt="">`}</div>`; },
    // wiadomości głosowe: nagrywanie z mikrofonu (do 2 minut)
    recStart: async b => {
      if (U.rec) return; if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Ta przeglądarka nie nagrywa dźwięku."); return; }
      let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast("Brak dostępu do mikrofonu. Zezwól na niego w ustawieniach przeglądarki."); return; }
      const type = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find(t => MediaRecorder.isTypeSupported(t)) || "";
      const rec = new MediaRecorder(stream, type ? { mimeType: type } : {}), chunks = [];
      rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      U.rec = { k: b.dataset.k, to: b.dataset.to || null, gid: (b.closest("form") || {}).dataset ? b.closest("form").dataset.gid : null, rec, chunks, stream, t0: Date.now() };
      rec.start(250); render();
      U.rec.tm = setInterval(() => { if (!U.rec) return; const sec = Math.floor((Date.now() - U.rec.t0) / 1000), el = $("rec-t"); if (el) el.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} / 2:00`; if (sec >= 120) A.recSend(); }, 300);
    },
    recCancel: () => { const r = U.rec; if (!r) return; U.rec = null; clearInterval(r.tm); try { r.rec.stop(); } catch (e) {} r.stream.getTracks().forEach(t => t.stop()); render(); },
    recSend: async () => {
      const r = U.rec; if (!r) return; U.rec = null; clearInterval(r.tm);
      const blob = await new Promise(res => { r.rec.onstop = () => res(new Blob(r.chunks, { type: (r.rec.mimeType || "audio/webm").split(";")[0] })); try { r.rec.stop(); } catch (e) { res(new Blob(r.chunks, { type: "audio/webm" })); } });
      r.stream.getTracks().forEach(t => t.stop()); render();
      if (Date.now() - r.t0 < 800 || !blob.size) { toast("Za krótka wiadomość. Przytrzymaj chwilę dłużej."); return; }
      // v19: ujednolicony typ pliku (Safari: audio/mp4, Chrome/Android: audio/webm, Firefox: audio/ogg) – inaczej serwer odrzucał nagranie
      const rt = ((blob.type || r.rec.mimeType || "") + "").toLowerCase(), at = /mp4|m4a|aac/.test(rt) ? "audio/mp4" : /ogg/.test(rt) ? "audio/ogg" : "audio/webm";
      const u = URL.createObjectURL(new Blob([blob], { type: at })); MT.set(u, at);
      try { const audio = await DB.upload(u); const rep = U.reply && U.reply.k === r.k ? { reply_to: U.reply.id } : {};
        if (r.k === "g") await DB.ins("group_messages", { gid: r.gid, sender: ME, text: "", audio, ...rep }); else await DB.ins("messages", { sender: ME, recipient: r.to, text: "", audio, ...rep });
        U.reply = null; await DB.reload(); render(); } catch (x) { console.error("voice", x); toast("Nie udało się wysłać nagrania. " + niceErr(x)); } finally { URL.revokeObjectURL(u); }
    },
    exportData: () => exportData(),
    hideCounts: () => { const on = lsGet("studnet.hideCounts") === "1"; lsSet("studnet.hideCounts", on ? "0" : "1"); document.documentElement.classList.toggle("hide-counts", !on); render(); toast(on ? "Liczniki znów widoczne." : "Liczniki ukryte."); },
    verifyForm: () => { const m = meP(), soc = [m.ig && "instagram.com/" + m.ig, m.tiktok && "tiktok.com/@" + m.tiktok, m.linkedin && "linkedin.com/in/" + decodeURIComponent(m.linkedin), m.spotify && "open.spotify.com/" + m.spotify].filter(Boolean).join("\n");
      modal(`${mHead("Podanie o weryfikację")}<form class="modal-b" data-form="verify" id="vf-form">
        <p class="muted small">Sprawdzamy każde podanie ręcznie. Podaj prawdziwe dane, to szybciej pójdzie.</p>
        <div class="field"><label for="vf-c">Typ działalności</label><select id="vf-c" class="input">${VCATS.map(c => `<option>${c}</option>`).join("")}</select></div>
        <div class="field"><label for="vf-n">Nazwa, pod którą jesteś znany(-a)</label><input id="vf-n" class="input" maxlength="80" value="${esc(m.name)}" placeholder="Np. imię i nazwisko, nazwa koła albo marki"></div>
        <div class="field"><label for="vf-l">Sociale i strony (każdy link w nowej linii)</label><textarea id="vf-l" class="input" rows="4" maxlength="600" placeholder="instagram.com/twoj.nick&#10;tiktok.com/@twoj.nick&#10;strona koła albo artykuł o Tobie">${esc(soc)}</textarea><span class="hint">Najlepiej profile, na których widać, że to Ty, i artykuły albo strony, które o Tobie piszą.</span></div>
        <div class="field"><label for="vf-r">Dlaczego ten profil powinien mieć znaczek?</label><textarea id="vf-r" class="input" rows="4" maxlength="1000" placeholder="Np. prowadzę samorząd wydziału, organizuję wydarzenia dla 2000 studentów…"></textarea></div>
        <label class="check"><input type="checkbox" id="vf-ok"> Potwierdzam, że podane informacje są prawdziwe i dotyczą mnie albo organizacji, którą reprezentuję.</label></form>
        <div class="modal-f"><button class="btn primary lg" type="submit" form="vf-form">${ic("send")} Wyślij podanie</button></div>`, { cls: "full" }); },
    verifyDecide: b => { const id = b.dataset.id, ok = b.dataset.v === "1";
      if (ok) { (async () => { await run(async () => { const v = T().verify_requests.find(x => x.id === id); await DB.upd("verify_requests", { id }, { status: "approved", note: "" }); if (v && !hasBadge(v.user_id, "verified")) await DB.ins("user_badges", { user_id: v.user_id, badge: "verified", granted_by: ME }); }, "Zweryfikowano. Niebieski znaczek nadany."); })(); return; }
      modal(`${mHead("Odrzuć wniosek")}<form class="modal-b" data-form="verifyNo" data-id="${esc(id)}"><div class="field"><label for="vn-x">Powód (zobaczy go wnioskujący, opcjonalnie)</label><textarea id="vn-x" class="input" maxlength="300" placeholder="Np. Za mało informacji o działalności. Dodaj linki i spróbuj za miesiąc."></textarea></div><button class="btn danger lg">Odrzuć wniosek</button></form>`, { cls: "sm" }); },
    verifyGrant: b => confirmBox("Przyznać niebieski znaczek?", "Profil będzie oznaczony jako zweryfikowany.", "Przyznaj", async () => { await run(() => DB.ins("user_badges", { user_id: b.dataset.id, badge: "verified", granted_by: ME }), "Znaczek przyznany."); }),
    verifyRevoke: b => confirmBox("Odebrać niebieski znaczek?", "Profil przestanie być zweryfikowany. Osoba może złożyć nowe podanie.", "Odbierz", async () => { await run(() => DB.del("user_badges", { user_id: b.dataset.id, badge: "verified" }), "Znaczek odebrany."); }),
    notifPerm: async () => { if (!("Notification" in window)) { toast("Ta przeglądarka nie obsługuje powiadomień."); return; }
      const r = await Notification.requestPermission(); render(); toast(r === "granted" ? "Gotowe. Powiadomienia pojawią się na tym urządzeniu, gdy Studnet jest otwarty w tle." : "Powiadomienia zablokowane. Zmienisz to w ustawieniach przeglądarki."); },
    installApp: async () => { closePops(); const ev = U.installEv; if (!ev) { installHelp(); return; } ev.prompt(); let ok = false; try { ok = (await ev.userChoice).outcome === "accepted"; } catch (e) {} U.installEv = null; if (ok) lsSet("studnet.installHide", String(Date.now())); render(); },
    hideInstall: () => { lsSet("studnet.installHide", String(Date.now())); render(); },
    pushToggle: async b => { b.disabled = true; try { if (U.pushOn) { await pushDisable(); toast("Powiadomienia wyłączone na tym urządzeniu."); } else if (await pushEnable()) toast("Gotowe. Powiadomienia przyjdą też, gdy Studnet jest zamknięty."); } catch (x) { toast(niceErr(x)); } render(); },
    pushPref: async b => { const cur = pushPrefs(), k = b.dataset.k; await run(() => DB.ups("push_prefs", { ...cur, [k]: !cur[k], user_id: ME, updated_at: new Date().toISOString() }, "user_id")); },
    pushAskYes: async () => { closeModal(); lsSet("studnet.pushAsked", "1"); try { if (await pushEnable()) toast("Gotowe. Powiadomienia włączone."); } catch (x) { toast(niceErr(x)); } render(); },
    pushAskNo: () => { lsSet("studnet.pushAsked", "1"); closeModal(); toast("Włączysz je w Ustawieniach → Powiadomienia push."); },
    icMore: b => {
      const txt = (($("ic-text") || {}).value || "").trim(), img = U.ic.img, anon = U.ic.anon, v = b.dataset.v;
      U.ic = { open: false, img: null, anon: false }; const el = document.querySelector(".icomp"); if (el) el.outerHTML = icompHTML();
      composeModal(v === "poll" || v === "sched" ? { fromInline: true } : { type: v, fromInline: true }); const c = comp(); c.img = img;
      if (v === "poll") c.poll = { options: ["", ""] };
      if (v === "sched") { if (anon) { toast("Post incognito nie może być zaplanowany."); } else { const d = new Date(Date.now() + 3600000); d.setMinutes(0, 0, 0); c.sched = true; c.schedVal = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); } }
      if (anon && v !== "Wydarzenie" && v !== "sched") c.anon = true;
      rerenderCompose(); const f = $("cmp-text"); if (f && txt) { f.value = txt; updCount(); } ($("cmp-title") || f).focus();
    },
    joinChat: async b => { try { await DB.del("chat_leaves", { user_id: ME, gid: b.dataset.gid }); await DB.reload(); render(); toast("Wróciłeś do czatu."); } catch (x) { toast(niceErr(x)); } },
    leaveChat: b => { $("layer").innerHTML = ""; return confirmBox("Opuścić czat grupowy?", "Zostajesz w grupie i dalej dostajesz jej oznaczenia. Do czatu wrócisz w szczegółach grupy.", "Opuść czat", async () => { try { await DB.ins("chat_leaves", { user_id: ME, gid: b.dataset.gid }); await DB.reload(); go("dm"); toast("Wyszedłeś z czatu."); } catch (x) { toast(niceErr(x)); } }); },
    groupMenu: b => { const gid = b.dataset.gid, m = chatMuted("gp:" + gid);
      modal(`${mHead("Opcje grupy")}<div class="modal-b"><div class="cm-box">${m ? `<div class="menu" style="padding:0"><button data-act="gMute" data-gid="${esc(gid)}" data-h="0">${ic("bell")} Wyłącz wyciszenie</button></div>` : `<span class="label" style="display:block;margin:4px 0 8px">Wycisz posty i oznaczenia grupy</span><div class="chips" style="flex-wrap:wrap">${[["1", "1 godz."], ["8", "8 godz."], ["168", "Tydzień"], ["-1", "Do odwołania"]].map(([h, l]) => `<button class="chip" data-act="gMute" data-gid="${esc(gid)}" data-h="${h}">${l}</button>`).join("")}</div>`}
        <div class="pop-sep" style="margin:12px 0"></div><div class="menu" style="padding:0"><button class="danger" data-act="leaveGroup" data-gid="${esc(gid)}">${ic("out")} Opuść grupę</button></div></div><p class="hint" style="margin-top:10px">Wyciszona grupa: zostajesz w niej, ale nie dostajesz powiadomień o jej postach i oznaczeniach. Po wyjściu wrócisz z listy „Grupy, z których wyszedłeś”.</p></div>`, { cls: "sm" }); },
    gMute: async b => { const h = +b.dataset.h, chat = "gp:" + b.dataset.gid; closeModal();
      try { if (!h) await DB.del("chat_mutes", { user_id: ME, chat }); else await DB.ups("chat_mutes", { user_id: ME, chat, until: h < 0 ? null : new Date(Date.now() + h * 3600000).toISOString(), sound: false }, "user_id,chat"); await DB.reload(); render(); toast(h ? "Grupa wyciszona." : "Wyciszenie wyłączone."); } catch (x) { toast(niceErr(x)); } },
    joinGroup: async b => { try { await DB.del("chat_leaves", { user_id: ME, gid: b.dataset.gid }).catch(() => {}); await DB.del("group_leaves", { user_id: ME, gid: b.dataset.gid }); await DB.reload(); render(); toast("Wróciłeś do grupy."); } catch (x) { toast(niceErr(x)); } },
    leaveGroup: b => { $("layer").innerHTML = ""; return confirmBox("Opuścić grupę?", "Wychodzisz z grupy i z jej czatu. Nie dostaniesz też oznaczeń tej grupy. Możesz wrócić w każdej chwili.", "Opuść grupę", async () => { try { await DB.ins("group_leaves", { user_id: ME, gid: b.dataset.gid }); await DB.reload(); go("groups"); toast("Wyszedłeś z grupy i z jej czatu. Wrócisz z listy „Grupy, z których wyszedłeś”."); } catch (x) { toast(niceErr(x)); } }); },
    mpick: b => mentionPick(b),
    pop: b => { const w = b.closest(".popwrap"), was = w.querySelector(".pop"); closePops(); if (!was) w.insertAdjacentHTML("beforeend", b.dataset.v === "bell" ? bellPop() : b.dataset.v === "sort" ? sortPop() : mePop()); },
    setSort: b => { U.feedN = 25; lsSet("studnet.sort", b.dataset.v); closePops(); render(); },
    back: () => { if (history.length > 1) history.back(); else go("home"); },
    soon: () => toast("Ogłoszenia (kupię, sprzedam, oddam, mieszkanie) wejdą w wersji 1.1."),
    tab: b => { U.feedN = 25; lsSet("studnet.tab", b.dataset.v); render(); },
    toggleTheme: () => { const t = effectiveTheme() === "dark" ? "light" : "dark"; lsSet("studnet.theme", t); applyTheme(t); render(); },
    theme: b => { lsSet("studnet.theme", b.dataset.v); applyTheme(b.dataset.v); render(); },
    addSheet: () => addSheet(),
    kind: b => { U.feedN = 25; U.kind = b.dataset.v; render(); },
    kindNext: () => { U.feedN = 25; const i = KINDS.findIndex(k => k[0] === (U.kind || "all")); U.kind = KINDS[(i + 1) % KINDS.length][0]; render(); },
    sort: () => { lsSet("studnet.sort", lsGet("studnet.sort") === "pop" ? "new" : "pop"); render(); },
    cmpAs: b => { comp().asTeam = b.dataset.v === "team"; rerenderCompose(); },
    stAs: b => { U.storyAs = b.dataset.v; $("st-as").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); },
    adminPost: () => composeModal({ official: true }),
    adminStory: () => newStoryModal(true),
    obNotif: b => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"),
    obSkip: () => { obSaveNotif(); U.photoStep = false; root.innerHTML = ""; if (U.afterOnb) { const v = U.afterOnb; U.afterOnb = null; history.replaceState(null, "", pathOf(v)); } render(); window.scrollTo(0, 0); toast("Witaj na Studnecie!"); },
    obPhotoSave: async b => { obSaveNotif();
      const er = $("ph-err"), ig = normIg($("ph-ig").value);
      if (ig === false) { er.textContent = "Instagram: sam nick, tylko litery, cyfry, kropka i podkreślnik."; er.hidden = false; return; }
      b.disabled = true;
      try {
        const patch = {}; if (ig) patch.ig = ig;
        if (U.edit.avatar) patch.avatar = await DB.upload(U.edit.avatar);
        if (U.edit.cover) patch.cover = await DB.upload(U.edit.cover);
        if (Object.keys(patch).length) await DB.upd("profiles", { id: ME }, patch);
        await DB.reload(); A.obSkip();
      } catch (x) { b.disabled = false; er.textContent = niceErr(x); er.hidden = false; }
    },
    compose: b => composeModal(b && b.dataset && b.dataset.type ? { type: b.dataset.type } : {}),
    closeModal: () => closeModal(),
    closeBg: (b, e) => { if (e.target === b) closeModal(); },
    openUser: b => go("u-" + b.dataset.id),
    searchFor: b => { U.q = b.dataset.q; U.searchTab = "posts"; go("search"); },
    clearSearch: () => { U.q = ""; U.noKeep.add("main-q"); render(); $("main-q") && $("main-q").focus(); },
    searchTab: b => { U.searchTab = b.dataset.v; render(); },
    rmImg: b => { if (b.dataset.k === "modal") { comp().img = null; rerenderCompose(); } else if (b.dataset.k === "gm") { delete U.comp.gm; render(); } else { delete U.comp.dm; render(); } },
    delDate: b => confirmBox("Usunąć termin?", "Zniknie z kalendarza całego rocznika.", "Usuń", async () => { try { await DB.del("group_events", { id: b.dataset.id }); await DB.reload(); render(); toast("Termin usunięty."); } catch (x) { toast(niceErr(x)); } }),
    confirmOk: () => { const f = U.confirmFn; U.confirmFn = null; closeModal(); if (f) f(); },
    hashtag: b => { U.q = "#" + b.dataset.v; U.searchTab = "posts"; go("search"); },
    toggleDnd: () => { const on = !dnd(); lsSet("studnet.dnd." + ME, on ? "1" : "0"); closePops(); render(); toast(on ? "Tryb sesji włączony. Wyciszamy wszystko poza terminami i czatem rocznika." : "Tryb sesji wyłączony."); },
    gmPoll: () => { U.gmPoll = !U.gmPoll; render(); if (U.gmPoll && $("gp-q")) $("gp-q").focus(); },
    gmPollSend: async b => {
      const q = $("gp-q").value.trim(), opts = [0, 1, 2, 3].map(i => $("gp-o" + i).value.trim()).filter(Boolean);
      if (!q) { toast("Wpisz pytanie."); $("gp-q").focus(); return; }
      if (opts.length < 2) { toast("Ankieta potrzebuje co najmniej 2 opcji."); return; }
      try { await DB.ins("group_messages", { gid: b.dataset.gid, sender: ME, text: q, poll: { options: opts } }); U.gmPoll = false; ["gp-q", "gp-o0", "gp-o1", "gp-o2", "gp-o3"].forEach(id => U.noKeep.add(id)); await DB.reload(); render(); }
      catch (x) { toast(niceErr(x)); }
    },
    gmVote: async b => {
      const id = b.dataset.id, opt = +b.dataset.opt, mine = T().gm_votes.find(v => v.msg_id === id && v.user_id === ME);
      try { if (mine) await DB.del("gm_votes", { msg_id: id, user_id: ME }); if (!mine || mine.opt !== opt) await DB.ins("gm_votes", { msg_id: id, user_id: ME, opt }); await DB.reload(); render(); }
      catch (x) { toast(niceErr(x)); }
    },
    bestReply: async b => { const p = POST(b.dataset.id), v = p.best_reply === b.dataset.c ? null : b.dataset.c; await run(() => DB.upd("posts", { id: p.id }, { best_reply: v }), v ? "Oznaczone jako najlepsza odpowiedź. Autor dostaje punkt pomocy." : "Cofnięto."); },
    simOpen: b => { closeModal(); go("post-" + b.dataset.id); },
    revStar: b => { U.revRating = +b.dataset.v; document.querySelectorAll(".star-pick button").forEach(x => x.classList.toggle("on", +x.dataset.v <= U.revRating)); },
    matLike: async b => { const id = b.dataset.id, on = T().material_likes.some(l => l.material_id === id && l.user_id === ME); await run(() => on ? DB.del("material_likes", { material_id: id, user_id: ME }) : DB.ins("material_likes", { material_id: id, user_id: ME })); },
    delMat: b => { const mm = T().materials.find(x => x.id === b.dataset.id); if (mm && mm.author !== ME && isStaff()) return modDelModal("material", mm.id); return confirmBox("Usunąć materiał?", "Plik zniknie z przedmiotu.", "Usuń", async () => { await run(() => DB.del("materials", { id: b.dataset.id }), "Usunięto."); }); },
    delReview: b => isStaff() ? modDelModal("review", b.dataset.id) : confirmBox("Usunąć opinię?", "Opinia zniknie na zawsze.", "Usuń", async () => { await run(() => DB.del("subject_reviews", { id: b.dataset.id }), "Usunięto."); }),
    // zaproszenie do rocznika: link z danymi rocznika, po rejestracji nowa osoba ląduje w tej samej grupie
    invite: async () => {
      const url = inviteLink();
      if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: "Studnet", text: "Wbijaj na Studnet. Załóż konto z tego linku, to odpalimy czat naszego rocznika:", url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(url); toast("Link do Twojego rocznika skopiowany. Wyślij go ludziom z roku."); } catch (e) { modal(`${mHead("Link do rocznika")}<div class="modal-b"><p class="muted small">Skopiuj i wyślij ludziom z roku:</p><input class="input" readonly value="${esc(url)}"></div>`, { cls: "sm" }); }
    },
    dmAccept: async b => { const id = b.dataset.id; try { await DB.ups("dm_status", { user_id: ME, other: id, status: "accepted" }, "user_id,other"); await DB.reload(); U.dmTab = "main"; render(); toast("Zaakceptowano. Rozmowa jest w Głównych."); } catch (x) { toast(niceErr(x)); } },
    dmIgnore: async b => { const id = b.dataset.id; try { await DB.ups("dm_status", { user_id: ME, other: id, status: "ignored" }, "user_id,other"); await DB.reload(); go("dm"); toast("Zignorowano. Ta rozmowa zniknęła z listy."); } catch (x) { toast(niceErr(x)); } },
    editRanks: b => { const p = P(b.dataset.id); if (!p) return;
      modal(`${mHead("Rangi: " + esc(p.name))}<div class="modal-b"><p class="muted small">@${esc(p.pseudo)} · UID ${esc(String(uidOf(p.id) || "?"))} · ${esc(p.kier)}${p.uni ? " · " + esc(p.uni) : ""}</p>
        ${RANKS.filter(([k]) => k !== "verified").map(([k, l, i]) => `<div class="pref"><span class="row" style="gap:10px"><span class="pbadge ${k}">${ic(i)}${l}</span></span><button class="toggle" data-act="toggleRank" data-id="${esc(p.id)}" data-k="${k}" aria-pressed="${hasBadge(p.id, k)}" aria-label="${l}"></button></div>`).join("")}
        <div class="pref"><span class="row" style="gap:10px"><span class="pbadge tutor ok">${CAP_IC}Korepetytor<i>${ic("check")}</i></span><span class="muted small">zweryfikowany</span></span><button class="toggle" data-act="tutorSet" data-id="${esc(p.id)}" aria-pressed="${!!(isTutor(p) && p.tutor_verified)}" aria-label="Zweryfikowany korepetytor"></button></div>
        ${(() => { const g = groupsOf(p, true).find(x => x.key === "c"); if (!g) return ""; const on = starostaOf(g) === p.id;
          return `<div class="pref"><span class="row" style="gap:10px"><span class="pbadge star">${CROWN}Starosta</span><span class="muted small">${esc(g.name)}</span></span><button class="toggle" data-act="starAdmin" data-gid="${esc(g.gid)}" data-id="${esc(p.id)}" aria-pressed="${on}" aria-label="Starosta rocznika"></button></div>`; })()}
        <p class="muted small">Szarą odznakę „Korepetytor” (niezweryfikowany) każdy ustawia sam przy rejestracji albo w profilu. Tu zmieniasz ją na fioletową z ptaszkiem (zweryfikowany przez Studnet) – także komuś, kto szarej nie ma. Niebieski znaczek nadajesz w zakładce „Prośby o weryfikację”. Ambasador rocznika: może zmienić zdjęcie i tło swojej grupy rocznika.</p></div>`, { cls: "sm" }); },
    starAdmin: async b => { const { gid, id } = b.dataset, on = b.getAttribute("aria-pressed") === "true";
      try { await DB.rpc("starosta_set", { p_gid: gid, p_user: on ? null : id }); DB.mark("group_roles"); await DB.reload(); render(); closeModal(); toast(on ? "Ranga odebrana – starostą jest teraz osoba najdłużej w roczniku." : "Starosta ustawiony."); } catch (x) { toast(niceErr(x)); } },
    tutorSet: async b => { const id = b.dataset.id, p = P(id), on = !!(p && isTutor(p) && p.tutor_verified);
      try { await DB.rpc("tutor_set", { p_user: id, p_on: !on }); DB.mark("profiles"); await DB.reload(); b.setAttribute("aria-pressed", String(!on)); render(); toast(on ? "Weryfikacja korepetytora cofnięta." : "Korepetytor zweryfikowany."); } catch (x) { toast(niceErr(x)); } },
    toggleRank: async b => { const id = b.dataset.id, k = b.dataset.k, on = hasBadge(id, k);
      try { if (on) await DB.del("user_badges", { user_id: id, badge: k }); else await DB.ins("user_badges", { user_id: id, badge: k, granted_by: ME }); await DB.reload(); b.setAttribute("aria-pressed", !on); render(); toast(on ? "Ranga odebrana." : "Ranga nadana."); } catch (x) { toast(niceErr(x)); } },
    ticketDone: async b => { await run(() => DB.upd("support_tickets", { id: b.dataset.id }, { done: b.dataset.v === "1" })); },
    contact: () => { const em = (window.STUDNET_CONFIG || {}).SUPPORT_EMAIL;
      modal(`${mHead("Skontaktuj się z nami")}<form class="modal-b" data-form="ticket" id="tk-form">
        <div class="field"><label for="tk-t">Temat</label><select id="tk-t" class="input">${["Konto i logowanie", "Coś nie działa (błąd)", "Pomysł na Studnet", "Zgłoszenie osoby lub treści", "Inne"].map(x => `<option>${x}</option>`).join("")}</select></div>
        <div class="field"><label for="tk-b">Opisz, co się dzieje</label><textarea id="tk-b" class="input" maxlength="2000" rows="6" placeholder="Co robiłeś, co się stało i czego się spodziewałeś?"></textarea></div>
        <div class="field"><label for="tk-e">Twój mail do odpowiedzi</label><input id="tk-e" class="input" type="email" maxlength="120" value="${esc(DB.user.email)}"></div>
        <p class="muted small">Wiadomość trafia do administracji Studnetu${em ? ` (${esc(em)})` : ""}. Odpowiemy na podany mail.</p></form>
        <div class="modal-f"><button class="btn primary lg" type="submit" form="tk-form">${ic("send")} Wyślij</button></div>`, { cls: "sm" }); },
    groupStyle: b => { U.gstyle = { gid: b.dataset.gid };
      modal(`${mHead("Wygląd grupy")}<div class="modal-b"><p class="muted small">Zdjęcie i tło zobaczą wszyscy z rocznika.</p>
        <div class="row"><label class="btn" for="gs-a">${ic("image")} Zdjęcie grupy</label><input id="gs-a" type="file" accept="image/*" class="sr" data-file="gavatar"><label class="btn" for="gs-c">${ic("image")} Tło grupy</label><input id="gs-c" type="file" accept="image/*" class="sr" data-file="gcover"></div>
        <div id="gs-prev" class="muted small">Nie wybrano zdjęć.</div></div>
        <div class="modal-f"><button class="btn primary lg" data-act="groupStyleSave">Zapisz</button></div>`, { cls: "sm" }); },
    groupStyleSave: async b => { const st = U.gstyle || {}; if (!st.avatar && !st.cover) { toast("Wybierz zdjęcie albo tło."); return; } b.disabled = true;
      try { const cur = T().group_meta.find(x => x.gid === st.gid) || {}; const row = { gid: st.gid, avatar: st.avatar ? await DB.upload(st.avatar) : cur.avatar || null, cover: st.cover ? await DB.upload(st.cover) : cur.cover || null, updated_by: ME };
        await DB.ups("group_meta", row, "gid"); $("layer").innerHTML = ""; await DB.reload(); render(); toast("Wygląd grupy zapisany."); } catch (x) { b.disabled = false; toast(niceErr(x)); } },
    rsvp: async b => {
      const id = b.dataset.id, going = b.dataset.v === "1", mine = rsvps(id).find(r => r.user_id === ME);
      try {
        if (mine) await DB.del("event_rsvp", { post_id: id, user_id: ME });
        if (!mine || mine.going !== going) await DB.ins("event_rsvp", { post_id: id, user_id: ME, going });
        await DB.reload(); render();
      } catch (x) { toast(niceErr(x)); }
    },
    schedOn: () => { const c = comp(); if (c.anon) { toast("Post incognito nie może być zaplanowany."); return; } c.sched = true; const d = new Date(Date.now() + 3600000); d.setMinutes(0, 0, 0); c.schedVal = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); rerenderCompose(); },
    schedOff: () => { const c = comp(); c.sched = false; rerenderCompose(); },
    cmpType: b => { const c = comp(); c.type = b.dataset.v; if (c.type === "Wydarzenie") { c.poll = null; c.anon = false; } rerenderCompose(); },
    togglePoll: () => { const c = comp(); c.poll = c.poll ? null : { options: ["", ""] }; rerenderCompose(); },
    addOpt: () => { const c = comp(); if (c.poll.options.length < 4) c.poll.options.push(""); rerenderCompose(); },
    toggleAnon: () => { const c = comp(); if (c.type === "Wydarzenie" && !c.anon) { toast("Wydarzenie nie może być incognito: ludzie muszą wiedzieć, kto zaprasza."); return; } c.anon = !c.anon; rerenderCompose(); },
    drafts: () => {
      const d = drafts(), t = (($("cmp-title") || {}).value || "").trim(), x = (($("cmp-text") || {}).value || "").trim(), cur = [t, x].filter(Boolean).join("\n");
      U.draftReturn = { text: cur, ctx: U.modalCtx, c: { ...comp() } };
      U.modalCtx = null;
      modal(`<div class="modal-h"><button class="ib" data-act="draftsBack" aria-label="Wróć">${ic("back")}</button><h2>Szkice</h2></div><div class="modal-b">${cur ? `<button class="btn" data-act="saveDraft">${ic("file")} Zapisz obecny tekst jako szkic</button>` : ""}
        ${d.length ? d.map(y => `<div class="card card-p stack" style="gap:10px"><p class="p-text">${esc(y.text)}</p><div class="row"><span class="faint small">${ago(y.ts, true)}</span><span class="spacer"></span><button class="btn sm primary" data-act="useDraft" data-id="${y.id}">Użyj</button><button class="btn sm" data-act="delDraft" data-id="${y.id}">Usuń</button></div></div>`).join("") : `<p class="muted">Nie masz szkiców. Niedokończony post zapisze się sam, gdy zamkniesz okno.</p>`}</div>`, { cls: "full", locked: true });
    },
    draftsBack: () => { const r = U.draftReturn || {}; U.draftReturn = null; U.modalCtx = r.ctx || {}; U.comp.modal = r.c || undefined; modal(composeInner(), { cls: "full" }); if ($("cmp-text")) { $("cmp-text").value = r.text || ""; updCount(); } },
    saveDraft: () => { const r = U.draftReturn || {}; if (r.text) saveDraft(r.text); r.text = ""; U.draftReturn = r; toast("Szkic zapisany."); A.draftsBack(); },
    useDraft: b => { const d = drafts().find(x => x.id === b.dataset.id); if (!d) return; lsSet(draftsKey(), JSON.stringify(drafts().filter(x => x.id !== d.id))); const r = U.draftReturn || {}; r.text = d.text; r.c = { ...(r.c || {}), type: "Post" }; U.draftReturn = r; A.draftsBack(); },
    delDraft: b => { lsSet(draftsKey(), JSON.stringify(drafts().filter(x => x.id !== b.dataset.id))); const r = U.draftReturn; U.modalCtx = r ? r.ctx : null; U.comp.modal = r ? r.c : undefined; A.drafts(); if (r) { U.draftReturn = r; } },

    like: async b => { const id = b.dataset.id; await run(() => liked(id) ? DB.del("likes", { post_id: id, user_id: ME }) : DB.ins("likes", { post_id: id, user_id: ME })); },
    bookmark: async b => { const id = b.dataset.id, on = saved(id); await run(() => on ? DB.del("bookmarks", { post_id: id, user_id: ME }) : DB.ins("bookmarks", { post_id: id, user_id: ME }), on ? "Usunięto z zapisanych." : "Zapisano. Znajdziesz to w „Zapisane”."); },
    reply: b => { const p = POST(b.dataset.id); if (route().v === "post" && route().arg === p.id) { U.replyTo = null; render(); $("cm-text") && $("cm-text").focus(); return; } if (!canReply(p)) { toast(policyLock[p.reply_policy]); return; } go("post-" + p.id); setTimeout(() => $("cm-text") && $("cm-text").focus(), 50); },
    replyTo: b => { U.replyTo = b.dataset.id; render(); $("cm-text") && $("cm-text").focus(); },
    cancelReplyTo: () => { U.replyTo = null; render(); },
    repostMenu: b => { const id = b.dataset.id; menu([[reposted(id) ? "unrepost" : "repost", reposted(id) ? "Cofnij podanie dalej" : "Podaj dalej obserwującym", "repost", { id }], ["quote", "Cytuj z komentarzem", "quote", { id }]]); },
    repost: async b => { $("layer").innerHTML = ""; await run(() => DB.ins("reposts", { post_id: b.dataset.id, user_id: ME }), "Podano dalej Twoim obserwującym."); },
    unrepost: async b => { $("layer").innerHTML = ""; await run(() => DB.del("reposts", { post_id: b.dataset.id, user_id: ME }), "Cofnięto."); },
    quote: b => composeModal({ quote: b.dataset.id }),
    postMenu: b => {
      const p = POST(b.dataset.id); if (!p) return;
      const mine = isMine(p), a = authorOf(p), items = [], mod = [];
      const leftMin = EDIT_MIN - (Date.now() - new Date(p.created_at).getTime()) / 60000;
      const planned = p.author === ME && p.publish_at && new Date(p.publish_at) > Date.now();
      if (mine) {
        if (!p.parent_id) items.push(["postStats", "Aktywność wpisu", "chart", { id: p.id }]);
        if (p.author === ME && !p.parent_id) items.push(meP().pinned_post === p.id ? ["pinProfile", "Odepnij z profilu", "pin", { id: p.id, v: "0" }] : ["pinProfile", "Przypnij na profilu", "pin", { id: p.id, v: "1" }]);
        if (planned) items.push(["schedEdit", "Edytuj zaplanowany post", "clock", { id: p.id }]);
        else if (leftMin > 0) items.push(["editPost", `Edytuj (zostało ${Math.ceil(leftMin)} min)`, "pen", { id: p.id }]);
        items.push("-");
      } else if (a && a.team) items.push(["openUser", "Profil Studnetu", "user", { id: a.id }], "-");
      else if (a) {
        items.push(following(ME).has(a.id) ? ["menuUnfollow", "Przestań obserwować @" + a.pseudo, "user", { id: a.id }] : ["menuFollow", "Obserwuj @" + a.pseudo, "users", { id: a.id }], ["dmUser", "Napisz do @" + a.pseudo, "chat", { id: a.id }], "-");
      }
      if (!mine && !p.parent_id) items.push(["hidePost", "Nie interesuje mnie", "eye", { id: p.id }]);
      if (!mine && a && !a.team) items.push(isMuted(a.id) ? ["unmuteUser", "Wyłącz wyciszenie @" + a.pseudo, "mute", { id: a.id }] : ["mute", "Wycisz @" + a.pseudo, "mute", { id: a.id }], ["block", "Zablokuj @" + a.pseudo, "lock", { id: a.id }, "danger"]);
      if (!mine) items.push("-", ["report", "Zgłoś", "flag", { id: p.id }]);
      if (!mine && !isStaff() && !p.note) items.push(["noteProp", "Zaproponuj sprostowanie", "info", { id: p.id }]);
      items.push("-", ["copyLink", "Kopiuj link", "link", { id: p.id }], ["share", "Udostępnij", "share", { id: p.id }]);
      if (mine && (p.img || splitGif(p.text).gif) && !p.nsfw) items.push(["markNsfw", "Oznacz jako 18+ (rozmyj)", "eye", { id: p.id }]);
      if (mine) items.push("-", ["delPost", "Usuń post", "trash", { id: p.id }, "danger"]);
      // moderacja – na PC w podmenu „Moderacja ›”, na telefonie jako osobna sekcja
      if (isStaff() && !mine && (p.img || splitGif(p.text).gif) && !p.nsfw) mod.push(["markNsfw", "Oznacz jako 18+ (rozmyj)", "eye", { id: p.id }]);
      if (isAdmin()) {
        mod.push(["noteEdit", p.note ? "Edytuj sprostowanie" : "Dodaj sprostowanie", "info", { id: p.id }]);
        if (!p.parent_id) mod.push(["pinGlobal", p.pinned_global ? "Zdejmij komunikat / odepnij" : "Przypnij jako komunikat", "mega", { id: p.id }]);
      }
      if (isStaff() && p.held) mod.push(["restoreHeld", "Przywróć (odrzuć zgłoszenia)", "check", { id: p.id }]);
      if (isStaff() && !mine) mod.push("-", ["adminDelPost", isAdmin() ? "Usuń (admin)" : "Usuń (moderacja)", "trash", { id: p.id }, "danger"]);
      if (isStaff() && !mine && a && !a.team && canBan(P(a.id))) mod.push(["setBan", P(a.id).banned ? "Odblokuj konto @" + a.pseudo : "Zablokuj konto @" + a.pseudo, "lock", { id: a.id, v: P(a.id).banned ? "0" : "1" }, "danger"]);
      if (mod.length) items.push("-", ["__sub", "Moderacja", "shield", mod]);
      menu(items, b);
    },

    pmSub: b => { b.closest(".pm-sub").classList.toggle("open"); },
    menuFollow: async b => { $("layer").innerHTML = ""; await A.follow(b); },
    menuUnfollow: async b => { $("layer").innerHTML = ""; const p = P(b.dataset.id); await run(() => DB.del("follows", { follower: ME, followee: b.dataset.id }), `Nie obserwujesz już @${p ? p.pseudo : ""}.`); },
    // Aktywność wpisu (tylko autor): liczniki z bazy + kto zaliczył
    postStats: b => { const p = POST(b.dataset.id); if (!p) return;
      const v = p.c_views || 0, lk = p.c_likes || 0, rp = p.c_reposts || 0, rq = p.c_replies || 0, qt = p.c_quotes || 0, rate = v ? Math.min(100, (lk + rp + rq + qt) / v * 100) : 0;
      const likers = T().likes.filter(l => l.post_id === p.id && l.user_id !== ME).sort((x, y) => String(y.created_at || "").localeCompare(String(x.created_at || "")));
      const n = x => x.toLocaleString("pl-PL"), first = splitTitle(p.text || "")[0] || (p.img ? "Zdjęcie" : "Post");
      modal(`${mHead("Aktywność wpisu")}<div class="modal-b"><p class="muted small" style="margin:-4px 0 12px">„${esc(first.slice(0, 70))}${first.length > 70 ? "…" : ""}” · ${esc(ago(p.created_at, true))}</p>
        <div class="ps-tiles"><div class="ps-tile big">${ic("chart")}<div><b>${n(v)}</b><span>${plural(v, "wyświetlenie", "wyświetlenia", "wyświetleń")}</span><div class="ps-bar"><i style="width:${Math.max(rate, v ? 3 : 0).toFixed(1)}%"></i></div><span>${rate.toFixed(1).replace(".", ",")}% osób, które go zobaczyły, zareagowało</span></div></div>
          <div class="ps-tile"><b>${n(lk)}</b><span>👍 Zaliczam</span></div><div class="ps-tile"><b>${n(rq)}</b><span>💬 Odpowiedzi</span></div><div class="ps-tile"><b>${n(rp)}</b><span>🔁 Podania dalej</span></div><div class="ps-tile"><b>${n(qt)}</b><span>❝ Cytaty</span></div></div>
        ${likers.length ? `<span class="ps-cap">Kto zaliczył · ${n(likers.length)}</span>${likers.slice(0, 30).map(l => { const x = P(l.user_id); return x ? `<button class="ps-row" data-act="openUser" data-id="${esc(x.id)}">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}${l.created_at ? " · " + esc(ago(l.created_at)) : ""}</small></span><em>👍</em></button>` : ""; }).join("")}${likers.length > 30 ? `<p class="muted small" style="text-align:center">…i ${n(likers.length - 30)} więcej</p>` : ""}` : `<p class="muted small" style="text-align:center;margin:6px 0">Nikt jeszcze nie zaliczył.</p>`}
        <p class="muted small" style="text-align:center;margin:12px 0 0">Widzisz to tylko Ty.</p></div>`, { cls: "sm" }); },
    // propozycja sprostowania (każdy) → moderacja
    noteProp: b => { const p = POST(b.dataset.id); if (!p) return; const a = authorOf(p);
      if ((T().note_proposals || []).some(x => x.post_id === p.id && x.user_id === ME && x.status === "pending")) { $("layer").innerHTML = ""; toast("Twoja propozycja do tego posta już czeka na moderację."); return; }
      modal(`${mHead("Zaproponuj sprostowanie")}<form class="modal-b" data-form="noteProp" data-id="${esc(p.id)}">
        <div class="np-post"><b>${a ? "@" + esc(a.pseudo || "studnet") : "Post incognito"}</b><p>„${esc((p.text || "").slice(0, 160))}${(p.text || "").length > 160 ? "…" : ""}”</p></div>
        <div class="field"><label for="np-t">Co jest nie tak i jak jest naprawdę?</label><textarea id="np-t" class="input" rows="4" maxlength="280" required placeholder="Krótko i rzeczowo – bez ocen autora"></textarea></div>
        <div class="field"><label for="np-s">Źródło <span class="muted small">(link – regulamin, strona uczelni, ustawa; opcjonalnie)</span></label><input id="np-s" class="input" maxlength="300" placeholder="https://"></div>
        <p class="hint">Propozycja trafia do moderacji. Jeśli ją przyjmie, pod postem pojawi się <b>Sprostowanie</b>. Autor nie zobaczy, kto je zaproponował.</p>
        <p class="err" id="np-err" hidden></p><button class="btn primary lg">Wyślij do moderacji</button></form>`, { cls: "sm" }); },
    // „Nie interesuje mnie”: znika z feedu, algorytm rzadziej pokazuje tę osobę
    hidePost: async b => { $("layer").innerHTML = ""; const p = POST(b.dataset.id); if (!p) return;
      U.justHid = U.justHid || new Set(); U.justHid.add(p.id);
      try { await DB.ins("post_hides", { user_id: ME, post_id: p.id, author: p.anon ? null : p.author }); await DB.reload(); render(); } catch (x) { U.justHid.delete(p.id); toast(niceErr(x)); } },
    unhidePost: async b => { try { await DB.del("post_hides", { user_id: ME, post_id: b.dataset.id }); U.justHid && U.justHid.delete(b.dataset.id); await DB.reload(); render(); toast("Przywrócono post."); } catch (x) { toast(niceErr(x)); } },
    hideMute: async b => { U.justHid && U.justHid.delete(b.dataset.post); await A.mute(b); },
    // panel admina: propozycje sprostowań
    npAccept: async b => { const x = (T().note_proposals || []).find(y => y.id === b.dataset.id); if (!x) return; await npDecide(x, npText(x)); },
    npEdit: b => { const x = (T().note_proposals || []).find(y => y.id === b.dataset.id); if (!x) return; U.npAcc = x.id;
      modal(`${mHead("Sprostowanie od adminów")}<form class="modal-b" data-form="note" data-id="${esc(x.post_id)}"><p class="muted small">Popraw tekst propozycji i zapisz – pojawi się w ramce pod postem dla wszystkich.</p><label class="sr" for="nt">Treść</label><textarea id="nt" class="input" maxlength="300" autofocus>${esc(npText(x))}</textarea><button class="btn primary lg">Zapisz i przyjmij</button></form>`, { cls: "sm" }); },
    npReject: async b => { await run(() => DB.upd("note_proposals", { id: b.dataset.id }, { status: "rejected", decided_by: ME }), "Odrzucono propozycję."); },
    pinProfile: async b => { $("layer").innerHTML = ""; await run(() => DB.upd("profiles", { id: ME }, { pinned_post: b.dataset.v === "1" ? b.dataset.id : null }), b.dataset.v === "1" ? "Przypięte na Twoim profilu." : "Odpięte."); },
    // v20.6: zaplanowany post – zmiana treści, terminu albo „Opublikuj teraz”
    schedEdit: b => { const p = POST(b.dataset.id); if (!p) return; $("layer").innerHTML = ""; const loc = d => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      const at = new Date(p.publish_at), min = loc(new Date(Date.now() + 180000)), max = loc(new Date(Date.now() + 30 * 864e5));
      modal(`${mHead("Zaplanowany post")}<form class="modal-b" data-form="schedEdit" data-id="${esc(p.id)}">
        <label class="sr" for="se-t">Treść</label><textarea id="se-t" class="input" maxlength="${MAX}" style="min-height:150px">${esc(p.text)}</textarea>
        <div class="sched-row">${ic("clock")}<label for="se-at">Opublikuj</label><input id="se-at" class="input" type="datetime-local" min="${min}" max="${max}" value="${esc(loc(at))}"></div>
        <p class="hint">Do publikacji widzisz go tylko Ty. Możesz zmienić treść i termin (najwyżej 30 dni naprzód) albo opublikować od razu.</p>
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><button type="button" class="btn" data-act="schedNow" data-id="${esc(p.id)}">${ic("send")} Opublikuj teraz</button><button class="btn primary">Zapisz zmiany</button></div></form>`, { cls: "sm" }); },
    schedNow: b => confirmBox("Opublikować teraz?", "Post od razu pojawi się na feedzie.", "Opublikuj", async () => {
      try { await DB.rpc("post_reschedule", { p_post: b.dataset.id, p_at: null }); DB.mark("posts"); await DB.reload(); closeModal(); render(); toast("Opublikowano."); } catch (x) { toast(niceErr(x)); } }),
    editPost: b => { const p = POST(b.dataset.id); modal(`${mHead("Edytuj post")}<form class="modal-b" data-form="editPost" data-id="${esc(p.id)}"><label class="sr" for="ep">Treść</label><textarea id="ep" class="input" maxlength="${MAX}" style="min-height:180px" autofocus>${esc(p.text)}</textarea><p class="hint">Pierwsza linia pytania lub ogłoszenia to tytuł. Pod postem pojawi się „edytowano”.</p><button class="btn primary lg">Zapisz</button></form>`, { cls: "sm" }); },
    delPost: b => { const pp = POST(b.dataset.id); if (pp && !isMine(pp) && isStaff()) { modDelModal("post", b.dataset.id); return; } modal(`${mHead("Usunąć post?")}<div class="modal-b"><p class="muted">Tego nie da się cofnąć. Znikną też komentarze pod nim.</p><div class="row"><button class="btn danger" data-act="delPostOk" data-id="${esc(b.dataset.id)}">${ic("trash")} Usuń</button><button class="btn" data-act="closeModal">Anuluj</button></div></div>`, { cls: "sm" }); },
    delPostOk: async b => { $("layer").innerHTML = ""; const r = route(); const pp = POST(b.dataset.id); if (pp && !isMine(pp) && isStaff()) { modDelModal("post", b.dataset.id); return; } await run(() => DB.del("posts", { id: b.dataset.id }), "Post usunięty."); if (r.v === "post" && r.arg === b.dataset.id) go("home"); },
    adminDelPost: b => { $("layer").innerHTML = ""; confirmBox("Usunąć ten post?", "Zniknie u wszystkich razem z komentarzami. Zgłoszenia do niego też znikną.", "Usuń post", async () => {
      await run(async () => { const id = b.dataset.id; await DB.del("posts", { id }); for (const r of T().reports.filter(x => x.target_id === id)) await DB.del("reports", { id: r.id }).catch(() => {}); }, isAdmin() ? "Post usunięty przez admina." : "Post usunięty przez moderację."); }); },
    block: b => { const p = P(b.dataset.id); $("layer").innerHTML = ""; confirmBox(`Zablokować @${p ? p.pseudo : ""}?`, "Nie zobaczycie nawzajem swoich postów, relacji ani komentarzy i nie napiszecie do siebie wiadomości. Ta osoba nie dostanie powiadomienia. Odblokujesz w Ustawieniach.", "Zablokuj", async () => { try { await DB.del("follows", { follower: ME, followee: b.dataset.id }).catch(() => {}); await DB.del("follows", { follower: b.dataset.id, followee: ME }).catch(() => {}); await DB.ins("blocks", { blocker: ME, blocked: b.dataset.id }); await DB.reload(); render(); toast("Zablokowano."); } catch (x) { toast(niceErr(x)); } }); },
    unblock: async b => { await run(() => DB.del("blocks", { blocker: ME, blocked: b.dataset.id }), "Odblokowano."); },
    profMenu: b => { const p = P(b.dataset.id); if (!p) return; menu([isMuted(p.id) ? ["unmuteUser", "Wyłącz wyciszenie @" + p.pseudo, "mute", { id: p.id }] : ["mute", "Wycisz @" + p.pseudo, "mute", { id: p.id }], ["reportUser", "Zgłoś profil", "flag", { id: p.id }], iBlocked(p.id) ? ["unblock", "Odblokuj @" + p.pseudo, "lock", { id: p.id }] : ["block", "Zablokuj @" + p.pseudo, "lock", { id: p.id }, "danger"],
      ...(canBan(p) ? [["setBan", p.banned ? "Odblokuj konto (moderacja)" : "Zablokuj konto na Studnecie (moderacja)", "shield", { id: p.id, v: p.banned ? "0" : "1" }, "danger"]] : [])]); },
    reportUser: async b => { $("layer").innerHTML = ""; await run(() => DB.ins("reports", { reporter: ME, target_type: "profile", target_id: b.dataset.id, reason: "Zgłoszony profil" }), "Dzięki. Admini sprawdzą ten profil."); },
    setBan: b => { $("layer").innerHTML = ""; const p = P(b.dataset.id), on = b.dataset.v === "1"; confirmBox(on ? `Zablokować konto @${p.pseudo}?` : `Odblokować konto @${p.pseudo}?`, on ? "Ta osoba straci dostęp do Studnetu: nie zaloguje się, nie zobaczy postów i nie napisze nic nowego. Jej treści zostają, możesz je usunąć osobno." : "Konto znowu będzie miało pełny dostęp.", on ? "Zablokuj konto" : "Odblokuj", async () => { await run(() => DB.upd("profiles", { id: p.id }, { banned: on }), on ? "Konto zablokowane." : "Konto odblokowane."); }); },
    mute: async b => { $("layer").innerHTML = ""; await run(() => DB.ins("mutes", { user_id: ME, kind: "user", value: b.dataset.id }), "Wyciszono. Odwyciszysz w Ustawieniach."); },
    unmuteUser: async b => { $("layer").innerHTML = ""; await run(() => DB.del("mutes", { user_id: ME, kind: "user", value: b.dataset.id }), "Wyciszenie wyłączone."); },
    unmute: async b => { await run(() => DB.del("mutes", { user_id: ME, kind: b.dataset.kind, value: b.dataset.v })); },
    report: b => menu(REASONS.map(r => ["reportOk", r, "flag", { id: b.dataset.id, r }])),
    reportOk: async b => { $("layer").innerHTML = ""; await run(() => DB.ins("reports", { reporter: ME, target_type: "post", target_id: b.dataset.id, reason: b.dataset.r }), "Zgłoszone. Admini to sprawdzą."); },
    copyLink: async b => { $("layer").innerHTML = ""; const url = postUrl(POST(b.dataset.id) || { id: b.dataset.id }); try { await navigator.clipboard.writeText(url); toast("Link skopiowany."); } catch (e) { toast(url); } },
    noteEdit: b => { const p = POST(b.dataset.id); modal(`${mHead("Sprostowanie od adminów")}<form class="modal-b" data-form="note" data-id="${esc(p.id)}"><p class="muted small">Pojawi się w ramce pod postem dla wszystkich. Zostaw puste, żeby usunąć.</p><label class="sr" for="nt">Treść</label><textarea id="nt" class="input" maxlength="300" autofocus>${esc(p.note || "")}</textarea><button class="btn primary lg">Zapisz</button></form>`, { cls: "sm" }); },
    pinGlobal: async b => { $("layer").innerHTML = ""; const p = POST(b.dataset.id); await run(() => DB.upd("posts", { id: p.id }, { pinned_global: !p.pinned_global }), p.pinned_global ? "Komunikat zdjęty." : "Przypięte jako komunikat nad feedem."); },
    vote: async b => { await run(() => DB.ins("votes", { post_id: b.dataset.id, user_id: ME, opt: +b.dataset.opt })); },
    voteMulti: async b => { const id = b.dataset.id; const opts = [...root.querySelectorAll(`[data-pollopt="${CSS.escape(id)}"]:checked`)].map(x => +x.value); if (!opts.length) { toast("Zaznacz co najmniej jedną opcję."); return; } await run(() => DB.insMany("votes", opts.map(o => ({ post_id: id, user_id: ME, opt: o })))); },
    unvote: async b => { await run(() => DB.del("votes", { post_id: b.dataset.id, user_id: ME })); },

    follow: async b => { const p = P(b.dataset.id); await run(() => DB.ins("follows", { follower: ME, followee: b.dataset.id }), `Obserwujesz @${p ? p.pseudo : ""}. Jego posty będą wyżej w feedzie.`); },
    unfollow: async b => { await run(() => DB.del("follows", { follower: ME, followee: b.dataset.id })); },
    followList: b => { const id = b.dataset.id, kind = b.dataset.kind; const ids = kind === "following" ? [...following(id)] : followers(id);
      modal(`${mHead(kind === "following" ? "Obserwowani" : "Obserwujący")}<div class="modal-b" style="padding-top:0">${ids.length ? ids.map(P).filter(Boolean).map(p => personRow(p, false)).join("") : `<div class="empty">Nikogo.</div>`}</div>`, { cls: "sm" }); },
    profTab: b => { U.profTab = b.dataset.v; const r = route(); U.profTabFor = r.v === "u" ? r.arg : ME; render(); },
    editProfile: () => editProfileModal(),
    clearImg: b => { U.edit[b.dataset.v] = null; if (b.dataset.v === "cover") $("ep-cv").innerHTML = ""; else $("ep-av").innerHTML = av({ ...meP(), avatar: null }, "lg"); },
    dmUser: b => go("chat-" + b.dataset.id),
    dmTab: b => { U.dmTab = b.dataset.v; if (U.dmTab === "other") { const r = conversations().find(c => !c.main && c.request); if (r && route().arg !== r.id) { go("chat-" + r.id); return; } } render(); },
    newDm: () => { modal(`${mHead("Nowa wiadomość")}<div class="modal-b" style="padding-top:0"><div class="top-search" style="width:100%">${ic("search")}<label class="sr" for="dmq">Szukaj osoby</label><input id="dmq" placeholder="Imię albo @nick" autocomplete="off" data-live="dmpick" autofocus></div><div id="dmq-res"></div></div>`, { cls: "sm" }); liveDmPick(""); },
    pickDm: b => go("chat-" + b.dataset.id),
    openNotif: b => { closePops(); if (b.dataset.nk) markOne(b.dataset.nk); if (b.dataset.tab) U.groupTab = b.dataset.tab; const [k, v] = b.dataset.t.split(/:(.*)/); if (k === "story") openStoryById(v); else if (k === "rec") { const r = (T().tutor_recs || []).find(x => x.id === v); if (r && r.status === "invited") recWriteModal(r); else toast("To zaproszenie już nieaktualne."); } else go(v); },
    markRead: () => { lsSet("studnet.notifSeen." + ME, new Date().toISOString()); closePops(); render(); },
    notifTab: b => { U.notifTab = b.dataset.v; render(); },
    notifPrefs: () => modal(`${mHead("Powiadomienia")}${prefsHTML()}`, { cls: "sm" }),
    prefAll: () => { const pr = nprefs(), on = !Object.values(pr).some(Boolean); Object.keys(pr).forEach(k => (pr[k] = on)); lsSet("studnet.nprefs." + ME, JSON.stringify(pr)); render(); toast(on ? "Powiadomienia włączone." : "Powiadomienia wyłączone."); },
    copyUid: b => { const v = b.dataset.v.replace(/-/g, "").slice(0, 8).toUpperCase(); try { navigator.clipboard.writeText(v); toast("Skopiowano UID " + v); } catch (e) { toast("UID: " + v); } },
    pref: b => { const pr = nprefs(); pr[b.dataset.k] = !pr[b.dataset.k]; lsSet("studnet.nprefs." + ME, JSON.stringify(pr)); b.setAttribute("aria-pressed", pr[b.dataset.k]); if (!$("layer").innerHTML) render(); },
    groupTab: b => { U.groupTab = b.dataset.v; render(); },
    evTab: b => { U.evTab = b.dataset.v; render(); },

    // v19: prywatne grupy
    pgNew: () => { U.pg = { name: "", sel: new Set(), q: "" }; pgModal(); },
    pgPick: b => { const id = b.dataset.id; if (U.pg.sel.has(id)) U.pg.sel.delete(id); else if (U.pg.sel.size >= 49) { toast("Najwyżej 49 osób."); return; } else U.pg.sel.add(id); U.pg.name = ($("pg-n") || {}).value || U.pg.name; pgModal(); },
    pgCreate: async () => { const name = ($("pg-n").value || "").trim(); if (!name) { toast("Podaj nazwę grupy."); $("pg-n").focus(); return; } if (!U.pg.sel.size) { toast("Wybierz co najmniej jedną osobę."); return; }
      try { const id = U.pg.add ? (await DB.rpc("pgroup_add", { p_group: U.pg.add, p_users: [...U.pg.sel] }), U.pg.add) : await DB.rpc("pgroup_create", { p_name: name, p_users: [...U.pg.sel] }); closeModal(); DB.mark("pgroups", "pgroup_members"); await DB.reload(); U.dmTab = "groups"; go("gchat-p" + id); toast(U.pg.add ? "Dodano osoby." : "Grupa gotowa. Osoby, z którymi się nie obserwujesz, dostały zaproszenie."); } catch (x) { toast(niceErr(x)); } },
    pgAdd: b => { U.pg = { name: "", sel: new Set(), q: "", add: b.dataset.id }; pgModal(); },
    pgMe: async b => { const a = b.dataset.a; closeModal(); try { await DB.rpc("pgroup_me", { p_group: b.dataset.id, p_action: a }); DB.mark("pgroups", "pgroup_members", "group_messages"); await DB.reload(); if (a === "join") render(); else { go("dm"); } toast({ join: "Dołączyłeś do grupy.", ignore: "Zignorowano zaproszenie.", leave: "Wyszedłeś z grupy." }[a]); } catch (x) { toast(niceErr(x)); } },
    // v19: opcje rozmowy / czatu: wyciszenie, dźwięk, wyjście
    chatMenu: b => { const chat = b.dataset.chat, m = chatMuted(chat), row = (T().chat_mutes || []).find(c => c.user_id === ME && c.chat === chat), snd = !(row && row.sound === false);
      const gid = chat.startsWith("g:") ? chat.slice(2) : null, pg = gid && gid.startsWith("p|") ? privGroups().find(x => x.gid === gid) : null;
      modal(`${mHead(gid ? "Opcje czatu" : "Opcje rozmowy")}<div class="modal-b"><div class="cm-box">
        ${m ? `<div class="menu" style="padding:0"><button data-act="chatMute" data-chat="${esc(chat)}" data-h="0">${ic("bell")} Wyłącz wyciszenie${row && row.until ? ` <small class="muted">(do ${new Date(row.until).toLocaleString("pl-PL", { weekday: "short", hour: "2-digit", minute: "2-digit" })})</small>` : ""}</button></div>`
          : `<span class="label" style="display:block;margin:4px 0 8px">Wycisz ${gid ? "czat" : "rozmowę"} (bez powiadomień i dźwięku)</span><div class="chips" style="flex-wrap:wrap">${[["1", "1 godz."], ["8", "8 godz."], ["168", "Tydzień"], ["-1", "Do odwołania"]].map(([h, l]) => `<button class="chip" data-act="chatMute" data-chat="${esc(chat)}" data-h="${h}">${l}</button>`).join("")}</div>`}
        <div class="pref" style="margin-top:12px"><span>Dźwięk nowej wiadomości</span><button class="toggle" data-act="chatSound" data-chat="${esc(chat)}" aria-pressed="${snd && !m}" ${m ? "disabled" : ""} aria-label="Dźwięk"></button></div>
        ${pg ? `<div class="pop-sep" style="margin:12px 0"></div><div class="menu" style="padding:0"><button data-act="pgAdd" data-id="${esc(pg.pid)}">${ic("plus")} Dodaj osoby</button><button class="danger" data-act="pgMe" data-id="${esc(pg.pid)}" data-a="leave">${ic("out")} Opuść grupę</button></div>`
          : gid ? `<div class="pop-sep" style="margin:12px 0"></div><div class="menu" style="padding:0"><button class="danger" data-act="leaveChat" data-gid="${esc(gid)}">${ic("out")} Opuść czat rocznika</button></div>` : ""}</div></div>`, { cls: "sm" }); },
    chatMute: async b => { const h = +b.dataset.h, chat = b.dataset.chat; closeModal();
      try { if (!h) await DB.del("chat_mutes", { user_id: ME, chat }); else await DB.ups("chat_mutes", { user_id: ME, chat, until: h < 0 ? null : new Date(Date.now() + h * 3600000).toISOString() }, "user_id,chat"); await DB.reload(); render(); toast(h ? "Wyciszono. Bez powiadomień i dźwięku." : "Wyciszenie wyłączone."); } catch (x) { toast(niceErr(x)); } },
    chatSound: async b => { const chat = b.dataset.chat, row = (T().chat_mutes || []).find(c => c.user_id === ME && c.chat === chat), on = !(row && row.sound === false);
      try { await DB.ups("chat_mutes", { user_id: ME, chat, until: row ? row.until : new Date(Date.now() - 1000).toISOString(), sound: !on }, "user_id,chat"); await DB.reload(); b.setAttribute("aria-pressed", String(!on)); toast(on ? "Bez dźwięku w tej rozmowie." : "Dźwięk włączony."); } catch (x) { toast(niceErr(x)); } },
    tutorVerify: async b => { await run(() => DB.upd("profiles", { id: b.dataset.id }, { tutor_verified: b.dataset.v === "1" }), b.dataset.v === "1" ? "Korepetytor zweryfikowany." : "Weryfikacja cofnięta."); },
    setLang: b => { if (b.dataset.v !== window.STUDNET_LANG && window.studnetSetLang) window.studnetSetLang(b.dataset.v); },
    tfRemote: () => { U.tf = { ...(U.tf || {}), remote: !(U.tf || {}).remote }; render(); },
    helpFilter: b => { U.helpFilter = b.dataset.v; render(); },
    newHelp: () => newHelpModal(),
    hcat: b => { $("hc").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); },
    offer: b => {
      const h = T().help.find(x => x.id === b.dataset.id); if (!h || h.author === ME) return;
      if (helpDone(h)) { toast("Ta prośba jest już nieaktualna."); return; }
      if (T().help_offers.some(o => o.help_id === h.id && o.user_id === ME)) { toast("Już zaoferowałeś pomoc – rozmowa jest w Wiadomościach."); go("chat-" + h.author); return; }
      U.helpAtt = { to: h.author, id: h.id }; go("chat-" + h.author);
    },
    helpAttRm: () => { U.helpAtt = null; render(); },
    adNew: () => adModal(null),
    adPPick: b => { const p = P(b.dataset.id); U.adF.pid = b.dataset.id; U.adF.pq = ""; $("sp-pbox").innerHTML = adPBox(); if (p && $("sp-adv") && !$("sp-adv").value.trim()) $("sp-adv").value = p.name; },
    adPClear: () => { U.adF.pid = null; $("sp-pbox").innerHTML = adPBox(); },
    adLogoRm: () => { U.adF.logo = null; U.adF.logoNew = null; $("sp-pbox").innerHTML = adPBox(); },
    adProfile: b => { const id = b.dataset.id; if (!$("viewer").hidden) closeStory(); go("u-" + id); },
    adEdit: b => adModal(b.dataset.id),
    adPrev: b => adPreview(b.dataset.id),
    adPvPl: b => { U.adPv.place = b.dataset.v; $("sp-pv").innerHTML = adPrevHTML(); adObserve(); },
    adPvK: b => { const c = (T().ad_campaigns || []).find(x => x.id === U.adPv.id), n = c ? adCreatives(c).length : 1; U.adPv.k = (U.adPv.k + n + Number(b.dataset.d)) % n; $("sp-pv").innerHTML = adPrevHTML(); adObserve(); },
    adPrevNo: () => toast("W podglądzie przycisk nic nie otwiera."),
    adTg: b => { $("sp-tg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); $("sp-tv-city").hidden = b.dataset.v !== "city"; $("sp-tv-uni").hidden = b.dataset.v !== "uni"; },
    adCreRm: b => { const f = U.adF; if (b.dataset.new != null) { const x = f.files.splice(+b.dataset.new, 1)[0]; if (x) URL.revokeObjectURL(x.url); } else f.keep = f.keep.filter(id => id !== b.dataset.id); $("sp-cre").innerHTML = adCreHTML(); },
    adToggle: async b => { const c = (T().ad_campaigns || []).find(x => x.id === b.dataset.id); if (!c) return; await run(() => DB.upd("ad_campaigns", { id: c.id }, { active: !c.active }), c.active ? "Reklama wyłączona." : "Reklama włączona."); },
    adDel: b => confirmBox("Usunąć reklamę?", "Kampania, jej kreacje i statystyki znikną na zawsze.", "Usuń", async () => { try { await DB.del("ad_campaigns", { id: b.dataset.id }); DB.mark("ad_campaigns", "ad_creatives", "ad_stats"); await DB.reload(); closeModal(); render(); toast("Reklama usunięta."); } catch (x) { toast(niceErr(x)); } }),
    adClick: b => { const { c, p, u } = b.dataset; if (!/^https:\/\//i.test(u || "")) return; adHit(c, p, true); window.open(u, "_blank", "noopener"); },
    helpDo: async b => { const { h, u, a } = b.dataset; closeModal(); closePops(); try { await DB.rpc("help_decide", { p_help: h, p_user: u, p_action: a }); DB.mark("help_offers", "help", "dm_status"); await DB.reload(); render();
      toast({ accept: "Pomoc przyjęta. Możecie pisać.", decline: "Nie przyjęto. Rozmowa zniknęła z listy.", good: "Dzięki! Pomoc doliczona, prośba oznaczona jako nieaktualna.", bad: "Dzięki za ocenę." }[a]); if (a === "decline") go("dm"); } catch (x) { toast(niceErr(x)); } },
    helpRate: b => { const { h, u } = b.dataset, w = P(u);
      modal(`${mHead("Oceń pomoc")}<div class="modal-b"><p class="muted">Pomoc od <b>@${esc(w ? w.pseudo : "")}</b>. Kiedy będziesz gotowy – przycisk zostaje w rozmowie.</p><div class="stack" style="gap:10px"><button class="btn primary lg" data-act="helpDo" data-h="${esc(h)}" data-u="${esc(u)}" data-a="good">👍 To było pomocne</button><button class="btn lg" data-act="helpDo" data-h="${esc(h)}" data-u="${esc(u)}" data-a="bad">Nie przydało się</button></div><p class="hint" style="margin-top:12px">„To było pomocne” dolicza pomoc na profilu @${esc(w ? w.pseudo : "")} i oznacza Twoją prośbę jako nieaktualną. Ocenę widzicie tylko Wy.</p></div>`, { cls: "sm" }); },
    modDel: b => modDelModal(b.dataset.t, b.dataset.id),
    modDelOk: async b => { const r = $("md-r") && $("md-r").querySelector("input:checked"), other = $("md-o"); let reason = r ? r.value : ""; if (reason === "Inny powód") reason = other && other.value.trim() ? other.value.trim() : "";
      if (!reason) { toast("Wybierz powód (albo wpisz własny)."); return; }
      try { await DB.rpc("mod_delete", { p_type: b.dataset.t, p_id: b.dataset.id, p_reason: reason, p_notify: !!($("md-n") && $("md-n").checked) }); closeModal(); DB.mark("posts", "stories", "help", "subject_reviews", "materials", "group_messages", "mod_log"); await DB.reload();
        if (b.dataset.t === "story") closeStory(); if (route().v === "post" && route().arg === b.dataset.id) go("home"); else if (route().v === "helpd" && route().arg === b.dataset.id) go("help"); else render(); toast("Usunięto. Wpis jest w dzienniku moderacji."); } catch (x) { toast(niceErr(x)); } },
    delHelp: async b => { const hh = T().help.find(x => x.id === b.dataset.id); if (hh && hh.author !== ME && isStaff()) { modDelModal("help", hh.id); return; } await run(() => DB.del("help", { id: b.dataset.id }), "Prośba usunięta."); if (route().v === "helpd") go("help"); },

    logout: async () => { await pushDisable().catch(() => {}); await DB.signOut(); location.replace("/"); },
    askDelete: () => modal(`<div class="modal-b" style="padding-top:24px"><span style="color:var(--red)">${ic("trash").replace("<svg", '<svg width="34" height="34"')}</span><h2 style="font-size:1.5rem;font-weight:800;letter-spacing:-.03em">Na pewno usunąć konto?</h2>
      <p class="muted">Znikną na zawsze: Twój profil, posty, komentarze, relacje, zaliczenia, obserwacje i wiadomości. Tego nie da się cofnąć.</p>
      <div class="field"><label for="del-ok">Wpisz <b>USUŃ</b>, żeby potwierdzić</label><input id="del-ok" class="input" autocomplete="off" data-live="delok" placeholder="USUŃ"></div>
      <div class="row" style="justify-content:flex-end;gap:10px"><button class="btn" data-act="closeModal">Zostaję</button><button class="btn danger" id="del-go" data-act="doDelete" disabled>Usuń konto na zawsze</button></div></div>`),
    cancelDelete: () => { U.confirmDelete = false; render(); },
    doDelete: async () => { if (!$("del-ok") || $("del-ok").value.trim().toUpperCase() !== "USUŃ") return; try { await DB.deleteMe(); location.replace("/"); } catch (e) { toast(niceErr(e)); } },

    bfDo: b => { const f = (T().bot_flags || []).find(x => x.id === b.dataset.id); if (!f) return; const a = b.dataset.a;
      const doIt = async note => { try { await DB.rpc("bot_flag_decide", { p_id: f.id, p_action: a, p_note: note || null }); DB.mark("bot_flags", "posts", "stories", "help", "mod_log"); await DB.reload(); render(); toast(a === "remove" ? "Usunięte. Autor dostał powiadomienie z powodem." : a === "warn" ? "Ostrzeżenie wysłane." : "Odrzucone – fałszywy alarm."); } catch (e) { toast(e.message || "Nie udało się."); } };
      if (a === "dismiss") return doIt();
      modal(`${mHead(a === "remove" ? "Usunąć tę treść?" : "Wysłać ostrzeżenie?")}<div class="modal-b"><p class="muted small">${a === "remove" ? "Treść zniknie, a autor dostanie powiadomienie z powodem. Wpis trafi do dziennika moderacji." : "Autor dostanie powiadomienie „Ostrzeżenie od moderacji Studnetu” z powodem. Treść zostaje."}</p>
        <label class="lbl" for="bf-n">Powód (widzi autor)</label><input id="bf-n" maxlength="100" value="${esc(f.rule.replace(/^./, c => c.toUpperCase()))}">
        <div class="row" style="margin-top:12px"><button class="btn ${a === "remove" ? "danger" : "primary"}" data-act="bfOk" data-a="${a}">${a === "remove" ? ic("trash") + " Usuń" : "Wyślij ostrzeżenie"}</button><button class="btn" data-act="closeModal">Anuluj</button></div></div>`, { cls: "sm" });
      U.bfPending = doIt; },
    bfOk: async () => { const n = $("bf-n") ? $("bf-n").value.trim() : ""; const f = U.bfPending; closeModal(); U.bfPending = null; if (f) await f(n); },
    fbTab: b => { U.fbTab = b.dataset.v; U.fbSt = "open"; render(); },
    fbSt: b => { U.fbSt = b.dataset.v; render(); },
    fbSet: async b => { try { await DB.rpc("feedback_status", { p_thread: b.dataset.id, p_status: b.dataset.v }); DB.mark("discord_feedback"); await DB.reload(); render(); toast("Status zmieniony – za chwilę też na Discordzie."); } catch (e) { toast(e.message || "Nie udało się."); } },
    sugShuffle: () => { U.sugSeed = Math.floor(Math.random() * 1e9); render(); },
    embPlay: b => { U.embOpen = { key: b.dataset.k, src: b.dataset.src }; render(); },
    embClose: () => { U.embOpen = null; render(); },
    adminTab: b => { U.adminTab = b.dataset.v; if (route().v !== "admin") go("admin"); else render(); },
    setAdmin: async b => { await run(() => DB.upd("profiles", { id: b.dataset.id }, { is_admin: b.dataset.v === "1" }), b.dataset.v === "1" ? "Nadano uprawnienia admina." : "Odebrano uprawnienia admina."); },
    newStory: () => { try { newStoryModal(); } catch (x) { console.error(x); seClose(true); toast("Nie udało się otworzyć edytora relacji: " + (x && x.message || x)); } },
    seMute: () => { const S = U.se; S.mute = !S.mute; S.listen = !S.mute; const v = document.querySelector("#se-media video"); if (v) { v.muted = !S.listen; v.play().catch(() => {}); } seDraw(); },
    seX: () => seClose(), seText: () => seAddText(), seBg: () => { U.se.bg = (U.se.bg + 1) % STORY_BG.length; seMedia(); seDraw(); },
    seRmMedia: () => { const S = U.se; S.media = null; S.nsfw = false; S.ok = false; seMedia(); seDraw(); },
    seAs: b => { U.se.as = b.dataset.v; seDraw(); }, seOk: () => { U.se.ok = !U.se.ok; seDraw(); }, seNsfw: () => { U.se.nsfw = !U.se.nsfw; U.se.nsfwTouched = true; seDraw(); },
    sePublish: () => sePublish(), seDone: () => seEditDone(),
    seFont: b => { const o = U.se.items.find(x => x.id === U.se.edit); if (o) { o.f = b.dataset.v; seEditRefresh(); } },
    seColor: b => { const o = U.se.items.find(x => x.id === U.se.edit); if (o) { o.c = b.dataset.v; seEditRefresh(); } },
    seBgMode: () => { const o = U.se.items.find(x => x.id === U.se.edit); if (o) { o.b = ((o.b || 0) + 1) % 3; seEditRefresh(); } },
    seAlign: () => { const o = U.se.items.find(x => x.id === U.se.edit); if (o) { o.a = { c: "l", l: "r", r: "c" }[o.a || "c"]; seEditRefresh(); } },
    seSheet: b => { const S = U.se; if (S.edit) seEditDone(); S.sheet = S.sheet === b.dataset.v ? null : b.dataset.v; S.tq = ""; seSheetDraw(); },
    seSheetX: () => { U.se.sheet = null; seSheetDraw(); },
    seMen: b => { const S = U.se, p = P(b.dataset.id); if (!p) return; if (S.items.filter(o => o.t === "men").length >= 10) { toast("Najwyżej 10 osób."); return; } if (S.items.length >= SE_MAX) { toast(`Najwyżej ${SE_MAX} elementów na relacji.`); return; }
      const n = S.items.filter(o => o.t === "men").length; S.items.push({ id: seRid(), t: "men", uid: p.id, s: p.pseudo, x: .5, y: Math.min(.86, .66 + n * .06), z: .055, r: 0 }); S.sheet = null; seSheetDraw(); seDraw(); },
    seTagRm: () => { const S = U.se; S.items = S.items.filter(o => o.t !== "tag"); S.sheet = null; seSheetDraw(); seDraw(); },
    svCapMore: b => { const c = b.closest(".v-cap"); if (c) { c.classList.toggle("open"); SV.paused = c.classList.contains("open"); } },
    delStory: async b => { await run(() => DB.del("stories", { id: b.dataset.id }), "Relacja usunięta."); },
    dismissReport: async b => { await run(() => DB.del("reports", { id: b.dataset.id }), "Zgłoszenie odrzucone."); },
    delAllow: async b => { await run(() => DB.del("allowlist", { email: b.dataset.v }), "Usunięto."); },
    openStoryGroup: b => openStoryGroup(+b.dataset.g),
    svUser: b => { closeStory(); go("u-" + b.dataset.id); },
    stTag: b => { if (U.stTags.length >= 10) { toast("Najwyżej 10 osób."); return; } U.stTags.push(b.dataset.id); const q = $("st-tq"); if (q) q.value = ""; stTagUI(""); },
    stUntag: b => { U.stTags = U.stTags.filter(x => x !== b.dataset.id); stTagUI(($("st-tq") || {}).value || ""); },
    openUserStories: b => openUserStories(b.dataset.id),
    svSheetClose: () => { svAudStop(); const el = $("sv-sheet"); if (el) el.innerHTML = ""; SV.paused = false; SV.last = performance.now(); const v = $("sv-vid"); if (v) v.play().catch(() => {}); },
    // 1. kliknięcie: wysuwa suwak obok ikonki (w jednej linii); kolejne kliknięcia ikonki: wycisz / włącz
    // 1. kliknięcie: ikonka odjeżdża w lewo, obok pojawia się suwak; kolejne: wycisz/włącz; po chwili bez ruchu suwak się chowa
    svSound: () => { const w = $("sv-volw"), r = $("sv-vol"); lsSet("studnet.soundHint", "9"); const hb = $("sv-shint"); if (hb) hb.remove();
      if (svTouch()) { A.svMuteT(); return; }
      if (!w || !r) return; if (!w.classList.contains("open")) { w.classList.add("open"); r.tabIndex = 0; r.oninput = () => { svVolSet(+r.value); svVolKeep(); }; svVolKeep(); return; } A.svMuteT(); svVolKeep(); },
    adSnd: () => { const was = adSndOn(); if (was) lsSet("studnet.sound", "0"); else { lsSet("studnet.sound", "1"); if (svVol() === 0) lsSet("studnet.vol", "0.6"); } adSndApply();
      if (was && !lsGet("studnet.adMuteTip")) { lsSet("studnet.adMuteTip", "1"); toast("Wyciszone – reklamy i relacje bez dźwięku"); } },
    adSndOn: () => { lsSet("studnet.sound", "1"); if (svVol() === 0) lsSet("studnet.vol", "0.6"); adSndApply(); },
    svMuteT: () => { if (svSoundOn() && svVol() > 0) lsSet("studnet.sound", "0"); else { lsSet("studnet.sound", "1"); if (svVol() === 0) lsSet("studnet.vol", "0.6"); } svVolApply(); },
    svTagMore: () => { const st = curStory(); if (!st) return; U.svTq = ""; svTagSheet(); },
    svTagPick: async b => { const st = curStory(); if (!st) return; const cur = st.tagged || []; if (cur.length >= 10) { toast("Najwyżej 10 oznaczonych osób."); return; }
      const tagged = [...new Set([...cur, b.dataset.id])]; try { await DB.upd("stories", { id: st.id }, { tagged }); st.tagged = tagged; A.svSheetClose(); toast("Oznaczono. Ta osoba dostanie powiadomienie i może udostępnić relację u siebie."); showStory(true); } catch (x) { toast(niceErr(x)); } },
    // panel admina: podgląd zgłoszonej relacji (także wygasłej, do 48 h) – bez liczenia wyświetlenia
    modStoryPreview: b => { if (!isStaff()) return; const st = T().stories.find(x => x.id === b.dataset.id); if (!st) { toast("Tej relacji już nie ma."); return; }
      const team = !!st.as_team, who = team ? teamP() : P(st.author);
      SV.mod = true; SV.groups = [{ key: "mod:" + st.id, who: who || { name: "?", pseudo: "?" }, stories: [st], unseen: 0, own: false, team, popular: false, last: st }]; SV.g = 0; SV.i = 0;
      $("viewer").hidden = false; document.body.style.overflow = "hidden"; showStory(); },
    svUntag: async b => { const st = curStory(); if (!st) return; const id = b.dataset.id, x = P(id), tagged = (st.tagged || []).filter(u => u !== id);
      try { await DB.upd("stories", { id: st.id }, { tagged }); st.tagged = tagged; if (Array.isArray(st.overlays)) st.overlays = st.overlays.filter(o => !(o.t === "men" && o.uid === id));
        toast(`Odznaczono${x ? " @" + x.pseudo : ""}.`); svTagSheet(); showStory(true); } catch (e) { toast(niceErr(e)); } },
    svUntagMe: async () => { const st = curStory(); if (!st) return;
      try { await DB.rpc("story_untag_me", { p_story: st.id }); st.tagged = (st.tagged || []).filter(u => u !== ME); if (Array.isArray(st.overlays)) st.overlays = st.overlays.filter(o => !(o.t === "men" && o.uid === ME));
        DB.mark("stories"); A.svSheetClose(); toast("Usunięto Twoje oznaczenie z tej relacji."); showStory(true); } catch (e) { toast(niceErr(e)); } },
    svMore: () => { svAudStop(); const st = curStory(); if (!st) return; const own = st.author === ME, authorView = own || ((st.as_team || st.official) && isAdmin()), canShare = !own && !st.shared_from && storyTagsMe(st);
      svSheet(`<div class="menu dark">${authorView ? `<button data-act="svViews">${ic("eye")} Kto obejrzał</button><button data-act="svTagMore">${ic("at")} ${(st.tagged || []).length ? `Oznaczenia (${(st.tagged || []).length})` : "Oznacz osobę"}</button>` : ""}${!own && (st.tagged || []).includes(ME) ? `<button data-act="svUntagMe">${ic("x")} Usuń moje oznaczenie</button>` : ""}${canShare ? `<button data-act="svShare">${ic("repost")} Udostępnij w swojej relacji</button>` : ""}${own ? "" : `<button data-act="svReport">${ic("flag")} Zgłoś relację</button>`}${own || isStaff() ? `<button class="danger" data-act="svDelete">${ic("trash")} Usuń relację</button>` : ""}<button data-act="svSheetClose">${ic("x")} Anuluj</button></div>`); },
    svViews: live => { const st = curStory(); if (!st) return;
      if (live !== true) { svAudStop(); SV.sheet = "views"; const sid = st.id, pull = () => DB.storyAudience(sid).then(() => { const c = curStory(); if (SV.sheet === "views" && c && c.id === sid) { A.svViews(true); const b = document.querySelector(".v-views"); if (b) b.innerHTML = svViewsLabel(c); } }).catch(() => {}); pull(); SV.audT = setInterval(pull, 15000); } const rs = T().story_reactions.filter(r => r.story_id === st.id), rIds = new Set(rs.map(r => r.user_id));
      const vs = [...new Map(T().story_views.filter(v => v.story_id === st.id && v.user_id !== st.author).map(v => [v.user_id, v])).values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
      const row = (id, right) => { const x = P(id); return x ? `<button class="sv-row" data-act="svUser" data-id="${esc(id)}">${av(x, "sm")}<span><b>${esc(x.name)}</b><small>@${esc(x.pseudo)}</small></span>${right}</button>` : ""; };
      const RE = Object.fromEntries(RX_ALL.map(([r, e]) => [r, r === "like" ? e : e + " " + r]));
      svSheet(`<div class="sv-list"><div class="sv-lh"><b>${ic("eye")} ${vs.length} ${plural(vs.length, "wyświetlenie", "wyświetlenia", "wyświetleń")}</b><button class="v-btn" data-act="svSheetClose" aria-label="Zamknij">${ic("x")}</button></div>
        ${rs.length ? `<span class="sv-cap">Reakcje · ${rs.length}</span>${rs.map(r => row(r.user_id, `<em class="sv-r">${esc(RE[r.r] || r.r)}</em>`)).join("")}` : ""}
        <span class="sv-cap">Obejrzeli</span>${vs.filter(v => !rIds.has(v.user_id)).map(v => row(v.user_id, `<small class="sv-t">${ago(v.created_at)}</small>`)).join("") || `<p class="sv-empty">${vs.length ? "Wszyscy, którzy obejrzeli, zareagowali." : "Nikt jeszcze nie obejrzał."}</p>`}</div>`); },
    svShare: async () => { const st = curStory(); if (!st) return; try { await DB.ins("stories", { author: ME, title: "", text: "", shared_from: st.id }); await DB.reload(); toast("Udostępniono w Twojej relacji na 24 h."); A.svSheetClose(); } catch (x) { toast(niceErr(x)); } },
    svSharedTap: () => { const b = $("sv-bubble"); if (!b) return; b.hidden = !b.hidden; SV.paused = !b.hidden; },
    svOpenOrig: b => { const id = b.dataset.id, st = T().stories.find(x => x.id === id); if (!st) { toast("Ta relacja już wygasła."); return; } openUserStories(st.as_team ? ((OFF() || {}).id || st.author) : st.author, id); },
    svDelete: async () => { const st = curStory(); if (!st) return; if (st.author !== ME && !((st.as_team || st.official) && isAdmin()) && isStaff()) { SV.paused = true; A.svSheetClose && A.svSheetClose(); modDelModal("story", st.id); return; } SV.paused = true; try { await DB.del("stories", { id: st.id }); await DB.reload(); toast("Relacja usunięta."); } catch (e) { toast(niceErr(e)); } closeStory(); },
    svClose: () => closeStory(), svNext: () => { if (Date.now() - (U.svSwiped || 0) < 400) return; svNext(); }, svPrev: () => { if (Date.now() - (U.svSwiped || 0) < 400) return; svPrev(); },
    svGoPost: b => { const id = b.dataset.id; closeStory(); go("post-" + id); },
    svAdd: () => { closeStory(); newStoryModal(); },
    svPause: b => { SV.paused = !SV.paused; const v = $("sv-vid"); if (v) { if (SV.paused) v.pause(); else v.play().catch(() => {}); } b.setAttribute("aria-label", SV.paused ? "Wznów" : "Pauza"); b.innerHTML = ic(SV.paused ? "play" : "pause"); },
    svHeart: b => { if (SV.rxSkip) { SV.rxSkip = false; return; } const s = curStory(), mine = s && T().story_reactions.find(r => r.story_id === s.id && r.user_id === ME); A.svReact({ dataset: { r: mine ? mine.r : "like" } }); },
    svReact: async b => {
      const s = curStory(), mine = T().story_reactions.find(r => r.story_id === s.id && r.user_id === ME); $("sv-rx") && $("sv-rx").classList.remove("open");
      try { if (mine) await DB.del("story_reactions", { story_id: s.id, user_id: ME }); if (!mine || mine.r !== b.dataset.r) await DB.ins("story_reactions", { story_id: s.id, user_id: ME, r: b.dataset.r }); await DB.reload(); const g = SV.groups[SV.g]; if (g) g.stories = g.stories.map(x => x.id === s.id ? (T().stories.find(y => y.id === x.id) || x) : x); showStory(true); } catch (e) { toast(niceErr(e)); }
    },
    svReport: async () => { A.svSheetClose(); const s = curStory(); try { await DB.ins("reports", { reporter: ME, target_type: "story", target_id: s.id, reason: "Zgłoszona relacja" + (s.title ? ": " + s.title : "") }); toast("Zgłoszone. Admini to sprawdzą."); } catch (e) { toast(niceErr(e)); } },

    obTryb: b => { b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); obUpdate(); },
    obRole: b => { const box = b.parentElement, v = b.dataset.v, on = !b.classList.contains("on");
      const set = r => { box.querySelectorAll(".role").forEach(x => { const o = r.includes(x.dataset.v); x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); }); };
      let r = [...box.querySelectorAll(".role.on")].map(x => x.dataset.v);
      if (on) { if (v === "other") r = []; else r = r.filter(x => x !== "other"); if (v === "student") r = r.filter(x => x !== "future"); if (v === "future") r = r.filter(x => x !== "student"); r.push(v); } else r = r.filter(x => x !== v);
      set(r); rolesSync(b.dataset.px); },
    tChipAdd: b => { const inp = $(b.dataset.i), box = $(b.dataset.t), v = (inp.value || "").trim().replace(/\s+/g, " ").slice(0, 40); if (!v) return;
      const have = [...box.querySelectorAll(".chip")].map(x => x.dataset.v.toLowerCase()); if (have.includes(v.toLowerCase())) { inp.value = ""; return; } if (have.length >= 10) { toast("Najwyżej 10."); return; }
      box.insertAdjacentHTML("beforeend", `<span class="chip on" data-v="${esc(v)}">${esc(v)} <button type="button" data-act="tChipDel" aria-label="Usuń">×</button></span>`); inp.value = ""; inp.focus(); },
    tChipDel: b => b.closest(".chip").remove(),
    recInvite: async b => { const id = b.dataset.id, sub = ($("rs-" + id) || {}).value; if (!sub) { toast("Dodaj przedmioty w edycji profilu."); return; }
      if ((T().tutor_recs || []).some(r => r.tutor === ME && r.student === id && r.subject === sub)) { toast("Ta osoba ma już zaproszenie z tego przedmiotu."); return; }
      await run(() => DB.ins("tutor_recs", { tutor: ME, student: id, subject: sub }), "Zaproszenie wysłane. Uczeń dostanie powiadomienie."); U.recQ = ""; render(); },
    recDel: b => { const r = (T().tutor_recs || []).find(x => x.id === b.dataset.id); if (!r) return; if (r.tutor !== ME && r.student !== ME && isStaff()) { modDelModal("rec", r.id); return; }
      confirmBox(r.status === "invited" && r.tutor === ME ? "Cofnąć zaproszenie?" : "Usunąć rekomendację?", "Tego nie da się cofnąć.", "Usuń", async () => { await run(() => DB.del("tutor_recs", { id: r.id }), "Usunięto."); }); },
    recWrite: b => { const r = (T().tutor_recs || []).find(x => x.id === b.dataset.id); if (r) recWriteModal(r); },
    recPublish: async b => { const t = ($("rw-t").value || "").trim(); if (t.length < 10) { toast("Napisz kilka zdań (min. 10 znaków)."); return; } if (!$("rw-ok").checked) { toast("Zaznacz zgodę na pokazanie rekomendacji."); return; }
      try { await DB.upd("tutor_recs", { id: b.dataset.id }, { text: t.slice(0, 500), status: "published" }); closeModal(); await DB.reload(); render(); toast("Rekomendacja opublikowana. Dzięki!"); } catch (x) { toast(niceErr(x)); } },
    starPass: b => { const g = groupsList().find(x => x.chat); if (!g) return; const cur = starostaOf(g);
      modal(`${mHead("Przekaż rangę starosty")}<div class="modal-b"><p class="muted">Wybierz osobę z rocznika. Ty stracisz rangę, a ona dostanie odznakę i powiadomienie.</p><div class="stack" style="gap:4px">${g.members.filter(m => m.id !== cur).map(m => `<button class="sv-row lightrow" data-act="starPassOk" data-gid="${esc(g.gid)}" data-id="${esc(m.id)}">${av(m, "sm")}<span><b>${esc(m.name)}</b><small>@${esc(m.pseudo)}</small></span>${ic("chev")}</button>`).join("") || `<p class="muted">Nikogo poza Tobą.</p>`}</div></div>`, { cls: "sm" }); },
    starPassOk: async b => { const w = P(b.dataset.id); confirmBox(`Przekazać rangę @${w ? w.pseudo : ""}?`, "Tej zmiany nie cofniesz sam – rangę może oddać tylko nowy starosta albo admin.", "Przekaż", async () => { try { await DB.rpc("starosta_set", { p_gid: b.dataset.gid, p_user: b.dataset.id }); DB.mark("group_roles"); await DB.reload(); render(); toast("Ranga przekazana."); } catch (x) { toast(niceErr(x)); } }); },
    rules: () => textModal("Regulamin Studnetu", `<p>Studnet to społeczność studentów. Zasady są krótkie:</p><ol class="stack" style="padding-left:20px;gap:8px;margin:0"><li>Zero hejtu, nękania i wyśmiewania konkretnych osób.</li><li>Nie publikujesz zdjęć ani danych innych osób bez ich zgody.</li><li>Bez nagości, spamu i oszustw.</li><li>Admini mogą usuwać treści łamiące zasady i blokować konta.</li><li>Posty incognito są anonimowe dla innych, ale admini widzą autora.</li></ol><p><a href="/regulamin" target="_blank" rel="noopener">Przeczytaj pełny regulamin</a></p>`),
    privacy: () => textModal("Polityka prywatności", `<p>Zbieramy minimum danych: imię i nazwisko z konta Google albo Microsoft, mail, uczelnię, kierunek, rok, tryb i to, co sam publikujesz.</p><ul class="stack" style="padding-left:20px;gap:8px;margin:0"><li>Dane trzymamy na serwerach w UE.</li><li>Wiadomości prywatne widzą tylko rozmówcy.</li><li>Ze zdjęć usuwamy dane o lokalizacji.</li><li>Możesz w każdej chwili usunąć konto i wszystkie dane w Ustawieniach.</li></ul><p><a href="/prywatnosc" target="_blank" rel="noopener">Przeczytaj pełną politykę prywatności</a></p>`)
  };
  // „Pobierz moje dane”: wszystko, co Studnet ma o Tobie i co sam(a) dodałeś, w jednym pliku JSON
  function exportData() {
    const mine = (tb, k) => T()[tb].filter(x => x[k] === ME), anonIds = anonMine(), myRev = new Set(T().review_authors.filter(r => r.author === ME).map(r => r.review_id));
    const data = {
      wygenerowano: new Date().toISOString(), konto: { email: DB.user.email, ...meP() },
      posty_i_komentarze: T().posts.filter(p => p.author === ME || anonIds.has(p.id)).map(p => ({ ...p, incognito: anonIds.has(p.id) })),
      relacje: mine("stories", "author"), zaliczenia: mine("likes", "user_id"), podania_dalej: mine("reposts", "user_id"), zapisane: mine("bookmarks", "user_id"), glosy: mine("votes", "user_id"),
      obserwujesz: mine("follows", "follower"), obserwujacy: T().follows.filter(f => f.followee === ME),
      wiadomosci: T().messages.filter(m => m.sender === ME || m.recipient === ME), czat_rocznika_moje: mine("group_messages", "sender"),
      prosby_o_pomoc: mine("help", "author"), oferty_pomocy: mine("help_offers", "user_id"), wydarzenia_udzial: mine("event_rsvp", "user_id"),
      opinie: T().subject_reviews.filter(r => myRev.has(r.id)), materialy: mine("materials", "author"), terminy: mine("group_events", "author"),
      wyciszenia: mine("mutes", "user_id"), wyciszone_czaty: mine("chat_mutes", "user_id"), discord: mine("discord_links", "user_id"),
      grupy_prywatne: (T().pgroup_members || []).filter(x => x.user_id === ME), rekomendacje_napisane: (T().tutor_recs || []).filter(x => x.student === ME), rekomendacje_otrzymane: (T().tutor_recs || []).filter(x => x.tutor === ME), blokady: mine("blocks", "blocker"), grupy_opuszczone: mine("group_leaves", "user_id"), wiadomosci_do_pomocy: mine("support_tickets", "author"),
      ustawienia_w_tej_przegladarce: { powiadomienia: nprefs(), motyw: lsGet("studnet.theme") || "dark", tryb_sesji: dnd() }
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = `studnet-moje-dane-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000); toast("Plik z Twoimi danymi się pobiera.");
  }
  function liveDmPick(q) {
    const res = $("dmq-res"); if (!res) return; const ql = q.trim().toLowerCase();
    const list = T().profiles.filter(p => p.id !== ME && (!ql || (p.name + " " + p.pseudo).toLowerCase().includes(ql))).slice(0, 20);
    res.innerHTML = list.map(p => `<div class="prow" data-act="pickDm" data-id="${esc(p.id)}">${av(p)}<div class="pi"><b>${esc(p.name)} ${vf(p)}</b><span>@${esc(p.pseudo)}${mutual(ME, p.id) ? " · obserwujecie się" : ""}</span></div>${ic("chev", "chev")}</div>`).join("") || `<div class="empty">Nikogo nie znaleziono.</div>`;
  }

  /* =================== zdarzenia =================== */
  document.addEventListener("click", e => {
    if (!e.target.closest(".popwrap")) closePops();
    if (U.ic.open && !e.target.closest(".icomp") && !e.target.closest(".mbox") && !(($("ic-text") || {}).value || "").trim() && !U.ic.img) { U.ic.open = false; U.ic.anon = false; const el = document.querySelector(".icomp"); if (el) el.outerHTML = icompHTML(); }
    if (MB.box && !e.target.closest(".mbox") && e.target !== MB.el) closeMention();
    let a = e.target.closest("[data-act]");
    if (a && a.dataset.act === "closeBg" && e.target !== a) a = null;
    if (a) { const f = A[a.dataset.act]; if (f) { e.preventDefault(); f(a, e); } return; }
    if (e.target.closest("button,a,input,label,select,textarea")) return;
    const o = e.target.closest("[data-open]");
    if (o && !window.getSelection().toString()) go(o.dataset.open);
  });
  let liveT;
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.count) updCount();
    if (t.id === "cmp-title") updateSimilar();
    if (t.dataset.mention) { MB.i = 0; mentionUpdate(t); }
    if (t.dataset.typing && t.value && Date.now() - (U.tySent || 0) > 2500) { U.tySent = Date.now(); DB.sendTyping(t.dataset.typing); }
    if (t.dataset.live === "dmpick") liveDmPick(t.value);
    if (t.dataset.live === "pseudo" || t.dataset.live === "obgroups" || t.id === "ob-k-x") obUpdate();
    if (t.dataset.live === "verq") { U.verQ = t.value; clearTimeout(liveT); liveT = setTimeout(render, 220); }
    if (t.dataset.live === "rankq") { U.rankQ = t.value; clearTimeout(liveT); liveT = setTimeout(render, 220); }
    if (t.dataset.live === "sttag") stTagUI(t.value);
    if (t.dataset.live === "userq") { U.userQ = t.value; clearTimeout(liveT); liveT = setTimeout(render, 220); }
    if (t.dataset.live === "study") syncStudy(t.id.slice(0, 2));
    if (t.id === "ob-k-x" || t.id === "pf-k-x") syncStudy(t.id.slice(0, 2));
    if (t.dataset.live === "delok" && $("del-go")) $("del-go").disabled = t.value.trim().toUpperCase() !== "USUŃ";
    if (t.dataset.live === "search") { U.q = t.value; clearTimeout(liveT); liveT = setTimeout(render, 220); }
    if (t.dataset.live === "dmq") { U.dmQ = t.value; clearTimeout(liveT); liveT = setTimeout(render, 200); }
    if (t.dataset.live === "adpq" && U.adF) { U.adF.pq = t.value; clearTimeout(liveT); liveT = setTimeout(() => { const pos = t.selectionStart; $("sp-pbox").innerHTML = adPBox(); const i = $("sp-pq"); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} } }, 180); return; }
    if (t.dataset.live === "pgq" && U.pg) { U.pg.q = t.value; U.pg.name = ($("pg-n") || {}).value || U.pg.name; clearTimeout(liveT); liveT = setTimeout(() => { pgModal(); const i = $("pg-q"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 200); }
    if (t.dataset.live === "recq") { U.recQ = t.value; clearTimeout(liveT); liveT = setTimeout(() => { render(); const i = document.querySelector('[data-live="recq"]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); }
  });
  document.addEventListener("change", async e => {
    const t = e.target;
    if (t.dataset.actChange) { const k = t.dataset.actChange; if (k === "cmSort") U.cmSort = t.value; if (k === "fKier") U.fKier = t.value; if (k === "fRok") U.fRok = t.value; if (k === "tfCity") U.tf = { ...(U.tf || {}), city: t.value }; if (k === "tfSub") U.tf = { ...(U.tf || {}), sub: t.value }; render(); return; }
    if (t.dataset.live === "obcity") { const px = t.id.slice(0, 2), w = $(px + "-uw"), c = t.value === OTHER ? "" : t.value;
      if (w) { w.innerHTML = pickHTML(px + "-u", `Uczelnia${c ? ` <em class="mk-mut">tylko z: ${esc(c)}</em>` : ""}`, c ? unisIn(c) : [], "", "Inna uczelnia (wpiszę sam/a)", "Pełna nazwa uczelni", 80); if (!c) { const sl = $(px + "-u"); sl.value = OTHER; $(px + "-u-x").hidden = false; } } return; }
    if (t.dataset.live === "obgroups") { obUpdate(); return; }
    if (t.dataset.live === "study") { syncStudy(t.id.slice(0, 2)); obUpdate(); return; }
    if (t.dataset.live === "pick") { const x = $(t.id + "-x"); if (x) { x.hidden = t.value !== OTHER; if (!x.hidden) x.focus(); } if (/^(ob|pf)-k$/.test(t.id)) syncStudy(t.id.slice(0, 2)); obUpdate(); return; }
    if (t.dataset.field === "policy") { comp().policy = t.value; lsSet("studnet.policy", t.value); rerenderCompose(); return; }
    const kind = t.dataset.file; if (!kind) return;
    if (kind === "material") {
      const fl = t.files[0]; t.value = ""; if (!fl) return;
      try {
        if (fl.type === "application/pdf") { if (fl.size > 20 * 1024 * 1024) throw new Error(`Za duży plik: ${(fl.size / 1048576).toFixed(0)} MB. Maksymalnie 20 MB.`); const u = URL.createObjectURL(fl); MT.set(u, "application/pdf"); U.matFile = u; }
        else U.matFile = await readImg(fl);
        const lb = document.querySelector('label[for="mt-f"]'); if (lb) lb.innerHTML = `${ic("check")} ${esc(fl.name.slice(0, 30))}`;
      } catch (er) { toast(er.message); }
      return;
    }
    try {
      const src = kind === "post" || kind === "story" ? await readMedia(t.files[0], { video: kind === "story" || t.dataset.k === "modal", maxSec: kind === "story" ? 60 : 180 }) : kind === "avatar" || kind === "cover" ? await readProfileImg(t.files[0], kind) : await readImg(t.files[0]);
      if (kind === "post") attachMedia(t.dataset.k, src);
      if (kind === "story") attachMedia("story", src);
      if (kind === "gavatar" || kind === "gcover") { U.gstyle = U.gstyle || {}; U.gstyle[kind === "gavatar" ? "avatar" : "cover"] = src; const pv = $("gs-prev"); if (pv) pv.innerHTML = `${U.gstyle.avatar ? `<img class="gs-a" src="${U.gstyle.avatar}" alt="">` : ""}${U.gstyle.cover ? `<img class="gs-c" src="${U.gstyle.cover}" alt="">` : ""}`; }
      if (kind === "avatar") { U.edit.avatar = src; $("ep-av").innerHTML = av({ ...meP(), avatar: src }, "lg"); }
      if (kind === "cover") { U.edit.cover = src; $("ep-cv").innerHTML = `<img src="${src}" alt="">`; }
    } catch (er) { toast(er.message); }
    t.value = "";
  });

  // zdjęcie/GIF/wideo do właściwego miejsca: z wyboru pliku, wklejenia (też GIF z klawiatury telefonu) albo przeciągnięcia
  function attachMedia(k, src) {
    if (k === "inline") { U.ic.img = src; U.ic.nsfw = false; U.ic.nsfwTouched = false; U.ic.open = true; icSwap(); autoNsfw(src, U.ic, icSwap); }
    else if (k === "modal") { const c = comp(); c.img = src; c.nsfw = false; c.nsfwTouched = false; rerenderCompose(); autoNsfw(src, c, rerenderCompose); }
    else if (k === "gm") { U.comp.gm = { img: src }; render(); }
    else if (k === "dm") { U.comp.dm = { img: src }; render(); }
    else if (k === "story") {
      const S = U.se; if (!S) return; S.media = src; S.mt = { x: 0, y: 0, z: 1, r: 0 }; S.mute = false; S.nsfw = false; S.nsfwTouched = false; S.ok = false; seMedia(); seDraw();
      autoNsfw(src, S, () => { if (U.se === S) seDraw(); });
      toast(matchMedia("(pointer: coarse)").matches ? "Jednym palcem przesuwasz zdjęcie, dwoma powiększasz i obracasz." : "Przeciągnij, żeby przesunąć. Kółko myszy: rozmiar, Shift + kółko: obrót.");
    }
  }
  const PASTE_K = { "ic-text": "inline", "cmp-text": "modal", "cmp-title": "modal", "gm-text": "gm", "dm-text": "dm", "se-tx": "story", "se-tq": "story" };
  async function pastedFile(el, files) {
    const k = PASTE_K[el && el.id]; if (!k) return false;
    const f = [...(files || [])].find(x => /^(image|video)\//.test(x.type)); if (!f) return false;
    try { attachMedia(k, await readMedia(f, { video: k === "modal" || k === "story", maxSec: k === "story" ? 60 : 180 })); }
    catch (er) { toast(er.message); }
    return true;
  }
  document.addEventListener("paste", e => {
    const el = e.target, cd = e.clipboardData; if (!cd || !PASTE_K[el.id]) return;
    const files = [...cd.files]; if (!files.some(x => /^(image|video)\//.test(x.type))) return;
    e.preventDefault(); pastedFile(el, files);
  });
  document.addEventListener("dragover", e => { if (PASTE_K[e.target.id]) e.preventDefault(); });
  document.addEventListener("drop", e => { if (!PASTE_K[e.target.id] || !e.dataTransfer || !e.dataTransfer.files.length) return; e.preventDefault(); pastedFile(e.target, e.dataTransfer.files); });

  document.addEventListener("submit", async e => {
    const f = e.target.closest("[data-form]"); if (!f) return; e.preventDefault();
    const t = f.dataset.form;
    if (t === "seTag") { const S = U.se, v = ($("se-tagq").value || "").trim().replace(/^#+/, "").replace(/\s+/g, "").slice(0, 30); if (!S) return; const old = S.items.find(o => o.t === "tag");
      if (!v) { S.items = S.items.filter(o => o !== old); } else if (old) old.s = v; else { if (S.items.length >= SE_MAX) { toast(`Najwyżej ${SE_MAX} elementów na relacji.`); return; } S.items.push({ id: seRid(), t: "tag", s: v, x: .5, y: .8, z: .06, r: -3 }); }
      S.sheet = null; seSheetDraw(); seDraw(); return; }
    const btns = [...(f.id ? document.querySelectorAll(`button[form="${f.id}"]`) : []), ...f.querySelectorAll("button:not([type=button])")];
    const busy = on => btns.forEach(b => (b.disabled = on));

    if (t === "search") { U.q = f.querySelector("input").value; U.searchTab = "people"; go("search"); return; }

    if (t === "onboard") {
      const ps = $("ob-p").value.trim(), er = $("ob-err"), fail = m => { er.textContent = m; er.hidden = false; };
      if (!PSEUDO_RE.test(ps)) return fail("Pseudonim: 3–20 znaków, tylko litery, cyfry, kropka i podkreślnik.");
      if (T().profiles.some(p => p.pseudo.toLowerCase() === ps.toLowerCase())) return fail("Ten pseudonim jest już zajęty.");
      const rf = readRoleFields("ob"); if (rf.err) return fail(rf.err);
      if (!$("ob-ok1").checked || !$("ob-ok2").checked) return fail("Zaakceptuj regulamin i politykę prywatności, żeby wejść.");
      const { uni, kier, rok, tryb } = rf;
      busy(true);
      try {
        const ref = (lsGet("studnet.ref") || "").toLowerCase(), inv = ref ? T().profiles.find(x => x.pseudo.toLowerCase() === ref) : null;
        await DB.ins("profiles", { id: ME, name: DB.user.name, pseudo: ps, bio: "", ...rf, ...(inv ? { invited_by: inv.id } : {}) });
        const roc = inviteRoc(); if (roc && roc[0] === uni && roc[1] === kier && +roc[2] === rok && roc[3] === tryb) U.afterOnb = "groups-c";
        try { localStorage.removeItem("studnet.roc"); } catch (e) {}
        await DB.reload(); U.photoStep = true; root.innerHTML = ""; render(); window.scrollTo(0, 0);
      } catch (x) {
        // sesja po usuniętym koncie: wyczyść ją i wróć do logowania
        if (/profiles_id_fkey/.test(x.message || "")) { await DB.forget(); location.replace("/"); return; }
        busy(false); fail(niceErr(x));
      }
      return;
    }

    if (t === "post") {
      const c = comp(), ctx = U.modalCtx || {};
      const title = (($("cmp-title") || {}).value || "").trim(), bodyTxt = (($("cmp-text") || {}).value || "").trim();
      if (c.type !== "Post" && !ctx.parent && !title) { toast(c.type === "Pytanie" ? "Wpisz pytanie w pierwszym polu." : c.type === "Wydarzenie" ? "Wpisz nazwę wydarzenia." : "Dodaj tytuł ogłoszenia."); $("cmp-title").focus(); return; }
      let event = null;
      if (c.type === "Wydarzenie" && !ctx.parent) {
        const w = ($("cmp-when") || {}).value, where = (($("cmp-where") || {}).value || "").trim();
        if (!w) { toast("Podaj, kiedy jest wydarzenie."); $("cmp-when").focus(); return; }
        const when = new Date(w); if (isNaN(when) || when < Date.now() - 3600000) { toast("Data wydarzenia musi być w przyszłości."); return; }
        event = { when: when.toISOString(), where };
      }
      const text = [title, bodyTxt].filter(Boolean).join("\n");
      if (text.length > MAX) { toast(`Maksymalnie ${MAX} znaków.`); return; }
      if (badWords(text, "threat")) { toast(BAD_MSG); return; }
      let poll = null;
      if (c.poll) {
        const opts = c.poll.options.map((_, i) => ($(`modal-opt${i}`) || {}).value || "").map(s => s.trim()).filter(Boolean);
        if (opts.length < 2) { toast("Ankieta potrzebuje co najmniej 2 opcji."); return; }
        poll = { options: opts, multi: !!($("modal-multi") && $("modal-multi").checked), ends: new Date(Date.now() + (+($("modal-days") || {}).value || 1) * 86400000).toISOString() };
      }
      if (ctx.quote && !text && !c.img) { toast("Do cytatu dodaj komentarz, zdjęcie albo GIF. Samo skopiowanie nie przejdzie."); ($("cmp-text") || {}).focus && $("cmp-text").focus(); return; }
      if (!text && !c.img && !poll) { toast("Napisz coś albo dodaj zdjęcie."); return; }
      if (ctx.parent && !canReply(POST(ctx.parent))) { toast(policyLock[POST(ctx.parent).reply_policy]); return; }
      let publish_at = null;
      if (c.sched && !ctx.parent) {
        const v = ($("cmp-sched") || {}).value, d = v ? new Date(v) : null;
        if (!d || isNaN(d) || d < Date.now() + 120000) { toast("Ustaw godzinę co najmniej 2 minuty od teraz."); return; }
        if (d > Date.now() + 30 * 86400000) { toast("Można zaplanować najwyżej 30 dni naprzód."); return; }
        if (c.anon) { toast("Post incognito nie może być zaplanowany."); return; }
        publish_at = d.toISOString();
      }
      busy(true); U.posting = true;
      try {
        const img = c.img ? await DB.upload(c.img) : null;
        const off = !!ctx.official && isAdmin() && !c.anon;
        const pol = ctx.parent ? "all" : c.policy === "none" && !off ? "all" : (c.policy || "all");
        const row = { text, img, tag: ctx.parent || c.type === "Post" ? "" : c.type, parent_id: ctx.parent || null, quote_id: ctx.quote || null, poll, reply_policy: pol, official: off, as_team: off && !!c.asTeam, nsfw: !!(c.img && c.nsfw) };
        if (c.anon) await DB.anonPost(row); else await DB.ins("posts", { ...row, author: ME, anon: false, ...(event ? { event } : {}), ...(publish_at ? { publish_at } : {}) });
        $("layer").innerHTML = ""; U.modalCtx = null; delete U.comp.modal;
        await DB.reload(); render();
        toast(publish_at ? `Zaplanowane na ${new Date(publish_at).toLocaleString("pl-PL", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}. Znajdziesz go na swoim profilu.` : c.anon ? "Wrzucone incognito." : ctx.official ? "Opublikowane dla wszystkich." : ctx.parent ? "Odpowiedź dodana." : "Opublikowane.");
      } catch (x) { busy(false); toast(niceErr(x)); }
      U.posting = false; return;
    }

    if (t === "ipost") {
      const text = $("ic-text").value.trim(), c = U.ic;
      if (!text && !c.img) { toast("Napisz coś albo dodaj zdjęcie."); $("ic-text").focus(); return; }
      if (badWords(text, "threat")) { toast(BAD_MSG); return; }
      busy(true);
      try {
        const img = c.img ? await DB.upload(c.img) : null;
        const row = { text, img, tag: "", parent_id: null, quote_id: null, poll: null, reply_policy: "all", official: false, as_team: false, nsfw: !!(c.img && c.nsfw) };
        if (c.anon) await DB.anonPost(row); else await DB.ins("posts", { ...row, author: ME, anon: false });
        U.ic = { open: false, img: null, anon: false, nsfw: false }; U.noKeep.add("ic-text");
        await DB.reload(); render(); toast(c.anon ? "Wrzucone incognito." : "Opublikowane.");
      } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "comment") {
      const parent = f.dataset.parent, txt = $("cm-text").value.trim(); if (!txt) return;
      const pp = POST(parent); if (pp && !canReply(pp)) { toast(policyLock[pp.reply_policy]); return; }
      if (txt.length > MAX) { toast(`Maksymalnie ${MAX} znaków.`); return; }
      if (badWords(txt, "threat")) { toast(BAD_MSG); return; }
      busy(true);
      try { await DB.ins("posts", { author: ME, anon: false, text: txt, img: null, tag: "", parent_id: parent, quote_id: null, poll: null, reply_policy: "all" }); U.replyTo = null; U.noKeep.add("cm-text"); await DB.reload(); render(); toast("Komentarz dodany."); }
      catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "verify") {
      const category = $("vf-c").value, display_name = $("vf-n").value.trim(), links = $("vf-l").value.trim(), reason = $("vf-r").value.trim();
      if (!links) { toast("Dodaj co najmniej jeden link do sociali albo strony."); $("vf-l").focus(); return; }
      if (reason.length < 15) { toast("Napisz w kilku zdaniach, dlaczego profil powinien mieć znaczek."); $("vf-r").focus(); return; }
      if (!$("vf-ok").checked) { toast("Potwierdź, że dane są prawdziwe."); return; }
      busy(true);
      try { await DB.ins("verify_requests", { user_id: ME, category, display_name, links, reason }); $("layer").innerHTML = ""; await DB.reload(); render(); toast("Podanie wysłane. Damy znać w powiadomieniach."); } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }
    if (t === "verifyNo") { const note = $("vn-x").value.trim(); $("layer").innerHTML = ""; await run(() => DB.upd("verify_requests", { id: f.dataset.id }, { status: "rejected", note }), "Wniosek odrzucony."); return; }
    if (t === "ticket") {
      const body = $("tk-b").value.trim(), email = $("tk-e").value.trim(), topic = $("tk-t").value;
      if (body.length < 5) { toast("Opisz problem w kilku słowach."); $("tk-b").focus(); return; }
      busy(true);
      try { await DB.ins("support_tickets", { author: ME, email, topic, body }); $("layer").innerHTML = ""; toast("Wysłane. Odpiszemy na " + (email || "Twojego maila") + "."); } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }
    if (t === "subject") {
      const name = $("sb-n").value.trim().replace(/\s+/g, " "); if (name.length < 2) { toast("Wpisz nazwę przedmiotu."); return; }
      if (mySubjects().some(x => fold(x.name) === fold(name))) { toast("Ten przedmiot już jest na liście."); return; }
      const m = meP(); busy(true);
      try { await DB.ins("subjects", { uni: m.uni || "", kier: m.kier, name, created_by: ME }); U.noKeep.add("sb-n"); await DB.reload(); render(); toast("Przedmiot dodany."); } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }
    if (t === "review") {
      const teacher = $("rv-t").value.trim(), txt = $("rv-x").value.trim(), r = U.revRating || 0;
      if (!teacher) { toast("Wpisz prowadzącego."); $("rv-t").focus(); return; }
      if (!r) { toast("Zaznacz ocenę od 1 do 5 gwiazdek."); return; }
      if (badWords(teacher + " " + txt, "review")) { toast("Opinia bez wyzwisk i gróźb (przekleństwa są OK). Napisz, co konkretnie jest nie tak, to naprawdę pomoże innym."); return; }
      busy(true);
      try { await DB.addReview(f.dataset.id, teacher, r, txt); U.revRating = 0; ["rv-t", "rv-x"].forEach(id => U.noKeep.add(id)); await DB.reload(); render(); toast("Dzięki! Opinia jest anonimowa."); } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }
    if (t === "material") {
      const title = $("mt-t").value.trim(); if (title.length < 2) { toast("Dodaj tytuł materiału."); $("mt-t").focus(); return; }
      if (!U.matFile) { toast("Wybierz plik PDF albo zdjęcie."); return; }
      busy(true);
      try { const url = await DB.upload(U.matFile); await DB.ins("materials", { subject_id: f.dataset.id, author: ME, title, url }); U.matFile = null; U.noKeep.add("mt-t"); await DB.reload(); render(); toast("Materiał wrzucony. Dzięki!"); } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "gdate") {
      const title = $("gd-t").value.trim(), at = $("gd-at").value, kind = $("gd-k").value;
      if (!title) { toast("Wpisz, co to za termin."); $("gd-t").focus(); return; }
      if (!at || isNaN(new Date(at))) { toast("Podaj datę i godzinę."); $("gd-at").focus(); return; }
      busy(true);
      try { await DB.ins("group_events", { gid: f.dataset.gid, author: ME, title, kind, at: new Date(at).toISOString() }); U.noKeep.add("gd-t"); U.noKeep.add("gd-at"); await DB.reload(); render(); toast("Dodane do kalendarza rocznika."); }
      catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "gmsg") {
      const gid = f.dataset.gid, text = $("gm-text").value.trim(), c = U.comp.gm || {};
      if (!text && !c.img) return;
      busy(true);
      try { const img = c.img ? await DB.upload(c.img) : null; await DB.ins("group_messages", { gid, sender: ME, text, img, ...(U.reply && U.reply.k === "g" ? { reply_to: U.reply.id } : {}) }); delete U.comp.gm; U.reply = null; U.noKeep.add("gm-text"); await DB.reload(); render(); $("gm-text") && $("gm-text").focus(); }
      catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "adSave") {
      const F = U.adF || {}, er = $("sp-err"), val = id => ($(id).value || "").trim();
      const places = [...f.querySelectorAll("input[name=adpl]:checked")].map(x => x.value);
      const tg = ($("sp-tg").querySelector(".on") || {}).dataset?.v || "all", url = val("sp-url");
      const row = { profile_id: F.pid || null, logo: F.pid ? null : (F.logo || null), advertiser: val("sp-adv"), title: val("sp-title"), body: val("sp-body"), cta: val("sp-cta") || "Sprawdź", url, places,
        starts: val("sp-from") || todayISO(), ends: val("sp-to") || null, story_every: Math.min(20, Math.max(2, parseInt(val("sp-se")) || 4)), feed_every: parseInt(val("sp-fe")) || 0,
        target: tg, target_val: tg === "city" ? val("sp-tv-city") : tg === "uni" ? val("sp-tv-uni") : "" };
      const bad = !row.advertiser ? "Wpisz reklamodawcę." : !places.length ? "Wybierz, gdzie wyświetlać." : url && !/^https:\/\/[^\s]+\.[^\s]+/i.test(url) ? "Link musi zaczynać się od https://" : row.ends && row.ends < row.starts ? "Data „do” jest przed „od”." : !(F.keep.length + F.files.length) ? "Dodaj co najmniej jedną kreację." : "";
      if (bad) { er.textContent = bad; er.hidden = false; return; }
      busy(true);
      try {
        if (!F.pid && F.logoNew) row.logo = await DB.upload(F.logoNew);
        const id = F.id || (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, ch => (ch ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> ch / 4).toString(16)));
        if (F.id) await DB.upd("ad_campaigns", { id }, row); else await DB.ins("ad_campaigns", { id, ...row, active: true, created_by: ME });
        for (const k of (T().ad_creatives || []).filter(k => k.campaign_id === id && !F.keep.includes(k.id))) await DB.del("ad_creatives", { id: k.id });
        for (const x of F.files) { const u = await DB.upload(x.url); await DB.ins("ad_creatives", { campaign_id: id, url: u, kind: x.type.startsWith("video/") ? "video" : "image" }); }
        F.files.forEach(x => URL.revokeObjectURL(x.url)); U.adF = null;
        DB.mark("ad_campaigns", "ad_creatives"); await DB.reload(); closeModal(); render(); toast(F.id ? "Reklama zapisana." : "Reklama dodana i włączona.");
      } catch (x) { busy(false); er.textContent = niceErr(x); er.hidden = false; }
      return;
    }
    if (t === "dm") {
      const to = f.dataset.to, text = $("dm-text").value.trim(), c = U.comp.dm || {}, att = U.helpAtt && U.helpAtt.to === to ? U.helpAtt : null;
      if (!text && !c.img && !att) return;
      busy(true);
      if (att) {
        try { const img = c.img ? await DB.upload(c.img) : null; await DB.rpc("help_offer_send", { p_help: att.id, p_text: text, p_img: img }); U.helpAtt = null; delete U.comp.dm; U.noKeep.add("dm-text"); DB.mark("messages", "help_offers"); await DB.reload(); render(); toast("Wysłane! Autor prośby zobaczy, czego dotyczy Twoja wiadomość."); }
        catch (x) { busy(false); toast(niceErr(x)); }
        return;
      }
      try { const img = c.img ? await DB.upload(c.img) : null; await DB.ins("messages", { sender: ME, recipient: to, text, img, ...(U.reply && U.reply.k === "d" ? { reply_to: U.reply.id } : {}) }); U.reply = null; delete U.comp.dm; U.noKeep.add("dm-text"); await DB.reload(); render(); $("dm-text") && $("dm-text").focus(); }
      catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }

    if (t === "profile") {
      const ps = $("pf-p").value.trim(), p = meP(), er = $("pf-err");
      if (!PSEUDO_RE.test(ps)) { er.textContent = "Pseudonim: 3–20 znaków, tylko litery, cyfry, kropka i podkreślnik."; er.hidden = false; return; }
      if (ps !== p.pseudo && DB.mode === "local" && p.pseudo_changed_at && Date.now() - new Date(p.pseudo_changed_at).getTime() < 30 * 86400000) { er.textContent = "Pseudonim można zmienić raz na 30 dni."; er.hidden = false; return; }
      busy(true);
      try {
        const ig = normIg($("pf-ig").value);
        if (ig === false) { busy(false); er.textContent = "Instagram: sam nick, tylko litery, cyfry, kropka i podkreślnik."; er.hidden = false; return; }
        const rf = readRoleFields("pf"); if (rf.err) { busy(false); er.textContent = rf.err; er.hidden = false; return; }
        const tt = normTt($("pf-tt").value), li = normLi(($("pf-li").value || "").replace(/^(www\.)?linkedin\.com\/in\//i, "")), sp = normSp(($("pf-sp").value || "").replace(/^(open\.)?spotify\.com\//i, "https://open.spotify.com/"));
        if (tt === false || li === false || sp === false) { busy(false); er.textContent = tt === false ? "TikTok: sam nick, litery, cyfry, kropka i podkreślnik." : li === false ? "LinkedIn: wklej link w formacie linkedin.com/in/twoja-nazwa." : "Spotify: wklej link do profilu, artysty albo playlisty."; er.hidden = false; return; }
        const all = { tiktok: tt || null, linkedin: li || null, spotify: sp || null, bio: $("pf-b").value.trim().slice(0, 160), ...rf, ig: ig || null };
        // wysyłamy tylko to, co się zmieniło (mniej miejsc na błąd, np. gdy w bazie brakuje nowej kolumny)
        const same = (a, b) => Array.isArray(a) || Array.isArray(b) ? JSON.stringify(a || []) === JSON.stringify(b || (Array.isArray(a) && a.join() === "student" ? ["student"] : [])) : (a ?? null) === (b ?? null);
        const patch = {}; Object.keys(all).forEach(k => { if (!same(all[k], p[k])) patch[k] = all[k]; });
        if (ps !== p.pseudo) { patch.pseudo = ps; if (DB.mode === "local") patch.pseudo_changed_at = new Date().toISOString(); }
        if (U.edit.avatar !== undefined) patch.avatar = U.edit.avatar ? await DB.upload(U.edit.avatar) : null;
        if (U.edit.cover !== undefined) patch.cover = U.edit.cover ? await DB.upload(U.edit.cover) : null;
        if (Object.keys(patch).length) await DB.upd("profiles", { id: ME }, patch);
        U.edit = {}; $("layer").innerHTML = ""; await DB.reload(); render(); toast("Profil zapisany.");
      } catch (x) { busy(false); er.textContent = niceErr(x); er.hidden = false; er.scrollIntoView({ block: "center", behavior: "smooth" }); toast(niceErr(x)); }
      return;
    }
    if (t === "schedEdit") {
      const p = POST(f.dataset.id); if (!p) return; const txt = $("se-t").value.trim(), v = $("se-at").value, d = v ? new Date(v) : null;
      if (!txt && !p.img && !p.poll) { toast("Post nie może być pusty."); return; }
      if (txt.length > MAX) { toast(`Maksymalnie ${MAX} znaków.`); return; }
      if (badWords(txt, "threat")) { toast(BAD_MSG); return; }
      if (!d || isNaN(d)) { toast("Ustaw datę i godzinę."); return; }
      if (d < Date.now() + 120000) { toast("Ustaw co najmniej 2 minuty od teraz – albo kliknij „Opublikuj teraz”."); return; }
      if (d > Date.now() + 30 * 864e5) { toast("Można zaplanować najwyżej 30 dni naprzód."); return; }
      busy(true);
      try {
        if (txt !== (p.text || "")) await DB.upd("posts", { id: p.id }, { text: txt });
        if (Math.abs(d - new Date(p.publish_at)) >= 60000) await DB.rpc("post_reschedule", { p_post: p.id, p_at: d.toISOString() });
        DB.mark("posts"); await DB.reload(); closeModal(); render();
        toast(`Zaplanowane na ${d.toLocaleString("pl-PL", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}.`);
      } catch (x) { busy(false); toast(niceErr(x)); }
      return;
    }
    if (t === "editPost") { const v = $("ep").value.trim(); if (!v) { toast("Post nie może być pusty."); return; } $("layer").innerHTML = ""; await run(() => DB.upd("posts", { id: f.dataset.id }, { text: v, edited_at: new Date().toISOString() }), "Zapisano."); return; }
    if (t === "note") { const v = $("nt").value.trim(); $("layer").innerHTML = "";
      if (U.npAcc) { const x = (T().note_proposals || []).find(y => y.id === U.npAcc); U.npAcc = null; if (x && v) { await npDecide(x, v); return; } }
      await run(() => DB.upd("posts", { id: f.dataset.id }, { note: v || null }), v ? "Sprostowanie dodane." : "Sprostowanie usunięte."); return; }
    if (t === "noteProp") {
      const txt = $("np-t").value.trim().replace(/\s+/g, " "), src = $("np-s").value.trim(), er = $("np-err");
      const bad = txt.length < 10 ? "Napisz co najmniej 10 znaków." : src && !/^https?:\/\/\S+\.\S+/i.test(src) ? "Źródło musi być linkiem (https://…)." : badWords(txt, "threat") ? BAD_MSG : "";
      if (bad) { er.textContent = bad; er.hidden = false; return; }
      try { await DB.ins("note_proposals", { post_id: f.dataset.id, user_id: ME, text: txt, source: src }); DB.mark("note_proposals"); closeModal(); toast("Dzięki! Propozycja trafiła do moderacji."); }
      catch (x) { er.textContent = /duplicate|unique/i.test(x.message || "") ? "Już proponowałeś(-aś) sprostowanie do tego posta." : niceErr(x); er.hidden = false; }
      return;
    }
    if (t === "help") {
      const title = $("ht").value.trim(); if (!title) { toast("Napisz, czego potrzebujesz."); $("ht").focus(); return; }
      const cat = ($("hc").querySelector(".on") || {}).dataset.v || "notatki";
      const row = { author: ME, cat, title, subject: $("hs").value.trim(), deadline: $("hdl").value.trim(), descr: $("hd").value.trim() };
      $("layer").innerHTML = ""; const ok = await run(() => DB.ins("help", row), "Prośba dodana."); if (ok && route().v !== "help") go("help");
      return;
    }
    if (t === "announce") {
      const at = $("an-t").value.trim(), ax = $("an-x").value.trim(); if (!at) { toast("Dodaj tytuł komunikatu."); return; }
      const id = crypto.randomUUID ? crypto.randomUUID() : "p-" + Date.now();
      U.noKeep.add("an-t"); U.noKeep.add("an-x");
      await run(async () => { const old = announcement(); if (old) await DB.upd("posts", { id: old.id }, { pinned_global: false }); await DB.ins("posts", { id, author: ME, anon: false, text: [at, ax].filter(Boolean).join("\n"), img: null, tag: "Ogłoszenie", parent_id: null, quote_id: null, poll: null, reply_policy: "all" }); await DB.upd("posts", { id }, { pinned_global: true }); }, "Komunikat wisi nad feedem.");
      return;
    }
    if (t === "muteWord") { const v = $("mw").value.trim().toLowerCase(), d = parseInt(($("mw-t") || {}).value) || 0; if (!v) return; U.noKeep.add("mw");
      const until = d ? new Date(Date.now() + d * 864e5).toISOString() : null;
      await run(async () => { await DB.del("mutes", { user_id: ME, kind: "word", value: v }).catch(() => {}); await DB.ins("mutes", { user_id: ME, kind: "word", value: v, until }); }, `Wyciszono „${v}”${d ? ` na ${d === 1 ? "1 dzień" : d + " dni"}` : ""}.`); return; }
    if (t === "allow") { const v = $("al").value.trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { toast("Wpisz poprawny email."); return; } U.noKeep.add("al"); await run(() => DB.ins("allowlist", { email: v }), "Dodano testera."); }
  });

  document.addEventListener("keydown", e => {
    if (MB.box && e.target === MB.el) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); MB.i = (MB.i + (e.key === "ArrowDown" ? 1 : -1) + MB.items.length) % MB.items.length; mentionUpdate(MB.el); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); e.stopPropagation(); mentionPick({ dataset: { i: MB.i } }); return; }
      if (e.key === "Escape") { closeMention(); return; }
    }
    if (e.key === "Escape" && document.querySelector(".pop")) { closePops(); return; }
    if (e.key === "Escape" && $("pmenu")) { $("layer").innerHTML = ""; return; }
    if (U.se && $("se") && !$("se").hidden && !$("layer").innerHTML) { if (e.key === "Escape") { e.preventDefault(); if (U.se.edit) seEditDone(); else if (U.se.sheet) { U.se.sheet = null; seSheetDraw(); } else seClose(); } else if (e.key === "Enter" && !e.shiftKey && U.se.edit && e.target.id === "se-tx" && !matchMedia("(pointer: coarse)").matches) { e.preventDefault(); seEditDone(); } return; }
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("icomp") && !U.ic.open) { e.preventDefault(); A.icOpen(); return; }
    if (!$("viewer").hidden && e.target.matches && e.target.matches("input,textarea")) { if (e.key === "Escape") A.svSheetClose(); return; }
    if (!$("viewer").hidden) { if (e.key === "Escape") closeStory(); if (e.key === "ArrowRight") svNext(); if (e.key === "ArrowLeft") svPrev(); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); const s = $("top-q"); if (s && s.offsetParent) s.focus(); else go("search"); }
    if (e.key === "Escape" && $("layer").innerHTML && meP()) { if (U.draftReturn) A.draftsBack(); else closeModal(); }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && e.target.closest("#cmp-form")) $("cmp-form").requestSubmit();
  });

  /* =================== synchronizacja =================== */
  let syncT;
  // „pisze…” w otwartej rozmowie
  let tyT;
  DB.onTyping(({ from }) => {
    const r = route(); if (r.v !== "chat" || r.arg !== from) return;
    const el = $("typing"); if (!el) return; el.hidden = false;
    const th = $("thread"); if (th && th.scrollHeight - th.scrollTop - th.clientHeight < 140) th.scrollTop = th.scrollHeight;
    clearTimeout(tyT); tyT = setTimeout(() => { const e2 = $("typing"); if (e2) e2.hidden = true; }, 4000);
  });
  // v19: dźwięk „Orbita” przy nowej wiadomości do mnie (rozmowa albo czat grupowy), gdy Studnet jest otwarty
  let dingAudio = null, dingLast = 0;
  function msgDing(pl) {
    const r = pl && pl.new; if (!r || pl.eventType !== "INSERT" || r.sender === ME || !meP() || dnd()) return;
    let key = null, here = false;
    if (pl.table === "messages" && r.recipient === ME) { if (blockedIds().has(r.sender)) return; key = "dm:" + r.sender; here = route().v === "chat" && route().arg === r.sender; }
    else if (pl.table === "group_messages") { const g = groupsList().find(x => x.gid === r.gid); if (!g || chatLeft(r.gid)) return; key = "g:" + r.gid; here = route().v === "gchat"; }
    if (!key || chatSoundOff(key) || (here && document.visibilityState === "visible") || Date.now() - dingLast < 1500) return;
    dingLast = Date.now();
    try { if (!dingAudio) { dingAudio = new Audio("/snd/orbita.mp3"); dingAudio.volume = 0.7; } dingAudio.currentTime = 0; dingAudio.play().catch(() => {}); } catch (e) {}
  }
  DB.subscribe(pl => { msgDing(pl); clearTimeout(syncT); syncT = setTimeout(async () => { try { await DB.reload(); pushLocal(); if ($("viewer").hidden && meP()) render(); else svLive(); } catch (e) {} }, 350); }, { staff: isStaff() });

  // aktywność: „jestem na stronie” co 3 minuty (widzi tylko obsługa: aktywni teraz, aktywni w 7 dni)
  const ping = () => { if (!meP() || document.visibilityState !== "visible") return; DB.ups("presence", { user_id: ME, last_seen: new Date().toISOString() }, "user_id").catch(() => {});
    const k = "studnet.activeDay." + ME, d = new Date().toDateString(); if (lsGet(k) !== d) DB.insMany("active_days", [{ user_id: ME }]).then(() => lsSet(k, d)).catch(() => {}); };
  ping(); setInterval(ping, 180000); document.addEventListener("visibilitychange", ping);

  // PWA: instalacja na ekranie głównym + powiadomienia push (v19)
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); U.installEv = e; if (meP()) render(); });
  window.addEventListener("appinstalled", () => { U.installEv = null; lsSet("studnet.installHide", String(Date.now())); if (meP()) render(); });
  pushCheck().then(() => { if (meP()) render(); });
  // raz po instalacji: pytanie o powiadomienia
  setTimeout(() => { if (isStandalone() && pushOK() && Notification.permission === "default" && !lsGet("studnet.pushAsked") && meP() && !$("layer").innerHTML) pushAsk(); }, 2500);
  const pushSeen = { since: new Date().toISOString() };
  function pushLocal() {
    if (U.pushOn || !("Notification" in window) || Notification.permission !== "granted" || document.visibilityState === "visible" || !meP() || dnd()) return;
    const fresh = [];
    notifications().filter(x => x.ts > pushSeen.since && x.k !== "date").slice(0, 3).forEach(x => { const w = x.who === "__team" || isOff(P(x.who)) ? teamP() : x.who ? P(x.who) : null;
      const what = { sshare: "udostępnił(a) Twoją relację", vok: "przyjął Twój wniosek o weryfikację", vno: "odrzucił Twój wniosek o weryfikację", like: "zalicza Twój post", rp: "podał(a) dalej Twój post", reply: "skomentował(a) Twój post", quote: "zacytował(a) Twój post", men: "oznaczył(a) Cię", gmen: "oznaczył(a) Twoją grupę", smen: "oznaczył(a) Cię w relacji", sgmen: "oznaczył(a) Twoją grupę w relacji", fol: "zaczął(ęła) Cię obserwować", story: "dodał(a) relację" }[x.k] || "";
      fresh.push({ title: `${w ? w.name : "Anonimowy student"} ${what}`, body: x.post ? ((POST(x.post) || {}).text || "").slice(0, 120) : "", url: x.k === "fol" ? pathOf("u-" + x.who) : x.post ? pathOf("post-" + x.post) : "/app", tag: x.k + (x.post || x.who || "") }); });
    T().messages.filter(m => m.recipient === ME && m.created_at > pushSeen.since && !blockedIds().has(m.sender)).slice(-3).forEach(m => { const w = P(m.sender);
      fresh.push({ title: `${w ? w.name : "Ktoś"} napisał(a)`, body: m.text ? m.text.slice(0, 120) : "Zdjęcie", url: pathOf("chat-" + m.sender), tag: "dm" + m.sender }); });
    pushSeen.since = new Date().toISOString();
    if (!fresh.length) return;
    navigator.serviceWorker && navigator.serviceWorker.ready.then(reg => fresh.forEach(f => reg.showNotification(f.title, { body: f.body, tag: f.tag, icon: "/img/icon-192.png", badge: "/img/favicon-64.png", data: { url: f.url } }))).catch(() => {});
  }

  // wykres w panelu admina: dymek z liczbami dla dnia pod kursorem / palcem
  function chartTip(e) {
    const hit = e.target.closest && e.target.closest(".ch-hit"), tip = $("ch-tip"), svg = $("chart");
    if (!tip || !svg || !U.chart) return;
    if (!hit) { tip.hidden = true; const l = $("ch-x"); if (l) l.setAttribute("visibility", "hidden"); return; }
    const i = +hit.dataset.i, { lbl, S } = U.chart, box = svg.getBoundingClientRect(), wrap = svg.parentElement.getBoundingClientRect();
    const x = (+hit.getAttribute("x") + +hit.getAttribute("width") / 2) / 620 * box.width + (box.left - wrap.left);
    const l = $("ch-x"); if (l) { const xx = +hit.getAttribute("x") + +hit.getAttribute("width") / 2; l.setAttribute("x1", xx); l.setAttribute("x2", xx); l.setAttribute("visibility", "visible"); }
    tip.innerHTML = `<b>${esc(lbl[i])}</b>${S.map(s2 => `<span><i style="background:${s2.c}"></i>${s2.l}<em>${s2.v[i]}</em></span>`).join("")}`;
    tip.hidden = false; const tw = tip.offsetWidth; tip.style.left = Math.max(4, Math.min(x - tw / 2, wrap.width - tw - 4)) + "px";
  }
  // v19: Enter w polu miasta/przedmiotu korepetytora dodaje pozycję (zamiast wysyłać formularz)
  document.addEventListener("keydown", e => { const t = e.target; if (e.key !== "Enter" || !t.id || !/-(tci|tsi)$/.test(t.id)) return; e.preventDefault(); const b = t.parentElement.querySelector("[data-act=tChipAdd]"); if (b) A.tChipAdd(b); });
  // v19: relacje – przytrzymaj serce (~0,4 s), przesuń palec na reakcję i puść
  (function svRxGesture() {
    // telefon (v20): jedno stuknięcie w serduszko = serduszko, szybkie podwójne = wybór innej reakcji (bez przytrzymania – w PWA zaznacza tekst)
    let lastTap = 0, pend = null, hideT = null, autoT = null, wasPaused = false;
    const openRx = () => { const w = $("sv-rx"); if (!w) return; w.classList.add("open"); wasPaused = SV.paused; SV.paused = true; try { navigator.vibrate && navigator.vibrate(12); } catch (x) {}
      clearTimeout(autoT); autoT = setTimeout(() => { const w2 = $("sv-rx"); if (w2) w2.classList.remove("open"); SV.paused = wasPaused; }, 5000); };
    document.addEventListener("click", e => {
      const h = e.target.closest && e.target.closest(".sv-heart"); if (!h || matchMedia("(hover: hover)").matches) return;
      e.stopPropagation(); e.preventDefault();
      const now = Date.now();
      if (now - lastTap < 330) { clearTimeout(pend); pend = null; lastTap = 0; openRx(); return; }
      lastTap = now; pend = setTimeout(() => { pend = null; A.svHeart(h); }, 330);
    }, true);
    // komputer: menu reakcji nie gaśnie od razu, gdy myszka na chwilę wyjedzie (przerwy między przyciskami); relacja stoi, gdy wybierasz
    document.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const w = e.target.closest && e.target.closest("#sv-rx"); if (!w) return;
      clearTimeout(hideT); if (!w.classList.contains("open")) { w.classList.add("open"); wasPaused = SV.paused; SV.paused = true; } });
    document.addEventListener("pointerout", e => { if (e.pointerType !== "mouse") return; const w = e.target.closest && e.target.closest("#sv-rx"); if (!w || (e.relatedTarget && w.contains(e.relatedTarget))) return;
      clearTimeout(hideT); hideT = setTimeout(() => { w.classList.remove("open"); SV.paused = wasPaused; }, 500); });
    document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest(".sv-heart")) e.preventDefault(); });
  })();
  document.addEventListener("pointermove", chartTip);
  document.addEventListener("pointerdown", chartTip);
  // v20: odświeżanie – pociągnięcie w dół na samej górze (telefon, w każdej zakładce) i automatycznie po powrocie do aplikacji
  async function refreshAll() { try { await DB.reload(true); render(); } catch (e) { toast("Nie udało się odświeżyć. Sprawdź internet."); } }
  // v23 (koncept 34): pociągnij w dół – CAŁA lista zjeżdża za palcem (z oporem), kółko wysuwa się spod górnego paska
  (function pullRefresh() {
    let sy = 0, sx0 = 0, pull = 0, on = false, busyR = false, el = null; const GO = 70, HOLD = 58;
    const C = () => document.querySelector(".main > .content");
    const barB = () => { const m = document.querySelector(".mtop"); return m && getComputedStyle(m).display !== "none" ? m.getBoundingClientRect().bottom : 0; };
    const ind = () => { if (!el) { el = document.createElement("div"); el.className = "ptr"; el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>`; document.body.appendChild(el); } el.style.top = barB() + "px"; return el; };
    const place = (p, anim) => { const e = ind(), c = C(), tr = anim ? "transform .3s cubic-bezier(.2,.8,.2,1), opacity .3s" : "none";
      e.style.transition = tr; e.style.transform = `translate(-50%, ${Math.min(p, HOLD) / 2 - 20}px) rotate(${p * 4}deg)`; e.style.opacity = String(Math.min(1, p / 40)); e.classList.toggle("ready", p >= GO);
      if (c) { c.style.transition = tr; c.style.transform = p ? `translateY(${p}px)` : ""; } };
    const settle = () => { const c = C(); place(0, true); setTimeout(() => { if (c) c.style.transition = ""; if (el) { el.style.transition = ""; el.classList.remove("spin", "ready"); } }, 320); };
    const scrolledParent = n => { for (; n && n !== document.body; n = n.parentElement) { if (n.scrollTop > 0 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return true; } return false; };
    document.addEventListener("touchstart", e => {
      on = false; if (innerWidth > 999 || busyR || e.touches.length !== 1 || scrollY > 2) return;
      if (($("viewer") && !$("viewer").hidden) || $("layer").children.length || scrolledParent(e.target) || e.target.closest("input,textarea,.se,.cropper")) return;
      sy = e.touches[0].clientY; sx0 = e.touches[0].clientX; pull = 0; on = true;
    }, { passive: true });
    document.addEventListener("touchmove", e => {
      if (!on || U.swDrag) return; const d = e.touches[0].clientY - sy;
      if (!pull && Math.abs(e.touches[0].clientX - sx0) > d) return; // ruch na boki – to nie odświeżanie
      if (d <= 0 || scrollY > 2) { if (pull) { pull = 0; place(0); } if (scrollY > 2) on = false; return; }
      pull = Math.round(Math.min(130, 130 * (1 - Math.exp(-d / 210)))); // opór rośnie im dalej ciągniesz
      if (pull < 5) { pull = 0; return; } e.preventDefault(); place(pull);
    }, { passive: false });
    const end = async () => {
      if (!on) return; on = false; if (!pull) return;
      if (pull < GO) { pull = 0; settle(); return; }
      busyR = true; place(HOLD, true); const e = ind(); e.classList.add("spin");
      try { navigator.vibrate && navigator.vibrate(10); } catch (x) {}
      const t0 = Date.now(); await refreshAll();
      // po odświeżeniu lista jest nowa – trzymamy ją na tej samej wysokości, kółko kręci się chwilę (nawet przy szybkim internecie), potem płynnie wraca
      const c = C(); if (c) { c.style.transition = "none"; c.style.transform = `translateY(${HOLD}px)`; void c.offsetWidth; }
      await new Promise(r => setTimeout(r, Math.max(0, 550 - (Date.now() - t0))));
      busyR = false; pull = 0; settle();
    };
    document.addEventListener("touchend", end); document.addEventListener("touchcancel", end);
  })();
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 20000) refreshAll(); // wróciłeś do aplikacji po chwili – nowe relacje, posty i wiadomości
  });
  // v20: odpowiedź przesunięciem wiadomości (telefon, jak w Messengerze/IG): swoją w lewo, cudzą w prawo
  (function msgSwipe() {
    let b = null, msgEl = null, sx = 0, sy = 0, dx = 0, lock = 0, ic2 = null; const MAX = 84, GO = 56;
    const reset = () => { if (!b) return; const bb = b, ii = ic2; bb.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1)"; bb.style.transform = ""; if (ii) { ii.style.opacity = "0"; setTimeout(() => ii.remove(), 220); } setTimeout(() => { bb.style.transition = ""; }, 220); b = null; ic2 = null; };
    document.addEventListener("touchstart", e => {
      b = null; if (e.touches.length !== 1 || innerWidth > 760) return;
      const bub = e.target.closest && e.target.closest(".thread .bub"); if (!bub || e.target.closest("audio,video,input,.gm-rx,a")) return;
      b = bub; msgEl = bub.closest(".msg"); sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; lock = 0;
    }, { passive: true });
    document.addEventListener("touchmove", e => {
      if (!b) return; const t = e.touches[0], mx = t.clientX - sx, my = t.clientY - sy;
      if (!lock) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; lock = Math.abs(mx) > Math.abs(my) * 1.3 ? 1 : 2; if (lock === 2) { b = null; return; } }
      const me = b.classList.contains("me"); dx = me ? Math.max(-MAX, Math.min(0, mx)) : Math.min(MAX, Math.max(0, mx));
      e.preventDefault();
      b.style.transform = `translateX(${dx}px)`;
      if (!ic2) { ic2 = document.createElement("span"); ic2.className = "sw-rep " + (me ? "me" : ""); ic2.innerHTML = ic("reply"); msgEl.appendChild(ic2); }
      const p = Math.min(1, Math.abs(dx) / GO); ic2.style.opacity = String(p); ic2.style.transform = `scale(${.6 + .4 * p})`; ic2.classList.toggle("go", Math.abs(dx) >= GO);
    }, { passive: false });
    document.addEventListener("touchend", () => {
      if (!b) return; const go2 = Math.abs(dx) >= GO, bub = b; reset();
      if (go2) { U.swReply = Date.now(); try { navigator.vibrate && navigator.vibrate(10); } catch (x) {} A.msgReplyTo({ dataset: { k: bub.dataset.k, id: bub.dataset.id } }); }
    });
    document.addEventListener("touchcancel", reset);
  })();
  // v20.6: logo reklamodawcy (gdy reklama bez konta) – przycięte do kwadratu 256 px
  document.addEventListener("change", e => {
    if (e.target.id !== "sp-logo-file" || !U.adF) return; const file = e.target.files[0]; if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) { toast("Logo: JPG, PNG albo WEBP."); return; }
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(img.naturalWidth, img.naturalHeight), cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 256); g.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 256, 256); URL.revokeObjectURL(u);
      U.adF.logoNew = cv.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", .9); $("sp-pbox").innerHTML = adPBox(); };
    img.onerror = () => { URL.revokeObjectURL(u); toast("Nie udało się wczytać obrazka."); }; img.src = u;
  });
  // v20: kreacje reklamy (panel admina) – podgląd przed zapisem; film max 15 s
  document.addEventListener("change", async e => {
    if (e.target.id !== "sp-file" || !U.adF) return;
    for (const file of [...e.target.files]) {
      if (file.size > 50 * 1024 * 1024) { toast("Plik jest za duży (max 50 MB)."); continue; }
      const url = URL.createObjectURL(file);
      if (file.type.startsWith("video/")) { const ok = await new Promise(res => { const v = document.createElement("video"); v.preload = "metadata"; v.onloadedmetadata = () => res(v.duration <= 15.5); v.onerror = () => res(false); v.src = url; }); if (!ok) { URL.revokeObjectURL(url); toast("Film może mieć najwyżej 15 sekund."); continue; } }
      U.adF.files.push({ url, type: file.type });
    }
    $("sp-cre").innerHTML = adCreHTML();
  });
  // v23 (koncept 34): przesuwanie między „Dla Ciebie” i „Obserwowani” – feed jedzie ZA PALCEM, druga zakładka wsuwa się z boku,
  // podkreślenie płynie razem z palcem; za progiem (albo szybkie machnięcie) przechodzi, za mało – wraca
  (function feedSwipe() {
    let sx = 0, sy = 0, on = false, lock = 0, dx = 0, W = 0, cur = "foryou", other = null, ghost = null, cont = null, ink = null, tabsEl = null, hist = [];
    const skip = el => el.closest(".sbar,.chips,.stories,input,textarea,select,.sv,.modal,#layer > *,.icomp.open,.poll,.media video,.ad-car,.sp-car,[data-noswipe]");
    const TR = "transform .28s cubic-bezier(.2,.8,.2,1)";
    const setInk = (p, anim) => { if (!ink) return; ink.style.transition = anim ? "left .28s cubic-bezier(.2,.8,.2,1)" : "none"; ink.style.left = `calc(${25 + 50 * p}% - 32px)`; };
    const pos = () => cur === "foryou" ? 0 : 1;
    const cleanup = () => { if (ghost) ghost.remove(); ghost = null; if (cont) { cont.style.transition = ""; cont.style.transform = ""; } if (tabsEl) { tabsEl.classList.remove("drag"); tabsEl.style.transition = ""; tabsEl.style.transform = ""; } if (ink) ink.remove(); ink = null; cont = null; U.swDrag = false; document.documentElement.classList.remove("sw-on"); };
    const begin = () => {
      cont = document.querySelector(".main > .content"); if (!cont) return false;
      W = innerWidth; cur = lsGet("studnet.tab") === "following" ? "following" : "foryou"; other = cur === "foryou" ? "following" : "foryou";
      U.swDrag = true; document.documentElement.classList.add("sw-on");
      tabsEl = document.querySelector(".col > .feed-tabs.only-m");
      if (tabsEl) { tabsEl.classList.add("drag"); ink = document.createElement("span"); ink.className = "ft-ink"; tabsEl.appendChild(ink); setInk(pos()); }
      ghost = document.createElement("div"); ghost.className = "content sw-ghost"; ghost.setAttribute("aria-hidden", "true");
      try { ghost.innerHTML = `<div class="col">${homePage(other).body}</div>`; } catch (e) { ghost.innerHTML = ""; }
      const m = document.querySelector(".mtop"); ghost.style.top = (m ? m.getBoundingClientRect().bottom : 0) + "px";
      document.querySelector(".main").appendChild(ghost); return true;
    };
    // kierunek do drugiej zakładki: z „Dla Ciebie” palcem w lewo, z „Obserwowanych” w prawo
    const toward = () => cur === "foryou" ? -1 : 1;
    const move = d => {
      const t = toward(), real = Math.sign(d) === t ? d : d * .22; // w stronę, gdzie nie ma zakładki – tylko lekki opór
      dx = Math.max(-W, Math.min(W, real));
      cont.style.transition = "none"; cont.style.transform = `translateX(${dx}px)`;
      if (tabsEl) { tabsEl.style.transition = "none"; tabsEl.style.transform = `translateX(${-dx}px)`; } // zakładki stoją, jedzie tylko feed pod nimi
      if (ghost) { ghost.style.transition = "none"; ghost.style.transform = `translateX(${dx - t * W}px)`; }
      setInk(Math.max(0, Math.min(1, pos() + (-dx / W)))); };
    document.addEventListener("touchstart", e => {
      on = false; lock = 0; if (e.touches.length !== 1 || innerWidth > 999 || route().v !== "home" || $("layer").children.length || skip(e.target) || U.swAnim) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; hist = [[Date.now(), sx]]; on = true;
    }, { passive: true });
    document.addEventListener("touchmove", e => {
      if (!on) return; const t = e.touches[0], mx = t.clientX - sx, my = t.clientY - sy;
      if (!lock) { if (Math.abs(mx) < 10 && Math.abs(my) < 10) return; lock = Math.abs(mx) > Math.abs(my) * 1.3 ? 1 : 2; if (lock === 2) { on = false; return; } if (!begin()) { on = false; return; } }
      e.preventDefault(); hist.push([Date.now(), t.clientX]); if (hist.length > 6) hist.shift(); move(mx);
    }, { passive: false });
    const end = () => {
      if (!on) return; on = false; if (lock !== 1 || !cont) { cleanup(); return; }
      const [t0, x0] = hist[0], [t1, x1] = hist[hist.length - 1], v = (x1 - x0) / Math.max(1, t1 - t0), t = toward();
      const go2 = Math.sign(dx) === t && (Math.abs(dx) > W * .33 || (Math.abs(v) > .45 && Math.sign(v) === t && Math.abs(dx) > 24));
      U.swAnim = true; cont.style.transition = TR; if (ghost) ghost.style.transition = TR; if (tabsEl) tabsEl.style.transition = TR;
      if (go2) {
        cont.style.transform = `translateX(${t * W}px)`; if (tabsEl) tabsEl.style.transform = `translateX(${-t * W}px)`; if (ghost) ghost.style.transform = "translateX(0)"; setInk(1 - pos(), true);
        try { navigator.vibrate && navigator.vibrate(8); } catch (x) {}
        setTimeout(() => { U.feedN = 25; lsSet("studnet.tab", other); cleanup(); scrollTo({ top: 0, behavior: "instant" }); render(); U.swAnim = false; }, 290);
      } else {
        cont.style.transform = "translateX(0)"; if (tabsEl) tabsEl.style.transform = ""; if (ghost) ghost.style.transform = `translateX(${-t * W}px)`; setInk(pos(), true);
        setTimeout(() => { cleanup(); U.swAnim = false; }, 290);
      }
    };
    document.addEventListener("touchend", end); document.addEventListener("touchcancel", end);
  })();
  // v23 (koncept 36): „Co nowego” – raz na wersję, po aktualizacji strony (nowe konta tego nie widzą)
  (function whatsNew() {
    let tries = 0;
    const show = j => {
      const en = window.STUDNET_LANG === "en", L = j.highlights || [], n = (j.sections || []).reduce((a, x) => a + x.items.length, 0);
      lsSet("studnet.seenVer", j.version);
      modal(`<div class="cn"><div class="cn-hero"><span class="cn-badge">${en ? "New version" : "Nowa wersja"}</span><h2>Studnet ${esc(j.version)} – ${en ? "what's new" : "co nowego"}<b class="dot">.</b></h2><p>${new Date(j.date + "T12:00:00").toLocaleDateString(en ? "en-GB" : "pl-PL", { day: "numeric", month: "long", year: "numeric" })}</p></div>
        <div class="cn-list">${L.slice(0, 3).map(h => `<div class="cn-it"><span class="cn-ic" style="background:${esc(h.bg || "var(--accent-soft)")}">${esc(h.ic)}</span><div><b>${esc(en && h.t_en ? h.t_en : h.t)}</b><span>${esc(en && h.d_en ? h.d_en : h.d)}</span></div></div>`).join("")}</div>
        <button class="btn primary lg cn-ok" data-act="closeModal">${en ? "Great, close" : "Super, zamykam"}</button>${n > L.length ? `<a class="cn-more" href="/zmiany">${en ? "Full changelog" : "Pełna lista zmian"} (${n}) ›</a>` : ""}</div>`, { cls: "sm" });
    };
    const check = async () => {
      const me = meP(); if (!me) { if (++tries < 10) setTimeout(check, 4000); return; }
      if ($("layer").children.length || route().v !== "home" || ($("viewer") && !$("viewer").hidden)) { if (++tries < 10) setTimeout(check, 5000); return; }
      let j; try { j = await (await fetch("/wersja.json", { cache: "no-store" })).json(); } catch (e) { return; }
      if (!j || !j.version || lsGet("studnet.seenVer") === j.version) return;
      if (j.announce === false) { lsSet("studnet.seenVer", j.version); return; } // drobne poprawki – bez okienka
      if (!lsGet("studnet.seenVer") && Date.now() - new Date(me.created_at).getTime() < 864e5) { lsSet("studnet.seenVer", j.version); return; } // świeże konto – bez „co nowego”
      show(j);
    };
    setTimeout(check, 2500);
  })();
  setInterval(async () => { if (document.visibilityState === "visible" && $("viewer").hidden && !$("layer").innerHTML && meP()) { try { await DB.reload(); render(); } catch (e) {} } }, 60000);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (meP()) render(); });

  render();
})();
