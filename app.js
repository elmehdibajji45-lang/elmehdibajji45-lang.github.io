(function () {
  // 1. Smooth scroll-reveal animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // 2. Smooth typing role rotator
  const typedEl = document.getElementById("typed-role");
  const roles = [
    "AI, Systems & Full-Stack Engineer",
    "Edge-Quantized Medical Imaging Architect",
    "Neuro-Symbolic & Local RAG Builder",
    "64+ Merged Open-Source PRs",
  ];
  if (typedEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;
    let pauseUntil = performance.now() + 1800;
    setInterval(() => {
      if (performance.now() < pauseUntil) return;
      const current = roles[roleIdx];
      if (deleting) {
        charIdx = Math.max(0, charIdx - 1);
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      } else {
        charIdx = Math.min(current.length, charIdx + 1);
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          pauseUntil = performance.now() + 1800;
        }
      }
    }, 48);
  }

  // 3. Smooth metric counters + live GitHub PR count sync
  function animateCounter(el, target, decimals, suffix) {
    const duration = 1100;
    const start = performance.now();
    const isNeg = target < 0;
    const absTarget = Math.abs(target);
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      const val = (absTarget * eased).toFixed(decimals);
      el.textContent = `${isNeg ? "−" : ""}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  document.querySelectorAll(".metric-val[data-target]").forEach((el) => {
    const target = Number(el.getAttribute("data-target"));
    const decimals = Number(el.getAttribute("data-decimals") || "0");
    const suffix = el.getAttribute("data-suffix") || "";
    animateCounter(el, target, decimals, suffix);
  });

  fetch("https://api.github.com/search/issues?q=is:pr+author:elmehdibajji45-lang+is:merged&per_page=1")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && typeof data.total_count === "number" && data.total_count >= 64) {
        const count = data.total_count;
        const statEl = document.getElementById("stat-merged-prs");
        if (statEl) statEl.textContent = String(count);
        document.querySelectorAll(".live-pr-inline").forEach((el) => {
          el.textContent = String(count);
        });
      }
    })
    .catch(() => {});

  // 4. Champagne-Gold & Platinum Hero Constellation Canvas
  const canvas = document.getElementById("hero-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    const nodes = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      r: 1.3 + Math.random() * 1.6,
      gold: i % 2 === 0,
    }));

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    resize();

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
        const px = n.x * width;
        const py = n.y * height;

        ctx.fillStyle = n.gold ? "rgba(212, 175, 55, 0.5)" : "rgba(244, 244, 245, 0.3)";
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(px - m.x * width, py - m.y * height);
          if (dist < 135) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${0.11 * (1 - dist / 135)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(m.x * width, m.y * height);
            ctx.stroke();
          }
        }
        const md = Math.hypot(px - mouse.x, py - mouse.y);
        if (md < 170) {
          ctx.strokeStyle = `rgba(245, 230, 179, ${0.24 * (1 - md / 170)})`;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // 5. MedVision-Quant Smooth Crossfade Gallery + Auto-Advance
  const mvImg = document.getElementById("mv-main-img");
  const mvCaption = document.getElementById("mv-caption");
  const mvButtons = Array.from(document.querySelectorAll("#mv-thumbs .thumb-btn"));
  let mvIdx = 0;
  function selectMv(index) {
    if (!mvButtons[index] || !mvImg || !mvCaption) return;
    mvIdx = index;
    const btn = mvButtons[index];
    mvButtons.forEach((b) => b.classList.toggle("active", b === btn));
    mvImg.classList.add("is-fading");
    setTimeout(() => {
      mvImg.src = btn.getAttribute("data-src") || "";
      mvCaption.textContent = btn.getAttribute("data-title") || "";
      mvImg.classList.remove("is-fading");
    }, 120);
  }
  mvButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => selectMv(idx));
  });
  if (mvButtons.length > 1) {
    setInterval(() => selectMv((mvIdx + 1) % mvButtons.length), 5500);
  }

  // 6. VoxPulse AI Video + Screenshot Switcher
  const vpVideo = document.getElementById("vp-video");
  const vpImg = document.getElementById("vp-img");
  const vpCaption = document.getElementById("vp-caption");
  const vpButtons = Array.from(document.querySelectorAll("#vp-thumbs .thumb-btn"));
  vpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      vpButtons.forEach((b) => b.classList.toggle("active", b === btn));
      const mode = btn.getAttribute("data-mode");
      if (vpCaption) vpCaption.textContent = btn.getAttribute("data-title") || "";
      if (mode === "video") {
        if (vpImg) vpImg.classList.add("is-hidden");
        if (vpVideo) {
          vpVideo.classList.remove("is-hidden");
          vpVideo.play().catch(() => {});
        }
      } else {
        if (vpVideo) {
          vpVideo.pause();
          vpVideo.classList.add("is-hidden");
        }
        if (vpImg) {
          vpImg.classList.add("is-fading");
          vpImg.src = btn.getAttribute("data-src") || "";
          vpImg.classList.remove("is-hidden");
          requestAnimationFrame(() => vpImg.classList.remove("is-fading"));
        }
      }
    });
  });

  // 7. Lightbox Zoom Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg || !lightboxCap || !src) return;
    lightboxImg.src = src;
    lightboxCap.textContent = title || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  const mvExpand = document.getElementById("mv-expand");
  if (mvExpand && mvImg && mvCaption) {
    mvExpand.addEventListener("click", () => openLightbox(mvImg.src, mvCaption.textContent));
  }
  const vpExpand = document.getElementById("vp-expand");
  if (vpExpand && vpImg && vpCaption) {
    vpExpand.addEventListener("click", () => {
      if (!vpImg.classList.contains("is-hidden") && vpImg.src) {
        openLightbox(vpImg.src, vpCaption.textContent);
      } else if (vpVideo && vpVideo.requestFullscreen) {
        vpVideo.requestFullscreen().catch(() => {});
      }
    });
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 8. Filterable PR Highlights
  const filterButtons = document.querySelectorAll(".filter-btn");
  const prCards = document.querySelectorAll("#pr-grid .pr-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      prCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.classList.toggle("is-hidden", !(filter === "all" || category === filter));
      });
    });
  });

  // 9. Smooth Cursor Spotlight Across Cards
  document.querySelectorAll(".metric-card, .system-card, .pr-card, .skill-box, .timeline-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
})();
