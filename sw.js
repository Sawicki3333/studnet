// Studnet: service worker
// - aplikację da się zainstalować na ekranie głównym
// - bez internetu: ekran „Brak połączenia” (offline.html)
// - powiadomienia push (wysyła je Edge Function send-push)
// - kliknięcie powiadomienia otwiera właściwe miejsce w Studnecie
const CACHE = "studnet-v26";
const SHELL = ["/", "/app", "/css/style.css", "/js/theme.js", "/js/config.js", "/js/db.js", "/js/app.js", "/js/login.js", "/js/i18n.js", "/img/icon-192.png", "/offline.html", "/js/offline.js", "/img/favicon-64.png", "/img/studnet-avatar-256.jpg", "/manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// najpierw sieć (zawsze świeża wersja), pamięć podręczna tylko gdy nie ma internetu; baza i inne domeny bez zmian
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/models/")) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok && (req.mode === "navigate" || SHELL.includes(url.pathname))) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === "navigate" ? (url.pathname.startsWith("/app") ? "/app" : url.pathname) : req, copy)); }
    return res;
  }).catch(() => {
    if (req.mode !== "navigate") return caches.match(req).then(r => r || Response.error());
    // bez internetu: ekran „Brak połączenia” (sam wróci, gdy sieć się pojawi); regulamin i polityka z pamięci
    if (/^\/(regulamin|prywatnosc|zmiany)/.test(url.pathname)) return caches.match(url.pathname).then(r => r || caches.match("/offline.html"));
    return caches.match("/offline.html");
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/app";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const w = list.find(c => new URL(c.url).origin === location.origin);
    if (w) { w.focus(); return w.navigate ? w.navigate(url) : null; }
    return self.clients.openWindow(url);
  }));
});

// powiadomienie push z serwera
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "Studnet", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Studnet", {
    body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "/img/icon-192.png", badge: "/img/favicon-64.png", data: { url: d.url || "/app" }
  }));
});
// przeglądarka odnowiła subskrypcję – aplikacja zapisze nową przy następnym otwarciu
self.addEventListener("pushsubscriptionchange", () => {});
