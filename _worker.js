// Studnet – _worker.js (Cloudflare Pages, tryb zaawansowany). PLIK GENEROWANY przez studnet-wersja.py z /home/claude/studnet-worker.js
// Jedyna rola: link do posta (/p/KOD albo /app/post/ID) dostaje własny podgląd (og:) – autor, treść, zdjęcie.
// Wszystko inne: zwykłe pliki strony bez zmian. Klucz poniżej to publiczny klucz „anon” (ten sam co w config.js).
const SB = "https://gzosemghyucqnnjveczy.supabase.co";
const KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6b3NlbWdoeXVjcW5uanZlY3p5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxMzIzODcsImV4cCI6MjEwODcwODM4N30.eLQlpD6PZaGb67NC96sMMtpCrlpfMY8C8TZwZBqprOM";
const SITE = "https://studnet.com.pl";
const HEADERS = [{"path": "/*", "headers": [["Content-Security-Policy", "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com https://www.tiktok.com https://www.instagram.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://*.supabase.co https://i.ytimg.com https://media.giphy.com https://i.giphy.com https://media0.giphy.com https://media1.giphy.com https://media2.giphy.com https://media3.giphy.com https://media4.giphy.com https://media.tenor.com https://c.tenor.com; media-src 'self' blob: https://*.supabase.co https://media.giphy.com https://media.tenor.com; connect-src 'self' data: blob: https://*.supabase.co https://www.youtube.com wss://*.supabase.co https://cdn.jsdelivr.net https://challenges.cloudflare.com; worker-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'"], ["Strict-Transport-Security", "max-age=31536000; includeSubDomains"], ["X-Content-Type-Options", "nosniff"], ["X-Frame-Options", "DENY"], ["Referrer-Policy", "strict-origin-when-cross-origin"], ["Permissions-Policy", "camera=(), microphone=(self), geolocation=(), payment=(), usb=()"]]}, {"path": "/js/*", "headers": [["Cache-Control", "no-cache"]]}, {"path": "/css/*", "headers": [["Cache-Control", "no-cache"]]}, {"path": "/*.html", "headers": [["Cache-Control", "no-cache"]]}, {"path": "/sw.js", "headers": [["Cache-Control", "no-cache"]]}, {"path": "/manifest.webmanifest", "headers": [["Content-Type", "application/manifest+json"]]}, {"path": "/models/*", "headers": [["Cache-Control", "public, max-age=31536000, immutable"]]}]; // reguły z pliku _headers (żeby CSP itd. działały też na odpowiedziach z tego pliku)

const glob = p => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
const RULES = HEADERS.map(r => ({ re: glob(r.path), h: r.headers }));
function withHeaders(res, path) {
  const out = new Response(res.body, res);
  for (const r of RULES) if (r.re.test(path)) for (const [k, v] of r.h) if (!out.headers.has(k)) out.headers.set(k, v);
  return out;
}
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const isVid = u => /\.(mp4|webm|mov)(\?|$)/i.test(u || "");
const okMedia = u => typeof u === "string" && u.startsWith(SB + "/storage/v1/object/public/") && !/["'<>\s]/.test(u);
const plural = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;

async function rpc(fn, body) {
  const r = await fetch(`${SB}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) return null; return r.json();
}
// post z krótkiego kodu albo ID; wynik trzymamy 5 min w pamięci Cloudflare (mniej zapytań do bazy)
async function getPost(code, id, ctx) {
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const key = new Request(`${SITE}/__og/${code || id}`);
  if (cache) { const hit = await cache.match(key); if (hit) return hit.json(); }
  if (!id) id = await rpc("post_by_short", { p_code: code });
  const p = id ? await rpc("public_post", { p_id: id }) : null;
  if (cache && ctx) ctx.waitUntil(cache.put(key, new Response(JSON.stringify(p), { headers: { "Cache-Control": "max-age=300", "Content-Type": "application/json" } })));
  return p;
}
function metaFor(p, url) {
  const a = p.author;
  const who = p.team ? "Studnet" : p.anon ? "Anonimowy student" : a ? a.name : "Ktoś";
  const title = p.team ? "Studnet – ogłoszenie" : `${who}${a && !p.anon && a.pseudo ? ` (@${a.pseudo})` : ""} na Studnecie`;
  let body = clip(p.text, 190);
  if (!body && p.poll && p.poll.q) body = "Ankieta: " + clip(p.poll.q, 170);
  if (!body && p.event && p.event.title) body = "Wydarzenie: " + clip(p.event.title, 170);
  if (!body) body = p.img ? (isVid(p.img) ? "Film na Studnecie" : "Zdjęcie na Studnecie") : "Zobacz post na Studnecie";
  const stats = [p.likes ? `${p.likes} Zaliczam` : "", p.replies ? `${p.replies} ${plural(p.replies, "komentarz", "komentarze", "komentarzy")}` : ""].filter(Boolean).join(" · ");
  const desc = (p.text ? `„${body}”` : body) + (stats ? `  ·  ${stats}` : "");
  const big = okMedia(p.img) && !isVid(p.img) && !p.nsfw;
  const img = big ? p.img : a && !p.anon && okMedia(a.avatar) && !isVid(a.avatar) ? a.avatar : `${SITE}/img/studnet-avatar.png`;
  return { title, desc, img, big, url };
}
function inject(html, m) {
  const drop = /<meta\s+(?:property="og:(?:title|description|image|type|url)"|name="(?:twitter:card|description)")[^>]*>\s*/g;
  const tags = `<meta property="og:title" content="${esc(m.title)}">
  <meta property="og:description" content="${esc(m.desc)}">
  <meta property="og:image" content="${esc(m.img)}">
  <meta property="og:url" content="${esc(m.url)}">
  <meta property="og:type" content="article">
  <meta name="twitter:card" content="${m.big ? "summary_large_image" : "summary"}">
  <meta name="description" content="${esc(m.desc)}">
  <meta name="theme-color" content="#2f6bff">
`;
  return html.replace(drop, "").replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`).replace("</head>", tags + "</head>");
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), path = url.pathname;
    const sm = path.match(/^\/p\/([A-Za-z0-9]{6})\/?$/), lm = path.match(/^\/app\/post\/([0-9a-f-]{36})\/?$/i);
    if ((req.method === "GET" || req.method === "HEAD") && (sm || lm)) {
      const page = await env.ASSETS.fetch(new Request(new URL("/app", url), { headers: req.headers }));
      let html = await page.text();
      try {
        const p = await getPost(sm ? sm[1] : null, lm ? lm[1].toLowerCase() : null, ctx);
        if (p && !p.is_reply) html = inject(html, metaFor(p, sm ? `${SITE}/p/${sm[1]}` : `${SITE}${path}`));
      } catch (e) { /* baza nie odpowiada – zwykły podgląd Studnetu */ }
      const h = new Headers(page.headers); h.delete("content-length"); h.set("Content-Type", "text/html; charset=utf-8"); h.set("Cache-Control", "no-cache");
      return withHeaders(new Response(req.method === "HEAD" ? null : html, { status: 200, headers: h }), "/app.html");
    }
    let res = await env.ASSETS.fetch(req);
    if (res.status === 404 && /^\/(app|p)\//.test(path)) res = new Response((await env.ASSETS.fetch(new Request(new URL("/app", url), { headers: req.headers }))).body, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } });
    return withHeaders(res, path);
  }
};
