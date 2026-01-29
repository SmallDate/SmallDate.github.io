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

// Tab Navigation
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const tabName = btn.getAttribute("data-tab");
    
    tabBtns.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    
    btn.classList.add("active");
    document.getElementById(tabName).classList.add("active");
  });
});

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
  noBtn.style.transform = "translateX(0)";
}

// Make "No" impossible to click
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mousemove", moveNoButton);
noBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); moveNoButton(); });
noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); moveNoButton(); }, { passive:false });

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

// === ROMANTIC TAB ===

// Love Letters
const loveLetterBtn = document.getElementById("loveLetterBtn");
const letterDisplay = document.getElementById("letterDisplay");

const loveLetters = [
  "Every day with you feels like a dream. You make my heart skip a beat just by being you. Forever isn't long enough. 💕",
  "You're my favorite notification, my favorite person, my favorite everything. Thank you for being amazing. 💌",
  "I fall in love with you more each day. Your smile is my favorite thing in the world. 🌟",
  "With you, I found my home. Not a place, but a person. And that person is you. 💫",
  "You're the reason I believe in fairy tales. You're my happily ever after. 🧚",
  "My heart knew you were special before my mind caught up. Now I can't imagine life without you. 💖"
];

let lastLetterIndex = -1;

loveLetterBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * loveLetters.length);
  } while (randomIndex === lastLetterIndex);
  lastLetterIndex = randomIndex;
  letterDisplay.textContent = loveLetters[randomIndex];
});

// Reasons why
const reasonsBtn = document.getElementById("reasonsBtn");
const reasonDisplay = document.getElementById("reasonDisplay");

const reasons = [
  "Your laugh is contagious and brightens my entire day 😄",
  "You're incredibly kind and thoughtful to everyone around you 💝",
  "You make me want to be a better person 🌟",
  "Your eyes sparkle when you smile ✨",
  "You're my favorite adventure 🗺️",
  "You listen like nobody else does 👂💕",
  "You make mundane moments feel special 🌈",
  "Your hugs are my favorite safe place 🤗",
  "You inspire me with your passion and drive 🚀",
  "Simply being around you makes me happy 😊"
];

let lastReasonIndex = -1;

reasonsBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * reasons.length);
  } while (randomIndex === lastReasonIndex);
  lastReasonIndex = randomIndex;
  reasonDisplay.textContent = reasons[randomIndex];
});

// === MEMORIES ===
const memoriesBtn = document.getElementById("memoriesBtn");
const memoriesDisplay = document.getElementById("memoriesDisplay");

const memories = [
  { emoji: "☕", title: "Coffee Dates" },
  { emoji: "🌙", title: "Moonlit Nights" },
  { emoji: "🎬", title: "Movie Nights" },
  { emoji: "🍜", title: "Late Night Dinners" },
  { emoji: "🚗", title: "Road Trips" },
  { emoji: "🌅", title: "Sunrise Moments" },
  { emoji: "💃", title: "Dancing Together" },
  { emoji: "📚", title: "Our Conversations" },
  { emoji: "🎵", title: "Your Playlist" }
];

memoriesBtn.addEventListener("click", () => {
  memoriesDisplay.innerHTML = "";
  memories.forEach((mem, idx) => {
    const item = document.createElement("div");
    item.className = "memory-item";
    item.textContent = mem.emoji;
    item.title = mem.title;
    item.style.animationDelay = (idx * 0.05) + "s";
    item.addEventListener("click", () => {
      alert(`💕 ${mem.title} - Our precious moments together 💕`);
    });
    memoriesDisplay.appendChild(item);
  });
});

// === FUTURE DREAMS ===
const futureBtn = document.getElementById("futureBtn");
const futureDisplay = document.getElementById("futureDisplay");

const futureDreams = [
  "Building a home filled with laughter and love ❤️",
  "Traveling the world together, hand in hand 🌍",
  "Creating countless beautiful memories 📸",
  "Growing old together, still holding hands 👵👴",
  "Sharing every sunrise and sunset 🌅",
  "Making dreams come true together 🌟",
  "A lifetime of adventures with you 🗺️",
  "Building our forever story 📖",
  "Every day with you is a blessing 🙏"
];

let lastDreamIndex = -1;

futureBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * futureDreams.length);
  } while (randomIndex === lastDreamIndex);
  lastDreamIndex = randomIndex;
  futureDisplay.textContent = futureDreams[randomIndex];
});

// === COMPLIMENTS ===
const complimentBtn = document.getElementById("complimentBtn");
const complimentDisplay = document.getElementById("complimentDisplay");

const compliments = [
  "You're absolutely gorgeous inside and out 😍",
  "Your smile is my favorite thing 😊",
  "You're incredibly intelligent and wise 🧠",
  "Your kindness changes people's lives 💖",
  "You're the most beautiful person I know 🌟",
  "Your laugh is music to my ears 🎵",
  "You make me want to be better 💪",
  "You're my dream come true ✨",
  "Your presence makes everything better 💫"
];

let lastComplimentIndex = -1;

complimentBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * compliments.length);
  } while (randomIndex === lastComplimentIndex);
  lastComplimentIndex = randomIndex;
  complimentDisplay.textContent = compliments[randomIndex];
});

// Wish Upon Stars
const starBtn = document.getElementById("starBtn");
const starsContainer = document.getElementById("starsContainer");

const wishes = [
  "Our love grows stronger",
  "Forever with you",
  "You complete me",
  "Happy memories ahead",
  "My wish is you",
  "Always & Forever",
  "Soul mates",
  "True love"
];

starBtn.addEventListener("click", () => {
  starsContainer.innerHTML = "";
  wishes.forEach((wish, idx) => {
    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "⭐";
    star.style.animationDelay = (idx * 0.1) + "s";
    star.title = wish;
    
    star.addEventListener("click", (e) => {
      e.stopPropagation();
      alert(`✨ You wished: ${wish} ✨`);
    });
    
    starsContainer.appendChild(star);
  });
});

// Serenade
const guitarBtn = document.getElementById("guitarBtn");
const lyricDisplay = document.getElementById("lyricDisplay");
const audioControls = document.getElementById("audioControls");
const toggleAudio = document.getElementById("toggleAudio");
const stopAudio = document.getElementById("stopAudio");
const loveAudio = document.getElementById("loveAudio");

let audioContext;
let isPlaying = false;

const lyrics = [
  "🎵 You are my love, my heart, my soul 🎵",
  "🎶 Every moment with you is a song 🎶",
  "🎵 You're the melody in my symphony 🎵",
  "🎶 My heart beats your name 🎶",
  "🎵 You're the reason I smile 🎵",
  "🎶 Dancing through life with you 🎶",
  "🎵 Love is a journey with you 🎵",
  "🎶 Forever starts with you 🎶"
];

let lastLyricIndex = -1;

toggleAudio.addEventListener("click", () => {
  if (!isPlaying) {
    loveAudio.play();
    isPlaying = true;
    toggleAudio.textContent = "⏸ Pause";
  } else {
    loveAudio.pause();
    isPlaying = false;
    toggleAudio.textContent = "▶ Play";
  }
});

stopAudio.addEventListener("click", () => {
  loveAudio.pause();
  loveAudio.currentTime = 0;
  isPlaying = false;
  toggleAudio.textContent = "▶ Play";
});

guitarBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * lyrics.length);
  } while (randomIndex === lastLyricIndex);
  lastLyricIndex = randomIndex;
  lyricDisplay.textContent = lyrics[randomIndex];
  
  // Show audio controls
  audioControls.style.display = "block";
  
  // Play the song
  loveAudio.play();
  isPlaying = true;
  toggleAudio.textContent = "⏸ Pause";
});

// === LOVE MAP ===
const loveMapBtn = document.getElementById("loveMapBtn");
const loveMapDisplay = document.getElementById("loveMapDisplay");

const loveLocations = [
  { emoji: "🏠", name: "Our Home" },
  { emoji: "☕", name: "Coffee Spot" },
  { emoji: "🌳", name: "Park Walks" },
  { emoji: "🎢", name: "Adventures" }
];

loveMapBtn.addEventListener("click", () => {
  loveMapDisplay.innerHTML = "";
  loveLocations.forEach((loc) => {
    const item = document.createElement("div");
    item.className = "love-location";
    item.innerHTML = `<div class="location-emoji">${loc.emoji}</div><div class="location-name">${loc.name}</div>`;
    item.addEventListener("click", () => {
      alert(`💕 ${loc.name} - Where memories are made 💕`);
    });
    loveMapDisplay.appendChild(item);
  });
});

// === CONFETTI ===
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

// === PHOTO GALLERY ===
const photoGallery = document.getElementById("photoGallery");

// Photo file paths
const photoFiles = [
  "./photo_1_2026-01-30_02-40-06.jpg",
  "./photo_2_2026-01-30_02-40-06.jpg",
  "./photo_3_2026-01-30_02-40-06.jpg",
  "./photo_4_2026-01-30_02-40-06.jpg",
  "./photo_5_2026-01-30_02-40-06.jpg",
  "./photo_6_2026-01-30_02-40-06.jpg"
];

// Create photo slots with images
function initializePhotoSlots() {
  photoGallery.innerHTML = "";
  photoFiles.forEach((photoPath, index) => {
    const photoItem = document.createElement("div");
    photoItem.className = "photo-item";
    photoItem.innerHTML = `<img src="${photoPath}" alt="Our photo ${index + 1}">`;
    photoGallery.appendChild(photoItem);
  });
}

// Initialize photo slots on page load
initializePhotoSlots();
