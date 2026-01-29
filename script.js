// Floating hearts
const hearts = document.getElementById("hearts");
function spawnHeart(){
  const h = document.createElement("div");
  h.className = "heart";
  const emojis = ["💖","💗","💘","💕","💞","🌸","✨","🍓"];
  h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = (14 + Math.random() * 20) + "px";
  h.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
  h.style.animationDuration = (6 + Math.random() * 6) + "s";
  h.style.animationDelay = (Math.random() * 1.2) + "s";
  hearts.appendChild(h);
  setTimeout(() => h.remove(), 13000);
}
for (let i = 0; i < 14; i++) spawnHeart();
setInterval(spawnHeart, 700);

// Buttons
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const arena = document.getElementById("arena");
const overlay = document.getElementById("overlay");
const okBtn = document.getElementById("okBtn");

// Move "No" somewhere random inside the arena
function moveNoButton(){
  const arenaRect = arena.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = arenaRect.width - btnRect.width;
  const maxY = arenaRect.height - btnRect.height;

  const x = Math.max(0, Math.random() * maxX);
  const y = Math.max(0, Math.random() * maxY);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.transform = "translateX(0)"; // once moving starts, remove initial translate
}

// Make "No" impossible to click
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mousemove", moveNoButton); // even harder
noBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); moveNoButton(); });
noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); moveNoButton(); }, { passive:false });

// Even if somehow clicked, do NOTHING
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  moveNoButton();
  return false;
});

// Yes celebration
yesBtn.addEventListener("click", () => {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  startConfetti();
  setTimeout(stopConfetti, 2200);
});

okBtn.addEventListener("click", () => {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
});

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confetti = [];
let running = false;
let rafId = null;

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function startConfetti(){
  running = true;
  confetti = Array.from({length: 180}, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.3,
    vx: (Math.random() - 0.5) * 6,
    vy: 3 + Math.random() * 6,
    r: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.2,
    shape: Math.random() < 0.5 ? "rect" : "circle",
    hue: Math.floor(Math.random() * 360)
  }));
  loop();
}

function stopConfetti(){
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function loop(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of confetti){
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;

    if (p.x < -20) p.x = canvas.width + 20;
    if (p.x > canvas.width + 20) p.x = -20;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = `hsla(${p.hue}, 90%, 80%, 0.9)`;

    if (p.shape === "rect"){
      ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  confetti = confetti.filter(p => p.y < canvas.height + 30);

  if (running && confetti.length){
    rafId = requestAnimationFrame(loop);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
