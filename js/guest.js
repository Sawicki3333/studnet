// Studnet v24 (koncept 38 v2): post z linku dla osoby BEZ konta.
// Widać sam post i 1 najpopularniejszy komentarz. Każda inna akcja (Zaliczam, komentarze, podaj dalej, zapisz, zgłoś, „Pokaż więcej”)
// otwiera okienko „Dołącz…” z logowaniem; ✕ zamyka i można czytać dalej. Po zalogowaniu wracasz do tego samego posta.
window.StudnetGuest = async function (postId) {
  const $ = id => document.getElementById(id), root = $("root"), layer = $("layer");
  const en = window.STUDNET_LANG === "en";
  const L = (pl, e) => (en ? e : pl);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const I = {
    thumb: '<path d="M7 10v12"/><path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
    repost: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    check: '<path d="M5 12l5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    mask: '<path d="M3 9c3-2 15-2 18 0 0 5-3 8-5 8-1.5 0-2.5-2-4-2s-2.5 2-4 2c-2 0-5-3-5-8z"/><circle cx="8.5" cy="11" r="1.3"/><circle cx="15.5" cy="11" r="1.3"/>',
    mega: '<path d="M3 11v2a2 2 0 0 0 2 2h1l4 4V5L6 9H5a2 2 0 0 0-2 2z"/><path d="M14 8a5 5 0 0 1 0 8M17 5a9 9 0 0 1 0 14"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5M12 17v.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  };
  const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  const logo = (cls = "") => `<span class="logo ${cls}">Studnet<b>.</b><svg viewBox="0 0 40 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13C10 3 30 3 35 13"/><path d="M35 13l1.2-5.6M35 13l-5.6-1.4M5 13L3.8 7.4M5 13l5.6-1.4"/></svg></span>`;
  const GRAD = [["#2f6bff", "#1d3b8a"], ["#9b4d82", "#5a2a4f"], ["#2f8f7a", "#1c4f47"], ["#7b5cd6", "#43307d"], ["#c2563a", "#6e2d22"], ["#3c7fd1", "#24467a"], ["#a26b2e", "#5d3a17"], ["#4c6fbf", "#2d3f73"]];
  const grad = s => { const g = GRAD[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % GRAD.length]; return `linear-gradient(135deg,${g[0]},${g[1]})`; };
  const ini = n => String(n || "?").split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const okImg = s => window.DB && DB.isMediaUrl && DB.isMediaUrl(s) ? s : "";
  const av = (a, team) => team ? `<span class="av team" style="background:linear-gradient(135deg,#2f6bff,#1d3b8a)"><img src="/img/studnet-avatar-256.jpg" alt=""></span>`
    : !a ? `<span class="av anon">${ic("mask")}</span>` : `<span class="av" style="background:${grad(a.id)}">${okImg(a.avatar) ? `<img src="${okImg(a.avatar)}" alt="">` : esc(ini(a.name))}</span>`;
  const vf = a => a && a.verified ? `<span class="vf" role="img" aria-label="${L("Zweryfikowany", "Verified")}">${ic("check")}</span>` : "";
  const sub = a => a ? `${esc(a.kier)}${a.rok ? ` · ${esc(a.rok)} ${L("rok", "year")}` : ""}` : L("incognito", "anonymous");
  const ago = iso => { const s = (Date.now() - new Date(iso)) / 1000; if (s < 60) return L("teraz", "now"); if (s < 3600) return Math.floor(s / 60) + " min"; if (s < 86400) return Math.floor(s / 3600) + L(" godz.", " h"); if (s < 7 * 86400) return Math.floor(s / 86400) + L(" d.", " d"); return new Date(iso).toLocaleDateString(en ? "en-GB" : "pl-PL", { day: "numeric", month: "short" }); };
  const full = iso => new Date(iso).toLocaleString(en ? "en-GB" : "pl-PL", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "long", year: "numeric" });
  const n = x => x >= 1000 ? (x / 1000).toFixed(x >= 1e4 ? 0 : 1).replace(".0", "") + "k" : String(x || 0);
  const text0 = t => esc(t).replace(/(^|\s)(@[\w.]{2,30})/g, '$1<span class="mention">$2</span>').replace(/(^|\s)(#[\p{L}\d_]{2,40})/gu, '$1<span class="tagw">$2</span>').replace(/\n/g, "<br>");
  // linki klikalne (wyciągnięte przed @, żeby tiktok.com/@nick nie robił się wzmianką)
  const text = t => { const L = []; t = String(t || "").replace(/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/gi, u => { L.push(u); return "\u0001" + (L.length - 1) + "\u0001"; });
    return text0(t).replace(/\u0001(\d+)\u0001/g, (m, i) => { const u = L[+i], sh = u.replace(/^https?:\/\/(www\.|m\.)?/i, ""); return `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener nofollow ugc">${esc(sh.length > 42 ? sh.slice(0, 40) + "…" : sh)}</a>`; }); };
  // v25: filmy YouTube / TikTok / Instagram – odtwarzacz po kliknięciu
  const embOf = t => { t = String(t || ""); let m;
    if ((m = t.match(/https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i))) return { kind: /\/shorts\//i.test(m[0]) ? "yts" : "yt", id: m[1] };
    if ((m = t.match(/https?:\/\/(?:www\.)?tiktok\.com\/@([A-Za-z0-9._]{2,30})\/video\/(\d{8,25})/i))) return { kind: "tt", id: m[2], who: m[1] };
    if ((m = t.match(/https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9._]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]{5,40})/i))) return { kind: "ig", id: m[2], reel: m[1] !== "p" };
    return null; };
  const embHTML = t => { const e = embOf(t); if (!e) return "";
    const src = e.kind === "tt" ? `https://www.tiktok.com/embed/v2/${e.id}` : e.kind === "ig" ? `https://www.instagram.com/${e.reel ? "reel" : "p"}/${e.id}/embed` : `https://www.youtube-nocookie.com/embed/${e.id}?autoplay=1&rel=0&playsinline=1`;
    const PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    if (e.kind === "yt" || e.kind === "yts") return `<button type="button" class="emb emb-yt ${e.kind === "yts" ? "short" : ""}" data-g="emb" data-src="${esc(src)}" data-tall="${e.kind === "yts" ? 1 : 0}"><img src="https://i.ytimg.com/vi/${e.id}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="emb-shade"></span><span class="emb-play">${PL}</span></button>`;
    return `<button type="button" class="emb emb-card ${e.kind}" data-g="emb" data-src="${esc(src)}" data-tall="1" data-ig="${e.kind === "ig" ? 1 : 0}"><span class="ico">${PL}</span><span class="tx"><b>${e.kind === "tt" ? L("Film z TikToka", "TikTok video") : L("Film z Instagrama", "Instagram video")}</b><small>${e.kind === "tt" ? "@" + esc(e.who) : "instagram.com"}</small></span><span class="go">▶ ${L("Obejrzyj tutaj", "Watch here")}</span></button>`; };
  // nazwa strony w karcie przeglądarki
  const setMeta = p => { const t = (p.text || "").replace(/\s+/g, " ").trim(); document.title = (p.author ? p.author.name + ": " : "") + (t ? "„" + t.slice(0, 60) + (t.length > 60 ? "…" : "") + "”" : "Post") + " · Studnet"; };

  root.innerHTML = `<div class="boot">${L("Wczytuję post…", "Loading post…")}</div>`;
  let p = null;
  try { const r = await DB.sb.rpc("public_post", { p_id: postId }); if (r.error) throw r.error; p = r.data; } catch (e) { p = undefined; }
  try { localStorage.setItem("studnet.next", "/app/post/" + postId); } catch (e) {}

  const joinCard = (title, body, btn) => `<div class="gx-join"><b>${title}</b><p>${body}</p><button class="btn primary" data-g="join" style="width:100%">${btn}</button></div>`;
  const shell = inner => `<div class="app gx-app">
      <aside class="side"><a class="logo-link" href="/" aria-label="Studnet">${logo()}</a>${joinCard(L("Jesteś na Studnecie", "You're on Studnet"), L("Sieć dla studentów: Twój rocznik, czat, terminy kolokwiów i pomoc z nauką.", "A network for students: your year group, chat, exam dates and study help."), L("Dołącz / zaloguj się", "Join / sign in"))}</aside>
      <div class="main">
        <header class="top"><div class="top-title"><span class="eyebrow">Post</span><h1>${L("Rozmowa", "Conversation")}</h1></div><span class="spacer"></span><button class="btn primary" data-g="join">${L("Zaloguj się", "Sign in")}</button></header>
        <header class="mtop gx-top"><a class="logo-link" href="/" aria-label="Studnet">${logo("sm")}</a><span class="spacer"></span><button class="btn sm primary" data-g="join">${L("Zaloguj się", "Sign in")}</button></header>
        <div class="content gx-content"><div class="col">${inner}</div>
          <aside class="rail">${joinCard(L("Dołącz do rozmowy", "Join the conversation"), L("Zaloguj się, żeby komentować, zaliczać posty i poznać ludzi ze swojego kierunku.", "Sign in to comment, like posts and meet people from your course."), L("Kontynuuj", "Continue"))}</aside></div>
      </div></div>
    <div class="gx-bar only-m"><div><b>${L("Dołącz do Studnetu", "Join Studnet")}</b><span>${L("Komentuj i poznaj ludzi z roku", "Comment and meet your year group")}</span></div><button class="btn primary" data-g="join">${L("Zaloguj się", "Sign in")}</button></div>`;

  if (!p) {
    root.innerHTML = shell(`<div class="card empty"><b>${p === null ? L("Ten post nie istnieje", "This post doesn't exist") : L("Nie udało się wczytać posta", "Couldn't load the post")}</b>${p === null ? L("Mógł zostać usunięty albo jest widoczny tylko po zalogowaniu.", "It may have been deleted or is only visible after signing in.") : L("Sprawdź internet i odśwież stronę.", "Check your connection and refresh.")}</div>`);
  } else {
    setMeta(p);
    const a = p.author, team = p.team, img = okImg(p.img);
    const tagIc = { "Pytanie": "help", "Wydarzenie": "cal", "Ogłoszenie": "mega" }[p.tag];
    const [title, body] = p.tag ? (() => { const i = (p.text || "").indexOf("\n"); return i > 0 ? [p.text.slice(0, i), p.text.slice(i + 1)] : [null, p.text]; })() : [null, p.text];
    const poll = p.poll && Array.isArray(p.poll.options) ? `<div class="poll">${p.poll.options.map(o => `<button class="opt" data-g="vote">${esc(o)}</button>`).join("")}<div class="pm">${L("Zaloguj się, żeby zagłosować", "Sign in to vote")}</div></div>` : "";
    const ev = p.event && p.event.when ? `<div class="gx-ev">${ic("cal")}<div><b>${esc(full(p.event.when))}</b>${p.event.where ? `<span>${esc(p.event.where)}</span>` : ""}</div></div>` : "";
    const post = `<article class="post detail">
      <div class="p-head">${av(a, team)}<div class="who"><b>${team ? "Studnet" : a ? esc(a.name) + " " + vf(a) : L("Anonimowy student", "Anonymous student")}</b><span>${team ? L("Oficjalne konto", "Official account") : sub(a)} · ${ago(p.created_at)}${p.edited_at ? L(" · edytowano", " · edited") : ""}</span></div></div>
      ${p.tag && tagIc ? `<div class="p-tag"><b class="${p.tag === "Ogłoszenie" ? "ann" : p.tag === "Wydarzenie" ? "ev" : ""}">${ic(tagIc)} ${esc(p.tag)}</b></div>` : ""}
      <div class="p-body">${title ? `<h3 class="p-title">${esc(title)}</h3>` : ""}${body ? `<div class="p-text">${text(body)}</div>` : ""}
        ${img ? `<div class="media">${/\.(mp4|webm|mov)(\?|$)/i.test(img) ? `<video src="${img}" controls playsinline preload="metadata"></video>` : `<img src="${img}" alt="">`}</div>` : p.nsfw ? `<button class="nsfw-skipped" data-g="nsfw">${ic("eye")} ${L("Treść 18+ – zaloguj się, żeby zobaczyć", "18+ content – sign in to view")}</button>` : ""}
        ${img || p.nsfw ? "" : embHTML(p.text)}
        ${poll}${ev}
        ${p.note ? `<div class="note-box"><div class="nb">${ic("info")} ${L("Sprostowanie od adminów", "Correction from admins")}</div><p>${esc(p.note)}</p></div>` : ""}
        <div class="p-meta-full">${esc(full(p.created_at))} · ${n(p.views)} ${L("wyświetleń", "views")}</div></div>
      <div class="p-acts">
        <button class="act like" data-g="like">${ic("thumb")}<span class="lbl">${L("Zaliczam", "Like")}</span><b>${p.likes || ""}</b></button>
        <button class="act" data-g="comments" aria-label="${L("Komentarze", "Comments")}">${ic("chat")}<span>${p.replies || ""}</span></button>
        <button class="act rp" data-g="repost" aria-label="${L("Podaj dalej", "Repost")}">${ic("repost")}<span>${p.reposts || ""}</span></button>
        <span class="act views">${ic("eye")}<span>${n(p.views)}</span></span><span class="spacer"></span>
        <button class="act bm" data-g="save" aria-label="${L("Zapisz", "Save")}">${ic("bookmark")}</button>
        <button class="act" data-g="share" aria-label="${L("Udostępnij", "Share")}">${ic("share")}</button>
      </div></article>`;
    const c = p.top, ca = c && c.author, more = Math.max(0, (p.replies || 0) - (c ? 1 : 0));
    const comments = p.is_reply ? "" : `<div class="cm-head"><h2>${L("Komentarze", "Comments")}<span>${p.replies || 0}</span></h2></div>
      ${c ? `<div class="gx-toplbl">🔥 ${L("Najpopularniejszy komentarz", "Top comment")}</div>
        <div class="cmts"><div class="cm">${av(c.anon ? null : ca, c.team)}<div class="cb"><div class="bubble"><b>${c.team ? "Studnet" : ca ? esc(ca.name) + " " + vf(ca) : L("Anonimowy student", "Anonymous student")}</b>${c.text ? `<div class="p-text">${text(c.text)}</div>` : ""}${okImg(c.img) ? `<div class="media"><img src="${okImg(c.img)}" alt=""></div>` : ""}</div>
          <div class="cm-acts"><span>${ago(c.created_at)}</span><button data-g="comment">${L("Odpowiedz", "Reply")}</button><button class="like" data-g="like">${ic("thumb")} ${c.likes || ""}</button><button data-g="report" aria-label="${L("Zgłoś", "Report")}">${ic("flag")}</button></div></div></div></div>`
        : `<p class="muted">${L("Jeszcze nikt nie skomentował. Bądź pierwszy.", "No comments yet. Be the first.")}</p>`}
      ${more ? `<button class="btn gx-more" data-g="comments">${L("Pokaż więcej komentarzy", "Show more comments")} (${more})</button>` : c ? `<button class="btn gx-more" data-g="comment">${L("Napisz komentarz", "Write a comment")}</button>` : `<button class="btn gx-more" data-g="comment">${L("Skomentuj", "Comment")}</button>`}`;
    root.innerHTML = shell(post + comments);
  }

  // okienko logowania – tytuł zależy od tego, co ktoś kliknął
  const WHY = {
    like: [L("Dołącz, żeby zaliczyć ten post", "Join to like this post"), "thumb"], comments: [L("Dołącz, żeby zobaczyć wszystkie komentarze", "Join to see all comments"), "chat"],
    comment: [L("Dołącz, żeby skomentować", "Join to comment"), "chat"], repost: [L("Dołącz, żeby podać dalej", "Join to repost"), "repost"], save: [L("Dołącz, żeby zapisać ten post", "Join to save this post"), "bookmark"],
    report: [L("Dołącz, żeby zgłosić", "Join to report"), "flag"], vote: [L("Dołącz, żeby zagłosować", "Join to vote"), "check"], nsfw: [L("Dołącz, żeby zobaczyć tę treść", "Join to see this content"), "eye"],
    join: [L("Dołącz do Studnetu", "Join Studnet"), "chat"],
  };
  const PROV = `<div class="lg-row">
    <button class="lg-btn" type="button" data-prov="google"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9l3.7-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg><span>Google</span></button>
    <button class="lg-btn" type="button" data-prov="apple"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5a11 11 0 0 0 1.4-2.9 4.5 4.5 0 0 1-2.6-4.1zM13.9 5.1A4.4 4.4 0 0 0 15 1.9a4.6 4.6 0 0 0-3 1.5 4.2 4.2 0 0 0-1 3.1c1.1 0 2.2-.6 2.9-1.4z"/></svg><span>Apple</span><i class="soon">${L("Wkrótce", "Soon")}</i></button>
    <button class="lg-btn" type="button" data-prov="azure"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" fill="#F25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900"/></svg><span>Microsoft</span></button></div>`;
  const close = () => { layer.innerHTML = ""; document.documentElement.classList.remove("gx-lock"); };
  const ask = why => {
    const [t, icn] = WHY[why] || WHY.join;
    layer.innerHTML = `<div class="gx-bg" data-g="bg"><div class="gx-card" role="dialog" aria-modal="true" aria-label="${esc(t)}"><button class="gx-x" data-g="close" aria-label="${L("Zamknij", "Close")}">${ic("x")}</button>
      <div class="gx-ic">${ic(icn)}</div><h2>${esc(t)}</h2><p>${L("Na Studnecie komentujesz, zaliczasz posty i poznajesz ludzi z roku. Konto zakładasz w kilka sekund.", "On Studnet you comment, like posts and meet your year group. Creating an account takes seconds.")}</p>
      <span class="lg-lbl">${L("Kontynuuj przez:", "Continue with:")}</span>${PROV}<p class="gx-info" hidden></p>
      <div class="gx-small">${L("Logując się, akceptujesz", "By signing in you accept the")} <a href="/regulamin">${L("Regulamin", "Terms")}</a> ${L("i", "and")} <a href="/prywatnosc">${L("Politykę prywatności", "Privacy policy")}</a>.</div></div></div>`;
    document.documentElement.classList.add("gx-lock");
    const f = layer.querySelector(".gx-x"); if (f) f.focus();
  };
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-g],[data-prov]"); if (!b) return;
    if (b.dataset.prov) {
      if (b.dataset.prov === "apple") { const i = layer.querySelector(".gx-info"); i.textContent = L("Logowanie przez Apple już wkrótce. Na razie wybierz Google albo Microsoft.", "Sign in with Apple is coming soon. For now, use Google or Microsoft."); i.hidden = false; return; }
      // przez stronę logowania (tam jest ochrona przed botami); po zalogowaniu wracamy do tego posta
      location.href = "/?prov=" + encodeURIComponent(b.dataset.prov) + "&next=" + encodeURIComponent("/app/post/" + postId); return;
    }
    const g = b.dataset.g;
    if (g === "close" || (g === "bg" && e.target === b)) return close();
    if (g === "bg") return;
    if (g === "emb") { const sl = document.createElement("div"); sl.className = "emb-slot" + (b.dataset.tall === "1" ? " tall" : "") + (b.dataset.ig === "1" ? " ig" : ""); sl.style.position = "relative"; sl.style.overflow = "hidden";
      sl.innerHTML = `<iframe src="${esc(b.dataset.src)}" title="Film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`; b.replaceWith(sl); return; }
    if (g === "share") {
      const url = location.origin + "/app/post/" + postId;
      try { if (navigator.share) { await navigator.share({ title: "Studnet", url }); return; } await navigator.clipboard.writeText(url); b.classList.add("gx-copied"); setTimeout(() => b.classList.remove("gx-copied"), 1400); } catch (x) {}
      return;
    }
    ask(g);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && layer.innerHTML) close(); });
};
