### Feature: Workspace Setup
## US1, US2 & US3: Set the canvas size by standard preset, custom dimensions, or orientation
- AC1: Given I am on the studio workspace page, when I select a standard size preset, enter valid custom width and height values, or switch between portrait and landscape, then the canvas updates immediately to the new dimensions, the size label shows them, and any existing text or shapes stay fully visible inside the canvas on desktop and phone screens.
- AC2: Given I enter custom dimensions that are empty, not numbers, below 100px, or above 4000px, when I apply them, then an error message appears and the canvas keeps its previous size.

### Feature: Background Customization
## US4, US5 & US6: Apply solid/gradient backgrounds and pattern overlays with adjustable opacity
- AC1: Given I open the background and pattern controls, when I pick a solid color, a gradient, or a pattern style (Dots, Grid, or Stripes), then the canvas updates immediately, the pattern is drawn over the background and behind any text or shapes, choosing a new pattern replaces only the previous pattern, and choosing "None" removes the pattern but keeps the background.
- AC2: Given a pattern is applied, when I move the opacity slider from 0% to 100%, then the pattern becomes lighter or stronger immediately, it is not visible at 0%, and the background color and any text stay unchanged.

### Feature: Graphic Elements
## US7, US8 & US9: Add, recolor, resize, duplicate, and reorder shapes and icons on the canvas
- AC1: Given I open the elements panel, when I click a basic shape or icon, then it appears inside the visible canvas, and when it is selected I can recolor, resize, or duplicate it, with only that element changing and a duplicate appearing slightly offset from the original.
- AC2: Given two overlapping elements, when I select one and click "Bring to front" or "Send to back," then its stacking order changes accordingly while staying above the background, and when nothing is selected the duplicate and layer controls are disabled or show a message.

### Feature: Text Editing and Export
## US9, US10 & US11: Add, style, position custom text and preview/download the finished design
- AC1: Given I add custom text to the canvas, when I update its content, styling (font, color, alignment, size), or drag it to a new position, then the canvas updates immediately to reflect the edits and placement.
- AC2: Given I click Export/Download on my design, when a preview dialog opens and I confirm, then the design downloads as an image file, while attempting to export an empty canvas shows a warning instead of downloading a file.