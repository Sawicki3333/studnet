// Studnet: warstwa danych
// Dwa tryby z identycznym API:
//  - "supabase": wspólna baza dla wszystkich (gdy config ma SUPABASE_URL i klucz)
//  - "local": wszystko w tej przeglądarce; każda karta może być innym kontem
(function () {
  "use strict";
  const C = window.STUDNET_CONFIG || {};
  // sprzątanie po trybie testowym: przykładowe posty i testowe konta z pamięci przeglądarki
  try {
    localStorage.removeItem("studnet.local.v2");
    Object.keys(localStorage).filter(k => /^studnet\.[A-Za-z]+\.local:/.test(k)).forEach(k => localStorage.removeItem(k));
    sessionStorage.removeItem("studnet.localUser");
  } catch (e) {}
  const TABLES = ["profiles", "posts", "likes", "reposts", "bookmarks", "follows", "votes", "views", "messages", "stories", "mutes", "reports", "help", "help_offers", "anon_authors", "allowlist", "story_reactions", "group_leaves", "event_rsvp", "group_messages", "chat_leaves", "group_events", "blocks", "gm_votes", "subjects", "subject_reviews", "materials", "material_likes", "review_authors", "dm_status", "dm_reads", "user_badges", "group_meta", "support_tickets", "gm_reacts", "presence", "active_days", "uids", "verify_requests", "dm_reacts", "story_views", "push_prefs", "chat_mutes", "mod_log", "tutor_recs", "group_roles", "pgroups", "pgroup_members", "discord_links", "ad_campaigns", "ad_creatives", "ad_stats", "note_proposals", "post_hides", "bot_flags", "discord_feedback"];
  const DB = (window.DB = { T: {}, user: null, member: false, mode: "local" });
  TABLES.forEach(t => (DB.T[t] = []));

  DB.cities = [
    ["poznan", "Poznań"], ["bydgoszcz", "Bydgoszcz"], ["chorzow", "Chorzów"], ["gdansk", "Gdańsk"], ["gdynia", "Gdynia"],
    ["lodz", "Łódź"], ["opole", "Opole"], ["szczecin", "Szczecin"], ["torun", "Toruń"], ["warszawa", "Warszawa"], ["wroclaw", "Wrocław"]
  ].map(([id, name]) => ({ id, name, on: (C.OPEN_CITIES || ["poznan"]).includes(id) }));

  DB.emailAllowed = (email, city) => {
    const e = String(email || "").trim().toLowerCase();
    if ((C.EXTRA_TESTERS || []).map(x => x.toLowerCase()).includes(e)) return true;
    return /^[a-z]+$/.test(city) && new RegExp("^[^\\s@]+@student\\." + city + "\\.merito\\.pl$").test(e);
  };
  const nameFromEmail = e => String(e).split("@")[0].split(/[._-]/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2));
  const nowIso = () => new Date().toISOString();
  const matches = (row, m) => Object.keys(m).every(k => String(row[k]) === String(m[k]));

  /* =================== SUPABASE =================== */
  // sam adres projektu, bez końcówek typu /rest/v1/
  if (C.SUPABASE_URL) C.SUPABASE_URL = String(C.SUPABASE_URL).trim().replace(/\/(rest|auth|storage)\/v1\/?.*$/, "").replace(/\/+$/, "");
  if (C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase) {
    DB.mode = "supabase";
    const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, detectSessionInUrl: true, flowType: "pkce" }
    });
    DB.sb = sb;
    const fail = (error, what) => { if (error) { const e = new Error(error.message || what); e.code = error.code; throw e; } };

    DB.ready = (async () => {
      const { data } = await sb.auth.getSession();
      let u = data && data.session && data.session.user;
      // sprawdź na serwerze, czy konto nadal istnieje (np. po usunięciu w bazie)
      if (u) {
        let { data: gu, error } = await sb.auth.getUser();
        // v25: wygasły token (np. apka na telefonie długo zamknięta, a sieć po wybudzeniu jeszcze nie wstała) to NIE powód do wylogowania –
        // najpierw próbujemy odświeżyć sesję. Wylogowujemy tylko, gdy serwer naprawdę odrzucił konto (usunięte / sesja unieważniona).
        if (error && /expired|jwt/i.test(error.message || "")) {
          const rf = (await sb.auth.refreshSession().catch(e => ({ error: e }))) || {};
          if (!rf.error) ({ data: gu, error } = await sb.auth.getUser());
          else if (/refresh token|revoked|session.*not found/i.test(rf.error.message || "")) error = { status: 403, message: rf.error.message }; // sesja naprawdę nieważna
          else { error = null; gu = { user: u }; } // brak sieci – zostajemy zalogowani
        }
        const dead = error && (error.status === 403 || /user.*(not found|does not exist)|refresh token|revoked|session.*not found/i.test(error.message || ""));
        if (dead || (!error && (!gu || !gu.user))) { await sb.auth.signOut({ scope: "local" }).catch(() => {}); u = null; }
      }
      if (u) {
        const md = u.user_metadata || {};
        DB.user = { id: u.id, email: (u.email || "").toLowerCase(), name: md.full_name || md.name || nameFromEmail(u.email || "") };
        const { data: m } = await sb.rpc("is_member");
        DB.member = !!m;
      }
    })();

    DB.signInMicrosoft = async () => {
      const { error } = await sb.auth.signInWithOAuth({ provider: "azure", options: { scopes: "email openid profile", redirectTo: location.origin + "/", queryParams: { prompt: "select_account" } } });
      fail(error, "Microsoft");
    };
    DB.signInGoogle = async () => {
      const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/", queryParams: { prompt: "select_account" } } });
      fail(error, "Google");
    };
    DB.signOut = async () => { await sb.auth.signOut(); };
    DB.hasProfile = async () => {
      if (!DB.user || !DB.member) return false;
      const { data } = await sb.from("profiles").select("id").eq("id", DB.user.id).maybeSingle();
      return !!data;
    };
    DB.forget = async () => { await sb.auth.signOut({ scope: "local" }).catch(() => {}); };

    // Wczytywanie (v17): zamiast całych tabel – tylko to, co potrzebne, najnowsze najpierw.
    // Polubienia i wyświetlenia: tylko moje (liczniki przychodzą z bazy w post_stats).
    const ago = d => new Date(Date.now() - d * 86400000).toISOString();
    const NEWEST = { posts: 2000, messages: 3000, group_messages: 3000, story_reactions: 3000, reports: 1000, support_tickets: 500, help: 1000, help_offers: 3000, event_rsvp: 5000, group_events: 2000, votes: 5000, gm_votes: 5000, gm_reacts: 5000, dm_reacts: 5000, subject_reviews: 3000, materials: 2000, verify_requests: 500, bot_flags: 500, discord_feedback: 1000, reposts: 5000, follows: 10000 };
    function query(t) {
      let q = sb.from(t).select(t === "posts" ? "*, post_stats(*)" : "*");
      if (t === "likes" || t === "views") q = q.eq("user_id", DB.user.id);
      if (t === "active_days") q = q.gte("day", ago(35).slice(0, 10));
      if (t === "story_views" || t === "stories") q = q.gte("created_at", ago(2));
      if (NEWEST[t]) q = q.order("created_at", { ascending: false }).limit(NEWEST[t]); else q = q.limit(5000);
      return q;
    }
    // posty spoza okna (starsze, doczytane przy przewijaniu albo z wątku) – trzymamy je między odświeżeniami
    const extra = new Map();
    const flat = r => { const st = Array.isArray(r.post_stats) ? r.post_stats[0] : r.post_stats; const o = { ...r }; delete o.post_stats;
      o.c_likes = (st && st.likes) || 0; o.c_reposts = (st && st.reposts) || 0; o.c_replies = (st && st.replies) || 0; o.c_quotes = (st && st.quotes) || 0; o.c_views = (st && st.views) || 0; return o; };
    // v18.3: zamiast ~37 zapytań przy każdym odświeżeniu – tylko tabele, które się zmieniły (moja akcja albo zdarzenie realtime).
    // Pełne odświeżenie najwyżej co 5 minut (tabele bez realtime: polubienia, obecność, wyświetlenia relacji).
    const dirty = new Set(TABLES); let lastFull = 0, loading = null;
    const RELATED = { likes: ["posts"], reposts: ["posts"], views: ["posts"], anon_authors: ["posts"], story_reactions: ["stories"], story_views: ["stories"] };
    const QUIET = new Set(["presence", "active_days", "views", "story_views"]); // ich zapis nie wymaga od razu przeładowania
    DB.mark = (...ts) => ts.forEach(t => { if (!TABLES.includes(t)) return; dirty.add(t); (RELATED[t] || []).forEach(x => dirty.add(x)); });
    const touched = t => { if (!QUIET.has(t)) DB.mark(t); };
    async function reloadNow(force) {
      const full = force || Date.now() - lastFull > 300000;
      const list = full ? TABLES.slice() : TABLES.filter(t => dirty.has(t));
      if (!list.length) return;
      list.forEach(t => dirty.delete(t));
      const wantLikes = list.includes("posts") || list.includes("likes");
      const [res, lm] = await Promise.all([Promise.all(list.map(query)), wantLikes ? sb.rpc("likes_for_me", { p_limit: 300 }) : Promise.resolve({ data: null })]);
      res.forEach((r, i) => { if (r.error) { if (!full) dirty.add(list[i]); else DB.T[list[i]] = []; } else DB.T[list[i]] = r.data || []; });
      const pi = list.indexOf("posts");
      if (pi >= 0) {
        // stara baza bez post_stats: wczytaj posty po staremu
        if (res[pi].error) { const r = await sb.from("posts").select("*").order("created_at", { ascending: false }).limit(2000); DB.T.posts = r.data || []; }
        DB.T.posts = DB.T.posts.map(flat);
        const have = new Set(DB.T.posts.map(p => p.id)); extra.forEach((p, id) => { if (!have.has(id)) DB.T.posts.push(p); });
      }
      if (wantLikes && !lm.error && lm.data) { const mine = new Set(DB.T.likes.map(l => l.post_id + "|" + l.user_id)); lm.data.forEach(l => { if (!mine.has(l.post_id + "|" + l.user_id)) DB.T.likes.push(l); }); }
      if (full) lastFull = Date.now();
    }
    // jedno odświeżenie naraz; wywołania w trakcie dołączają się do kolejnego
    DB.reload = async (force) => {
      if (loading) { DB._again = DB._again || loading.then(() => { DB._again = null; return reloadNow(force); }); return DB._again; }
      loading = reloadNow(force).finally(() => { loading = null; }); return loading;
    };
    // doczytanie postów: starszych niż `before` albo komentarzy pod postem
    DB.morePosts = async ({ before, parent, ids, author, limit = 30 }) => {
      let q = sb.from("posts").select("*, post_stats(*)").order("created_at", { ascending: false }).limit(limit);
      if (before) q = q.lt("created_at", before); if (parent) q = q.eq("parent_id", parent); if (author) q = q.eq("author", author); if (ids) q = q.in("id", ids);
      const { data, error } = await q; if (error) return [];
      const rows = (data || []).map(flat), have = new Set(DB.T.posts.map(p => p.id));
      rows.forEach(p => { extra.set(p.id, p); if (!have.has(p.id)) DB.T.posts.push(p); });
      return rows;
    };
    DB.ins = async (t, row) => {
      // bez .select(): np. zgłoszenia są niewidoczne dla autora, a insert ma przejść
      const { error } = await sb.from(t).insert(row); touched(t);
      fail(error, t); return row;
    };
    DB.insMany = async (t, rows) => {
      if (!rows.length) return;
      const { error } = await sb.from(t).upsert(rows, { ignoreDuplicates: true }); touched(t); fail(error, t);
    };
    DB.ups = async (t, row, onConflict) => { const { error } = await sb.from(t).upsert(row, { onConflict }); touched(t); fail(error, t); };
    // „pisze…”: krótkie sygnały przez realtime broadcast (nic nie zapisuje się w bazie)
    const outCh = new Map();
    DB.onTyping = cb => { const ch = sb.channel("typing-" + DB.user.id); ch.on("broadcast", { event: "typing" }, ({ payload }) => cb(payload || {})); ch.subscribe(); };
    DB.sendTyping = to => { let ch = outCh.get(to); if (!ch) { ch = sb.channel("typing-" + to); ch.subscribe(); outCh.set(to, ch); } try { ch.send({ type: "broadcast", event: "typing", payload: { from: DB.user.id } }); } catch (e) {} };
    DB.upd = async (t, m, patch) => {
      let q = sb.from(t).update(patch); Object.keys(m).forEach(k => (q = q.eq(k, m[k])));
      const { error } = await q; touched(t); fail(error, t);
    };
    DB.del = async (t, m) => {
      let q = sb.from(t).delete(); Object.keys(m).forEach(k => (q = q.eq(k, m[k])));
      const { error } = await q; touched(t); fail(error, t);
    };
    DB.anonPost = async f => {
      const { data, error } = await sb.rpc("create_anon_post", {
        p_text: f.text || "", p_img: f.img || null, p_tag: f.tag || "", p_parent: f.parent_id || null,
        p_quote: f.quote_id || null, p_poll: f.poll || null, p_reply_policy: f.reply_policy || "all", p_nsfw: !!f.nsfw
      });
      DB.mark("posts", "anon_authors"); fail(error, "anon"); return data;
    };
    DB.upload = async dataUrl => {
      const blob = await (await fetch(dataUrl)).blob();
      const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov", "application/pdf": "pdf", "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3", "audio/aac": "aac" };
      const bt = (blob.type || "").split(";")[0].trim().toLowerCase(), type = EXT[bt] ? bt : bt === "audio/x-m4a" || bt === "audio/aac" ? "audio/mp4" : bt.startsWith("audio/") ? "audio/webm" : "image/jpeg";
      const path = `${DB.user.id}/${uuid()}.${EXT[type]}`;
      const { error } = await sb.storage.from("media").upload(path, blob, { contentType: type, upsert: false });
      fail(error, "upload");
      return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
    };
    DB.addReview = async (subject, teacher, rating, text) => { const { data, error } = await sb.rpc("add_review", { p_subject: subject, p_teacher: teacher, p_rating: rating, p_text: text }); DB.mark("subject_reviews", "review_authors"); fail(error, "review"); return data; };
    // v19: dowolna funkcja w bazie (np. push_claim)
    DB.rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args || {}); fail(error, fn); return data; };
    DB.delWhere = async (t, col, val) => { const { error } = await sb.from(t).delete().eq(col, val); touched(t); fail(error, t); };
    DB.deleteMe = async () => { const { error } = await sb.rpc("delete_me"); fail(error, "delete"); await sb.auth.signOut(); };
    // v20 (wydajność etap 3): realtime tylko tam, gdzie liczy się „na żywo”: Twoje rozmowy (filtr po Tobie), czaty grup,
    // posty, relacje, pomoc, wydarzenia, profile. Rzadko zmieniane tabele (przedmioty, opinie, materiały, wygląd grup, odznaki)
    // dochodzą przy pełnym odświeżeniu (co 5 min), pociągnięciu w dół i po powrocie do aplikacji. Tabele administracji – tylko dla administracji.
    DB.subscribe = (cb, o = {}) => {
      const ch = sb.channel("studnet-live"), me = DB.user.id;
      const on = (t, filter) => ch.on("postgres_changes", { event: "*", schema: "public", table: t, ...(filter ? { filter } : {}) }, payload => { DB.mark(t); cb(payload); });
      ["posts", "reposts", "follows", "votes", "stories", "story_reactions", "help", "help_offers", "profiles", "group_leaves", "event_rsvp", "group_messages", "chat_leaves", "group_events", "blocks", "gm_votes", "gm_reacts", "dm_reacts", "tutor_recs", "group_roles", "pgroups", "pgroup_members", "user_badges"].forEach(t => on(t)); // v20.6: odznaki (np. niebieski znaczek) bez F5
      on("messages", "recipient=eq." + me); on("messages", "sender=eq." + me);
      on("dm_status", "other=eq." + me); on("dm_status", "user_id=eq." + me);
      on("dm_reads", "other=eq." + me);
      if (o.staff) ["support_tickets", "verify_requests", "mod_log", "reports", "note_proposals", "bot_flags", "discord_feedback"].forEach(t => on(t));
      ch.subscribe();
    };
    // v20.6: świeże wyświetlenia i reakcje jednej relacji (gdy autor ma otwartą listę „Kto obejrzał”)
    DB.storyAudience = async id => {
      const [v, r] = await Promise.all([sb.from("story_views").select("*").eq("story_id", id), sb.from("story_reactions").select("*").eq("story_id", id)]);
      if (!v.error) DB.T.story_views = DB.T.story_views.filter(x => x.story_id !== id).concat(v.data || []);
      if (!r.error) DB.T.story_reactions = DB.T.story_reactions.filter(x => x.story_id !== id).concat(r.data || []);
    };
    DB.isMediaUrl = s => typeof s === "string" && s.startsWith(C.SUPABASE_URL + "/storage/v1/object/public/media/") && !/["'()\s<>\\]/.test(s);
    return;
  }

  /* =================== BRAK KONFIGURACJI =================== */
  DB.mode = "off";
  const notConfigured = async () => { throw new Error("Strona nie jest połączona z bazą. Uzupełnij SUPABASE_URL i SUPABASE_ANON_KEY w js/config.js."); };
  DB.ready = Promise.resolve();
  DB.signInMicrosoft = DB.signInGoogle = notConfigured;
  DB.rpc = DB.delWhere = async () => {};
  DB.signOut = DB.forget = async () => {};
  DB.hasProfile = async () => false;
  DB.reload = async () => {};
  DB.morePosts = async () => [];
  DB.ins = DB.insMany = DB.upd = DB.ups = DB.del = DB.anonPost = DB.upload = DB.deleteMe = notConfigured;
  DB.onTyping = DB.sendTyping = () => {};
  DB.subscribe = () => {};
  DB.isMediaUrl = () => false;
  DB.storyAudience = async () => {};
})();
