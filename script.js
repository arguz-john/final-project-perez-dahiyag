/* =========================================================
   REAR STUDIO: script.js
   One file for every page. It checks which page it is on
   and only runs the code for that page.

   1. Shared size list (PRESETS)
   2. Homepage: size tiles + search
   3. Studio page: US1 presets, US2 custom size, US3 orientation
   ========================================================= */

(function () {

  /* -------------------------------------------------------
     1. SHARED SIZE LIST
     The homepage and the studio both use this list.
     To add a new size, add one line here. That's it.
     ------------------------------------------------------- */
  const PRESETS = [
    { id: "poster", name: "Poster",             width: 1200, height: 1600 },
    { id: "slide",  name: "Presentation Slide", width: 1280, height: 720  },
    { id: "square", name: "Square Post",        width: 1080, height: 1080 },
    { id: "story",  name: "Story",              width: 1080, height: 1920 },
    { id: "certificate", name: "Certificate", width: 1123, height: 794 }
  ];

  const DEFAULT_PRESET_ID = "square";

  function findPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; });
  }


/* ---------- Ready-made templates ----------
     Positions are fractions (0 to 1) of the canvas, so one template
     works at any size. k = r (rect), c (circle), s (star), t (text).
     f = fill, o = opacity, s (text) = font size as a fraction of width,
     a = "m" centers the text. Each template uses a size from PRESETS. */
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

  // Draws one template as an inline SVG string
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

  // Small helper: make an element with a class and optional text
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  // Adds the round "next" arrow that scrolls a row sideways
  function addScroller(row) {
    const btn = el("button", "row-next", "\u203A");
    btn.type = "button";
    btn.setAttribute("aria-label", "Scroll right");
    btn.addEventListener("click", function () {
      row.scrollBy({ left: row.clientWidth * 0.8, behavior: "smooth" });
    });
    row.parentNode.appendChild(btn);
  }

  // Fills one row with template cards
  function fillTemplateRow(rowId, list) {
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
    addScroller(row);
  }


  /* =======================================================
     2. HOMEPAGE
     ======================================================= */
  function initHome() {
    const tints = ["#e3ecff", "#efe6ff", "#ffe8ef", "#dcf5ec", "#fff0d4", "#e6f4fb"];
    const tileBox = document.getElementById("quick-start");

    // One colored card per size, plus a "Custom size" card
    PRESETS.concat([{ id: "custom", name: "Custom size", custom: true }]).forEach(function (p, i) {
      const tile = el("a", "size-tile");
      tile.href = p.custom ? "studio.html?size=custom" : "studio.html?size=" + p.id;
      tile.dataset.search = (p.custom ? "custom size your own" : p.name + " " + p.width + " " + p.height).toLowerCase();
      tile.style.setProperty("--tint", tints[i % tints.length]);

      const text = el("span", "size-text");
      text.appendChild(el("span", "size-name", p.name));
      text.appendChild(el("span", "size-dim", p.custom ? "Type your own" : p.width + " \u00D7 " + p.height));

      // The shape keeps the real proportions of the size
      const w = p.custom ? 1 : p.width, h = p.custom ? 1 : p.height;
      const box = el("span", "size-shape-box");
      const shape = el("span", "size-shape" + (p.custom ? " custom" : ""));
      shape.style.aspectRatio = w + " / " + h;
      if (w >= h) { shape.style.width = "60px"; } else { shape.style.height = "60px"; }
      box.appendChild(shape);

      tile.appendChild(text);
      tile.appendChild(box);
      tileBox.appendChild(tile);
    });
    addScroller(tileBox);

    fillTemplateRow("tpl-popular", TEMPLATES.filter(function (t) { return t.hot; }));
    fillTemplateRow("tpl-more", TEMPLATES.filter(function (t) { return !t.hot; }));

    initHomeSearch();
  }

  // Search: hides tiles and cards that don't match what was typed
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

      // Hide a whole section if none of its items match
      sections.forEach(function (section) {
        const hasVisible = section.querySelector("[data-search]:not([hidden])");
        section.hidden = query !== "" && !hasVisible;
      });

      noResults.hidden = query === "" || matches > 0;
    });
  }


  /* =======================================================
     3. STUDIO PAGE (US1, US2, US3)
     ======================================================= */
  function initStudio() {
    const canvas = document.getElementById("canvas");
    const canvasBg = document.getElementById("canvas-bg");
    const presetBox = document.getElementById("preset-buttons");
    const sizeLabel = document.getElementById("size-label");

    // US2: custom size form
    const customForm = document.getElementById("custom-size-form");
    const widthInput = document.getElementById("custom-width");
    const heightInput = document.getElementById("custom-height");
    const customError = document.getElementById("custom-error");

    // US3: orientation buttons
    const orientationBox = document.getElementById("orientation-buttons");
    const orientationNote = document.getElementById("orientation-note");

    // Limits for custom sizes (US2)
    const MIN_SIZE = 100;
    const MAX_SIZE = 5000;

    // Remembers the canvas size right now (needed for export in US7).
    // It starts with the size written in studio.html's viewBox.
    const startBox = canvas.viewBox.baseVal;
    let currentSize = { width: startBox.width, height: startBox.height, name: "" };

    // ----- Build one button per preset -----
    function buildPresetButtons() {
      PRESETS.forEach(function (preset) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.presetId = preset.id;
        button.setAttribute("aria-pressed", "false");
        button.textContent = preset.name + "  " + preset.width + " × " + preset.height;

        button.addEventListener("click", function () {
          applySize(preset.width, preset.height, preset.name, preset.id);
        });

        presetBox.appendChild(button);
      });
    }

    // ----- ONE "apply size" job. Every size change goes through here. -----
    // US2 (custom size) and US3 (orientation) call it too. presetId is optional.
    function applySize(width, height, name, presetId) {
      const oldWidth = currentSize.width;
      const oldHeight = currentSize.height;

      // 1. Change the canvas shape
      canvas.setAttribute("viewBox", "0 0 " + width + " " + height);

      // 2. Make the white background cover the new size
      canvasBg.setAttribute("width", width);
      canvasBg.setAttribute("height", height);

      // 3. Keep everything on the canvas visible
      keepElementsInside(oldWidth, oldHeight, width, height);

      // 4. Update the label
      sizeLabel.textContent = name + ": " + width + " × " + height;

      // 5. Highlight the active button
      presetBox.querySelectorAll("button").forEach(function (button) {
        const isActive = presetId !== undefined && button.dataset.presetId === presetId;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      // 6. Remember the new size
      currentSize = { width: width, height: height, name: name };

      // 7. Keep the custom inputs, orientation buttons and error in sync
      widthInput.value = width;
      heightInput.value = height;
      clearCustomError();
      updateOrientationButtons();
    }

    // ----- US2: custom size -----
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

    // Returns an error message, or "" if the size is fine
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
        return "The smallest size is " + MIN_SIZE + " × " + MIN_SIZE + " px.";
      }
      if (width > MAX_SIZE || height > MAX_SIZE) {
        return "The largest size is " + MAX_SIZE + " × " + MAX_SIZE + " px.";
      }
      return "";
    }

    customForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const message = checkCustomSize();
      if (message) {
        // Wrong input: show the error and leave the canvas as it is (AC1)
        showCustomError(message);
        return;
      }
      applySize(Number(widthInput.value), Number(heightInput.value), "Custom");
    });

    // ----- US3: portrait / landscape -----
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

      // A square looks the same both ways, so there is nothing to swap
      if (getOrientation() === "square" || wanted === getOrientation()) return;

      // Swap width and height. The size no longer matches a preset, so no
      // preset is highlighted. keepElementsInside() keeps items visible.
      applySize(currentSize.height, currentSize.width, currentSize.name);
    });

    // ----- Keeping things visible (AC1.2) -----
    // Rule 1: an element keeps its RELATIVE position.
    // Rule 2: if it still ends up outside, push it back in.
    // For now this handles rectangles. US5 and US6 will extend it.
    function keepElementsInside(oldWidth, oldHeight, newWidth, newHeight) {
      const elements = canvas.querySelectorAll(":scope > :not(#canvas-bg)");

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

    // ----- Startup -----
    buildPresetButtons();

    // If the page was opened from the homepage (studio.html?size=poster),
    // use that size. Otherwise use the default.
    const params = new URLSearchParams(window.location.search);
    const startPreset = findPreset(params.get("size")) || findPreset(DEFAULT_PRESET_ID);

    applySize(startPreset.width, startPreset.height, startPreset.name, startPreset.id);

    // The homepage "Custom size" card opens studio.html?size=custom
    if (params.get("size") === "custom") {
      widthInput.focus();
    }
  }


  /* =======================================================
     RUN THE RIGHT CODE FOR THE CURRENT PAGE
     ======================================================= */
  if (document.getElementById("quick-start")) {
    initHome();
  }

  if (document.getElementById("canvas")) {
    initStudio();
  }

})();