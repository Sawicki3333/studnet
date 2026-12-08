// Strona logowania: konto Google albo Microsoft (Apple wkrótce)
// grafika: planetki krążą po elipsie z perspektywą (z tyłu mniejsze i za środkiem, z przodu większe)
(function orbitTiles() {
  const art = document.querySelector(".hero-art"), svg = art && art.querySelector("svg.orbits");
  if (!art || !svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tiles = [...art.querySelectorAll(".tile")]; if (!tiles.length) return;
  art.classList.add("orbiting");
  const rot = -14 * Math.PI / 180, PERIOD = 16000, t0 = performance.now();
  function frame(now) {
    const W = svg.clientWidth, H = svg.clientHeight, k = Math.min(W / 400, H / 250), ox = (W - 400 * k) / 2, oy = (H - 250 * k) / 2;
    tiles.forEach((el, i) => {
      const a = ((now - t0) / PERIOD) * 2 * Math.PI + i * Math.PI + 2.6;
      const lx = 185 * Math.cos(a), ly = 68 * Math.sin(a);
      const x = 200 + lx * Math.cos(rot) - ly * Math.sin(rot), y = 115 + lx * Math.sin(rot) + ly * Math.cos(rot);
      const depth = Math.sin(a); // 1 = najbliżej nas, -1 = najdalej
      const s = 0.72 + 0.38 * (depth + 1) / 2;
      el.style.left = (ox + x * k) + "px"; el.style.top = (oy + y * k) + "px";
      el.style.transform = `translate(-50%,-50%) scale(${s.toFixed(3)}) rotate(${(i ? 8 : -8) + depth * 4}deg)`;
      el.style.zIndex = depth > 0 ? 3 : 1;
      el.style.opacity = (0.55 + 0.45 * (depth + 1) / 2).toFixed(3);
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// nagłówek: „Studia”, „są”, „lepsze” pojawiają się słowo po słowie, a „razem.” na końcu powoli się rozjaśnia
// telefon: grafika dostaje tyle wysokości, żeby cała strona (z ikonami Discord/Instagram) zmieściła się bez przewijania
(function fitArt() {
  const root = document.documentElement;
  function fit() {
    const art = document.querySelector(".l-art .hero-art"), end = document.querySelector(".l-social");
    if (!art || !end || innerWidth > 999) { root.style.removeProperty("--art-h"); return; }
    root.style.setProperty("--art-h", "200px");
    const h = 200 + (innerHeight - 14 - end.getBoundingClientRect().bottom - scrollY);
    root.style.setProperty("--art-h", Math.max(130, Math.min(h, art.getBoundingClientRect().width * 0.62 + 60)) + "px");
  }
  fit(); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit);
})();

(function revealHero() {
  const h = document.getElementById("hero-h"), root = document.documentElement;
  const show = () => root.classList.remove("hero-pending");
  if (!h || matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
  const em = h.querySelector("em"), dot = h.querySelector("b.dot"), lead = h.firstChild;
  if (!em || !lead || lead.nodeType !== 3) return show();
  // słowa w osobnych spanach, ukryte, ale zajmują miejsce: nic nie skacze
  const frag = document.createDocumentFragment(), words = [];
  lead.textContent.split(/(\s+)/).forEach(part => {
    if (!part) return;
    if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
    const sp = document.createElement("span"); sp.className = "hw"; sp.textContent = part; sp.setAttribute("aria-hidden", "true"); frag.appendChild(sp); words.push(sp);
  });
  h.replaceChild(frag, lead);
  [em, dot].forEach(x => x && x.classList.add("hw-last"));
  show(); // od teraz widać tylko to, co już się pojawiło
  words.forEach((w, i) => setTimeout(() => w.classList.add("on"), 300 + i * 420));
  setTimeout(() => [em, dot].forEach(x => x && x.classList.add("on")), 300 + words.length * 420 + 250);
})();

(async function () {
  "use strict";
  // czy właśnie wracamy z logowania (Google/Microsoft, PKCE ?code=…); sprawdzane od razu, zanim biblioteka wyczyści adres
  const returning = new URLSearchParams(location.search).has("code");
  // link z zaproszeniem: /?ref=nick (zapamiętujemy do rejestracji)
  const qs = new URLSearchParams(location.search), ref = qs.get("ref"), rocRaw = qs.get("roc");
  if (ref && /^[A-Za-z0-9._]{3,20}$/.test(ref)) {
    // rocznik z linku: [uczelnia, kierunek, rok, tryb, stopień] – wypełni się przy rejestracji
    let roc = null;
    try { roc = JSON.parse(decodeURIComponent(escape(atob(String(rocRaw || "").replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) {}
    const ok = Array.isArray(roc) && roc.length >= 4 && roc.length <= 5 && roc.every(x => (typeof x === "string" && x.length <= 80) || (typeof x === "number" && x >= 1 && x <= 6));
    try { localStorage.setItem("studnet.ref", ref); if (ok) localStorage.setItem("studnet.roc", JSON.stringify(roc)); else localStorage.removeItem("studnet.roc"); } catch (e) {}
    const inv = document.getElementById("inviteNote");
    if (inv) {
      inv.textContent = ok ? `@${ref} zaprasza Cię do rocznika: ${roc[1]}, ${roc[2]} rok${roc[0] ? " (" + roc[0] + ")" : ""}. Załóż konto, a od razu traficie do jednej grupy.` : "Zaproszenie od @" + ref + ". Załóż konto i dołącz do swojego rocznika.";
      inv.hidden = false;
    }
    history.replaceState(null, "", location.pathname);
  }
  const $ = id => document.getElementById(id);
  // Discord / Instagram: link z konfiguracji w nowej karcie, a dopóki go nie ma – „Wkrótce”
  document.querySelectorAll("[data-soc]").forEach(b => { const C0 = window.STUDNET_CONFIG || {}; if (!(b.dataset.soc === "discord" ? C0.DISCORD_URL : C0.INSTAGRAM_URL)) b.title = (b.dataset.soc === "discord" ? "Discord" : "Instagram") + " – wkrótce"; });
  document.querySelectorAll("[data-soc]").forEach(b => b.addEventListener("click", () => {
    const C = window.STUDNET_CONFIG || {}, url = b.dataset.soc === "discord" ? C.DISCORD_URL : C.INSTAGRAM_URL, m = document.getElementById("socMsg");
    if (url) { window.open(url, "_blank", "noopener,noreferrer"); return; }
    m.textContent = (b.dataset.soc === "discord" ? "Discord" : "Instagram") + " już wkrótce."; m.hidden = false; clearTimeout(m._t); m._t = setTimeout(() => { m.hidden = true; }, 2600);
  }));
  const showErr = text => { $("err").textContent = text || ""; $("err").hidden = !text; };

  // błąd zwrócony przez Microsoft albo Supabase po powrocie z logowania
  const params = new URLSearchParams(location.search + "&" + location.hash.replace(/^#/, ""));
  const oauthErr = params.get("error_description") || params.get("error");
  if (oauthErr) {
    const m = decodeURIComponent(oauthErr.replace(/\+/g, " "));
    showErr(/consent|approval|AADSTS65001|AADSTS90094|admin/i.test(m)
      ? "Twoja uczelnia blokuje logowanie kontem uczelnianym do zewnętrznych aplikacji. Zaloguj się prywatnym kontem Microsoft (Outlook, Hotmail)."
      : /email/i.test(m) ? "Nie dostaliśmy adresu e-mail z Twojego konta. Spróbuj innego sposobu logowania albo napisz do nas." : "Logowanie nie wyszło: " + m);
    history.replaceState(null, "", location.pathname);
  }

  // v19: PL / EN obok motywu
  document.querySelectorAll(".lang-sw [data-lang]").forEach(b => { b.classList.toggle("on", b.dataset.lang === (window.STUDNET_LANG || "pl")); b.addEventListener("click", () => { if (b.dataset.lang !== window.STUDNET_LANG) window.studnetSetLang(b.dataset.lang); }); });
  // przełącznik motywu w prawym górnym rogu
  const tb = $("themeBtn");
  if (tb) tb.addEventListener("click", () => {
    const root = document.documentElement, cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const t = cur === "dark" ? "light" : "dark"; root.dataset.theme = t;
    try { localStorage.setItem("studnet.theme", t); } catch (e) {}
  });

  // plakietki z opisem („Zamknięta beta”, „i”): dotknięcie na telefonie pokazuje i chowa opis
  document.querySelectorAll(".beta, .l-info").forEach(el => {
    el.addEventListener("click", e => { e.stopPropagation(); const was = el.classList.contains("open"); document.querySelectorAll(".beta.open, .l-info.open").forEach(x => x.classList.remove("open")); if (!was) el.classList.add("open"); });
    el.addEventListener("keydown", e => { if (e.key === "Escape") { el.classList.remove("open"); el.blur(); } });
  });
  document.addEventListener("click", () => document.querySelectorAll(".beta.open, .l-info.open").forEach(x => x.classList.remove("open")));

  await DB.ready;
  // przekierowanie tylko po kliknięciu „Kontynuuj z Microsoft” i powrocie od Microsoftu,
  // a nie dlatego, że w przeglądarce została stara sesja
  // – wracamy od Microsoftu po kliknięciu: idziemy dalej (profil albo tworzenie konta)
  // – ktoś ma już konto na Studnecie i zapamiętaną sesję: od razu do aplikacji
  // – sesja jest, ale bez konta na Studnecie: zostajemy tutaj, musi sam kliknąć
  let known = false; try { known = DB.user && localStorage.getItem("studnet.hasProfile." + DB.user.id) === "1"; } catch (e) {}
  if (DB.user && (returning || known || await DB.hasProfile().catch(() => false))) { location.replace("/app"); return; }


  // captcha (Cloudflare Turnstile) – tylko dla osób, które się logują albo rejestrują; zalogowanych przekierowało wyżej
  const TS_KEY = (window.STUDNET_CONFIG || {}).TURNSTILE_SITEKEY; let tsToken = "";
  if (TS_KEY) {
    const box = document.createElement("div"); box.id = "ts-box"; box.className = "ts-box"; document.querySelector(".lg-lbl").before(box);
    window.onTsLoad = () => window.turnstile.render("#ts-box", { sitekey: TS_KEY, theme: document.documentElement.dataset.theme === "light" ? "light" : "dark", size: "flexible", language: "pl", appearance: "interaction-only",
      callback: t => { tsToken = t; showErr(""); }, "expired-callback": () => { tsToken = ""; }, "error-callback": () => { tsToken = ""; } });
    const sc = document.createElement("script"); sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTsLoad&render=explicit"; sc.async = true; document.head.appendChild(sc);
  }
  // v24: przyszedł z okienka „Dołącz…” pod postem (?prov=google|azure&next=/app/post/ID) – zapamiętaj post i od razu zacznij logowanie
  const QS = new URLSearchParams(location.search), NEXT = QS.get("next"), AUTO = QS.get("prov");
  if (NEXT && /^\/app\/post\/[0-9a-f-]{36}$/i.test(NEXT)) { try { localStorage.setItem("studnet.next", NEXT); } catch (e) {} }
  if (AUTO === "google" || AUTO === "azure") {
    history.replaceState(null, "", "/");
    const i = $("info"); if (i) { i.textContent = window.STUDNET_LANG === "en" ? "Connecting… one moment." : "Łączę… chwilka."; i.hidden = false; }
    let tries = 0; const go = () => { if (TS_KEY && !tsToken && tries++ < 40) return setTimeout(go, 250); const b = document.querySelector(`.lg-btn[data-prov="${AUTO}"]`); if (b) b.click(); };
    setTimeout(go, 300);
  }
  // trzy przyciski: Google, Apple (na razie „Wkrótce”), Microsoft
  document.querySelectorAll(".lg-btn").forEach(btn => btn.addEventListener("click", async () => {
    const prov = btn.dataset.prov;
    if (prov === "apple") { const i = $("info"); i.textContent = window.STUDNET_LANG === "en" ? "Sign in with Apple is coming soon. For now, use Google or Microsoft." : "Logowanie przez Apple już wkrótce. Na razie wybierz Google albo Microsoft."; i.hidden = false; clearTimeout(i._t); i._t = setTimeout(() => { i.hidden = true; }, 3500); return; }
    if (TS_KEY && !tsToken) { showErr("Chwilka, sprawdzamy, czy nie jesteś botem. Spróbuj za sekundę (albo zaznacz okienko nad przyciskami)."); return; }
    showErr(""); document.querySelectorAll(".lg-btn").forEach(b => b.disabled = true);
    try { if (DB.user) await DB.forget(); await (prov === "google" ? DB.signInGoogle() : DB.signInMicrosoft()); }
    catch (e) { document.querySelectorAll(".lg-btn").forEach(b => b.disabled = false); showErr(e.message); }
  }));
})();

// v20.6: okienko „Studnet jako aplikacja” (koncept 32) – tylko telefon, gdy jeszcze nie zainstalowane; „Może później” = 7 dni spokoju
(function pwaPop() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  const ua = navigator.userAgent, isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const phone = matchMedia("(max-width: 760px)").matches && (matchMedia("(pointer: coarse)").matches || /android|iphone|ipad|mobile/i.test(ua));
  const KEY = "studnet.pwaPopHide";
  let hidden = 0; try { hidden = +localStorage.getItem(KEY) || 0; } catch (e) {}
  if (standalone || !phone || Date.now() - hidden < 7 * 86400000) return;
  let ev = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); ev = e; const b = document.querySelector(".pwa-go[data-mode=steps]"); if (b) render("android"); });
  const iosSafari = isIOS && !/crios|fxios|edgios|opios|gsa\/|instagram|fban|fbav/i.test(ua);
  const SHARE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  let en = false; try { en = localStorage.getItem("studnet.lang") === "en"; } catch (e) {}
  const L = (pl, eng) => en ? eng : pl;
  const step = (n, t, i) => `<div class="pwa-st"><b>${n}</b><span>${t}</span><i>${i}</i></div>`;
  const close = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} const el = document.getElementById("pwa-pop"); if (el) { el.classList.add("out"); setTimeout(() => el.remove(), 220); } };
  function render(mode) {
    const old = document.getElementById("pwa-pop"); if (old) old.remove();
    const ft = `<div class="pwa-ft"><div><span>⚡</span>${L("Szybki start", "Quick start")}</div><div><span>🔔</span>${L("Powiadomienia", "Notifications")}</div><div><span>📱</span>${L("Pełny ekran", "Full screen")}</div></div>`;
    let lead, body, btn;
    if (mode === "android" && ev) { lead = L("Dodaj skrót na ekran główny – otwiera się jak zwykła apka, bez paska przeglądarki.", "Add a shortcut to your home screen – it opens like a normal app, without the browser bar."); body = ft; btn = `<button class="pwa-go" data-mode="install">${L("Dodaj na ekran główny", "Add to home screen")}</button>`; }
    else if (iosSafari) { lead = L("Na iPhonie dodasz go w 3 krokach – potem otwierasz jak zwykłą apkę i dostajesz powiadomienia.", "On iPhone it takes 3 steps – then you open it like a normal app and get notifications.");
      body = `<div class="pwa-steps">${step(1, L("Stuknij <b>Udostępnij</b> na dole Safari", "Tap <b>Share</b> at the bottom of Safari"), SHARE)}${step(2, L("Wybierz <b>Do ekranu początkowego</b>", "Choose <b>Add to Home Screen</b>"), "＋")}${step(3, L("Stuknij <b>Dodaj</b> w prawym górnym rogu", "Tap <b>Add</b> in the top right corner"), "✓")}</div>`; btn = `<button class="pwa-go" data-mode="ok">${L("Rozumiem", "Got it")}</button>`; }
    else if (isIOS) { lead = L("Na iPhonie aplikację dodaje się z Safari.", "On iPhone you add the app from Safari.");
      body = `<div class="pwa-steps">${step(1, L("Otwórz <b>studnet.com.pl</b> w Safari", "Open <b>studnet.com.pl</b> in Safari"), "🧭")}${step(2, L("Stuknij <b>Udostępnij</b>", "Tap <b>Share</b>"), SHARE)}${step(3, L("Wybierz <b>Do ekranu początkowego</b>", "Choose <b>Add to Home Screen</b>"), "＋")}</div>`; btn = `<button class="pwa-go" data-mode="ok">${L("Rozumiem", "Got it")}</button>`; }
    else { lead = L("Dodaj skrót na ekran główny – otwiera się jak zwykła apka, bez paska przeglądarki.", "Add a shortcut to your home screen – it opens like a normal app, without the browser bar.");
      body = `<div class="pwa-steps">${step(1, L("Otwórz menu przeglądarki <b>⋮</b>", "Open the browser menu <b>⋮</b>"), "⋮")}${step(2, L("Wybierz <b>Zainstaluj aplikację</b> albo <b>Dodaj do ekranu głównego</b>", "Choose <b>Install app</b> or <b>Add to Home screen</b>"), "＋")}${step(3, L("Potwierdź – ikona Studnetu pojawi się na ekranie", "Confirm – the Studnet icon will appear on your screen"), "✓")}</div>`; btn = `<button class="pwa-go" data-mode="steps">${L("Rozumiem", "Got it")}</button>`; }
    document.body.insertAdjacentHTML("beforeend", `<div id="pwa-pop" class="pwa-bd" role="dialog" aria-modal="true" aria-labelledby="pwa-h"><div class="pwa-card">
      <button class="pwa-x" data-pwa="close" aria-label="${L("Zamknij", "Close")}">✕</button><img class="pwa-ic" src="/img/icon-192.png" alt="">
      <h3 id="pwa-h">${L("Studnet jako aplikacja", "Studnet as an app")}</h3><p>${lead}</p>${body}${btn}<button class="pwa-later" data-pwa="close">${L("Może później", "Maybe later")}</button></div>
      ${iosSafari && mode !== "android" ? `<div class="pwa-arrow">${L("Tu jest „Udostępnij”", "“Share” is here")}<div>⬇</div></div>` : ""}</div>`);
    const pop = document.getElementById("pwa-pop");
    pop.addEventListener("click", async e => {
      if (e.target === pop || e.target.closest("[data-pwa=close]")) return close();
      const go = e.target.closest(".pwa-go"); if (!go) return;
      if (go.dataset.mode === "install" && ev) { ev.prompt(); try { await ev.userChoice; } catch (x) {} ev = null; }
      close();
    });
  }
  window.addEventListener("appinstalled", () => close());
  setTimeout(() => { if (!document.getElementById("pwa-pop")) render(ev ? "android" : "auto"); }, 1600);
})();
