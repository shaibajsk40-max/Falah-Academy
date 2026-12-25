// 1. Live 3D Particle Network Background Canvas
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
const particleCount = 68;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.4 + 0.8,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    alpha: Math.random() * 0.6 + 0.2,
  });
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(254, 133, 4, ${p.alpha})`;
    ctx.fill();

    // Subtle connecting lines
    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(254, 133, 4, ${0.12 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

// 2. Body Click Animation (Glowing Shockwave Ring + Spark Burst)
document.body.addEventListener("click", (e) => {
  const ring = document.createElement("span");
  ring.className = "click-ring";
  ring.style.left = `${e.clientX}px`;
  ring.style.top = `${e.clientY}px`;
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 650);

  const sparkCount = 10;
  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement("span");
    spark.className = "click-spark";
    const angle = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.3;
    const distance = 40 + Math.random() * 55;
    spark.style.left = `${e.clientX}px`;
    spark.style.top = `${e.clientY}px`;
    spark.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 750);
  }
});

// 3. Div Touch / Click Rising Bubbles Animation
function spawnBubbles(card, clientX, clientY) {
  const rect = card.getBoundingClientRect();
  const originX = clientX - rect.left;
  const originY = clientY - rect.top;

  for (let i = 0; i < 8; i++) {
    const bubble = document.createElement("span");
    bubble.className = "touch-bubble";
    const size = 10 + Math.random() * 18;
    const drift = (Math.random() - 0.5) * 90;
    const dur = 0.85 + Math.random() * 0.65;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${originX}px`;
    bubble.style.top = `${originY}px`;
    bubble.style.setProperty("--drift", `${drift}px`);
    bubble.style.setProperty("--dur", `${dur}s`);

    card.appendChild(bubble);
    setTimeout(() => bubble.remove(), dur * 1000);
  }
}

document.querySelectorAll(".bubble-card").forEach((card) => {
  card.addEventListener("pointerdown", (e) => {
    spawnBubbles(card, e.clientX, e.clientY);
  });
});

// 4. 3D Tilt Hover Effect + Dynamic Spotlight Glow
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * 10;
    const rotateX = -((y - midY) / midY) * 10;

    card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// 5. Scroll Progress Bar + Sticky Navbar
const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  navbar.classList.toggle("scrolled", scrollTop > 40);
});

// 6. Scroll 3D Reveal Animation (IntersectionObserver)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal-3d").forEach((el) => revealObserver.observe(el));

// 7. Animated Number Counters
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString("en-IN") + "+";
          clearInterval(timer);
        } else {
          counter.textContent = current.toLocaleString("en-IN");
        }
      }, 24);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".counter").forEach((c) => counterObserver.observe(c));

// 8. Course Filter Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const courseCards = document.querySelectorAll("#courseGrid .course-card");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    courseCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "block" : "none";
    });
  });
});

// 9. FAQ Accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  const ans = item.querySelector(".faq-a");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    ans.style.maxHeight = isOpen ? `${ans.scrollHeight}px` : "0px";
  });
});

// 10. Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// 11. Enrollment Modal
const modal = document.getElementById("enrollModal");
const modalTitle = document.getElementById("modalTitle");
const modalClose = document.getElementById("modalClose");
const enrollForm = document.getElementById("enrollForm");
const formSuccess = document.getElementById("formSuccess");

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.openModal;
    formSuccess.textContent = "";
    modal.classList.add("open");
  });
});

modalClose.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

enrollForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.textContent = "Shukriya! Aapki request submit ho gayi hai. Hamari team jald contact karegi.";
  enrollForm.reset();
});