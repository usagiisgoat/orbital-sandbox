(() => {
  const cards = [...document.querySelectorAll(".game-card")];
  const filters = [...document.querySelectorAll("#filters button")];
  const search = document.getElementById("searchInput");
  const favKey = "orbitalWorlds.favorites";
  const historyKey = "orbitalWorlds.played";
  let currentFilter = "all";
  let favorites = new Set(JSON.parse(localStorage.getItem(favKey) || "[]"));
  function update() {
    const q = (search.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const ok = (currentFilter === "all" || card.dataset.genre === currentFilter) &&
        (!q || (card.dataset.name || "").toLowerCase().includes(q));
      card.hidden = !ok;
      if (ok) visible++;
    });
    document.getElementById("emptyState").hidden = visible !== 0;
    document.getElementById("favCount").textContent = favorites.size.toString().padStart(2,"0");
    const played = JSON.parse(localStorage.getItem(historyKey) || "[]");
    document.getElementById("playedCount").textContent = played.length.toString().padStart(2,"0");
  }
  filters.forEach(btn => btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.toggle("active", b === btn));
    currentFilter = btn.dataset.filter; update();
  }));
  search.addEventListener("input", update);
  document.querySelectorAll("[data-fav]").forEach(btn => {
    const id = btn.dataset.fav;
    btn.classList.toggle("active", favorites.has(id));
    btn.textContent = favorites.has(id) ? "★" : "☆";
    btn.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      localStorage.setItem(favKey, JSON.stringify([...favorites]));
      btn.classList.toggle("active", favorites.has(id));
      btn.textContent = favorites.has(id) ? "★" : "☆";
      update();
    });
  });
  document.querySelectorAll(".game-card a, .feature-card").forEach(a => a.addEventListener("click", () => {
    const card = a.closest(".game-card");
    const id = card?.querySelector("[data-fav]")?.dataset.fav || "orbital";
    const played = JSON.parse(localStorage.getItem(historyKey) || "[]").filter(x => x !== id);
    played.unshift(id); localStorage.setItem(historyKey, JSON.stringify(played.slice(0,20)));
  }));
  document.getElementById("profileBtn").addEventListener("click", () => {
    const n = favorites.size;
    alert(`ORBITAL WORLDS\\n즐겨찾기 ${n}개\\n최근 플레이 기록은 이 기기의 브라우저에 저장됩니다.`);
  });
  update();
})();
