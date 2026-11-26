/* =========================================================
   REAR STUDIO: script.js
   One file for every page. It checks which page it is on
   and only runs the code for that page.

   1. Shared size list (PRESETS)
   2. Homepage: size tiles + search
   3. Studio page: US1 canvas size presets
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
    { id: "story",  name: "Story",              width: 1080, height: 1920 }
  ];

  const DEFAULT_PRESET_ID = "square";

  function findPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; });
  }


  /* =======================================================
     2. HOMEPAGE
     ======================================================= */
  function initHome() {
    const tileBox = document.getElementById("quick-start");

    // Build one tile per preset. Each links to the studio with ?size=...
    PRESETS.forEach(function (preset) {
      const tile = document.createElement("a");
      tile.className = "size-tile";
      tile.href = "studio.html?size=" + preset.id;
      tile.dataset.search = (preset.name + " " + preset.width + " " + preset.height).toLowerCase();

      // The shape is drawn with the real proportions of the size
      const shapeBox = document.createElement("span");
      shapeBox.className = "size-shape-box";

      const shape = document.createElement("span");
      shape.className = "size-shape";
      shape.style.aspectRatio = preset.width + " / " + preset.height;
      if (preset.width >= preset.height) {
        shape.style.width = "84px";     // wide or square: fix the width
      } else {
        shape.style.height = "90px";    // tall: fix the height
      }
      shapeBox.appendChild(shape);

      const name = document.createElement("span");
      name.className = "size-name";
      name.textContent = preset.name;

      const dim = document.createElement("span");
      dim.className = "size-dim";
      dim.textContent = preset.width + " × " + preset.height;

      tile.appendChild(shapeBox);
      tile.appendChild(name);
      tile.appendChild(dim);
      tileBox.appendChild(tile);
    });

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
     3. STUDIO PAGE (US1)
     ======================================================= */
  function initStudio() {
    const canvas = document.getElementById("canvas");
    const canvasBg = document.getElementById("canvas-bg");
    const presetBox = document.getElementById("preset-buttons");
    const sizeLabel = document.getElementById("size-label");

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
    // US2 (custom size) will call it too. presetId is optional.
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
    }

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