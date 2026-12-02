/* =========================================================
   💖 EDIT EVERYTHING IN THIS CONFIG TO MAKE IT YOURS 💖
   ========================================================= */
const CONFIG = {
  herName: "Zeba",             // her name or nickname
  hisName: "Sahil",            // your name

  // Wedding date (YYYY-MM-DD). Used for the live counter.
  togetherSince: "2026-11-10",

  // The love letter (typed out letter by letter). Use \n for new lines.
  letter:
    "My dearest Zeba,\n\n" +
    "On 10 November 2026 you became my wife, and it is still the best day of my life. " +
    "Every morning I wake up next to you, I feel like the luckiest man in the world.\n\n" +
    "You turn ordinary days into the best memories, and your smile is my favourite thing to see. " +
    "Thank you for your kindness, your patience, your silly jokes, and for choosing me.\n\n" +
    "You are my home, my best friend, and my forever. This is only the beginning of our story, " +
    "and I promise to love you a little more every single day.",

  // Reasons I love you (one per flip card)
  reasons: [
    "Your laugh makes every bad day better 😄",
    "The way you take care of everyone around you 🤗",
    "You still give me butterflies 🦋",
    "Your hugs fix everything 🫂",
    "You believe in me, even when I don't 💪",
    "You make our house a home 🏡",
    "Your beautiful heart (and face 😍)",
    "Because you're simply YOU 💖",
  ],

  // Photos: put image files in the /photos folder and list them here.
  // If a file is missing, a cute emoji placeholder shows instead.
  memories: [
    { src: "photos/1.jpg", caption: "Our first date 🥰",  emoji: "🌹" },
    { src: "photos/2.jpg", caption: "That trip we loved", emoji: "✈️" },
    { src: "photos/3.jpg", caption: "Our wedding day 💍", emoji: "💍" },
    { src: "photos/4.jpg", caption: "Just us being us",   emoji: "🥂" },
  ],

  question: "Will you be mine forever? 🥺",

  // Text shown each time she tries to click "No" 😏
  noTexts: [
    "Are you sure? 🥺",
    "Really sure?? 😢",
    "Think again! 💭",
    "You can't catch it 😜",
    "Pleeease? 🙏",
    "I'll make you chai every day ☕",
    "Okay the No button is broken now 😇",
  ],

  finalMessage:
    "You just made me the happiest husband alive! 💖\n" +
    "I love you today, tomorrow, and for always, Zeba. Thank you for being my wife and my everything. 😘",

  // Optional background music: put an mp3 at music/song.mp3 (or set to "" to disable)
  music: "music/song.mp3",
};

/* =========================================================
   Below this line you don't need to change anything ✨
   ========================================================= */

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Fill names
$$(".js-her-name").forEach((el) => (el.textContent = CONFIG.herName));
$$(".js-his-name").forEach((el) => (el.textContent = CONFIG.hisName));
$("#question-text").textContent = CONFIG.question;

/* ---------- Floating hearts background ---------- */
const HEARTS = ["💖", "💕", "💗", "💓", "💞", "🌸", "❤️", "✨"];
function spawnFloatingHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.animationDuration = 7 + Math.random() * 7 + "s";
  h.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  $("#hearts-bg").appendChild(h);
  h.addEventListener("animationend", () => h.remove());
}
setInterval(spawnFloatingHeart, 550);
for (let i = 0; i < 8; i++) setTimeout(spawnFloatingHeart, i * 200);

/* ---------- Heart burst on click ---------- */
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
document.addEventListener("click", (e) => {
  if (e.target.closest("#no-btn")) return;
  burstHearts(e.clientX, e.clientY, 6);
});

/* ---------- Envelope intro ---------- */
const envelope = $("#envelope");
function openEnvelope() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  startMusic();
  setTimeout(() => {
    $("#intro").classList.add("hidden");
    $("#main").classList.remove("hidden");
    window.scrollTo(0, 0);
    setupReveal();
  }, 1400);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

/* ---------- Music ---------- */
const audio = $("#bg-music");
const musicBtn = $("#music-btn");
function startMusic() {
  if (!CONFIG.music) return;
  audio.src = CONFIG.music;
  audio.volume = 0.5;
  audio.play()
    .then(() => { musicBtn.classList.remove("hidden"); musicBtn.classList.add("playing"); })
    .catch(() => { /* no file or blocked — stay silent */ });
}
musicBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (audio.paused) { audio.play(); musicBtn.classList.add("playing"); }
  else { audio.pause(); musicBtn.classList.remove("playing"); }
});

/* ---------- Reveal on scroll + typewriter ---------- */
let letterTyped = false;
function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("letter-card") && !letterTyped) {
        letterTyped = true;
        typeLetter();
      }
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  $$(".reveal").forEach((el) => io.observe(el));
}

function typeLetter() {
  // The full letter is laid out from the start (untyped part invisible),
  // so the card has its final size and the page doesn't jump while typing.
  const el = $("#letter-text");
  const text = CONFIG.letter;
  el.textContent = "";
  const typed = document.createElement("span");
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.innerHTML = "&nbsp;";
  const rest = document.createElement("span");
  rest.className = "untyped";
  el.append(typed, cursor, rest);
  let i = 0;
  const tick = () => {
    i++;
    typed.textContent = text.slice(0, i);
    rest.textContent = text.slice(i);
    if (i < text.length) {
      const ch = text[i - 1];
      setTimeout(tick, ch === "\n" ? 250 : /[.,!—]/.test(ch) ? 180 : 32);
    } else {
      el.textContent = text;
    }
  };
  tick();
}

/* ---------- Together counter ---------- */
function updateCounter() {
  const start = new Date(CONFIG.togetherSince + "T00:00:00");
  let diff = Math.max(0, Date.now() - start.getTime());
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const mins = Math.floor(diff / 60000); diff %= 60000;
  const secs = Math.floor(diff / 1000);
  $("#c-days").textContent = days.toLocaleString();
  $("#c-hours").textContent = hours;
  $("#c-mins").textContent = mins;
  $("#c-secs").textContent = secs;
}
updateCounter();
setInterval(updateCounter, 1000);

/* ---------- Reasons flip cards ---------- */
const reasonsEl = $("#reasons");
CONFIG.reasons.forEach((reason, idx) => {
  const card = document.createElement("div");
  card.className = "flip";
  card.innerHTML = `
    <div class="flip-inner">
      <div class="flip-face flip-front">💝<small>Reason #${idx + 1}</small></div>
      <div class="flip-face flip-back"></div>
    </div>`;
  card.querySelector(".flip-back").textContent = reason;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  reasonsEl.appendChild(card);
});

/* ---------- Memories gallery ---------- */
const gallery = $("#gallery");
CONFIG.memories.forEach((m) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid";
  const img = document.createElement("img");
  img.className = "photo";
  img.alt = m.caption;
  img.loading = "lazy";
  img.src = m.src;
  img.onerror = () => {
    const ph = document.createElement("div");
    ph.className = "photo placeholder";
    ph.textContent = m.emoji || "💖";
    img.replaceWith(ph);
  };
  const cap = document.createElement("p");
  cap.textContent = m.caption;
  fig.append(img, cap);
  gallery.appendChild(fig);
});

/* ---------- Yes / No question ---------- */
const yesBtn = $("#yes-btn");
const noBtn = $("#no-btn");
let noCount = 0;

function dodge(e) {
  if (e) e.preventDefault();
  noCount++;
  $("#question-text").textContent = CONFIG.noTexts[(noCount - 1) % CONFIG.noTexts.length];

  // Yes button grows each time
  const scale = Math.min(1 + noCount * 0.12, window.innerWidth < 520 ? 1.6 : 2.2);
  yesBtn.style.transform = `scale(${scale})`;

  // Move No button somewhere random on screen.
  // Re-parent it to <body> first: the card's backdrop-filter would otherwise make
  // position:fixed relative to the card, sending the button off-screen on phones.
  if (!noBtn.classList.contains("running")) {
    document.body.appendChild(noBtn);
    noBtn.classList.add("running");
  }
  const pad = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - pad;
  const maxY = window.innerHeight - noBtn.offsetHeight - pad;
  noBtn.style.left = Math.max(pad, Math.random() * maxX) + "px";
  noBtn.style.top = Math.max(pad, Math.random() * maxY) + "px";

  // After enough tries, the No button gives up 😇
  if (noCount >= CONFIG.noTexts.length) {
    noBtn.textContent = "Yes 💖";
    noBtn.classList.remove("no");
    noBtn.classList.add("yes");
    noBtn.removeEventListener("mouseenter", dodge);
    noBtn.removeEventListener("touchstart", dodge);
    noBtn.onclick = sayYes;
  }
}
noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("touchstart", dodge, { passive: false });
noBtn.onclick = dodge;

function sayYes(e) {
  const rect = (e && e.currentTarget ? e.currentTarget : yesBtn).getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
  // Heart shower
  for (let i = 0; i < 40; i++) setTimeout(spawnFloatingHeart, i * 60);
  noBtn.classList.add("hidden");
  $("#final-message").textContent = CONFIG.finalMessage;
  $("#final-message").style.whiteSpace = "pre-line";
  setTimeout(() => $("#celebrate").classList.remove("hidden"), 500);
}
yesBtn.addEventListener("click", sayYes);

$("#close-overlay").addEventListener("click", () => $("#celebrate").classList.add("hidden"));
