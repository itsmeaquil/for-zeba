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

/* ---------- Falling rose petals (decor) ---------- */
function spawnPetal() {
  const bg = $("#hearts-bg");
  if (!bg || document.hidden) return;
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "vw";
  const size = 10 + Math.random() * 10;
  p.style.width = size + "px";
  p.style.height = size * 1.3 + "px";
  p.style.animationDuration = 9 + Math.random() * 7 + "s";
  p.style.setProperty("--sway", (Math.random() * 160 - 80) + "px");
  p.style.setProperty("--spin", (Math.random() * 540 + 180) + "deg");
  bg.appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}
setInterval(spawnPetal, 1400);

/* ---------- Haptics (Android phones vibrate; iPhone ignores) ---------- */
function buzz(pattern) { try { navigator.vibrate && navigator.vibrate(pattern); } catch {} }

/* ---------- Day streak (how many days in a row she opened a surprise) ---------- */
function shiftDay(str, n) {
  const d = dateOf(str); d.setDate(d.getDate() + n);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function getStreak() {
  let day = todayStr();
  if (!wasSeen(day)) day = shiftDay(day, -1); // today not opened yet: streak still alive from yesterday
  let n = 0;
  while (wasSeen(day)) { n++; day = shiftDay(day, -1); }
  return n;
}

/* ---------- Call / WhatsApp buttons ---------- */
// With no number set, WhatsApp opens its chat picker and she chooses Sahil,
// so his number never has to sit in this public code.
function waLink(text) {
  const phone = (typeof CONTACT !== "undefined" && CONTACT.phone || "").replace(/\D/g, "");
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
}
function ctaBlock(text, waText) {
  const phone = (typeof CONTACT !== "undefined" && CONTACT.phone || "").replace(/\D/g, "");
  const box = document.createElement("div");
  box.className = "cta card";
  const p = document.createElement("p");
  p.className = "cta-text";
  p.textContent = text || "Missing me already? 🥺";
  const row = document.createElement("div");
  row.className = "cta-row";
  const wa = document.createElement("a");
  wa.className = "btn wa"; wa.target = "_blank"; wa.rel = "noopener noreferrer";
  wa.href = waLink(waText || "I just opened today's surprise 🥰");
  wa.textContent = phone ? "💬 WhatsApp" : "💬 WhatsApp me";
  if (phone) {
    const call = document.createElement("a");
    call.className = "btn yes"; call.href = "tel:+" + phone; call.textContent = "📞 Call me";
    row.append(call);
  }
  row.append(wa);
  box.append(p, row);
  return box;
}

/* ---------- "She opened it" alert (Telegram bot) ----------
   Sends only the surprise title + her local time. Never location or device details.
   Skipped in preview mode and on Sahil's own phone (visit once with ?me=1). */
const IS_SAHIL = (() => {
  try {
    if (new URLSearchParams(location.search).get("me") === "1") localStorage.setItem("is-sahil", "1");
    return localStorage.getItem("is-sahil") === "1";
  } catch { return false; }
})();
function notifyOpened(key, title) {
  const tg = typeof TELEGRAM !== "undefined" ? TELEGRAM : {};
  if (!tg.token || !tg.chatId || PREVIEW || IS_SAHIL) return;
  try { if (localStorage.getItem("notified-" + key)) return; localStorage.setItem("notified-" + key, "1"); } catch {}
  const time = new Date().toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
  // plain GET = a "simple" request: no CORS preflight, Telegram allows any origin
  const q = new URLSearchParams({ chat_id: tg.chatId, text: `💝 Zeba opened a surprise\n${title}\n🕒 ${time}` });
  fetch(`https://api.telegram.org/bot${tg.token}/sendMessage?${q}`, { keepalive: true }).catch(() => {});
}

/* ---------- Install as an app ("Add to Home screen") ---------- */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  document.dispatchEvent(new Event("can-install"));
});
function promptInstall() {
  if (!installPrompt) return false;
  installPrompt.prompt();
  installPrompt = null;
  return true;
}
const IS_INSTALLED = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
