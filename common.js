/* Shared helpers + floating hearts, used by every page. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ---------- Floating hearts background ---------- */
const HEARTS = ["💖", "💕", "💗", "💓", "💞", "🌸", "❤️", "✨"];
function spawnFloatingHeart() {
  const bg = $("#hearts-bg");
  if (!bg) return;
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.animationDuration = 7 + Math.random() * 7 + "s";
  h.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  bg.appendChild(h);
  h.addEventListener("animationend", () => h.remove());
}
setInterval(spawnFloatingHeart, 650);
for (let i = 0; i < 8; i++) setTimeout(spawnFloatingHeart, i * 200);

/* ---------- Heart burst on tap ---------- */
function burstHearts(x, y, count = 8) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "click-heart";
    h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    h.style.left = x + "px";
    h.style.top = y + "px";
    const angle = (Math.PI * 2 * i) / count;
    const dist = 50 + Math.random() * 50;
    h.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    h.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    document.body.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
}
function burstFrom(el, count = 20) {
  const r = el.getBoundingClientRect();
  burstHearts(r.left + r.width / 2, r.top + r.height / 2, count);
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#no-btn, .scratch-canvas")) return;
  burstHearts(e.clientX, e.clientY, 6);
});

/* ---------- Date helpers (all in her phone's local time) ---------- */
function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dateOf(str) { return new Date(str + "T00:00:00"); }
function prettyDate(str) {
  return dateOf(str).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

// Add ?preview=1 to any URL to see locked surprises (for Sahil to check his work).
const PREVIEW = (() => {
  try {
    if (new URLSearchParams(location.search).get("preview") === "1") sessionStorage.setItem("preview", "1");
    return sessionStorage.getItem("preview") === "1";
  } catch { return new URLSearchParams(location.search).get("preview") === "1"; }
})();
function isUnlocked(s) { return PREVIEW || todayStr() >= s.date; }

function countdownParts(dateString) {
  let diff = Math.max(0, dateOf(dateString).getTime() - Date.now());
  const d = Math.floor(diff / 86400000); diff %= 86400000;
  const h = Math.floor(diff / 3600000); diff %= 3600000;
  const m = Math.floor(diff / 60000); diff %= 60000;
  const s = Math.floor(diff / 1000);
  return { d, h, m, s };
}

/* ---------- "Seen" tracking for NEW badges (per phone, best effort) ---------- */
function markSeen(date) { try { localStorage.setItem("seen-" + date, "1"); } catch {} }
function wasSeen(date) { try { return localStorage.getItem("seen-" + date) === "1"; } catch { return false; } }

function surpriseUrl(s) { return s.type === "link" ? s.url : "surprise.html?d=" + s.date; }
