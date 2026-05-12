/* =========================================
   SCROLL REVEAL
========================================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach((element) => {

    const top = element.getBoundingClientRect().top;

    if (top < triggerBottom) {

      element.classList.add("active");

    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================================
   PARALLAX GLOW EFFECT
========================================= */

const redGlow = document.querySelector(".glow-red");

const blueGlow = document.querySelector(".glow-blue");

window.addEventListener("mousemove", (e) => {

  const x = e.clientX / window.innerWidth;

  const y = e.clientY / window.innerHeight;

  redGlow.style.transform =
    `translate(${x * 40}px, ${y * 40}px)`;

  blueGlow.style.transform =
    `translate(-${x * 40}px, -${y * 40}px)`;

});


/* =========================================
   SCRATCH CARD
========================================= */

const canvas = document.getElementById("scratchCanvas");

const ctx = canvas.getContext("2d");

let isDrawing = false;

let revealed = false;


/* =========================================
   RESIZE
========================================= */

function resizeCanvas() {

  const card = document.querySelector(".scratch-card");

  canvas.width = card.offsetWidth;

  canvas.height = card.offsetHeight;

  createScratchLayer();

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


/* =========================================
   CREATE SCRATCH LAYER
========================================= */

function createScratchLayer() {

  const gradient = ctx.createLinearGradient(
    0,
    0,
    canvas.width,
    canvas.height
  );

  gradient.addColorStop(0, "#ff1744");

  gradient.addColorStop(1, "#0066ff");

  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = gradient;

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  /* WEB EFFECT */

  ctx.strokeStyle = "rgba(255,255,255,0.08)";

  ctx.lineWidth = 1;

  for (let i = 0; i < canvas.width; i += 30) {

    ctx.beginPath();

    ctx.moveTo(i, 0);

    ctx.lineTo(
      canvas.width - i,
      canvas.height
    );

    ctx.stroke();

  }

  /* TEXT */

  ctx.fillStyle = "white";

  ctx.textAlign = "center";

  ctx.font = "700 42px Poppins";

  ctx.fillText(
    "RASPE AQUI",
    canvas.width / 2,
    canvas.height / 2 - 10
  );

  ctx.font = "500 18px Poppins";

  ctx.fillText(
    "revele seu presente",
    canvas.width / 2,
    canvas.height / 2 + 35
  );

}


/* =========================================
   START DRAW
========================================= */

function startDrawing(e) {

  isDrawing = true;

  scratch(e);

}


/* =========================================
   STOP DRAW
========================================= */

function stopDrawing() {

  isDrawing = false;

  ctx.beginPath();

  checkReveal();

}


/* =========================================
   SCRATCH FUNCTION
========================================= */

function scratch(e) {

  if (!isDrawing) return;

  const rect = canvas.getBoundingClientRect();

  let x;
  let y;

  if (e.touches) {

    x = e.touches[0].clientX - rect.left;

    y = e.touches[0].clientY - rect.top;

  } else {

    x = e.clientX - rect.left;

    y = e.clientY - rect.top;

  }

  ctx.globalCompositeOperation = "destination-out";

  ctx.beginPath();

  ctx.arc(
    x,
    y,
    38,
    0,
    Math.PI * 2
  );

  ctx.fill();

}


/* =========================================
   CHECK REVEAL %
========================================= */

function checkReveal() {

  if (revealed) return;

  const imageData = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const pixels = imageData.data;

  let transparent = 0;

  for (let i = 3; i < pixels.length; i += 4) {

    if (pixels[i] === 0) {

      transparent++;

    }

  }

  const percentage =
    transparent / (canvas.width * canvas.height);

  if (percentage > 0.45) {

    revealCard();

  }

}


/* =========================================
   REVEAL CARD
========================================= */

function revealCard() {

  revealed = true;

  canvas.style.transition =
    "opacity 1s ease";

  canvas.style.opacity = "0";

  createParticles();

}


/* =========================================
   PARTICLES
========================================= */

function createParticles() {

  const container =
    document.querySelector(".scratch-card");

  for (let i = 0; i < 45; i++) {

    const particle =
      document.createElement("span");

    particle.classList.add("particle");

    particle.style.left =
      Math.random() * 100 + "%";

    particle.style.top =
      Math.random() * 100 + "%";

    particle.style.animationDelay =
      Math.random() * 0.5 + "s";

    particle.style.animationDuration =
      2 + Math.random() * 2 + "s";

    container.appendChild(particle);

    setTimeout(() => {

      particle.remove();

    }, 4000);

  }

}


/* =========================================
   MOUSE EVENTS
========================================= */

canvas.addEventListener(
  "mousedown",
  startDrawing
);

canvas.addEventListener(
  "mouseup",
  stopDrawing
);

canvas.addEventListener(
  "mousemove",
  scratch
);


/* =========================================
   TOUCH EVENTS
========================================= */

canvas.addEventListener(
  "touchstart",
  startDrawing
);

canvas.addEventListener(
  "touchend",
  stopDrawing
);

canvas.addEventListener(
  "touchmove",
  scratch
);


/* =========================================
   PREVENT MOBILE SCROLL
========================================= */

canvas.addEventListener(
  "touchmove",
  function (e) {

    e.preventDefault();

  },
  { passive: false }
);