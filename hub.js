/* Home page: one tile per surprise, locked until its date. */
const list = [...SURPRISES].sort((a, b) => a.date.localeCompare(b.date));
const today = todayStr();
const tiles = $("#tiles");

if (PREVIEW) $("#preview-banner").classList.remove("hidden");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

list.forEach((s, i) => {
  const open = isUnlocked(s);
  const tile = document.createElement(open ? "a" : "button");
  tile.className = "tile " + (open ? "open" : "locked");
  if (s.date === today) tile.classList.add("today");
  tile.style.animationDelay = i * 70 + "ms";

  if (open) {
    tile.href = surpriseUrl(s);
    tile.addEventListener("click", () => markSeen(s.date));
    const isNew = !wasSeen(s.date);
    tile.innerHTML = `
      ${isNew ? '<span class="badge">NEW</span>' : ""}
      <span class="tile-emoji"></span>
      <span class="tile-title"></span>
      <span class="tile-date"></span>`;
    tile.querySelector(".tile-emoji").textContent = s.emoji || "🎁";
    tile.querySelector(".tile-title").textContent = s.title;
    tile.querySelector(".tile-date").textContent = s.date === today ? "Today ✨" : prettyDate(s.date);
  } else {
    tile.type = "button";
    tile.innerHTML = `
      <span class="tile-emoji">🔒</span>
      <span class="tile-title">A secret ✨</span>
      <span class="tile-date"></span>`;
    tile.querySelector(".tile-date").textContent = "Unlocks " + prettyDate(s.date);
    tile.addEventListener("click", () => {
      tile.classList.remove("shake"); void tile.offsetWidth; tile.classList.add("shake");
      const { d, h } = countdownParts(s.date);
      toast(d > 0 ? `${d} day${d > 1 ? "s" : ""} to go, be patient my love 😘`
                  : `Only ${h} hour${h === 1 ? "" : "s"} left! 🙈`);
    });
  }
  tiles.appendChild(tile);
});

/* Countdown to the next locked surprise */
const next = list.find((s) => todayStr() < s.date);
if (next && !PREVIEW) {
  $("#next-card").classList.remove("hidden");
  const tick = () => {
    if (todayStr() >= next.date) { location.reload(); return; }
    const p = countdownParts(next.date);
    $("#n-d").textContent = p.d; $("#n-h").textContent = p.h;
    $("#n-m").textContent = p.m; $("#n-s").textContent = p.s;
  };
  tick();
  setInterval(tick, 1000);
}
