/* =========================================================
   REAR STUDIO: script.js
   One file for every page. It checks which page it is on
   and only runs the code for that page.
   ========================================================= */

(function () {

  /* -------------------------------------------------------
     1. SHARED SIZE LIST (Maraming sizes + 3D sticker badges)
     ------------------------------------------------------- */
  const PRESETS = [
    { id: "poster",        name: "Poster",              short: "POS",   cat: "Print",         width: 1200, height: 1600, grad: "linear-gradient(135deg, #10b981, #0284c7)" },
    { id: "slide",         name: "Presentation Slide",  short: "16:9",  cat: "Presentations", width: 1280, height: 720,  grad: "linear-gradient(135deg, #f59e0b, #ea580c)" },
    { id: "square",        name: "Square Post",         short: "1:1",   cat: "Social media",  width: 1080, height: 1080, grad: "linear-gradient(135deg, #ec4899, #8b5cf6)" },
    { id: "story",         name: "Story / Reel",        short: "9:16",  cat: "Social media",  width: 1080, height: 1920, grad: "linear-gradient(135deg, #a855f7, #ec4899)" },
    { id: "certificate",   name: "Certificate",         short: "CERT",  cat: "Print",         width: 1123, height: 794,  grad: "linear-gradient(135deg, #2563eb, #06b6d4)" },
    { id: "ig-portrait",   name: "Instagram Post (4:5)",short: "4:5",   cat: "Social media",  width: 1080, height: 1350, grad: "linear-gradient(135deg, #f97316, #ec4899)" },
    { id: "fb-post",       name: "Facebook Post",       short: "FB",    cat: "Social media",  width: 1200, height: 630,  grad: "linear-gradient(135deg, #1d4ed8, #38bdf8)" },
    { id: "fb-cover",      name: "Facebook Cover",      short: "COV",   cat: "Social media",  width: 1640, height: 924,  grad: "linear-gradient(135deg, #0ea5e9, #6366f1)" },
    { id: "yt-thumb",      name: "YouTube Thumbnail",   short: "YT",    cat: "Videos",        width: 1280, height: 720,  grad: "linear-gradient(135deg, #ef4444, #f97316)" },
    { id: "video-1080p",   name: "Landscape Video",     short: "1080p", cat: "Videos",        width: 1920, height: 1080, grad: "linear-gradient(135deg, #e879f9, #9333ea)" },
    { id: "doc-a4",        name: "Document (A4)",       short: "A4",    cat: "Docs",          width: 794,  height: 1123, grad: "linear-gradient(135deg, #4f46e5, #06b6d4)" },
    { id: "doc-letter",    name: "Document (Letter)",   short: "LTR",   cat: "Docs",          width: 816,  height: 1056, grad: "linear-gradient(135deg, #2563eb, #38bdf8)" },
    { id: "flyer-a4",      name: "Flyer (A4)",          short: "FLY",   cat: "Print",         width: 794,  height: 1123, grad: "linear-gradient(135deg, #8b5cf6, #d946ef)" },
    { id: "poster-a3",     name: "Poster (A3)",         short: "A3",    cat: "Print",         width: 1123, height: 1587, grad: "linear-gradient(135deg, #0d9488, #2563eb)" },
    { id: "business-card", name: "Business Card",       short: "CARD",  cat: "Print",         width: 1050, height: 600,  grad: "linear-gradient(135deg, #6366f1, #a855f7)" },
    { id: "logo",          name: "Logo Square",         short: "CO",    cat: "Websites",      width: 1000, height: 1000, grad: "linear-gradient(135deg, #0284c7, #2563eb)" },
    { id: "web-desktop",   name: "Website Desktop",     short: "WEB",   cat: "Websites",      width: 1440, height: 900,  grad: "linear-gradient(135deg, #3b82f6, #1d4ed8)" },
    { id: "web-banner",    name: "Hero Banner",         short: "BAN",   cat: "Websites",      width: 1920, height: 600,  grad: "linear-gradient(135deg, #7c3aed, #2563eb)" }
  ];

  const SIZE_CATEGORIES = [
    "For you",
    "Social media",
    "Presentations",
    "Print",
    "Docs",
    "Videos",
    "Websites"
  ];

  const DEFAULT_PRESET_ID = "square";

  function findPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; });
  }

  /* ---------- Ready-made templates ---------- */
  const TEMPLATES = [
    { id: "science-fair", name: "Science Fair", size: "poster", hot: 1,
      bg: ["#0b2a5b", "#2f7bff"], pat: { color: "rgba(255,255,255,.18)" },
      els: [
        { k: "c", x: .78, y: .2, r: .22, f: "#ffc83d", o: .9 },
        { k: "s", x: .78, y: .2, r: .12, f: "#fff" },
        { k: "c", x: .2, y: .78, r: .14, f: "#fff", o: .15 },
        { k: "r", x: .1, y: .45, w: .8, h: .01, f: "#fff" },
        { k: "t", x: .1, y: .58, s: .11, f: "#fff", v: "SCIENCE" },
        { k: "t", x: .1, y: .68, s: .11, f: "#ffc83d", v: "FAIR" },
        { k: "t", x: .1, y: .82, s: .04, f: "#dbe8ff", v: "Friday at the school gym", b: 0 }
      ] },
    { id: "book-report", name: "Book Report", size: "slide", hot: 1,
      bg: "#f3f7ff",
      els: [
        { k: "r", x: 0, y: 0, w: .38, h: 1, f: "#1d5fd6" },
        { k: "c", x: .19, y: .5, r: .3, f: "#fff", o: .2 },
        { k: "s", x: .19, y: .5, r: .16, f: "#ffc83d" },
        { k: "t", x: .44, y: .42, s: .07, f: "#0b2a5b", v: "Book Report" },
        { k: "r", x: .44, y: .5, w: .2, h: .012, f: "#1d5fd6" },
        { k: "t", x: .44, y: .62, s: .03, f: "#4f5f7d", v: "Your name, class and date", b: 0 }
      ] },
    { id: "daily-quote", name: "Daily Quote", size: "square", hot: 1,
      bg: "#ffc83d",
      els: [
        { k: "c", x: .85, y: .15, r: .28, f: "#1d5fd6" },
        { k: "c", x: .1, y: .95, r: .2, f: "#fff", o: .5 },
        { k: "t", x: .1, y: .5, s: .1, f: "#0b2a5b", v: "Dream big," },
        { k: "t", x: .1, y: .64, s: .1, f: "#0b2a5b", v: "start small." },
        { k: "t", x: .1, y: .88, s: .04, f: "#0b2a5b", v: "@yourclub", b: 0 }
      ] },
    { id: "event-story", name: "School Fiesta", size: "story", hot: 1,
      bg: ["#00b894", "#0b7a75"],
      els: [
        { k: "c", x: .5, y: .3, r: .34, f: "#fff", o: .15 },
        { k: "c", x: .5, y: .3, r: .2, f: "#ffc83d" },
        { k: "t", x: .5, y: .62, s: .12, f: "#fff", v: "SCHOOL", a: "m" },
        { k: "t", x: .5, y: .72, s: .12, f: "#fff", v: "FIESTA", a: "m" },
        { k: "r", x: .2, y: .8, w: .6, h: .005, f: "#fff" },
        { k: "t", x: .5, y: .87, s: .05, f: "#fff", v: "Dec 12 at 3 PM", a: "m", b: 0 }
      ] },
    { id: "reading-week", name: "Reading Week", size: "poster",
      bg: ["#ffd9e8", "#fff1c9"],
      els: [
        { k: "r", x: 0, y: .6, w: 1, h: .4, f: "#1d5fd6" },
        { k: "c", x: .5, y: .3, r: .22, f: "#ff7aa8" },
        { k: "s", x: .5, y: .3, r: .1, f: "#fff" },
        { k: "t", x: .5, y: .72, s: .13, f: "#fff", v: "READING", a: "m" },
        { k: "t", x: .5, y: .83, s: .13, f: "#ffc83d", v: "WEEK", a: "m" },
        { k: "t", x: .5, y: .93, s: .05, f: "#fff", v: "Read. Share. Grow.", a: "m", b: 0 }
      ] },
    { id: "project-pitch", name: "Project Pitch", size: "slide",
      bg: ["#0b2a5b", "#1d5fd6"], pat: { color: "rgba(255,255,255,.1)", type: "grid" },
      els: [
        { k: "c", x: .88, y: .78, r: .28, f: "#2f7bff", o: .6 },
        { k: "c", x: .95, y: .2, r: .12, f: "#ffc83d", o: .9 },
        { k: "r", x: .08, y: .2, w: .012, h: .45, f: "#ffc83d" },
        { k: "t", x: .12, y: .42, s: .075, f: "#fff", v: "Project Pitch" },
        { k: "t", x: .12, y: .56, s: .032, f: "#dbe8ff", v: "Your big idea in one sentence", b: 0 }
      ] },
    { id: "club-recruitment", name: "Club Recruitment", size: "square",
      bg: ["#7b5cff", "#2f7bff"], pat: { color: "rgba(255,255,255,.2)" },
      els: [
        { k: "s", x: .5, y: .28, r: .2, f: "#ffc83d" },
        { k: "t", x: .5, y: .64, s: .1, f: "#fff", v: "JOIN US!", a: "m" },
        { k: "t", x: .5, y: .76, s: .045, f: "#fff", v: "Robotics Club, Room 12", a: "m", b: 0 },
        { k: "r", x: .3, y: .84, w: .4, h: .08, rx: .02, f: "#fff" },
        { k: "t", x: .5, y: .895, s: .04, f: "#1d5fd6", v: "Sign up today", a: "m" }
      ] },
    { id: "certificate", name: "Certificate", size: "certificate",
      bg: "#fffdf5",
      els: [
        { k: "r", x: .03, y: .05, w: .94, h: .9, f: "#1d5fd6" },
        { k: "r", x: .037, y: .065, w: .926, h: .87, f: "#fffdf5" },
        { k: "t", x: .5, y: .32, s: .07, f: "#0b2a5b", v: "CERTIFICATE", a: "m" },
        { k: "t", x: .5, y: .44, s: .03, f: "#4f5f7d", v: "of Achievement", a: "m", b: 0 },
        { k: "t", x: .5, y: .62, s: .06, f: "#1d5fd6", v: "Your Name", a: "m" },
        { k: "r", x: .35, y: .66, w: .3, h: .004, f: "#0b2a5b" },
        { k: "s", x: .5, y: .82, r: .07, f: "#ffc83d" }
      ] }
  ];

  function templateSVG(t) {
    const p = findPreset(t.size), W = p.width, H = p.height, m = Math.min(W, H);
    const gid = "bg-" + t.id;
    let defs = "", body = "", fill = t.bg;

    if (Array.isArray(t.bg)) {
      defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + t.bg[0] + '"/><stop offset="1" stop-color="' + t.bg[1] + '"/></linearGradient>';
      fill = "url(#" + gid + ")";
    }
    body += '<rect width="' + W + '" height="' + H + '" fill="' + fill + '"/>';

    if (t.pat) {
      const g = m / 16, c = t.pat.color;
      const mark = t.pat.type === "grid"
        ? '<path d="M' + g + ' 0H0V' + g + '" fill="none" stroke="' + c + '" stroke-width="' + g / 30 + '"/>'
        : '<circle cx="' + g / 2 + '" cy="' + g / 2 + '" r="' + g / 12 + '" fill="' + c + '"/>';
      defs += '<pattern id="' + gid + 'p" width="' + g + '" height="' + g + '" patternUnits="userSpaceOnUse">' + mark + '</pattern>';
      body += '<rect width="' + W + '" height="' + H + '" fill="url(#' + gid + 'p)"/>';
    }

    t.els.forEach(function (e) {
      const x = e.x * W, y = e.y * H;
      const paint = ' fill="' + e.f + '" fill-opacity="' + (e.o || 1) + '"';
      if (e.k === "r") {
        body += '<rect x="' + x + '" y="' + y + '" width="' + e.w * W + '" height="' + e.h * H +
          '" rx="' + (e.rx || 0) * m + '"' + paint + '/>';
      } else if (e.k === "c") {
        body += '<circle cx="' + x + '" cy="' + y + '" r="' + e.r * m + '"' + paint + '/>';
      } else if (e.k === "s") {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const a = Math.PI / 5 * i - Math.PI / 2, d = i % 2 ? e.r * m * 0.45 : e.r * m;
          pts.push((x + d * Math.cos(a)).toFixed(1) + "," + (y + d * Math.sin(a)).toFixed(1));
        }
        body += '<polygon points="' + pts.join(" ") + '"' + paint + '/>';
      } else if (e.k === "t") {
        body += '<text x="' + x + '" y="' + y + '" font-size="' + e.s * W + '" font-weight="' + (e.b === 0 ? 500 : 800) +
          '" text-anchor="' + (e.a === "m" ? "middle" : "start") +
          '" font-family="system-ui, Arial, sans-serif"' + paint + '>' + e.v + '</text>';
      }
    });

    return '<svg class="tpl-art" viewBox="0 0 ' + W + " " + H + '" style="aspect-ratio:' + W + "/" + H +
      '" role="img" aria-label="' + t.name + ' template" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + "</defs>" + body + "</svg>";
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function makeStickerIcon(preset) {
    const badge = el("span", "sticker-3d", preset.short);
    badge.style.setProperty("--sticker-grad", preset.grad || "linear-gradient(135deg, #1d5fd6, #2f7bff)");
    return badge;
  }

  function addScroller(row) {
    const wrap = row.parentNode;
    const prev = el("button", "row-arrow row-prev", "\u2039");
    const next = el("button", "row-arrow row-next", "\u203A");
    prev.type = "button";
    next.type = "button";
    prev.setAttribute("aria-label", "Scroll left");
    next.setAttribute("aria-label", "Scroll right");

    prev.addEventListener("click", function () {
      row.scrollBy({ left: -row.clientWidth * 0.8, behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      row.scrollBy({ left: row.clientWidth * 0.8, behavior: "smooth" });
    });

    function update() {
      const max = row.scrollWidth - row.clientWidth;
      prev.hidden = row.scrollLeft <= 4;
      next.hidden = row.scrollLeft >= max - 4;
    }
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    window.addEventListener("rear-rows-changed", update);

    wrap.appendChild(prev);
    wrap.appendChild(next);
    update();
  }

  function fillTemplateRow(rowId, list, noScroller) {
    const row = document.getElementById(rowId);
    list.forEach(function (t) {
      const p = findPreset(t.size);
      const card = el("a", "tpl");
      card.href = "studio.html?size=" + t.size + "&template=" + t.id;
      card.dataset.search = (t.name + " " + p.name + " " + p.width + " " + p.height + " template").toLowerCase();
      card.innerHTML = templateSVG(t);
      card.appendChild(el("span", "template-name", t.name));
      card.appendChild(el("span", "template-size", p.name + " \u00B7 " + p.width + " \u00D7 " + p.height));
      row.appendChild(card);
    });
    if (!noScroller) addScroller(row);
  }


  /* =======================================================
     2. HOMEPAGE + "MORE" MODAL
     ======================================================= */
  function initSizeModal() {
    const modal = document.getElementById("size-more-modal");
    const closeBtn = document.getElementById("size-more-close");
    const searchInput = document.getElementById("size-modal-search");
    const catBox = document.getElementById("size-modal-cats");
    const gridBox = document.getElementById("size-modal-grid");
    const heading = document.getElementById("size-modal-heading");

    if (!modal || !catBox || !gridBox) return;

    let currentCat = "For you";

    function renderCats() {
      catBox.innerHTML = "";
      SIZE_CATEGORIES.forEach(function (c) {
        const btn = el("button", "size-cat-btn" + (c === currentCat ? " active" : ""), c);
        btn.type = "button";
        btn.addEventListener("click", function () {
          currentCat = c;
          heading.textContent = c;
          renderCats();
          renderGrid();
        });
        catBox.appendChild(btn);
      });
    }

    function renderGrid() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      gridBox.innerHTML = "";

      const list = PRESETS.filter(function (p) {
        const matchText = !q ||
          p.name.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q) ||
          (p.width + "x" + p.height).includes(q) ||
          (p.width + " \u00D7 " + p.height).includes(q);
        if (q) return matchText;
        return currentCat === "For you" ? true : p.cat === currentCat;
      });

      list.forEach(function (p) {
        const card = el("a", "size-modal-card");
        card.href = "studio.html?size=" + encodeURIComponent(p.id) + "&plain=1";
        card.appendChild(makeStickerIcon(p));
        card.appendChild(el("span", "size-modal-title", p.name));
        card.appendChild(el("span", "size-modal-dim", p.width + " \u00D7 " + p.height + " px"));
        gridBox.appendChild(card);
      });

      const customCard = el("a", "size-modal-card is-custom");
      customCard.href = "studio.html?size=custom&plain=1";
      const customBadge = el("span", "sticker-3d", "+");
      customBadge.style.setProperty("--sticker-grad", "linear-gradient(135deg, #0b2a5b, #2f7bff)");
      customCard.appendChild(customBadge);
      customCard.appendChild(el("span", "size-modal-title", "Custom size"));
      customCard.appendChild(el("span", "size-modal-dim", "Type your own"));
      gridBox.appendChild(customCard);
    }

    function openModal() {
      modal.hidden = false;
      currentCat = "For you";
      heading.textContent = "For you";
      if (searchInput) searchInput.value = "";
      renderCats();
      renderGrid();
      if (searchInput) searchInput.focus();
    }

    function closeModal() {
      modal.hidden = true;
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest("#open-size-more")) {
        e.preventDefault();
        openModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    if (searchInput) searchInput.addEventListener("input", renderGrid);
  }

  function initHome() {
    const tints = ["#e3ecff", "#efe6ff", "#ffe8ef", "#dcf5ec", "#fff0d4", "#e6f4fb"];
    const tileBox = document.getElementById("quick-start");

    const allItems = PRESETS.concat([
      { id: "custom", name: "Custom size", short: "+", custom: true, grad: "linear-gradient(135deg, #0b2a5b, #2f7bff)" }
    ]);

    allItems.forEach(function (p, i) {
      const tile = el("a", "size-tile");
      tile.href = p.custom ? "studio.html?size=custom&plain=1" : "studio.html?size=" + p.id + "&plain=1";
      tile.dataset.search = (p.custom ? "custom size your own" : p.name + " " + p.cat + " " + p.width + " " + p.height).toLowerCase();
      tile.style.setProperty("--tint", tints[i % tints.length]);

      const left = el("span", "size-left");
      left.appendChild(makeStickerIcon(p));

      const text = el("span", "size-text");
      text.appendChild(el("span", "size-name", p.name));
      text.appendChild(el("span", "size-dim", p.custom ? "Type your own" : p.width + " \u00D7 " + p.height));
      left.appendChild(text);

      const w = p.custom ? 1 : p.width, h = p.custom ? 1 : p.height;
      const box = el("span", "size-shape-box");
      const shape = el("span", "size-shape" + (p.custom ? " custom" : ""));
      shape.style.aspectRatio = w + " / " + h;
      if (w >= h) { shape.style.width = "52px"; } else { shape.style.height = "52px"; }
      box.appendChild(shape);

      tile.appendChild(left);
      tile.appendChild(box);
      tileBox.appendChild(tile);
    });

    const moreTile = el("button", "size-tile size-more-tile");
    moreTile.type = "button";
    moreTile.id = "open-size-more";
    moreTile.dataset.search = "more sizes formats create a design";
    moreTile.style.setProperty("--tint", "#e8f1ff");
    const moreBadge = el("span", "sticker-3d is-more", "\u2022\u2022\u2022");
    const moreText = el("span", "size-text");
    moreText.appendChild(el("span", "size-name", "More"));
    moreText.appendChild(el("span", "size-dim", "All formats"));
    moreTile.appendChild(moreBadge);
    moreTile.appendChild(moreText);
    tileBox.appendChild(moreTile);

    addScroller(tileBox);
    initSizeModal();

    fillTemplateRow("tpl-popular", TEMPLATES.filter(function (t) { return t.hot; }));
    fillTemplateRow("tpl-more", TEMPLATES.filter(function (t) { return !t.hot; }));

    initHomeSearch();
  }

  function initTemplatesPage() {
    fillTemplateRow("tpl-all", TEMPLATES, true);
    initHomeSearch();
  }

  function initHomeSearch() {
    const input = document.getElementById("search-input");
    const noResults = document.getElementById("no-results");
    const items = document.querySelectorAll("[data-search]");
    const sections = document.querySelectorAll(".searchable");

    input.addEventListener("input", function () {
      const query = input.value.trim().toLowerCase();
      let matches = 0;

      items.forEach(function (item) {
        const isMatch = query === "" || item.dataset.search.includes(query);
        item.hidden = !isMatch;
        if (isMatch) matches++;
      });

      sections.forEach(function (section) {
        const hasVisible = section.querySelector("[data-search]:not([hidden])");
        section.hidden = query !== "" && !hasVisible;
      });

      noResults.hidden = query === "" || matches > 0;
      window.dispatchEvent(new Event("rear-rows-changed"));
    });
  }


  /* =======================================================
     3. STUDIO PAGE (US1 to US12)
     ======================================================= */
  function initStudio() {
    const canvas = document.getElementById("canvas");
    const canvasBg = document.getElementById("canvas-bg");
    const presetBox = document.getElementById("preset-buttons");
    const sizeLabel = document.getElementById("size-label");

    const customForm = document.getElementById("custom-size-form");
    const widthInput = document.getElementById("custom-width");
    const heightInput = document.getElementById("custom-height");
    const customError = document.getElementById("custom-error");

    const orientationBox = document.getElementById("orientation-buttons");
    const orientationNote = document.getElementById("orientation-note");

    const MIN_SIZE = 100;
    const MAX_SIZE = 5000;

    const modeBox = document.getElementById("bg-mode");
    const colorInput = document.getElementById("bg-color");
    const color2Input = document.getElementById("bg-color2");
    const color2Label = document.getElementById("bg-color2-label");
    const directionInput = document.getElementById("bg-direction");
    const directionLabel = document.getElementById("bg-direction-label");

    const patternBox = document.getElementById("pattern-buttons");
    const patternColorInput = document.getElementById("pattern-color");
    const opacityInput = document.getElementById("pattern-opacity");
    const opacityValue = document.getElementById("pattern-opacity-value");

    const background = { mode: "solid", color: "#ffffff", color2: "#2f7bff", direction: "diagonal" };
    const pattern = { type: "none", color: "#0b2a5b", opacity: 0.3 };

    const DIRECTIONS = {
      diagonal:   [0, 0, 1, 1],
      vertical:   [0, 0, 0, 1],
      horizontal: [0, 0, 1, 0]
    };

    const SVG_NS = "http://www.w3.org/2000/svg";
    let canvasDefs = null;
    let patternRect = null;

    const startBox = canvas.viewBox.baseVal;
    let currentSize = { width: startBox.width, height: startBox.height, name: "" };

    function buildPresetButtons() {
      PRESETS.forEach(function (preset) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.presetId = preset.id;
        button.setAttribute("aria-pressed", "false");
        button.textContent = preset.name + "  " + preset.width + " \u00D7 " + preset.height;

        button.addEventListener("click", function () {
          applySize(preset.width, preset.height, preset.name, preset.id);
        });

        presetBox.appendChild(button);
      });
    }

    function applySize(width, height, name, presetId) {
      const oldWidth = currentSize.width;
      const oldHeight = currentSize.height;

      canvas.setAttribute("viewBox", "0 0 " + width + " " + height);
      canvasBg.setAttribute("width", width);
      canvasBg.setAttribute("height", height);

      keepElementsInside(oldWidth, oldHeight, width, height);

      sizeLabel.textContent = name + ": " + width + " \u00D7 " + height;

      presetBox.querySelectorAll("button").forEach(function (button) {
        const isActive = presetId !== undefined && button.dataset.presetId === presetId;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      currentSize = { width: width, height: height, name: name };

      widthInput.value = width;
      heightInput.value = height;
      clearCustomError();
      updateOrientationButtons();

      renderPattern();
    }

    function showCustomError(message) {
      customError.textContent = message;
      customError.hidden = false;
      widthInput.setAttribute("aria-invalid", "true");
      heightInput.setAttribute("aria-invalid", "true");
    }

    function clearCustomError() {
      customError.textContent = "";
      customError.hidden = true;
      widthInput.removeAttribute("aria-invalid");
      heightInput.removeAttribute("aria-invalid");
    }

    function checkCustomSize() {
      if (widthInput.validity.badInput || heightInput.validity.badInput) {
        return "Use numbers only for width and height.";
      }
      const w = widthInput.value.trim();
      const h = heightInput.value.trim();
      if (w === "" || h === "") {
        return "Enter both a width and a height.";
      }
      const width = Number(w);
      const height = Number(h);
      if (!Number.isInteger(width) || !Number.isInteger(height)) {
        return "Use whole numbers only (no decimals).";
      }
      if (width < MIN_SIZE || height < MIN_SIZE) {
        return "The smallest size is " + MIN_SIZE + " \u00D7 " + MIN_SIZE + " px.";
      }
      if (width > MAX_SIZE || height > MAX_SIZE) {
        return "The largest size is " + MAX_SIZE + " \u00D7 " + MAX_SIZE + " px.";
      }
      return "";
    }

    customForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const message = checkCustomSize();
      if (message) {
        showCustomError(message);
        return;
      }
      applySize(Number(widthInput.value), Number(heightInput.value), "Custom");
    });

    function getOrientation() {
      if (currentSize.height > currentSize.width) return "portrait";
      if (currentSize.width > currentSize.height) return "landscape";
      return "square";
    }

    function updateOrientationButtons() {
      const current = getOrientation();
      orientationBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.orientation === current;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      orientationNote.hidden = current !== "square";
    }

    orientationBox.addEventListener("click", function (event) {
      const button = event.target.closest("button");
      if (!button) return;
      const wanted = button.dataset.orientation;

      if (getOrientation() === "square" || wanted === getOrientation()) return;
      applySize(currentSize.height, currentSize.width, currentSize.name);
    });

    function keepElementsInside(oldWidth, oldHeight, newWidth, newHeight) {
      const elements = canvas.querySelectorAll(":scope > :not(#canvas-bg):not(#canvas-pattern):not(#selection-box)");

      elements.forEach(function (el) {
        if (el.tagName.toLowerCase() !== "rect") return;

        const w = parseFloat(el.getAttribute("width"));
        const h = parseFloat(el.getAttribute("height"));
        const x = parseFloat(el.getAttribute("x"));
        const y = parseFloat(el.getAttribute("y"));

        const centerXFraction = (x + w / 2) / oldWidth;
        const centerYFraction = (y + h / 2) / oldHeight;

        let newX = centerXFraction * newWidth - w / 2;
        let newY = centerYFraction * newHeight - h / 2;

        newX = Math.max(0, Math.min(newX, newWidth - w));
        newY = Math.max(0, Math.min(newY, newHeight - h));

        el.setAttribute("x", newX);
        el.setAttribute("y", newY);
      });
    }

    function svgEl(name, attrs) {
      const node = document.createElementNS(SVG_NS, name);
      Object.keys(attrs || {}).forEach(function (key) {
        node.setAttribute(key, attrs[key]);
      });
      return node;
    }

    function setupLayers() {
      canvasDefs = document.getElementById("canvas-defs");
      if (!canvasDefs) {
        canvasDefs = svgEl("defs", { id: "canvas-defs" });
        canvas.insertBefore(canvasDefs, canvas.firstChild);
      }
      patternRect = svgEl("rect", {
        id: "canvas-pattern", x: 0, y: 0, width: 0, height: 0,
        fill: "none", display: "none", "pointer-events": "none"
      });
      canvasBg.after(patternRect);
    }

    function applyBackground() {
      const oldGradient = document.getElementById("canvas-gradient-def");
      if (oldGradient) oldGradient.remove();

      if (background.mode === "gradient") {
        const d = DIRECTIONS[background.direction];
        const gradient = svgEl("linearGradient", {
          id: "canvas-gradient-def", x1: d[0], y1: d[1], x2: d[2], y2: d[3]
        });
        gradient.appendChild(svgEl("stop", { offset: 0, "stop-color": background.color }));
        gradient.appendChild(svgEl("stop", { offset: 1, "stop-color": background.color2 }));
        canvasDefs.appendChild(gradient);
        canvasBg.setAttribute("fill", "url(#canvas-gradient-def)");
      } else {
        canvasBg.setAttribute("fill", background.color);
      }

      color2Label.hidden = background.mode !== "gradient";
      directionLabel.hidden = background.mode !== "gradient";

      modeBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.mode === background.mode;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    function initBackgroundControls() {
      colorInput.value = background.color;
      color2Input.value = background.color2;
      directionInput.value = background.direction;

      modeBox.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;
        background.mode = button.dataset.mode;
        applyBackground();
      });

      colorInput.addEventListener("input", function () {
        background.color = colorInput.value;
        applyBackground();
      });

      color2Input.addEventListener("input", function () {
        background.color2 = color2Input.value;
        applyBackground();
      });

      directionInput.addEventListener("change", function () {
        background.direction = directionInput.value;
        applyBackground();
      });

      applyBackground();
    }

    function renderPattern() {
      const oldPattern = document.getElementById("canvas-pattern-def");
      if (oldPattern) oldPattern.remove();

      const width = currentSize.width;
      const height = currentSize.height;
      const isNone = pattern.type === "none";

      patternRect.setAttribute("width", width);
      patternRect.setAttribute("height", height);

      patternBox.querySelectorAll("button").forEach(function (button) {
        const isActive = button.dataset.pattern === pattern.type;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      patternColorInput.disabled = isNone;
      opacityInput.disabled = isNone;
      opacityValue.textContent = Math.round(pattern.opacity * 100) + "%";

      if (isNone) {
        patternRect.setAttribute("display", "none");
        patternRect.setAttribute("fill", "none");
        return;
      }

      const tile = Math.max(8, Math.round(Math.min(width, height) / 16));
      const color = pattern.color;
      const def = svgEl("pattern", {
        id: "canvas-pattern-def", width: tile, height: tile, patternUnits: "userSpaceOnUse"
      });

      if (pattern.type === "dots") {
        def.appendChild(svgEl("circle", { cx: tile / 2, cy: tile / 2, r: tile / 9, fill: color }));
      } else if (pattern.type === "grid") {
        def.appendChild(svgEl("path", {
          d: "M" + tile + " 0H0V" + tile, fill: "none", stroke: color,
          "stroke-width": Math.max(1, tile / 25)
        }));
      } else if (pattern.type === "stripes") {
        def.setAttribute("patternTransform", "rotate(45)");
        def.appendChild(svgEl("rect", { x: 0, y: 0, width: tile / 4, height: tile, fill: color }));
      }

      canvasDefs.appendChild(def);
      patternRect.setAttribute("fill", "url(#canvas-pattern-def)");
      patternRect.setAttribute("opacity", pattern.opacity);
      patternRect.setAttribute("display", "inline");
    }

    function initPatternControls() {
      patternColorInput.value = pattern.color;
      opacityInput.value = Math.round(pattern.opacity * 100);

      patternBox.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;
        pattern.type = button.dataset.pattern;
        renderPattern();
      });

      patternColorInput.addEventListener("input", function () {
        pattern.color = patternColorInput.value;
        renderPattern();
      });

      opacityInput.addEventListener("input", function () {
        pattern.opacity = Number(opacityInput.value) / 100;
        renderPattern();
      });
    }

    function parseColor(value) {
      const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)/.exec(value || "");
      if (!m) return { hex: value || "#000000", alpha: 1 };
      const hex = "#" + [m[1], m[2], m[3]].map(function (n) {
        return ("0" + Number(n).toString(16)).slice(-2);
      }).join("");
      return { hex: hex, alpha: m[4] === undefined ? 1 : Number(m[4]) };
    }

    function clearCanvasItems() {
      select(null);
      canvas.querySelectorAll(":scope > :not(#canvas-defs):not(#canvas-bg):not(#canvas-pattern):not(#selection-box)")
        .forEach(function (node) { node.remove(); });
    }

    function drawTemplateElement(e, W, H) {
      const m = Math.min(W, H);
      const x = e.x * W, y = e.y * H;
      const paint = { fill: e.f, "fill-opacity": e.o || 1 };
      let node;

      if (e.k === "r") {
        node = svgEl("rect", Object.assign({
          x: x, y: y, width: e.w * W, height: e.h * H, rx: (e.rx || 0) * m
        }, paint));
      } else if (e.k === "c") {
        node = svgEl("circle", Object.assign({ cx: x, cy: y, r: e.r * m }, paint));
      } else if (e.k === "s") {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const a = Math.PI / 5 * i - Math.PI / 2;
          const d = i % 2 ? e.r * m * 0.45 : e.r * m;
          pts.push((x + d * Math.cos(a)).toFixed(1) + "," + (y + d * Math.sin(a)).toFixed(1));
        }
        node = svgEl("polygon", Object.assign({ points: pts.join(" ") }, paint));
      } else if (e.k === "t") {
        node = svgEl("text", Object.assign({
          x: x, y: y, "font-size": e.s * W,
          "font-weight": e.b === 0 ? 500 : 800,
          "text-anchor": e.a === "m" ? "middle" : "start",
          "font-family": "system-ui, Arial, sans-serif"
        }, paint));
        node.textContent = e.v;
      }

      if (node) {
        node.setAttribute("class", "canvas-item");
        canvas.insertBefore(node, selectionBox || null);
      }
    }

    function loadTemplate(t) {
      const preset = findPreset(t.size);

      applySize(preset.width, preset.height, preset.name, preset.id);

      if (Array.isArray(t.bg)) {
        background.mode = "gradient";
        background.color = t.bg[0];
        background.color2 = t.bg[1];
        background.direction = "diagonal";
      } else {
        background.mode = "solid";
        background.color = t.bg;
      }
      colorInput.value = background.color;
      color2Input.value = background.color2;
      directionInput.value = background.direction;
      applyBackground();

      if (t.pat) {
        const c = parseColor(t.pat.color);
        pattern.type = t.pat.type === "grid" ? "grid" : "dots";
        pattern.color = c.hex;
        pattern.opacity = c.alpha;
        patternColorInput.value = c.hex;
        opacityInput.value = Math.round(c.alpha * 100);
      } else {
        pattern.type = "none";
      }
      renderPattern();

      clearCanvasItems();
      t.els.forEach(function (e) {
        drawTemplateElement(e, preset.width, preset.height);
      });
    }

    const toolbar = document.getElementById("text-toolbar");
    const tb = {
      text: document.getElementById("tb-text"), font: document.getElementById("tb-font"),
      size: document.getElementById("tb-size"), color: document.getElementById("tb-color"),
      bold: document.getElementById("tb-bold"), italic: document.getElementById("tb-italic"),
      align: document.getElementById("tb-align"), scale: document.getElementById("tb-scale")
    };
    let selected = null;
    let selectionBox = null;

    function isText(node) { return node && node.tagName.toLowerCase() === "text"; }

    function fullHex(c) {
      if (/^#[0-9a-f]{6}$/i.test(c)) return c;
      if (/^#[0-9a-f]{3}$/i.test(c)) return "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
      return "#000000";
    }

    function svgPoint(e) {
      const pt = canvas.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      return pt.matrixTransform(canvas.getScreenCTM().inverse());
    }

    function drawSelection() {
      if (!selected) { selectionBox.setAttribute("display", "none"); return; }
      const b = selected.getBBox(), pad = 8;
      selectionBox.setAttribute("x", b.x - pad);
      selectionBox.setAttribute("y", b.y - pad);
      selectionBox.setAttribute("width", b.width + pad * 2);
      selectionBox.setAttribute("height", b.height + pad * 2);
      selectionBox.setAttribute("transform", selected.getAttribute("transform") || "");
      selectionBox.setAttribute("display", "inline");
    }

    function select(node) {
      selected = node;
      toolbar.hidden = !node;
      drawSelection();
      if (!node) return;
      const text = isText(node);
      toolbar.querySelectorAll(".text-only").forEach(function (n) { n.hidden = !text; });
      toolbar.querySelectorAll(".shape-only").forEach(function (n) { n.hidden = text; });
      tb.color.value = fullHex(node.getAttribute("fill"));
      tb.scale.value = Math.round(Number(node.dataset.scale || 1) * 100);
      if (!text) return;
      tb.text.value = node.textContent;
      tb.font.value = node.getAttribute("font-family") || tb.font.options[0].value;
      tb.size.value = Math.round(parseFloat(node.getAttribute("font-size")));
      tb.bold.classList.toggle("active", Number(node.getAttribute("font-weight")) >= 700);
      tb.italic.classList.toggle("active", node.getAttribute("font-style") === "italic");
      tb.align.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("active", b.dataset.align === (node.getAttribute("text-anchor") || "start"));
      });
    }

    function applyTransform(node) {
      const tx = Number(node.dataset.tx || 0), ty = Number(node.dataset.ty || 0);
      const scale = Number(node.dataset.scale || 1);
      let t = "translate(" + tx + " " + ty + ")";
      if (scale !== 1) {
        const b = node.getBBox();
        const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
        t += " translate(" + cx + " " + cy + ") scale(" + scale + ") translate(" + (-cx) + " " + (-cy) + ")";
      }
      node.setAttribute("transform", t);
      drawSelection();
    }

    function setOffset(node, x, y) {
      node.dataset.tx = x;
      node.dataset.ty = y;
      applyTransform(node);
    }

    function regular(n, turn) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = Math.PI * 2 * i / n - Math.PI / 2 + (turn || 0);
        pts.push([Math.cos(a), Math.sin(a)]);
      }
      return pts;
    }

    function starShape(n, inner) {
      const pts = [];
      for (let i = 0; i < n * 2; i++) {
        const a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? inner : 1;
        pts.push([d * Math.cos(a), d * Math.sin(a)]);
      }
      return pts;
    }

    function heartPoints() {
      const pts = [];
      for (let i = 0; i < 48; i++) {
        const t = Math.PI * 2 * i / 48;
        pts.push([
          16 * Math.pow(Math.sin(t), 3) / 17,
          -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17
        ]);
      }
      return pts;
    }

    const SHAPES = {
      rectangle:     { group: "shapes", label: "Rectangle", kind: "rect", w: 1.2, h: 0.8, rx: 0.05 },
      square:        { group: "shapes", label: "Square", kind: "rect", w: 0.95, h: 0.95, rx: 0 },
      rounded:       { group: "shapes", label: "Rounded rectangle", kind: "rect", w: 1.2, h: 0.8, rx: 0.3 },
      circle:        { group: "shapes", label: "Circle", kind: "circle" },
      ellipse:       { group: "shapes", label: "Ellipse", kind: "ellipse", rx: 1, ry: 0.65 },
      triangle:      { group: "shapes", label: "Triangle", points: [[0, -1], [1, 0.8], [-1, 0.8]] },
      rtriangle:     { group: "shapes", label: "Right triangle", points: [[-0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]] },
      diamond:       { group: "shapes", label: "Diamond", points: [[0, -1], [0.8, 0], [0, 1], [-0.8, 0]] },
      pentagon:      { group: "shapes", label: "Pentagon", points: regular(5) },
      hexagon:       { group: "shapes", label: "Hexagon", points: regular(6, Math.PI / 6) },
      octagon:       { group: "shapes", label: "Octagon", points: regular(8, Math.PI / 8) },
      trapezoid:     { group: "shapes", label: "Trapezoid", points: [[-0.5, -0.7], [0.5, -0.7], [1, 0.7], [-1, 0.7]] },
      parallelogram: { group: "shapes", label: "Parallelogram", points: [[-0.5, -0.7], [1, -0.7], [0.5, 0.7], [-1, 0.7]] },
      star:          { group: "shapes", label: "Star", points: starShape(5, 0.45) },
      star6:         { group: "shapes", label: "6-point star", points: starShape(6, 0.55) },
      burst:         { group: "shapes", label: "Burst", points: starShape(12, 0.75) },
      cross:         { group: "shapes", label: "Cross", points: [[-0.33, -1], [0.33, -1], [0.33, -0.33], [1, -0.33], [1, 0.33], [0.33, 0.33], [0.33, 1], [-0.33, 1], [-0.33, 0.33], [-1, 0.33], [-1, -0.33], [-0.33, -0.33]] },
      heart:         { group: "icons", label: "Heart", points: heartPoints() },
      arrow:         { group: "icons", label: "Arrow right", points: [[-1, -0.3], [0.2, -0.3], [0.2, -0.8], [1, 0], [0.2, 0.8], [0.2, 0.3], [-1, 0.3]] },
      arrowleft:     { group: "icons", label: "Arrow left", points: [[1, -0.3], [-0.2, -0.3], [-0.2, -0.8], [-1, 0], [-0.2, 0.8], [-0.2, 0.3], [1, 0.3]] },
      arrowup:       { group: "icons", label: "Arrow up", points: [[-0.3, 1], [-0.3, -0.2], [-0.8, -0.2], [0, -1], [0.8, -0.2], [0.3, -0.2], [0.3, 1]] },
      chevron:       { group: "icons", label: "Chevron", points: [[-0.6, -1], [0.2, -1], [1, 0], [0.2, 1], [-0.6, 1], [0.2, 0]] },
      bolt:          { group: "icons", label: "Lightning", points: [[0.2, -1], [-0.7, 0.15], [-0.05, 0.15], [-0.2, 1], [0.7, -0.2], [0.05, -0.2]] },
      check:         { group: "icons", label: "Check mark", points: [[-1, 0.1], [-0.7, -0.2], [-0.3, 0.2], [0.7, -0.8], [1, -0.5], [-0.3, 0.8]] },
      speech:        { group: "icons", label: "Speech bubble", points: [[-1, -0.7], [1, -0.7], [1, 0.4], [0.1, 0.4], [-0.5, 0.95], [-0.4, 0.4], [-1, 0.4]] },
      banner:        { group: "icons", label: "Banner", points: [[-1, -0.6], [1, -0.6], [0.7, 0], [1, 0.6], [-1, 0.6], [-0.7, 0]] }
    };

    function shapeNode(def, cx, cy, r, attrs) {
      if (def.kind === "rect") {
        return svgEl("rect", Object.assign({
          x: cx - def.w * r, y: cy - def.h * r, width: def.w * 2 * r, height: def.h * 2 * r, rx: def.rx * r
        }, attrs));
      }
      if (def.kind === "circle") {
        return svgEl("circle", Object.assign({ cx: cx, cy: cy, r: r }, attrs));
      }
      if (def.kind === "ellipse") {
        return svgEl("ellipse", Object.assign({ cx: cx, cy: cy, rx: def.rx * r, ry: def.ry * r }, attrs));
      }
      const pts = def.points.map(function (p) {
        return (cx + p[0] * r).toFixed(1) + "," + (cy + p[1] * r).toFixed(1);
      }).join(" ");
      return svgEl("polygon", Object.assign({ points: pts }, attrs));
    }

    function addShape(key) {
      const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
      const count = canvas.querySelectorAll(".canvas-item").length;
      const cx = W / 2 + ((count % 5) - 2) * m * 0.05;
      const cy = H / 2 + ((count % 5) - 2) * m * 0.05;
      const node = shapeNode(SHAPES[key], cx, cy, m * 0.12,
        { class: "canvas-item", fill: "#2f7bff", "data-shape": key });
      canvas.insertBefore(node, selectionBox);
      select(node);
    }

    function buildShapePanel() {
      Object.keys(SHAPES).forEach(function (key) {
        const def = SHAPES[key];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-shape";
        button.title = def.label;
        button.setAttribute("aria-label", "Add " + def.label);

        const icon = svgEl("svg", { viewBox: "-1.15 -1.15 2.3 2.3", "aria-hidden": "true" });
        icon.appendChild(shapeNode(def, 0, 0, 1, { fill: "currentColor" }));
        button.appendChild(icon);

        button.addEventListener("click", function () { addShape(key); });
        document.getElementById("grid-" + def.group).appendChild(button);
      });
    }

    function addText(kind) {
      const W = currentSize.width, H = currentSize.height, m = Math.min(W, H);
      const k = {
        heading:    [0.09,  "Add a heading", 800],
        subheading: [0.055, "Add a subheading", 700],
        body:       [0.035, "Add a little bit of body text", 400]
      }[kind];
      const count = canvas.querySelectorAll(".canvas-item").length;
      const node = svgEl("text", {
        x: W / 2, y: H * (0.3 + 0.1 * (count % 5)), class: "canvas-item",
        "font-size": Math.round(k[0] * m), "font-weight": k[2], fill: "#0b2a5b",
        "font-family": tb.font.options[0].value, "text-anchor": "middle"
      });
      node.textContent = k[1];
      canvas.insertBefore(node, selectionBox);
      select(node);
      tb.text.focus();
      tb.text.select();
    }

    function initEditor() {
      selectionBox = svgEl("rect", {
        id: "selection-box", fill: "none", stroke: "#1d5fd6", "stroke-width": 2,
        "stroke-dasharray": "6 4", "vector-effect": "non-scaling-stroke",
        "pointer-events": "none", display: "none"
      });
      canvas.appendChild(selectionBox);

      const tabs = document.querySelectorAll("[data-tool]");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) { t.classList.toggle("active", t === tab); });
          document.querySelectorAll("[data-panel]").forEach(function (p) {
            p.hidden = p.dataset.panel !== tab.dataset.tool;
          });
        });
      });

      buildShapePanel();

      tb.scale.addEventListener("input", function () {
        if (!selected) return;
        selected.dataset.scale = Number(tb.scale.value) / 100;
        applyTransform(selected);
      });
      document.getElementById("tb-front").addEventListener("click", function () {
        if (selected) canvas.insertBefore(selected, selectionBox);
      });
      document.getElementById("tb-back").addEventListener("click", function () {
        if (selected) canvas.insertBefore(selected, patternRect.nextSibling);
      });

      document.querySelectorAll(".add-text").forEach(function (b) {
        b.addEventListener("click", function () { addText(b.dataset.kind); });
      });

      canvas.addEventListener("pointerdown", function (e) {
        const item = e.target.closest(".canvas-item");
        if (!item) { select(null); return; }
        e.preventDefault();
        select(item);
        const start = svgPoint(e);
        const x0 = Number(item.dataset.tx || 0), y0 = Number(item.dataset.ty || 0);
        function move(ev) {
          const p = svgPoint(ev);
          setOffset(item, x0 + p.x - start.x, y0 + p.y - start.y);
        }
        function up() {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
        }
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });

      canvas.addEventListener("dblclick", function (e) {
        if (isText(e.target)) { tb.text.focus(); tb.text.select(); }
      });

      tb.text.addEventListener("input", function () {
        if (!isText(selected)) return;
        selected.textContent = tb.text.value;
        drawSelection();
      });
      tb.font.addEventListener("change", function () {
        if (!isText(selected)) return;
        selected.setAttribute("font-family", tb.font.value);
        drawSelection();
      });
      tb.size.addEventListener("input", function () {
        const size = Number(tb.size.value);
        if (!isText(selected) || !(size >= 8 && size <= 1000)) return;
        selected.setAttribute("font-size", size);
        drawSelection();
      });
      tb.color.addEventListener("input", function () {
        if (selected) selected.setAttribute("fill", tb.color.value);
      });
      tb.bold.addEventListener("click", function () {
        if (!isText(selected)) return;
        const on = Number(selected.getAttribute("font-weight")) >= 700;
        selected.setAttribute("font-weight", on ? 400 : 800);
        select(selected);
      });
      tb.italic.addEventListener("click", function () {
        if (!isText(selected)) return;
        const on = selected.getAttribute("font-style") === "italic";
        selected.setAttribute("font-style", on ? "normal" : "italic");
        select(selected);
      });
      tb.align.addEventListener("click", function (e) {
        const button = e.target.closest("button");
        if (!button || !isText(selected)) return;
        const b = selected.getBBox();
        const x = { start: b.x, middle: b.x + b.width / 2, end: b.x + b.width }[button.dataset.align];
        selected.setAttribute("x", x);
        selected.setAttribute("text-anchor", button.dataset.align);
        select(selected);
      });

      document.getElementById("tb-duplicate").addEventListener("click", function () {
        if (!selected) return;
        const copy = selected.cloneNode(true);
        canvas.insertBefore(copy, selectionBox);
        setOffset(copy, Number(selected.dataset.tx || 0) + 30, Number(selected.dataset.ty || 0) + 30);
        select(copy);
      });

      function deleteSelected() {
        if (!selected) return;
        selected.remove();
        select(null);
      }
      document.getElementById("tb-delete").addEventListener("click", deleteSelected);
      document.addEventListener("keydown", function (e) {
        const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName);
        if ((e.key === "Delete" || e.key === "Backspace") && !typing) deleteSelected();
      });
    }

    function initExport() {
      const exportBtn = document.getElementById("btn-export");
      const modal = document.getElementById("export-modal");
      const warningEl = document.getElementById("export-warning");
      const previewWrap = document.getElementById("export-preview-wrap");
      const previewImg = document.getElementById("export-preview-img");
      const cancelBtn = document.getElementById("export-cancel");
      const confirmBtn = document.getElementById("export-confirm");

      if (!exportBtn || !modal) return;

      let exportDataUrl = "";

      function closeModal() {
        modal.hidden = true;
        exportDataUrl = "";
      }

      function renderCanvasToPng(callback) {
        const clone = canvas.cloneNode(true);
        const sel = clone.querySelector("#selection-box");
        if (sel) sel.remove();

        clone.setAttribute("xmlns", SVG_NS);
        clone.setAttribute("width", currentSize.width);
        clone.setAttribute("height", currentSize.height);

        const svgString = new XMLSerializer().serializeToString(clone);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        const img = new Image();

        img.onload = function () {
          const out = document.createElement("canvas");
          out.width = currentSize.width;
          out.height = currentSize.height;
          const ctx = out.getContext("2d");
          ctx.drawImage(img, 0, 0, out.width, out.height);
          URL.revokeObjectURL(url);
          callback(out.toDataURL("image/png"));
        };

        img.onerror = function () {
          URL.revokeObjectURL(url);
          callback("");
        };

        img.src = url;
      }

      exportBtn.addEventListener("click", function () {
        select(null);
        const hasItems = canvas.querySelectorAll(".canvas-item").length > 0;

        modal.hidden = false;
        exportDataUrl = "";

        if (!hasItems) {
          warningEl.textContent = "Your canvas is empty. Add text, a shape, or an icon before exporting.";
          warningEl.hidden = false;
          previewWrap.hidden = true;
          confirmBtn.disabled = true;
          return;
        }

        warningEl.hidden = true;
        previewWrap.hidden = true;
        confirmBtn.disabled = true;

        renderCanvasToPng(function (dataUrl) {
          if (!dataUrl) {
            warningEl.textContent = "Could not generate a preview right now. Please try again.";
            warningEl.hidden = false;
            return;
          }
          exportDataUrl = dataUrl;
          previewImg.src = dataUrl;
          previewWrap.hidden = false;
          confirmBtn.disabled = false;
        });
      });

      confirmBtn.addEventListener("click", function () {
        if (!exportDataUrl) return;
        const link = document.createElement("a");
        link.href = exportDataUrl;
        link.download = "rear-studio-design.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        closeModal();
      });

      cancelBtn.addEventListener("click", closeModal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    buildPresetButtons();
    setupLayers();
    initBackgroundControls();
    initPatternControls();
    initEditor();
    initExport();

    const params = new URLSearchParams(window.location.search);
    const template = TEMPLATES.find(function (t) { return t.id === params.get("template"); });
    const startPreset = (template && findPreset(template.size)) ||
      findPreset(params.get("size")) || findPreset(DEFAULT_PRESET_ID);

    applySize(startPreset.width, startPreset.height, startPreset.name, startPreset.id);

    if (template) {
      loadTemplate(template);
    } else if (params.get("plain") === "1" || params.get("size")) {
      clearCanvasItems();
      background.mode = "solid";
      background.color = "#ffffff";
      colorInput.value = "#ffffff";
      applyBackground();
      pattern.type = "none";
      renderPattern();
    }

    if (params.get("size") === "custom") {
      widthInput.focus();
    }
  }


  /* =======================================================
     2b. THEME (light / dark / system) AND STAR BACKGROUND
     ======================================================= */
  function initTheme() {
    const KEY = "rear-theme";
    const root = document.documentElement;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const OPTIONS = [
      { id: "light",  label: "\u2600 Light", title: "Light mode" },
      { id: "dark",   label: "\u263E Dark",  title: "Dark mode" },
      { id: "system", label: "Auto",         title: "Match my device" }
    ];

    let choice = "system";
    try { choice = localStorage.getItem(KEY) || "system"; } catch (e) {}
    if (!OPTIONS.some(function (o) { return o.id === choice; })) choice = "system";

    const box = el("div", "theme-switch");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Color theme");
    const topbar = document.querySelector(".topbar");
    if (!topbar) box.classList.add("theme-float");

    const buttons = OPTIONS.map(function (o) {
      const b = el("button", "", o.label);
      b.type = "button";
      b.title = o.title;
      b.dataset.theme = o.id;
      b.addEventListener("click", function () {
        choice = o.id;
        try { localStorage.setItem(KEY, choice); } catch (e) {}
        apply();
      });
      box.appendChild(b);
      return b;
    });
    (topbar || document.body).appendChild(box);

    function apply() {
      const mode = choice === "system" ? (query.matches ? "dark" : "light") : choice;
      root.dataset.mode = mode;
      root.dataset.theme = choice;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.theme === choice));
      });
      document.dispatchEvent(new CustomEvent("rear-theme"));
    }

    if (query.addEventListener) query.addEventListener("change", apply);
    apply();
  }

  function initStars() {
    const cv = el("canvas");
    cv.id = "star-field";
    cv.setAttribute("aria-hidden", "true");
    document.body.insertBefore(cv, document.body.firstChild);
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const PALETTE = {
      dark:  { colors: ["255,255,255", "190,215,255", "255,226,150"], strength: 1 },
      light: { colors: ["29,95,214", "47,123,255", "240,160,20"], strength: 0.75 }
    };
    let W = 0, H = 0, stars = [], shooter = null, nextShot = 3000, raf = 0;
    const pointer = { x: -9999, y: -9999 };

    function mode() {
      return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
    }

    function build() {
      const count = Math.max(40, Math.min(150, Math.round(W * H / 9000)));
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.6 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
          drift: 0.01 + Math.random() * 0.04,
          c: Math.floor(Math.random() * 3)
        });
      }
    }

    function resize() {
      const oldW = W, oldH = H;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length || W !== oldW || Math.abs(H - oldH) > 120) build();
      if (reduce.matches) draw(0);
    }

    function draw(t) {
      const pal = PALETTE[mode()];
      ctx.clearRect(0, 0, W, H);

      stars.forEach(function (s) {
        const tw = 0.5 + 0.5 * Math.sin(t / 1000 * s.speed + s.phase);
        const dx = s.x - pointer.x, dy = s.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 150 ? 1 - dist / 150 : 0;
        const a = Math.min(1, (0.2 + 0.8 * tw * tw + near * 0.6) * pal.strength);
        const r = s.r * (0.8 + 0.5 * tw + near * 1.2);
        const col = pal.colors[s.c];

        ctx.fillStyle = "rgba(" + col + "," + (a * 0.18).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, r * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(" + col + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.fill();

        if ((s.r > 1.5 && tw > 0.6) || near > 0.5) {
          const len = r * 5;
          ctx.strokeStyle = "rgba(" + col + "," + (a * 0.8).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - len, s.y); ctx.lineTo(s.x + len, s.y);
          ctx.moveTo(s.x, s.y - len); ctx.lineTo(s.x, s.y + len);
          ctx.stroke();
        }
      });

      if (shooter) {
        const col = pal.colors[shooter.c];
        const tx = shooter.x - shooter.vx * 9, ty = shooter.y - shooter.vy * 9;
        const g = ctx.createLinearGradient(shooter.x, shooter.y, tx, ty);
        g.addColorStop(0, "rgba(" + col + "," + (0.9 * pal.strength).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + col + ",0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shooter.x, shooter.y); ctx.lineTo(tx, ty); ctx.stroke();
      }
    }

    function step(t) {
      stars.forEach(function (s) {
        s.y -= s.drift;
        if (s.y < -6) { s.y = H + 6; s.x = Math.random() * W; }
      });
      if (!shooter && t > nextShot) {
        shooter = { x: W * (0.35 + Math.random() * 0.65), y: Math.random() * H * 0.4,
                    vx: -7, vy: 4, life: 0, c: Math.floor(Math.random() * 3) };
      }
      if (shooter) {
        shooter.x += shooter.vx; shooter.y += shooter.vy; shooter.life++;
        if (shooter.life > 70 || shooter.x < -50 || shooter.y > H + 50) {
          shooter = null;
          nextShot = t + 5000 + Math.random() * 6000;
        }
      }
    }

    function loop(t) {
      step(t);
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduce.matches || document.hidden) { draw(0); return; }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerup", function (e) {
      if (e.pointerType !== "mouse") { pointer.x = pointer.y = -9999; }
    });
    document.addEventListener("pointerleave", function () { pointer.x = pointer.y = -9999; });
    document.addEventListener("visibilitychange", start);
    document.addEventListener("rear-theme", start);
    if (reduce.addEventListener) reduce.addEventListener("change", start);

    resize();
    start();
  }


  /* =======================================================
     RUN THE RIGHT CODE FOR THE CURRENT PAGE
     ======================================================= */
  initTheme();
  initStars();

  if (document.getElementById("quick-start")) {
    initHome();
  }

  if (document.getElementById("tpl-all")) {
    initTemplatesPage();
  }

  if (document.getElementById("canvas")) {
    initStudio();
  }

})();