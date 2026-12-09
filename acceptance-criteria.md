### Feature: Workspace Setup
## US1, US2 & US3: Select a standard canvas size, enter custom dimensions, and switch between portrait and landscape
- AC1: Given I open the canvas size controls, when I select a standard size preset or enter custom width and height values (minimum 100px), then the canvas and size label update immediately to the new dimensions without removing existing items, while invalid custom dimensions (empty, non-numeric, or below 100px) show an error message and leave the canvas unchanged.
- AC2: Given a canvas is open with a design on it, when I switch between portrait and landscape, then the canvas width and height swap immediately and the existing items remain visible on the canvas.

### Feature: Background Customization
## US3, US4 & US5: Apply solid/gradient backgrounds and pattern overlays with adjustable opacity
- AC1: Given I open the background and pattern controls, when I pick a solid color, gradient, or pattern style (such as Dots, Grid, or Stripes), then the canvas background updates immediately and replaces any prior base style or overlay, while choosing "None" removes the pattern.
- AC2: Given a pattern overlay is applied to the canvas, when I adjust the pattern opacity slider, then the overlay opacity updates immediately without blocking or obscuring canvas text readability.

### Feature: Graphic Elements
## US6, US7 & US8: Add, transform, duplicate, and reorder shapes and icons on the canvas
- AC1: Given I open the elements panel, when I click a basic shape or icon, then it appears on the canvas and can be moved, resized, recolored, or duplicated immediately without altering other items.
- AC2: Given an element is selected on the canvas, when I use layer ordering controls (bring to front / send to back), then its stacking order updates relative to overlapping elements so the intended item appears on top.

### Feature: Text Editing and Export
## US9, US10 & US11: Add, style, position custom text and preview/download the finished design
- AC1: Given I add custom text to the canvas, when I update its content, styling (font, color, alignment, size), or### Feature: Workspace Setup
## US1, US2 & US3: Select a standard canvas size, enter custom dimensions, and switch between portrait and landscape
- AC1: Given I open the canvas size controls, when I select a standard size preset or enter custom width and height values (minimum 100px), then the canvas and size label update immediately to the new dimensions without removing existing items, while invalid custom dimensions (empty, non-numeric, or below 100px) show an error message and leave the canvas unchanged.
- AC2: Given a canvas is open with a design on it, when I switch between portrait and landscape, then the canvas width and height swap immediately and the existing items remain visible on the canvas.

### Feature: Background Customization
## US4, US5 & US6: Apply solid/gradient backgrounds and pattern overlays with adjustable opacity
- AC1: Given I open the background and pattern controls, when I pick a solid color, gradient, or pattern style (such as Dots, Grid, or Stripes), then the canvas background updates immediately and replaces any prior base style or overlay, while choosing "None" removes the pattern.
- AC2: Given a pattern overlay is applied to the canvas, when I adjust the pattern opacity slider, then the overlay opacity updates immediately without blocking or obscuring canvas text readability.

### Feature: Graphic Elements
## US7, US8 & US9: Add, transform, duplicate, and reorder shapes and icons on the canvas
- AC1: Given I open the elements panel, when I click a basic shape or icon, then it appears on the canvas and can be moved, resized, recolored, or duplicated immediately without altering other items.
- AC2: Given an element is selected on the canvas, when I use layer ordering controls (bring to front / send to back), then its stacking order updates relative to overlapping elements so the intended item appears on top.

### Feature: Text Editing and Export
## US10, US11 & US12: Add, style, position custom text and preview/download the finished design
- AC1: Given I add custom text to the canvas, when I update its content, styling (font, color, alignment, size), or drag it to a new position, then the canvas updates immediately to reflect the edits and placement.
- AC2: Given I click Export/Download on my design, when a preview dialog opens and I confirm, then the design downloads as an image file, while attempting to export an empty canvas shows a warning instead of downloading a file. drag it to a new position, then the canvas updates immediately to reflect the edits and placement.
- AC2: Given I click Export/Download on my design, when a preview dialog opens and I confirm, then the design downloads as an image file, while attempting to export an empty canvas shows a warning instead of downloading a file.