// Strona /zmiany – lista zmian z /wersja.json (osobny plik: polityka CSP nie pozwala na skrypty w HTML)
(function () {
    var en = window.STUDNET_LANG === "en", el = document.getElementById("cn");
    var esc = function (t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var day = function (d) { return new Date(d + "T12:00:00").toLocaleDateString(en ? "en-GB" : "pl-PL", { day: "numeric", month: "long", year: "numeric" }); };
    var ver = function (v, first) {
      return '<h2>Studnet ' + esc(v.version) + (first ? ' <span class="pill plain">' + (en ? "current" : "aktualna") + '</span>' : "") + '</h2><p class="muted">' + day(v.date) + '</p>' +
        v.sections.map(function (s) { return '<h3 style="margin:14px 0 6px">' + esc(en && s.name_en ? s.name_en : s.name) + '</h3><ul>' + s.items.map(function (i) { return "<li>" + esc(Array.isArray(i) ? (en && i[1] ? i[1] : i[0]) : i) + "</li>"; }).join("") + "</ul>"; }).join("");
    };
    if (en) { document.title = "What's new · Studnet"; el.querySelector(".eyebrow").textContent = "Changelog"; el.querySelector("h1").innerHTML = 'What\'s new<b class="dot">.</b>'; }
    fetch("/wersja.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      el.querySelector("p.muted").remove();
      el.insertAdjacentHTML("beforeend", ver(j, true) + (j.history || []).map(function (h) { return ver(h, false); }).join("") +
        '<p class="legal-foot">' + (en ? "Got an idea? Post it on our Discord in #pomysły." : "Masz pomysł? Wrzuć go na naszym Discordzie w #pomysły.") + "</p>");
    }).catch(function () { el.querySelector("p.muted").textContent = en ? "Couldn't load the changelog." : "Nie udało się wczytać listy zmian."; });
  })();
