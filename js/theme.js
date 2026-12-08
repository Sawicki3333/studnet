// Jeden adres strony: wejście przez *.pages.dev albo www. przenosi na główną domenę.
// Włączyć dopiero, gdy domena działa (wpisać ją w MAIN), inaczej strona przekierowałaby w próżnię.
(function () {
  var MAIN = "studnet.com.pl";
  var h = location.hostname;
  if (MAIN && h !== MAIN && (/\.pages\.dev$/.test(h) || h === "www." + MAIN)) location.replace("https://" + MAIN + location.pathname + location.search + location.hash);
})();
// Motyw ustawiamy przed narysowaniem strony, żeby nie mignęło
(function () {
  try {
    var t = localStorage.getItem("studnet.theme");
    // domyślnie ciemny; „system” = jak w telefonie
    if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    else if (t !== "system") document.documentElement.dataset.theme = "dark";
  } catch (e) {}
})();

// strona logowania: nagłówek ukryty do startu animacji (bez mignięcia słowa „razem”)
try { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("hero-pending"); } catch (e) {}

// czyste adresy: /index.html → /, /app.html → /app (bez przeładowania strony)
(function () { try {
  var cp = location.pathname.replace(/\/index\.html$/, "/").replace(/\/(app|regulamin|prywatnosc|zmiany)\.html$/, "/$1");
  if (cp !== location.pathname) history.replaceState(null, "", cp + location.search + location.hash);
} catch (e) {} })();

// v19: ekran ładowania – orbity stoją, po nich krążą książka, gwiazdka i kropka; kafelek z dymkiem lekko pulsuje
(function () {
  function run() {
    var ld = document.querySelector(".boot-orb .ld"); if (!ld) return;
    var book = ld.querySelector(".ld-book"), star = ld.querySelector(".ld-star"), dot = ld.querySelector(".ld-dot"), core = ld.querySelector(".ld-core");
    var R = -14 * Math.PI / 180, t0 = performance.now(), slow = matchMedia("(prefers-reduced-motion: reduce)").matches ? 3 : 1;
    function ell(a) { var x = 92 * Math.cos(a), y = 34 * Math.sin(a); return [100 + x * Math.cos(R) - y * Math.sin(R), 58 + x * Math.sin(R) + y * Math.cos(R)]; }
    function place(el, p, front) { el.style.left = p[0] + "px"; el.style.top = p[1] + "px"; el.style.zIndex = front ? 3 : 0; }
    (function frame(now) {
      if (!document.body.contains(ld)) return;
      var k = 2 * Math.PI * ((now - t0) / 4000 / slow);
      place(book, ell(k), Math.sin(k) >= 0); place(dot, ell(k + Math.PI), Math.sin(k + Math.PI) >= 0);
      var sa = -k + 2.2; place(star, [100 + 51 * Math.cos(sa), 56 + 51 * Math.sin(sa)], Math.sin(sa) >= 0);
      core.style.transform = "rotate(-6deg) scale(" + (1 + 0.045 * Math.sin(2 * k)) + ")";
      requestAnimationFrame(frame);
    })(t0);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
