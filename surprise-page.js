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
  const R = { letter: renderLetter, openwhen: renderOpenWhen, scratch: renderScratch, quiz: renderQuiz, gift: renderGift };
  if (s.type === "link") location.replace(s.url);
  else (R[s.type] || renderLetter)(s);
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
