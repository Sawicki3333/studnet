// Studnet: konfiguracja
// Logowanie wyłącznie przez Microsoft (konto uczelniane). Dane w bazie Supabase.
window.STUDNET_CONFIG = {
  SUPABASE_URL: "https://gzosemghyucqnnjveczy.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6b3NlbWdoeXVjcW5uanZlY3p5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxMzIzODcsImV4cCI6MjEwODcwODM4N30.eLQlpD6PZaGb67NC96sMMtpCrlpfMY8C8TZwZBqprOM",


  // Otwarte miasta (reszta pokazuje się jako "wkrótce")
  OPEN_CITIES: ["poznan"],

  // Algorytm: od ilu „punktów” post leci dalej (zaliczenie 1, repost/cytat 2, komentarz 1.5)
  POST_VIRAL: 5,
  // Od ilu reakcji relacja trafia do nieobserwujących jako „Popularne”
  STORY_POPULAR: 3,

  // Konta spoza uczelni (np. designer) dodaje admin w Panelu admina → Testerzy
  EXTRA_TESTERS: [],
  // mail pomocy (gdy powstanie, np. studnetinfo@twojadomena.pl)
  SUPPORT_EMAIL: "kontakt@studnet.com.pl",
  // automatyczne wykrywanie 18+ w zdjęciach (działa w przeglądarce; false = tylko ręczny przycisk „18+”)
  NSFW_CHECK: true,
  // Cloudflare Turnstile (captcha przed „Kontynuuj z Microsoft”): wklej tu klucz witryny (Site Key, jest publiczny). Pusty = bez captchy.
  TURNSTILE_SITEKEY: "0x4AAAAAAF4NxZd3kZpoNhcH",
  // Powiadomienia push: klucz PUBLICZNY VAPID (jawny). Prywatny jest tylko w sekretach Supabase.
  VAPID_PUBLIC_KEY: "BMcmfle2Nh9TkyP9pM0iQ_7-ycSWXz17TxuDDuhVSMoNqzQIJyQk5MmchJAbk30e8xsSz9FHZ0IUy6I-tSlJl7g",
  // linki do społeczności (pusty = „Wkrótce”)
  // Discord (v20.4): włączony. Puste wartości = „Wkrótce” wszędzie.
  DISCORD_URL: "https://discord.gg/XsnMkNFweU",
  DISCORD_CLIENT_ID: "1569105971987349638",
  DISCORD_GUILD_ID: "1569104350184345620",
  INSTAGRAM_URL: "https://www.instagram.com/studnet.official/"
};
