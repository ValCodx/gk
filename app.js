(function () {
  const chapters = window.GK_CHAPTERS || [];
  const imageMap = window.GK_IMAGE_MAP || {};
  const cropMap = window.GK_CROP_MAP || {};
  const svgDiagrams = window.GK_SVG_DIAGRAMS || {};

  // Clean custom-coded SVG vector icons (no UI emojis)
  const SVG = {
    plants: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    motherland: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/></svg>`,
    world: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    language: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>`,
    science: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>`,
    sports: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    logic: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.1-.45 2.1-1.17 2.83L12 12l-2.83-3.17A4 4 0 0 1 12 2Z"/><path d="M5 14a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3Z"/></svg>`,
    lifeskills: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>`,
    challenges: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    layers: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    target: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    zoom: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    bulb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
    teacher: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10"/><path d="M12 16v4"/></svg>`,
    help: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
  };

  const UNITS = [
    { id: "plants", name: "Plants and Animals", color: "#15803d", bg: "#ecfdf5", pages: "pp. 5–16" },
    { id: "motherland", name: "Our Motherland", color: "#d97706", bg: "#fffbeb", pages: "pp. 17–27" },
    { id: "world", name: "World's View", color: "#1d4ed8", bg: "#eff6ff", pages: "pp. 28–38" },
    { id: "language", name: "Language and Literature", color: "#7e22ce", bg: "#faf5ff", pages: "pp. 39–46" },
    { id: "science", name: "Science and Technology", color: "#0e7490", bg: "#ecfeff", pages: "pp. 47–55" },
    { id: "sports", name: "Sports and Entertainment", color: "#e11d48", bg: "#fff1f2", pages: "pp. 56–65" },
    { id: "logic", name: "Logical Reasoning", color: "#4338ca", bg: "#eef2ff", pages: "pp. 66–73" },
    { id: "lifeskills", name: "Life Skills", color: "#0f766e", bg: "#f0fdfa", pages: "pp. 74–78" },
    { id: "challenges", name: "Review Challenges", color: "#b45309", bg: "#fef3c7", pages: "pp. 79–80" }
  ];

  let state = {
    currentChapterId: null,
    teacherMode: false,
    chapterTab: "learn",
    revealAll: false,
    explored: new Set(JSON.parse(localStorage.getItem("gk_explored") || "[]")),
    modalZoom: 1
  };

  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const menuToggle = document.getElementById("menuToggle");
  const chapterNav = document.getElementById("chapterNav");
  const mainContent = document.getElementById("mainContent");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const teacherToggle = document.getElementById("teacherModeToggle");
  const progressPill = document.getElementById("progressPill");
  const homeBtn = document.getElementById("homeBtn");
  const viewContentsBtn = document.getElementById("viewContentsBtn");
  const arcadeBtn = document.getElementById("arcadeBtn");

  const pageModal = document.getElementById("pageModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCloseBackdrop = document.getElementById("modalCloseBackdrop");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomResetBtn = document.getElementById("zoomResetBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const flipBookImgBtn = document.getElementById("flipBookImgBtn");
  let flipTimerId = null;

  const arcadeModal = document.getElementById("arcadeModal");
  const arcadeBody = document.getElementById("arcadeBody");
  const arcadeCloseBtn = document.getElementById("arcadeCloseBtn");
  const arcadeCloseBackdrop = document.getElementById("arcadeCloseBackdrop");

  function getItemImage(chId, idx) {
    return imageMap[`${chId}_${idx}`] || null;
  }

  function getItemSvg(chId, idx) {
    return svgDiagrams[`${chId}_${idx}`] || null;
  }

  function saveExplored() {
    localStorage.setItem("gk_explored", JSON.stringify([...state.explored]));
    progressPill.textContent = `${state.explored.size} / ${chapters.length} explored`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyUnitTheme(unitId) {
    const unit = UNITS.find((u) => u.id === unitId) || UNITS[2];
    document.documentElement.style.setProperty("--accent", unit.color);
    document.documentElement.style.setProperty("--accent-bg", unit.bg);
    return unit;
  }

  function renderSidebar() {
    chapterNav.innerHTML = UNITS.map((unit) => {
      const unitChapters = chapters.filter((c) => c.unitId === unit.id);
      if (!unitChapters.length) return "";
      const itemsHtml = unitChapters
        .map((c) => {
          const active = c.id === state.currentChapterId ? "active" : "";
          const doneDot = state.explored.has(c.id) ? `<span class="ch-done-dot" title="Explored"></span>` : "";
          const labelNum = c.id <= 65 ? c.id : c.id === 66 ? "P1" : "P2";
          return `
            <button class="ch-btn ${active}" data-id="${c.id}">
              <span class="ch-num">${labelNum}</span>
              <span class="ch-name">${escapeHtml(c.title)}</span>
              ${doneDot}
              <span class="ch-page">p.${escapeHtml(c.pages)}</span>
            </button>
          `;
        })
        .join("");

      return `
        <div class="unit-group">
          <div class="unit-group-title">
            <span class="unit-title-left" style="color:${unit.color}">${SVG[unit.id] || ""} ${escapeHtml(unit.name)}</span>
            <span>${unit.pages}</span>
          </div>
          ${itemsHtml}
        </div>
      `;
    }).join("");

    chapterNav.querySelectorAll(".ch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openChapter(Number(btn.dataset.id));
        closeMobileSidebar();
      });
    });
  }

  function openHome() {
    state.currentChapterId = null;
    applyUnitTheme("world");
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });

    const mosaicSamples = [
      { img: imageMap["1_0"] || "assets/crops/ch1_0.jpg", label: "Birds" },
      { img: imageMap["2_0"] || "assets/crops/ch2_0.jpg", label: "Plants" },
      { img: imageMap["12_0"] || "assets/crops/ch12_0.jpg", label: "Achievers" },
      { img: imageMap["23_3"] || imageMap["33_0"] || "assets/crops/ch33_0.jpg", label: "Natural Wonders" },
      { img: imageMap["44_0"] || "assets/crops/ch44_0.jpg", label: "Sports" },
      { img: imageMap["50_0"] || "assets/crops/ch50_0.jpg", label: "Culture" }
    ];

    const unitCardsHtml = UNITS.map((u) => {
      const count = chapters.filter((c) => c.unitId === u.id).length;
      const firstCh = chapters.find((c) => c.unitId === u.id);
      return `
        <div class="unit-card animate-in" data-first-id="${firstCh ? firstCh.id : 1}" style="border-top: 4px solid ${u.color}">
          <div class="unit-card-top">
            <div class="unit-icon-box" style="background:${u.bg};color:${u.color}">${SVG[u.id]}</div>
            <span class="unit-pages">${u.pages}</span>
          </div>
          <h3>${escapeHtml(u.name)}</h3>
          <p>${count} interactive ${count === 1 ? "chapter" : "chapters"} with visuals &amp; quizzes</p>
        </div>
      `;
    }).join("");

    mainContent.innerHTML = `
      <section class="hero-banner animate-in">
        <div>
          <div class="sticker-row">
            <span class="sticker-tag tilt-l">Class 7 GK</span>
            <span class="sticker-tag">Pages 5–80</span>
            <span class="sticker-tag tilt-r">539+ Visuals</span>
          </div>
          <h1>Teach &amp; Learn GK Visually, Chapter by Chapter</h1>
          <p>
            Every chapter from <strong>Timeline-7</strong> with crisp visuals, verified answers,
            easy 7th-standard explanations, flip cards, interactive quizzes, and Teacher Tips.
          </p>
          <div class="hero-cta-row">
            <button class="btn-primary" id="startCh1Btn">Start Chapter 1 (p. 5) →</button>
            <button class="btn-ghost" id="heroArcadeBtn">${SVG.sports} Play Quiz &amp; Fun</button>
          </div>
        </div>
        <div class="hero-mosaic">
          ${mosaicSamples
            .map(
              (m) => `
            <div class="hero-mosaic-tile" title="${m.label}">
              <img src="${m.img}" alt="${m.label}" />
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <h2 style="font-family:'Space Grotesk',sans-serif;font-size:1.25rem;font-weight:800;margin-bottom:14px;">Explore by Book Unit</h2>
      <section class="unit-grid">
        ${unitCardsHtml}
      </section>
    `;

    document.getElementById("startCh1Btn").addEventListener("click", () => openChapter(1));
    document.getElementById("heroArcadeBtn").addEventListener("click", openArcadeModal);
    mainContent.querySelectorAll(".unit-card").forEach((card) => {
      card.addEventListener("click", () => openChapter(Number(card.dataset.firstId)));
    });
  }

  function openChapter(id) {
    const ch = chapters.find((c) => c.id === id);
    if (!ch) return;
    state.currentChapterId = id;
    state.chapterTab = "learn";
    state.explored.add(id);
    saveExplored();
    applyUnitTheme(ch.unitId);
    renderSidebar();
    renderChapter(ch);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderChapter(ch) {
    const unit = UNITS.find((u) => u.id === ch.unitId) || UNITS[0];
    const chIdx = chapters.findIndex((c) => c.id === ch.id);
    const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
    const nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;
    const croppedCount = ch.items.filter((_, idx) => getItemImage(ch.id, idx)).length;

    const teacherBannerHtml = state.teacherMode
      ? `
        <div class="teacher-banner animate-in">
          <div class="teacher-banner-icon">${SVG.teacher}</div>
          <div>
            <h4>Teacher Mode — How to Explain in Class</h4>
            <p>${escapeHtml(ch.teacherScript || "Ask students to look at the picture and clue first, guess together, then reveal the explanation!")}</p>
          </div>
        </div>
      `
      : "";

    const helpBoxHtml =
      ch.helpBox && ch.helpBox.length
        ? `
        <div class="help-box">
          <div class="help-box-title">${SVG.help} Book Help Box (Click any word to mark it used)</div>
          <div class="help-pills">
            ${ch.helpBox.map((w) => `<span class="help-pill">${escapeHtml(w)}</span>`).join("")}
          </div>
        </div>
      `
        : "";

    const infoCornerHtml = ch.infoCorner
      ? `
        <div class="info-corner">
          <div class="info-corner-icon">${SVG.bulb}</div>
          <div>
            <div class="info-corner-title">Info Corner (Fun Fact)</div>
            <p>${escapeHtml(ch.infoCorner)}</p>
          </div>
        </div>
      `
      : "";

    const revealAllToggleHtml =
      state.chapterTab === "learn"
        ? `
        <button id="revealAllBtn" class="book-page-btn">
          ${SVG.eye} ${state.revealAll ? "Hide All Answers" : "Show All Answers"}
        </button>
      `
        : "";

    mainContent.innerHTML = `
      <section class="chapter-hero animate-in">
        <div>
          <div class="chapter-badges">
            <span class="badge badge-unit">${SVG[unit.id]} ${escapeHtml(ch.unit)}</span>
            <span class="badge badge-page">${SVG.book} Page${ch.pages.includes("-") ? "s" : ""} ${escapeHtml(ch.pages)}</span>
            ${croppedCount ? `<span class="badge badge-photos">${SVG.zoom} ${croppedCount} Visuals</span>` : ""}
          </div>
          <h1>${ch.id <= 65 ? `Chapter ${ch.id}: ` : ""}${escapeHtml(ch.title)}</h1>
          <p class="chapter-intro">${escapeHtml(ch.intro)}</p>
          <button id="openBookPageBtn" class="book-page-btn">${SVG.zoom} View Book Page (p. ${escapeHtml(ch.pages)})</button>
        </div>
        <div class="chapter-page-thumb" id="thumbPageBtn" title="Click to view full book page">
          <img src="${ch.pageImages[0]}" alt="Page ${escapeHtml(ch.pages)}" />
          <span>Page ${escapeHtml(ch.pages)}</span>
        </div>
      </section>

      <div class="chapter-tabs">
        <div class="tab-group">
          <button class="tab-btn ${state.chapterTab === "learn" ? "active" : ""}" data-tab="learn">${SVG.book} Learn &amp; Visuals</button>
          <button class="tab-btn ${state.chapterTab === "flip" ? "active" : ""}" data-tab="flip">${SVG.layers} Flip Cards</button>
          <button class="tab-btn ${state.chapterTab === "quiz" ? "active" : ""}" data-tab="quiz">${SVG.target} Interactive Test</button>
        </div>
        ${revealAllToggleHtml}
      </div>

      ${teacherBannerHtml}
      ${state.chapterTab === "learn" ? helpBoxHtml : ""}

      <div id="chapterWorkspace"></div>

      ${infoCornerHtml}

      <div class="chapter-footer-nav">
        <button class="nav-step-btn" id="prevChBtn" ${prevCh ? "" : "disabled"}>
          ← ${prevCh ? `Ch ${prevCh.id}: ${escapeHtml(prevCh.title)}` : "Start"}
        </button>
        <button class="nav-step-btn" id="nextChBtn" ${nextCh ? "" : "disabled"}>
          ${nextCh ? (nextCh.id <= 65 ? `Ch ${nextCh.id}: ` : "") + escapeHtml(nextCh.title) : "End"} →
        </button>
      </div>
    `;

    const openPageFn = () =>
      openPageModal(
        `${ch.id <= 65 ? "Chapter " + ch.id + " — " : ""}${ch.title}`,
        `Book Page${ch.pages.includes("-") ? "s" : ""} ${ch.pages}`,
        ch.pageImages
      );
    document.getElementById("openBookPageBtn").addEventListener("click", openPageFn);
    document.getElementById("thumbPageBtn").addEventListener("click", openPageFn);

    mainContent.querySelectorAll(".help-pill").forEach((pill) => {
      pill.addEventListener("click", () => pill.classList.toggle("used"));
    });

    mainContent.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.chapterTab = btn.dataset.tab;
        renderChapter(ch);
      });
    });

    const revBtn = document.getElementById("revealAllBtn");
    if (revBtn) {
      revBtn.addEventListener("click", () => {
        state.revealAll = !state.revealAll;
        renderChapter(ch);
      });
    }

    if (prevCh) document.getElementById("prevChBtn").addEventListener("click", () => openChapter(prevCh.id));
    if (nextCh) document.getElementById("nextChBtn").addEventListener("click", () => openChapter(nextCh.id));

    const workspace = document.getElementById("chapterWorkspace");
    if (state.chapterTab === "learn") {
      renderLearnCards(ch, workspace);
    } else if (state.chapterTab === "flip") {
      renderFlipCards(ch, workspace);
    } else {
      renderChapterQuiz(ch, workspace);
    }
  }

  function renderLearnCards(ch, container) {
    const isWideVisual = ch.type === "visual-mcq";
    const unitSvg = SVG[ch.unitId] || SVG.book;
    const html = ch.items
      .map((item, idx) => {
        const hasMcq = Array.isArray(item.options) && item.options.length > 0;
        const showAns = state.revealAll || ch.type === "facts";
        const itemSvg = getItemSvg(ch.id, idx);
        const itemImg = getItemImage(ch.id, idx);
        const bookCrop = cropMap[`${ch.id}_${idx}`] || ch.pageImages[0];

        const mediaHtml = itemSvg
          ? `
            <div class="q-media contain-mode" data-svg="1" data-ch="${ch.id}" data-idx="${idx}" data-book="${bookCrop}" data-title="${escapeHtml(ch.title)} — Item #${idx + 1}">
              ${itemSvg}
              <span class="q-zoom-hint">${SVG.zoom}</span>
            </div>
          `
          : itemImg
          ? `
            <div class="q-media ${isWideVisual ? "contain-mode" : ""}" data-img="${itemImg}" data-book="${bookCrop}" data-title="${escapeHtml(ch.title)} — Item #${idx + 1}">
              <img src="${itemImg}" alt="${escapeHtml(item.a)}" loading="lazy" />
              <span class="q-zoom-hint">${SVG.zoom}</span>
            </div>
          `
          : "";

        const mcqHtml = hasMcq
          ? `
            <div class="mcq-options" data-correct="${item.correctIndex}">
              ${item.options
                .map(
                  (opt, oIdx) => `
                  <button class="mcq-opt" data-idx="${oIdx}">
                    ${String.fromCharCode(97 + oIdx)}) ${escapeHtml(opt)}
                  </button>
                `
                )
                .join("")}
            </div>
          `
          : "";

        const teacherExtras =
          state.teacherMode && (item.teacherTip || item.bookCheck)
            ? `
            ${item.teacherTip ? `<div class="teacher-tip-box"><strong>Teacher Tip:</strong> ${escapeHtml(item.teacherTip)}</div>` : ""}
            ${item.bookCheck ? `<div class="book-check-badge">Book Check: ${escapeHtml(item.bookCheck)}</div>` : ""}
          `
            : "";

        return `
          <article class="q-card animate-in">
            <div class="q-card-head">
              <div class="q-icon-wrap">
                <div class="q-icon">${unitSvg}</div>
                <span class="q-num">Item #${idx + 1}</span>
              </div>
              <span class="q-page-tag">p. ${item.page || ch.pages}</span>
            </div>
            ${mediaHtml}
            <div class="q-text">${escapeHtml(item.q)}</div>
            ${mcqHtml}
            ${
              !showAns
                ? `<button class="reveal-btn" data-card-idx="${idx}">${SVG.eye} Reveal Answer &amp; Explanation</button>`
                : ""
            }
            <div class="answer-box ${showAns ? "" : "hidden"}" id="ans-${idx}">
              <div class="answer-label"><span class="ans-tag">Answer</span> <span>${escapeHtml(item.a)}</span></div>
              <div class="explain-text"><span class="exp-tag">Explanation</span>${escapeHtml(item.explain)}</div>
              ${teacherExtras}
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `<div class="cards-grid ${isWideVisual ? "wide-visual" : ""}">${html}</div>`;

    container.querySelectorAll(".q-media").forEach((m) => {
      m.addEventListener("click", () => {
        const bookSrc = m.dataset.book;
        if (m.dataset.svg === "1") {
          const svgMarkup = getItemSvg(Number(m.dataset.ch), Number(m.dataset.idx));
          openPageModal(m.dataset.title, `Book Page ${ch.pages}`, [], bookSrc, svgMarkup);
        } else {
          openPageModal(m.dataset.title, `From Book Page ${ch.pages}`, [m.dataset.img], bookSrc);
        }
      });
    });

    container.querySelectorAll(".reveal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.cardIdx;
        document.getElementById(`ans-${idx}`).classList.remove("hidden");
        btn.classList.add("hidden");
      });
    });

    container.querySelectorAll(".mcq-options").forEach((group, cardIdx) => {
      const correctIdx = Number(group.dataset.correct);
      group.querySelectorAll(".mcq-opt").forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          const chosen = Number(optBtn.dataset.idx);
          group.querySelectorAll(".mcq-opt").forEach((b, i) => {
            b.classList.remove("correct", "wrong");
            if (i === correctIdx) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });
          const ansBox = document.getElementById(`ans-${cardIdx}`);
          if (ansBox) ansBox.classList.remove("hidden");
          const revBtn = group.parentElement.querySelector(".reveal-btn");
          if (revBtn) revBtn.classList.add("hidden");
        });
      });
    });
  }

  function renderFlipCards(ch, container) {
    let idx = 0;
    let flipped = false;
    const unitSvg = SVG[ch.unitId] || SVG.book;

    function draw() {
      const item = ch.items[idx];
      const svg = getItemSvg(ch.id, idx);
      const img = getItemImage(ch.id, idx);
      container.innerHTML = `
        <div class="flip-stage animate-in">
          <div style="font-size:0.84rem;font-weight:800;color:var(--ink-muted);margin-bottom:10px;">
            Card ${idx + 1} of ${ch.items.length} • Click card to flip
          </div>
          <div class="flip-card ${flipped ? "flipped" : ""}" id="activeFlipCard">
            <div class="flip-card-inner">
              <div class="flip-face">
                ${svg ? `<div style="width:100%;max-height:170px;">${svg}</div>` : img ? `<img class="flip-img" src="${img}" alt="Visual clue" />` : `<div class="unit-icon-box" style="background:var(--accent-bg);color:var(--accent);">${unitSvg}</div>`}
                <div style="font-size:1.05rem;font-weight:800;">${escapeHtml(item.q)}</div>
                <span style="font-size:0.76rem;color:var(--ink-muted);">Tap to see answer →</span>
              </div>
              <div class="flip-face flip-back">
                <div class="answer-label" style="font-size:1.2rem;justify-content:center;"><span class="ans-tag">Answer</span> <span>${escapeHtml(item.a)}</span></div>
                <p style="font-size:0.9rem;color:#1e293b;max-width:440px;"><span class="exp-tag">Explanation</span>${escapeHtml(item.explain)}</p>
                <span style="font-size:0.75rem;color:var(--ink-muted);">Page ${item.page || ch.pages}</span>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:12px;">
            <button class="nav-step-btn" id="flipPrev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
            <button class="nav-step-btn" id="flipNext" ${idx === ch.items.length - 1 ? "disabled" : ""}>Next →</button>
          </div>
        </div>
      `;

      document.getElementById("activeFlipCard").addEventListener("click", () => {
        flipped = !flipped;
        document.getElementById("activeFlipCard").classList.toggle("flipped", flipped);
      });
      document.getElementById("flipPrev").addEventListener("click", () => {
        if (idx > 0) { idx--; flipped = false; draw(); }
      });
      document.getElementById("flipNext").addEventListener("click", () => {
        if (idx < ch.items.length - 1) { idx++; flipped = false; draw(); }
      });
    }

    draw();
  }

  function buildQuizQuestionsFromChapters(sourceChapters, maxCount = 10) {
    const pool = [];
    sourceChapters.forEach((ch) => {
      ch.items.forEach((item, idx) => {
        const svg = getItemSvg(ch.id, idx);
        const img = getItemImage(ch.id, idx);
        if (Array.isArray(item.options) && item.options.length >= 2) {
          pool.push({
            chTitle: ch.title,
            page: item.page || ch.pages,
            q: item.q,
            svg,
            img,
            options: item.options,
            correctIndex: item.correctIndex,
            explain: item.explain
          });
        } else {
          const distractors = [];
          const sameCh = ch.items.filter((x) => x.a !== item.a).map((x) => x.a);
          while (sameCh.length && distractors.length < 3) {
            const pick = sameCh.splice(Math.floor(Math.random() * sameCh.length), 1)[0];
            if (!distractors.includes(pick)) distractors.push(pick);
          }
          if (distractors.length < 3) {
            const fallbackPool = ["Nilgiri Hills", "Mars", "Rabindranath Tagore", "Oxygen", "Cricket", "1947", "Bamboo", "Kerala"];
            for (const f of fallbackPool) {
              if (distractors.length < 3 && f !== item.a && !distractors.includes(f)) distractors.push(f);
            }
          }
          const options = [item.a, ...distractors].sort(() => Math.random() - 0.5);
          pool.push({
            chTitle: ch.title,
            page: item.page || ch.pages,
            q: item.q,
            svg,
            img,
            options,
            correctIndex: options.indexOf(item.a),
            explain: item.explain
          });
        }
      });
    });
    return pool.sort(() => Math.random() - 0.5).slice(0, maxCount);
  }

  function renderChapterQuiz(ch, container) {
    const questions = buildQuizQuestionsFromChapters([ch], Math.min(ch.items.length, 10));
    runInteractiveQuiz(questions, container, () => renderChapterQuiz(ch, container));
  }

  function runInteractiveQuiz(questions, container, onRestart) {
    let qIndex = 0;
    let score = 0;
    let streak = 0;

    function drawQuestion() {
      if (qIndex >= questions.length) {
        const pct = Math.round((score / questions.length) * 100);
        const msg =
          pct >= 80 ? "Superstar! Amazing job!" : pct >= 50 ? "Great effort! Keep going!" : "Nice try! Review the cards and play again!";
        container.innerHTML = `
          <div class="quiz-box animate-in" style="text-align:center;">
            <div class="unit-icon-box" style="margin:0 auto 12px;width:56px;height:56px;background:var(--accent-bg);color:var(--accent);">${SVG.sports}</div>
            <h2 style="font-size:1.5rem;font-weight:900;margin-bottom:6px;">Quiz Complete</h2>
            <p style="font-size:1.05rem;font-weight:700;color:var(--accent);margin-bottom:8px;">Score: ${score} / ${questions.length} (${pct}%)</p>
            <p style="color:var(--ink-muted);margin-bottom:18px;">${msg}</p>
            <button class="btn-primary" id="retryQuizBtn">Play Again</button>
          </div>
        `;
        document.getElementById("retryQuizBtn").addEventListener("click", onRestart);
        return;
      }

      const cur = questions[qIndex];
      const progress = Math.round((qIndex / questions.length) * 100);
      container.innerHTML = `
        <div class="quiz-box animate-in">
          <div class="quiz-meta">
            <span>Question ${qIndex + 1} of ${questions.length} • ${escapeHtml(cur.chTitle)} (p. ${escapeHtml(cur.page)})</span>
            <span>Score: ${score} • Streak: ${streak}</span>
          </div>
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
          ${cur.svg ? `<div class="quiz-media">${cur.svg}</div>` : cur.img ? `<div class="quiz-media"><img src="${cur.img}" alt="Question visual" /></div>` : ""}
          <div class="quiz-question">${escapeHtml(cur.q)}</div>
          <div class="quiz-choices">
            ${cur.options
              .map(
                (opt, i) => `
              <button class="quiz-choice" data-i="${i}">${String.fromCharCode(97 + i)}) ${escapeHtml(opt)}</button>
            `
              )
              .join("")}
          </div>
          <div id="quizFeedback" class="answer-box hidden"></div>
          <button id="quizNextBtn" class="btn-primary hidden" style="margin-top:12px;">
            ${qIndex === questions.length - 1 ? "See Final Score →" : "Next Question →"}
          </button>
        </div>
      `;

      const choices = container.querySelectorAll(".quiz-choice");
      const fb = document.getElementById("quizFeedback");
      const nextBtn = document.getElementById("quizNextBtn");

      choices.forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.i);
          choices.forEach((c, idx) => {
            c.disabled = true;
            if (idx === cur.correctIndex) c.classList.add("correct");
            else if (idx === picked) c.classList.add("wrong");
          });

          if (picked === cur.correctIndex) {
            score++;
            streak++;
            fb.innerHTML = `<div class="answer-label"><span class="ans-tag">Answer</span> <span>Correct! (${escapeHtml(cur.options[cur.correctIndex])})</span></div><div class="explain-text"><span class="exp-tag">Explanation</span>${escapeHtml(cur.explain)}</div>`;
          } else {
            streak = 0;
            fb.innerHTML = `<div class="answer-label" style="color:#b91c1c;"><span class="ans-tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;">Answer</span> <span>${escapeHtml(cur.options[cur.correctIndex])}</span></div><div class="explain-text"><span class="exp-tag">Explanation</span>${escapeHtml(cur.explain)}</div>`;
          }
          fb.classList.remove("hidden");
          nextBtn.classList.remove("hidden");
        });
      });

      nextBtn.addEventListener("click", () => {
        qIndex++;
        drawQuestion();
      });
    }

    drawQuestion();
  }

  function applyModalZoom() {
    modalBody.querySelectorAll("img").forEach((im) => {
      im.style.transform = `scale(${state.modalZoom})`;
      im.style.transformOrigin = "top center";
    });
  }

  function clearFlipTimer() {
    if (flipTimerId) {
      clearInterval(flipTimerId);
      flipTimerId = null;
    }
    flipBookImgBtn.classList.remove("counting");
    flipBookImgBtn.disabled = false;
    flipBookImgBtn.querySelector("span").textContent = "Flip to Book Image (5s)";
  }

  function renderModalContent(imagePaths, svgMarkup) {
    if (svgMarkup) {
      modalBody.innerHTML = `<div class="modal-svg-wrap">${svgMarkup}</div>`;
    } else {
      modalBody.innerHTML = imagePaths
        .map((src) => `<img src="${src}" alt="${escapeHtml(modalTitle.textContent)}" />`)
        .join("");
    }
  }

  function openPageModal(title, subtitle, imagePaths, bookImagePath = null, svgMarkup = null) {
    clearFlipTimer();
    state.modalZoom = 1;
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    renderModalContent(imagePaths, svgMarkup);

    const canFlip = bookImagePath && (svgMarkup || (imagePaths[0] && imagePaths[0] !== bookImagePath));
    if (canFlip) {
      flipBookImgBtn.classList.remove("hidden");
      flipBookImgBtn.onclick = () => {
        clearFlipTimer();
        let secs = 5;
        flipBookImgBtn.disabled = true;
        flipBookImgBtn.classList.add("counting");
        flipBookImgBtn.querySelector("span").textContent = `Book Image (${secs}s)`;
        modalSubtitle.textContent = "Showing original book image — reverting in 5s";
        renderModalContent([bookImagePath], null);

        flipTimerId = setInterval(() => {
          secs--;
          if (secs <= 0) {
            clearFlipTimer();
            modalSubtitle.textContent = subtitle;
            renderModalContent(imagePaths, svgMarkup);
          } else {
            flipBookImgBtn.querySelector("span").textContent = `Book Image (${secs}s)`;
            modalSubtitle.textContent = `Showing original book image — reverting in ${secs}s`;
          }
        }, 1000);
      };
    } else {
      flipBookImgBtn.classList.add("hidden");
      flipBookImgBtn.onclick = null;
    }

    pageModal.classList.remove("hidden");
  }

  function closePageModal() {
    clearFlipTimer();
    pageModal.classList.add("hidden");
  }

  zoomInBtn.addEventListener("click", () => {
    state.modalZoom = Math.min(2.2, +(state.modalZoom + 0.25).toFixed(2));
    applyModalZoom();
  });

  zoomResetBtn.addEventListener("click", () => {
    state.modalZoom = 1;
    applyModalZoom();
  });

  zoomOutBtn.addEventListener("click", () => {
    state.modalZoom = Math.max(0.6, +(state.modalZoom - 0.25).toFixed(2));
    applyModalZoom();
  });

  modalCloseBtn.addEventListener("click", closePageModal);
  modalCloseBackdrop.addEventListener("click", closePageModal);

  function openArcadeModal() {
    arcadeModal.classList.remove("hidden");
    renderArcadeMenu();
  }

  function renderArcadeMenu() {
    const unitButtons = UNITS.map((u) => {
      return `
        <button class="unit-card arcade-pick" data-unit="${u.id}" style="text-align:left;border-top:4px solid ${u.color}">
          <div class="unit-icon-box" style="background:${u.bg};color:${u.color}">${SVG[u.id]}</div>
          <h4 style="font-size:0.95rem;font-weight:800;">${escapeHtml(u.name)}</h4>
          <span style="font-size:0.75rem;color:var(--ink-muted);">10-Question Challenge</span>
        </button>
      `;
    }).join("");

    arcadeBody.innerHTML = `
      <div style="margin-bottom:16px;">
        <button id="playAllMixBtn" class="btn-primary" style="width:100%;padding:14px;font-size:1rem;">
          ${SVG.challenges} Play Mega Mix (12 Random Questions from All 65 Chapters)
        </button>
      </div>
      <div class="unit-grid" style="grid-template-columns:repeat(auto-fill, minmax(190px, 1fr));">
        ${unitButtons}
      </div>
    `;

    document.getElementById("playAllMixBtn").addEventListener("click", () => {
      const qs = buildQuizQuestionsFromChapters(chapters, 12);
      runInteractiveQuiz(qs, arcadeBody, renderArcadeMenu);
    });

    arcadeBody.querySelectorAll(".arcade-pick").forEach((btn) => {
      btn.addEventListener("click", () => {
        const unitChapters = chapters.filter((c) => c.unitId === btn.dataset.unit);
        const qs = buildQuizQuestionsFromChapters(unitChapters, 10);
        runInteractiveQuiz(qs, arcadeBody, renderArcadeMenu);
      });
    });
  }

  arcadeBtn.addEventListener("click", openArcadeModal);
  arcadeCloseBtn.addEventListener("click", () => arcadeModal.classList.add("hidden"));
  arcadeCloseBackdrop.addEventListener("click", () => arcadeModal.classList.add("hidden"));

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add("hidden");
      return;
    }
    const matches = [];
    chapters.forEach((ch) => {
      const titleHit = ch.title.toLowerCase().includes(q) || `chapter ${ch.id}`.includes(q) || ch.pages.includes(q);
      if (titleHit) {
        matches.push({ id: ch.id, title: ch.title, meta: `${ch.unit} • p. ${ch.pages}` });
      } else {
        const itemHit = ch.items.find((it) => it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q));
        if (itemHit) {
          matches.push({ id: ch.id, title: `${ch.title}: ${itemHit.a}`, meta: `Match on p. ${itemHit.page || ch.pages}` });
        }
      }
    });

    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-item"><span class="search-item-meta">No matching chapters or page numbers found.</span></div>`;
    } else {
      searchResults.innerHTML = matches
        .slice(0, 12)
        .map(
          (m) => `
          <div class="search-item" data-id="${m.id}">
            <span class="search-item-title">${escapeHtml(m.title)}</span>
            <span class="search-item-meta">${escapeHtml(m.meta)}</span>
          </div>
        `
        )
        .join("");
      searchResults.querySelectorAll(".search-item[data-id]").forEach((el) => {
        el.addEventListener("click", () => {
          openChapter(Number(el.dataset.id));
          searchResults.classList.add("hidden");
          searchInput.value = "";
        });
      });
    }
    searchResults.classList.remove("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".topbar-search")) {
      searchResults.classList.add("hidden");
    }
  });

  teacherToggle.addEventListener("change", () => {
    state.teacherMode = teacherToggle.checked;
    if (state.currentChapterId !== null) {
      const ch = chapters.find((c) => c.id === state.currentChapterId);
      if (ch) renderChapter(ch);
    }
  });

  viewContentsBtn.addEventListener("click", () => {
    openPageModal("Book Contents", "Timeline-7 • Chapters 1–65 & Practice Challenges (Pages 5–80)", ["assets/pages/contents.jpg"]);
    closeMobileSidebar();
  });

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.add("hidden");
  }

  function getDeviceType() {
    if (window.innerWidth <= 640) return "mobile";
    if (window.innerWidth <= 1024) return "tablet";
    return "desktop";
  }

  function isDrawerViewport() {
    return window.innerWidth <= 1024;
  }

  function syncDeviceAttribute() {
    document.documentElement.dataset.device = getDeviceType();
  }

  function syncMenuBtnState() {
    const isShown = isDrawerViewport()
      ? sidebar.classList.contains("open")
      : !sidebar.classList.contains("collapsed");
    menuToggle.classList.toggle("active", isShown);
  }

  menuToggle.addEventListener("click", () => {
    if (isDrawerViewport()) {
      sidebar.classList.toggle("open");
      sidebarBackdrop.classList.toggle("hidden");
    } else {
      sidebar.classList.toggle("collapsed");
      localStorage.setItem("gk_sidebar_collapsed", sidebar.classList.contains("collapsed") ? "1" : "0");
    }
    syncMenuBtnState();
  });

  sidebarBackdrop.addEventListener("click", () => {
    closeMobileSidebar();
    syncMenuBtnState();
  });

  window.addEventListener("resize", () => {
    syncDeviceAttribute();
    if (!isDrawerViewport()) closeMobileSidebar();
    syncMenuBtnState();
  });

  syncDeviceAttribute();
  if (!isDrawerViewport() && localStorage.getItem("gk_sidebar_collapsed") === "1") {
    sidebar.classList.add("collapsed");
  }
  syncMenuBtnState();

  homeBtn.addEventListener("click", openHome);

  // Mobile 3-dot Menu
  const mobileDotsBtn = document.getElementById("mobileDotsBtn");
  const mobileDotsMenu = document.getElementById("mobileDotsMenu");
  const mobChaptersBtn = document.getElementById("mobChaptersBtn");
  const mobArcadeBtn = document.getElementById("mobArcadeBtn");
  const mobTeacherBtn = document.getElementById("mobTeacherBtn");
  const mobTeacherLabel = document.getElementById("mobTeacherLabel");
  const mobContentsBtn = document.getElementById("mobContentsBtn");

  function closeDotsMenu() {
    mobileDotsMenu.classList.add("hidden");
  }

  mobileDotsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    mobileDotsMenu.classList.toggle("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mobile-dots-wrap")) closeDotsMenu();
  });

  mobChaptersBtn.addEventListener("click", () => {
    closeDotsMenu();
    sidebar.classList.add("open");
    sidebarBackdrop.classList.remove("hidden");
  });

  mobArcadeBtn.addEventListener("click", () => {
    closeDotsMenu();
    openArcadeModal();
  });

  mobTeacherBtn.addEventListener("click", () => {
    teacherToggle.checked = !teacherToggle.checked;
    teacherToggle.dispatchEvent(new Event("change"));
    mobTeacherLabel.textContent = teacherToggle.checked ? "Switch to Student View" : "Switch to Teacher Mode";
    closeDotsMenu();
  });

  mobContentsBtn.addEventListener("click", () => {
    closeDotsMenu();
    openPageModal("Book Contents", "Timeline-7 • Chapters 1–65 & Practice Challenges (Pages 5–80)", ["assets/pages/contents.jpg"]);
  });

  saveExplored();
  openHome();
})();
