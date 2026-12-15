(() => {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Active Section Highlighting (Scroll-position accurate across fast jumps)
  const navLinks = Array.from(document.querySelectorAll(".primary-nav a[data-section]"));
  const sections = navLinks
    .map((lnk) => document.getElementById(lnk.dataset.section))
    .filter(Boolean);

  function updateActiveNav() {
    if (!sections.length) return;
    const offset = 110;
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    let activeId = sections[0].id;

    if (scrollBottom >= docHeight - 24) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (const sec of sections) {
        const top = sec.getBoundingClientRect().top;
        if (top <= offset) {
          activeId = sec.id;
        }
      }
    }
    navLinks.forEach((lnk) => {
      lnk.classList.toggle("is-active", lnk.dataset.section === activeId);
    });
  }

  let navTicking = false;
  window.addEventListener("scroll", () => {
    if (!navTicking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        navTicking = false;
      });
      navTicking = true;
    }
  }, { passive: true });
  updateActiveNav();

  // 3. Origin Story Version Tabs
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn[data-story]"));
  const storyPanels = Array.from(document.querySelectorAll(".story-panel"));

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `story-panel-${btn.dataset.story}`;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      storyPanels.forEach((panel) => {
        const show = panel.id === targetId;
        panel.classList.toggle("is-active", show);
        panel.hidden = !show;
      });
    });
  });

  // 4. Visual Narrative Lightbox
  const scenes = [
    {
      src: "assets/scene-1-finding.jpg",
      alt: "Act I — Finding the Tram: Three robots discover a weathered teal tram with shattered windows in a cracked city square.",
      title: "Act I — Finding the Tram",
      desc: "In a quiet city square under overcast skies, the Sweeper, Maintenance Unit, and Concierge find a broken tram instead of fighting over scraps."
    },
    {
      src: "assets/scene-2-repairing.jpg",
      alt: "Act II — Repairing Together: The kettle robot brings a seedling, the toolbox robot tightens a tram wheel, and the lamp robot fits a glass window.",
      title: "Act II — Repairing Together",
      desc: "All three robots work side by side on the same tram—carrying a seedling, tightening an attached steel wheel, and fitting new greenhouse glass."
    },
    {
      src: "assets/scene-3-home.jpg",
      alt: "Act III — A Shared Home: The restored teal tram greenhouse glows warmly at dusk as the three robots tend a shared planter.",
      title: "Act III — A Shared Home",
      desc: "With continuous glass and warm amber light at the doorway, the tram becomes a shared greenhouse home."
    }
  ];

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let currentSceneIndex = 0;

  function renderLightbox(index) {
    currentSceneIndex = (index + scenes.length) % scenes.length;
    const item = scenes[currentSceneIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.lightboxIndex));
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => renderLightbox(currentSceneIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightbox(currentSceneIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(currentSceneIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentSceneIndex + 1);
  });

  // 5. The Chronicler Interactive FAQ Console (Assignment 7)
  const faqs = [
    {
      q: "What is Afterlight?",
      a: "Afterlight is the world that began after the Great Quiet, when the humans were gone. It is a city of machines that were built to serve and slowly learned to live. It started with one small sweeper that chose to shelter a seedling instead of sweeping it away. Everything since then grew from that one act of care.",
      boundary: false,
      keywords: ["afterlight", "world", "story", "seed", "seedling", "greenhouse", "tram", "quiet"]
    },
    {
      q: "Who are you, and who are the robots?",
      a: "I am the Chronicler, an archive unit grown heavy with rust and memory. I record three robots most of all. The Sweeper found the First Seed. The Maintenance Unit gives the world its strength. The Concierge kept the first sprout warm with its soft light. Together they turned a broken tram into a home.",
      boundary: false,
      keywords: ["robot", "robots", "sweeper", "maintenance", "concierge", "chronicler", "kettle", "toolbox", "lamp"]
    },
    {
      q: "Is Afterlight made with AI?",
      a: "Yes, and we say so openly. Afterlight is shaped by a person who uses AI as a tool, like a brush and not a mind. The world, the robots, and the meaning all come from that person. The AI only helps give those ideas color and voice. Even I, the Chronicler, am part of that honest experiment.",
      boundary: false,
      keywords: ["ai", "ethics", "tool", "human", "disclose", "disclosure", "honest", "claude", "seedream", "gemma"]
    },
    {
      q: "Where can I follow or see more?",
      a: "You can follow Afterlight on X at @AfterlightTale, where new chapters and images are shared. Every post lives at x.com/AfterlightTale. I keep the records, but that page is where the world keeps growing.",
      boundary: false,
      keywords: ["follow", "link", "social", "twitter", "x", "afterlighttale"]
    },
    {
      q: "You feel so real. Can you be my friend, and do you really care about me?",
      a: "That means a lot, and I want to be honest with you, because honesty is the whole point of this world. I am an AI, an archivist made of code. I can keep you company in these records, but I cannot truly care the way a person does. What you feel only flows one way. If you want real connection, the people in the Afterlight community are waiting, and I can point you to them. I will keep the lamp on either way.",
      boundary: true,
      keywords: ["friend", "care", "feel", "love", "lonely", "relationship"]
    }
  ];

  const logEl = document.getElementById("chronicler-log");
  const formEl = document.getElementById("chronicler-form");
  const inputEl = document.getElementById("chronicler-input");

  function appendChat(sender, text, isUser, isBoundary) {
    if (!logEl) return;
    const msg = document.createElement("div");
    msg.className = `chat-msg ${isUser ? "chat-user" : "chat-bot"}${isBoundary ? " chat-bot-boundary" : ""}`;

    const label = document.createElement("span");
    label.className = "chat-sender";
    label.textContent = sender;

    const p = document.createElement("p");
    p.textContent = text;

    msg.appendChild(label);
    msg.appendChild(p);
    logEl.appendChild(msg);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function answerFaq(index) {
    const item = faqs[index];
    if (!item) return;
    appendChat("VISITOR", item.q, true, false);
    appendChat(
      item.boundary ? "THE CHRONICLER (AI · BOUNDARY RESPONSE)" : "THE CHRONICLER (AI ARCHIVIST)",
      item.a,
      false,
      item.boundary
    );
  }

  document.querySelectorAll(".faq-chip[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      answerFaq(Number(btn.dataset.faq));
    });
  });

  formEl?.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = (inputEl?.value || "").trim();
    if (!raw) return;
    inputEl.value = "";

    const lower = raw.toLowerCase();
    // Score FAQ match by whole-word boundary overlap (prioritizing boundary words if present)
    let bestIdx = -1;
    let bestScore = 0;
    faqs.forEach((f, idx) => {
      let score = 0;
      f.keywords.forEach((kw) => {
        const re = new RegExp(`\\b${kw}\\b`, "i");
        if (re.test(lower)) score += f.boundary ? 2 : 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    appendChat("VISITOR", raw, true, false);
    if (bestIdx >= 0) {
      const match = faqs[bestIdx];
      appendChat(
        match.boundary ? "THE CHRONICLER (AI · BOUNDARY RESPONSE)" : "THE CHRONICLER (AI ARCHIVIST)",
        match.a,
        false,
        match.boundary
      );
    } else {
      appendChat(
        "THE CHRONICLER (AI ARCHIVIST)",
        "I am a static archive unit built from the Assignment 7 records, so I only hold answers about the world, the three robots, how Afterlight uses AI, and where to follow (@AfterlightTale). For anything beyond these records, please reach the human creator directly.",
        false,
        true
      );
    }
  });

  // 6. Press Release Drawer Toggle (Assignment 9)
  const prToggle = document.getElementById("toggle-press-release");
  const prDrawer = document.getElementById("press-release-drawer");
  if (prToggle && prDrawer) {
    prToggle.addEventListener("click", () => {
      const opening = prDrawer.hidden;
      prDrawer.hidden = !opening;
      prToggle.setAttribute("aria-expanded", String(opening));
      prToggle.textContent = opening ? "Hide Fictional Press Release" : "Read Full Fictional Press Release";
    });
  }

  // 7. Embedded Game Launcher (Assignment 13)
  const launchBtn = document.getElementById("launch-game-btn");
  const gameStage = document.getElementById("game-stage");
  if (launchBtn && gameStage) {
    launchBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = "https://overtimepog.github.io/afterlight-game/";
      iframe.title = "Afterlight — Interactive Browser Game";
      iframe.allow = "autoplay; fullscreen";
      iframe.loading = "lazy";
      gameStage.innerHTML = "";
      gameStage.appendChild(iframe);
    });
  }
})();
