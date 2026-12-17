/* Home page: today's surprise, streak, tomorrow's teaser, and a calendar of everything. */
const list = [...SURPRISES].sort((a, b) => a.date.localeCompare(b.date));
const today = todayStr();

if (PREVIEW) $("#preview-banner").classList.remove("hidden");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* Greeting by time of day */
const hr = new Date().getHours();
$("#greeting").textContent =
  hr < 5 ? "Still awake, Zeba? 🌙" : hr < 12 ? "Good morning, Zeba ☀️" : hr < 17 ? "Good afternoon, Zeba 🌸" : hr < 21 ? "Good evening, Zeba 🌆" : "Good night, Zeba 🌙";

/* Streak */
const streak = getStreak();
if (streak >= 1) {
  const el = $("#streak");
  el.classList.remove("hidden");
  el.textContent = streak === 1
    ? "🔥 1-day streak! Come back tomorrow to keep it going"
    : `🔥 ${streak}-day streak! Don't break it, jaan 😘`;
}

/* Today's surprise */
const todays = list.find((s) => s.date === today);
if (todays) {
  const card = $("#today-card");
  card.classList.remove("hidden");
  card.href = surpriseUrl(todays);
  card.addEventListener("click", () => markSeen(todays.date));
  $("#today-emoji").textContent = todays.emoji || "🎁";
  if (wasSeen(todays.date)) {
    card.classList.add("seen");
    $("#today-title").textContent = todays.title;
    $("#today-sub").textContent = "Opened ✓ · tap to see it again";
  } else {
    $("#today-title").textContent = todays.teaser || "Something special is waiting...";
    $("#today-sub").textContent = "Tap to open ✨";
  }
}

/* Tomorrow's teaser + countdown */
const next = list.find((s) => s.date > today);
if (next && !PREVIEW) {
  $("#next-card").classList.remove("hidden");
  if (next.date !== shiftDay(today, 1)) $(".next-label").textContent = "Next surprise: " + prettyDate(next.date);
  $("#next-teaser").textContent = next.teaser || "Something special... 🤫";
  const tick = () => {
    if (todayStr() >= next.date) { location.reload(); return; }
    const p = countdownParts(next.date);
    $("#n-d").textContent = p.d; $("#n-h").textContent = p.h;
    $("#n-m").textContent = p.m; $("#n-s").textContent = p.s;
  };
  tick();
  setInterval(tick, 1000);
  if (next.date === shiftDay(today, 1)) $("#n-d").parentElement.classList.add("hidden");
}

/* Install prompt */
document.addEventListener("can-install", () => {
  if (!IS_INSTALLED) $("#install-card").classList.remove("hidden");
});
$("#install-card").addEventListener("click", () => {
  if (promptInstall()) $("#install-card").classList.add("hidden");
});

/* Calendar, grouped by month */
const cal = $("#calendar");
let monthKey = "", grid = null, i = 0;
list.forEach((s) => {
  const mk = s.date.slice(0, 7);
  if (mk !== monthKey) {
    monthKey = mk;
    const h = document.createElement("h2");
    h.className = "month-title";
    h.textContent = dateOf(s.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    grid = document.createElement("div");
    grid.className = "cal-grid";
    cal.append(h, grid);
  }
  const open = isUnlocked(s);
  const d = dateOf(s.date);
  const tile = document.createElement(open ? "a" : "button");
  tile.className = "day " + (open ? "open" : "locked");
  tile.style.animationDelay = Math.min(i++ * 30, 900) + "ms";
  if (s.date === today) tile.classList.add("today");

  const num = document.createElement("span"); num.className = "day-num"; num.textContent = d.getDate();
  const wd = document.createElement("span"); wd.className = "day-wd"; wd.textContent = d.toLocaleDateString("en-GB", { weekday: "short" });
  const em = document.createElement("span"); em.className = "day-emoji";

  if (open) {
    tile.href = surpriseUrl(s);
    tile.setAttribute("aria-label", s.title + ", " + prettyDate(s.date));
    tile.addEventListener("click", () => markSeen(s.date));
    em.textContent = s.emoji || "🎁";
    if (wasSeen(s.date)) tile.classList.add("seen");
    else tile.appendChild(Object.assign(document.createElement("span"), { className: "dot" }));
  } else {
    tile.type = "button";
    tile.setAttribute("aria-label", "Locked until " + prettyDate(s.date));
    em.textContent = "🔒";
    tile.addEventListener("click", () => {
      tile.classList.remove("shake"); void tile.offsetWidth; tile.classList.add("shake");
      buzz(40);
      const days = Math.round((dateOf(s.date) - dateOf(today)) / 86400000);
      toast(days === 1 ? `Tomorrow! Hint: ${s.teaser || "🤫"}` : `${days} days to go, be patient my love 😘`);
    });
  }
  tile.prepend(wd, num, em);
  grid.appendChild(tile);
});
