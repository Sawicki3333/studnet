# Studnet.

**Niezależna sieć społecznościowa dla studentów: rocznik, czat, terminy egzaminów, pomoc w nauce i wydarzenia w jednym miejscu.**
Działa na żywo, w publicznej becie: **[studnet.com.pl](https://studnet.com.pl)**

![Strona startowa Studnetu](docs/strona-startowa.jpg)

> 🇬🇧 *Independent social network for university students (public beta). Vanilla JS PWA on Cloudflare Pages with a Supabase backend: Google/Microsoft sign-in, realtime chat, push notifications, in-browser NSFW image detection, PL/EN. Moderated by my own bot running on a VPS. Built solo.*

## Co potrafi

- **Logowanie przez Google lub Microsoft**, z captchą Cloudflare Turnstile przed logowaniem.
- **Posty, komentarze, reposty i cytaty**, relacje oraz filmy w postach: wklejasz link z YouTube, TikToka albo Instagrama.
- **Prosty algorytm**: post z odpowiednią liczbą interakcji trafia dalej, a popularne relacje widzą też osoby spoza obserwowanych.
- **Czat w czasie rzeczywistym**, grupy i roczniki, terminy egzaminów i wydarzenia.
- **Krótkie linki do postów** (`/p/KOD`) z podglądem (og:image, autor, treść) generowanym przez worker Cloudflare.
- **Powiadomienia push** (Web Push, klucze VAPID) i **aplikacja do zainstalowania (PWA)** z trybem offline.
- **Automatyczne wykrywanie zdjęć 18+ w przeglądarce** (model nsfwjs, bez wysyłania zdjęć na zewnątrz) i ręczne oznaczanie.
- **Wersja polska i angielska**, jasny i ciemny motyw.
- **Moderacja**: panel admina oraz **mój własny bot-moderator**, który działa 24/7 na VPS-ie (osobny projekt, nie ma go w tym repozytorium).

## Technologia

- **Frontend**: czysty JavaScript, HTML i CSS, bez frameworka.
- **Backend**: Supabase (baza Postgres, logowanie, pliki, realtime, funkcje RPC). Dostęp do danych zabezpieczają reguły RLS po stronie bazy.
- **Hosting**: Cloudflare Pages + `_worker.js` (podglądy linków, nagłówki bezpieczeństwa, cache) oraz `_headers`, `_redirects` i `_routes.json`.
- **PWA**: `sw.js`, `manifest.webmanifest`, `offline.html`.

## Struktura

```
index.html        strona startowa i logowanie
app.html          aplikacja
js/               logika aplikacji (app, db, login, i18n, motyw, offline…)
css/style.css     style
_worker.js        worker Cloudflare: podglądy linków /p/…
models/nsfw/      model nsfwjs (licencja w LICENSE-nsfwjs.txt)
```

## Uruchomienie

Studnet to statyczna strona, więc wystarczy dowolny serwer plików:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Bez własnego projektu Supabase zadziała tylko strona startowa. Adres i klucz projektu ustawia się w `js/config.js`.

## Bezpieczeństwo

W `js/config.js` i `_worker.js` jest publiczny klucz `anon` Supabase. Ten klucz z założenia trafia do przeglądarki każdego użytkownika, a dane chronią reguły RLS w bazie. Klucze prywatne (`service_role`, prywatny klucz VAPID, sekrety logowania) są wyłącznie w sekretach Supabase i Cloudflare i **nie ma ich w repozytorium**. Schemat bazy i reguły RLS też nie są publikowane.

---
Autor: **Hubert Sawicki** · [sawickipraca.pl](https://sawickipraca.pl)
