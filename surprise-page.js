/* Renders one surprise from surprises.js, chosen by ?d=YYYY-MM-DD */
const app = $("#app");
const params = new URLSearchParams(location.search);
const s = SURPRISES.find((x) => x.date === params.get("d"));

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function openModal(emoji, title, text) {
  $("#modal-emoji").textContent = emoji;
  $("#modal-title").textContent = title;
  $("#modal-text").textContent = text;
  $("#modal").classList.remove("hidden");
}
$("#modal-close").addEventListener("click", () => $("#modal").classList.add("hidden"));

if (!s) {
  $("#s-title").textContent = "Oops!";
  $("#s-intro").textContent = "This surprise doesn't exist (yet). 🙈";
} else if (!isUnlocked(s)) {
  renderLocked(s);
} else {
  markSeen(s.date);
  $("#s-emoji").textContent = s.emoji || "💝";
  $("#s-title").textContent = s.title;
  $("#s-date").textContent = prettyDate(s.date);
  $("#s-intro").textContent = s.intro || "";
  document.title = s.title + " 💝";
  const R = {
    letter: renderLetter, openwhen: renderOpenWhen, scratch: renderScratch, quiz: renderQuiz, gift: renderGift,
    shayari: renderShayari, cards: renderCards, jar: renderJar, wheel: renderWheel, hold: renderHold, coupons: renderCoupons,
  };
  if (s.type === "link") location.replace(s.url);
  else { (R[s.type] || renderLetter)(s); renderAfter(s); }
}

/* ---------- Bottom of every surprise: Call/WhatsApp + tomorrow's teaser ---------- */
function renderAfter(s) {
  const after = $("#after");
  const cta = ctaBlock(s.cta, `I just opened "${s.title}" 🥰`);
  if (cta) after.appendChild(cta);

  const today = todayStr();
  const next = [...SURPRISES].sort((a, b) => a.date.localeCompare(b.date)).find((x) => x.date > today);
  const card = el("div", "card tomorrow");
  if (!next) {
    card.append(el("p", "tomorrow-label", "More surprises are on their way... 🤫"));
  } else {
    const isTomorrow = next.date === shiftDay(today, 1);
    card.append(
      el("p", "tomorrow-label", isTomorrow ? "🌙 Tomorrow's surprise" : "🌙 Next surprise · " + prettyDate(next.date)),
      el("p", "next-teaser", next.teaser || "Something special... 🤫"),
    );
    const cd = el("p", "tomorrow-count");
    card.append(cd, el("p", "muted-small", "See you at midnight, jaan 😘"));
    const tick = () => {
      const p = countdownParts(next.date);
      cd.textContent = `unlocks in ${p.d ? p.d + "d " : ""}${p.h}h ${String(p.m).padStart(2, "0")}m ${String(p.s).padStart(2, "0")}s`;
    };
    tick(); setInterval(tick, 1000);
  }
  after.appendChild(card);
}

/* ---------- Urdu shayari ---------- */
function renderShayari(s) {
  const card = el("div", "card shayari-card");
  card.appendChild(el("div", "sh-ornament", "✿ ❦ ✿"));
  const lines = (s.lines || []).map((l) => {
    const wrap = el("div", "sh-line");
    const ur = el("p", "sh-ur", l.ur);
    ur.lang = "ur"; ur.dir = "rtl";
    wrap.append(ur, el("p", "sh-ro", l.ro));
    card.appendChild(wrap);
    return wrap;
  });
  const poet = el("p", "sh-poet", "— " + (s.poet || ""));
  const meaning = el("div", "sh-meaning");
  meaning.append(el("p", "sh-label", "Meaning"), el("p", "", s.meaning || ""));
  const note = el("div", "sh-note");
  note.append(el("p", "pre", s.note || ""), el("p", "signature", "— Tumhara Sahil 💌"));
  card.append(poet, el("div", "sh-ornament small", "❦"), meaning, note);
  app.appendChild(card);
  // reveal line by line, slowly, like a recitation
  const steps = [...lines, poet, meaning, note];
  steps.forEach((x) => x.classList.add("sh-hide"));
  steps.forEach((x, i) => setTimeout(() => x.classList.remove("sh-hide"), 500 + i * 1300));
}

/* ---------- Dare / truth cards ---------- */
function renderCards(s) {
  const cards = s.cards || [];
  let i = 0;
  const wrap = el("div", "deck-wrap");
  const counter = el("p", "quiz-progress center");
  const deck = el("button", "deck");
  deck.type = "button";
  deck.innerHTML = '<span class="deck-inner"><span class="deck-face deck-front"><span class="deck-emoji">💌</span><span class="deck-hint">tap to flip</span></span><span class="deck-face deck-back"></span></span>';
  const back = deck.querySelector(".deck-back");
  const nextBtn = el("button", "btn yes hidden", "Next card →");
  wrap.append(counter, deck, nextBtn);
  app.appendChild(wrap);
  const setCard = () => { counter.textContent = `Card ${i + 1} of ${cards.length}`; back.textContent = cards[i]; };
  setCard();
  deck.addEventListener("click", () => {
    if (deck.classList.contains("flipped")) return;
    deck.classList.add("flipped"); buzz(20);
    if (i < cards.length - 1) nextBtn.classList.remove("hidden");
    else { burstFrom(deck, 24); counter.textContent = "All cards done! 🥰"; }
  });
  nextBtn.addEventListener("click", () => {
    nextBtn.classList.add("hidden");
    deck.classList.remove("flipped");
    setTimeout(() => { i++; setCard(); }, 350);
  });
}

/* ---------- Jar of notes ---------- */
function renderJar(s) {
  const notes = s.notes || [];
  const key = "jar-" + s.date;
  let read = [];
  try { read = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  const wrap = el("div", "jar-wrap");
  const jar = el("button", "jar");
  jar.type = "button";
  jar.setAttribute("aria-label", "Pull a note from the jar");
  jar.innerHTML = '<span class="jar-lid"></span><span class="jar-body"><span class="jar-hearts">💌💗💌<br>💗💌💗<br>💌💗💌</span></span>';
  const count = el("p", "jar-count");
  const note = el("div", "jar-note hidden");
  wrap.append(jar, count, note);
  app.appendChild(wrap);
  const upd = () => { count.textContent = `${read.length} / ${notes.length} notes read · tap the jar`; };
  upd();
  jar.addEventListener("click", () => {
    let unread = notes.map((_, k) => k).filter((k) => !read.includes(k));
    if (!unread.length) { read = []; unread = notes.map((_, k) => k); }
    const k = unread[Math.floor(Math.random() * unread.length)];
    read.push(k);
    try { localStorage.setItem(key, JSON.stringify(read)); } catch {}
    note.classList.remove("hidden", "pop"); void note.offsetWidth; note.classList.add("pop");
    note.textContent = notes[k];
    jar.classList.remove("jiggle"); void jar.offsetWidth; jar.classList.add("jiggle");
    buzz(25);
    upd();
    if (read.length === notes.length) { count.textContent = "You've read them all! 🥹 Tap to start again"; burstFrom(jar, 30); }
  });
}

/* ---------- Spin the wheel ---------- */
function renderWheel(s) {
  const opts = s.options || [];
  const n = opts.length, seg = 360 / n, R = 140;
  const colors = ["#ff7aa2", "#ffc2d4", "#f7517f", "#ffe3ec"];
  const pt = (a, r) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  let svg = `<svg viewBox="-150 -150 300 300" class="wheel-svg" aria-hidden="true"><g class="wheel-rot">`;
  opts.forEach((o, i) => {
    const [x0, y0] = pt(i * seg, R), [x1, y1] = pt((i + 1) * seg, R);
    const fill = colors[i % colors.length];
    const dark = fill === "#ff7aa2" || fill === "#f7517f";
    svg += `<path d="M0,0 L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
    svg += `<text transform="rotate(${i * seg + seg / 2 - 90})" x="${R - 10}" y="0" text-anchor="end" dominant-baseline="middle" fill="${dark ? "#fff" : "#b3264f"}" class="wheel-label"></text>`;
  });
  svg += `<circle r="${R}" fill="none" stroke="#fff" stroke-width="6"/></g><circle r="24" fill="#fff"/><text y="2" text-anchor="middle" dominant-baseline="middle" font-size="22">💖</text></svg>`;
  const wrap = el("div", "wheel-wrap");
  wrap.innerHTML = `<div class="wheel-pointer">▼</div>${svg}`;
  wrap.querySelectorAll(".wheel-label").forEach((t, i) => (t.textContent = opts[i]));
  const btn = el("button", "btn yes spin-btn", "Spin the wheel 🎡");
  const btnRow = el("div", "center-row");
  btnRow.appendChild(btn);
  const result = el("div", "card hidden reveal-msg wheel-result");
  app.append(wrap, btnRow, result);

  const rot = wrap.querySelector(".wheel-rot");
  let current = 0, spinning = false;
  btn.addEventListener("click", () => {
    if (spinning) return;
    spinning = true; btn.disabled = true; result.classList.add("hidden");
    const idx = Math.floor(Math.random() * n);
    const jitter = (Math.random() - 0.5) * seg * 0.6;
    const target = 360 * 6 + (360 - (idx * seg + seg / 2 + jitter));
    current = current - (current % 360) + target;
    rot.style.transform = `rotate(${current}deg)`;
    buzz([15, 60, 15, 60, 15, 60, 15]);
    setTimeout(() => {
      spinning = false; btn.disabled = false; btn.textContent = "Spin again 🎡";
      result.textContent = (s.result || "{x}!").replace("{x}", opts[idx]);
      result.classList.remove("hidden");
      burstFrom(wrap, 28); buzz([80, 60, 160]);
      result.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 4700);
  });
}

/* ---------- Hold the heart ---------- */
function renderHold(s) {
  const wrap = el("div", "hold-wrap");
  const heart = el("button", "hold-heart");
  heart.type = "button";
  heart.setAttribute("aria-label", "Press and hold");
  heart.innerHTML = '<svg viewBox="0 0 100 92" aria-hidden="true"><defs><clipPath id="hc"><path d="M50 88 C20 66 3 50 3 29 C3 14 15 3 29 3 C38 3 45 8 50 15 C55 8 62 3 71 3 C85 3 97 14 97 29 C97 50 80 66 50 88Z"/></clipPath></defs><path d="M50 88 C20 66 3 50 3 29 C3 14 15 3 29 3 C38 3 45 8 50 15 C55 8 62 3 71 3 C85 3 97 14 97 29 C97 50 80 66 50 88Z" fill="#fff" stroke="#f7517f" stroke-width="3"/><rect class="hold-fill" clip-path="url(#hc)" x="0" y="92" width="100" height="92" fill="url(#hg)"/><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7aa2"/><stop offset="1" stop-color="#b3264f"/></linearGradient></defs></svg><span class="hold-pct">Hold me</span>';
  const msg = el("div", "card hidden reveal-msg");
  msg.appendChild(el("p", "letter-text pre center", s.message || ""));
  wrap.appendChild(heart);
  app.append(wrap, msg);

  const fill = heart.querySelector(".hold-fill");
  const pct = heart.querySelector(".hold-pct");
  const DURATION = 3500;
  let p = 0, holding = false, last = 0, done = false, beat = 0;
  const frame = (t) => {
    const dt = last ? t - last : 16; last = t;
    if (done) return;
    p = holding ? Math.min(1, p + dt / DURATION) : Math.max(0, p - dt / 900);
    fill.setAttribute("y", String(92 - 92 * p));
    pct.textContent = p > 0 ? Math.round(p * 100) + "%" : "Hold me";
    heart.style.transform = `scale(${1 + p * 0.12})`;
    if (holding && t - beat > Math.max(250, 700 - p * 450)) { beat = t; buzz(25); heart.classList.remove("thump"); void heart.offsetWidth; heart.classList.add("thump"); }
    if (p >= 1) {
      done = true; pct.textContent = "💞"; buzz([100, 80, 200]);
      burstFrom(heart, 32);
      for (let k = 0; k < 30; k++) setTimeout(spawnFloatingHeart, k * 50);
      setTimeout(() => { msg.classList.remove("hidden"); msg.scrollIntoView({ behavior: "smooth", block: "center" }); }, 600);
      return;
    }
    if (holding || p > 0) requestAnimationFrame(frame); else last = 0;
  };
  const start = (e) => { e.preventDefault(); if (done) return; holding = true; last = 0; requestAnimationFrame(frame); };
  const stop = () => { if (!holding) return; holding = false; last = 0; requestAnimationFrame(frame); };
  heart.addEventListener("pointerdown", start);
  ["pointerup", "pointerleave", "pointercancel"].forEach((t) => heart.addEventListener(t, stop));
  heart.addEventListener("contextmenu", (e) => e.preventDefault());
}

/* ---------- Love coupons ---------- */
function renderCoupons(s) {
  const key = "coupons-" + s.date;
  let used = [];
  try { used = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  const listEl = el("div", "coupon-list");
  (s.coupons || []).forEach((c, k) => {
    const t = el("div", "ticket");
    const left = el("div", "ticket-emoji", c.emoji || "🎟️");
    const mid = el("div", "ticket-mid");
    mid.append(el("p", "ticket-title", c.title), el("p", "ticket-desc", c.desc || ""));
    const btn = el("button", "ticket-btn", "Redeem");
    const stamp = el("span", "stamp", "REDEEMED");
    const mark = () => { t.classList.add("used"); btn.textContent = "Again?"; };
    if (used.includes(k)) mark();
    btn.addEventListener("click", () => {
      if (!used.includes(k)) used.push(k);
      try { localStorage.setItem(key, JSON.stringify(used)); } catch {}
      mark(); burstFrom(btn, 14); buzz(40);
      window.open(waLink(`I'm redeeming my coupon: ${c.title} ${c.emoji || "🎟️"} 😘`), "_blank", "noopener,noreferrer");
    });
    t.append(left, mid, btn, stamp);
    listEl.appendChild(t);
  });
  app.appendChild(listEl);
}

/* ---------- Locked ---------- */
function renderLocked(s) {
  $("#s-emoji").textContent = "🔒";
  $("#s-title").textContent = "Not yet, my love!";
  $("#s-date").textContent = "Unlocks " + prettyDate(s.date);
  $("#s-intro").textContent = "This surprise is still being wrapped... 🎀";
  const card = el("div", "card");
  card.innerHTML = `<div class="mini-counter">
      <div><span id="l-d">0</span><small>days</small></div><div><span id="l-h">0</span><small>hrs</small></div>
      <div><span id="l-m">0</span><small>min</small></div><div><span id="l-s">0</span><small>sec</small></div></div>`;
  app.appendChild(card);
  const tick = () => {
    if (todayStr() >= s.date) { location.reload(); return; }
    const p = countdownParts(s.date);
    $("#l-d").textContent = p.d; $("#l-h").textContent = p.h; $("#l-m").textContent = p.m; $("#l-s").textContent = p.s;
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Letter ---------- */
function renderLetter(s) {
  const card = el("div", "card");
  if (s.photo) {
    const img = el("img", "letter-photo");
    img.src = s.photo; img.alt = ""; img.onerror = () => img.remove();
    card.appendChild(img);
  }
  card.appendChild(el("p", "letter-text pre", s.text || ""));
  card.appendChild(el("p", "signature", "— Forever yours, Sahil 💌"));
  app.appendChild(card);
}

/* ---------- Open-when letters ---------- */
function renderOpenWhen(s) {
  const grid = el("div", "ow-grid");
  (s.letters || []).forEach((l) => {
    const b = el("button", "ow-card");
    b.type = "button";
    b.append(el("span", "ow-emoji", "💌"), el("span", "ow-label", l.label));
    b.addEventListener("click", () => {
      b.classList.add("opened");
      b.querySelector(".ow-emoji").textContent = l.emoji || "💖";
      openModal(l.emoji || "💌", l.label, l.text);
    });
    grid.appendChild(b);
  });
  app.appendChild(grid);
}

/* ---------- Scratch card ---------- */
function renderScratch(s) {
  const wrap = el("div", "scratch-wrap");
  wrap.appendChild(el("div", "scratch-hidden pre", s.hidden || "I love you! 💖"));
  const canvas = el("canvas", "scratch-canvas");
  wrap.appendChild(canvas);
  app.appendChild(wrap);
  const msg = el("div", "card hidden reveal-msg");
  msg.appendChild(el("p", "letter-text pre center", s.message || ""));
  app.appendChild(msg);

  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#f7a8c4"); g.addColorStop(0.5, "#fbd3e2"); g.addColorStop(1, "#f58fb4");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#fff"; ctx.font = "600 20px Quicksand, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("✨ Scratch here ✨", W / 2, H / 2);
  ctx.globalCompositeOperation = "destination-out";

  let drawing = false, last = null, done = false, moves = 0;
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const scratch = (p) => {
    ctx.lineWidth = 44; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo((last || p).x, (last || p).y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last = p;
    if (++moves % 8 === 0) checkDone();
  };
  function checkDone() {
    if (done) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
    if (clear / total > 0.5) {
      done = true;
      canvas.classList.add("cleared");
      burstFrom(wrap, 28);
      for (let i = 0; i < 25; i++) setTimeout(spawnFloatingHeart, i * 60);
      setTimeout(() => { msg.classList.remove("hidden"); msg.scrollIntoView({ behavior: "smooth", block: "center" }); }, 700);
    }
  }
  canvas.addEventListener("pointerdown", (e) => { drawing = true; last = null; canvas.setPointerCapture(e.pointerId); scratch(pos(e)); });
  canvas.addEventListener("pointermove", (e) => { if (drawing) scratch(pos(e)); });
  ["pointerup", "pointercancel"].forEach((t) => canvas.addEventListener(t, () => { drawing = false; checkDone(); }));
}

/* ---------- Quiz ---------- */
function renderQuiz(s) {
  const qs = s.questions || [];
  const card = el("div", "card quiz");
  app.appendChild(card);
  let idx = 0, score = 0;

  function show() {
    card.innerHTML = "";
    if (idx >= qs.length) {
      card.append(
        el("div", "big-heart", score === qs.length ? "🏆" : "💖"),
        el("h2", "script-title small", `You got ${score} / ${qs.length}!`),
        el("p", "pre", s.resultMessage || "")
      );
      const again = el("button", "btn yes", "Play again 🔁");
      again.onclick = () => { idx = 0; score = 0; show(); };
      card.appendChild(again);
      burstFrom(card, 30);
      return;
    }
    const q = qs[idx];
    card.append(el("p", "quiz-progress", `Question ${idx + 1} of ${qs.length}`), el("p", "quiz-q", q.q));
    const opts = el("div", "quiz-opts");
    const note = el("p", "quiz-note hidden", q.note || "");
    const nextBtn = el("button", "btn yes hidden", idx + 1 < qs.length ? "Next →" : "See my score 🎉");
    nextBtn.onclick = () => { idx++; show(); };
    q.options.forEach((o, i) => {
      const b = el("button", "quiz-opt", o);
      b.type = "button";
      b.onclick = () => {
        if (opts.dataset.done) return;
        opts.dataset.done = "1";
        if (i === q.answer) { score++; b.classList.add("correct"); burstFrom(b, 12); }
        else { b.classList.add("wrong"); opts.children[q.answer].classList.add("correct"); }
        note.classList.remove("hidden"); nextBtn.classList.remove("hidden");
      };
      opts.appendChild(b);
    });
    card.append(opts, note, nextBtn);
  }
  show();
}

/* ---------- Gift unwrap ---------- */
function renderGift(s) {
  const box = el("button", "gift-box");
  box.type = "button";
  box.setAttribute("aria-label", "Unwrap the gift");
  box.innerHTML = '<span class="gift-lid"></span><span class="gift-body"></span><span class="gift-bow">🎀</span>';
  const hint = el("p", "tap-hint center", "tap to unwrap");
  app.append(box, hint);

  const r = s.reveal || {};
  const card = el("div", "card hidden reveal-msg");
  card.append(el("h2", "script-title small", r.title || "Surprise!"), el("p", "pre", r.text || ""));
  if (r.coupon) card.appendChild(el("div", "coupon", r.coupon));
  app.appendChild(card);

  box.addEventListener("click", () => {
    if (box.classList.contains("open")) return;
    box.classList.add("open");
    hint.remove();
    burstFrom(box, 30);
    for (let i = 0; i < 25; i++) setTimeout(spawnFloatingHeart, i * 60);
    setTimeout(() => { card.classList.remove("hidden"); card.scrollIntoView({ behavior: "smooth", block: "center" }); }, 800);
  });
}
