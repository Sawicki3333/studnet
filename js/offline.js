// ekran „Brak połączenia” (osobny plik – CSP blokuje skrypty w HTML)
addEventListener("online", () => location.reload());
document.addEventListener("click", e => { if (e.target.closest("#retry")) location.reload(); });
