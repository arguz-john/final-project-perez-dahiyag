# Acceptance Criteria

### Feature: Workspace Setup
## US1: Select a standard canvas size format
- AC1.1: Given I am on the studio workspace page, when I select a standard size preset (such as Poster, Presentation Slide, or Square Post), then the canvas updates to the chosen width and height dimensions.
- AC1.2: Given I switch from one standard preset to another, when the canvas resizes, then any existing text or shapes stay visible inside the workspace without breaking the page layout on desktop or phone screens.

## US2: Enter custom canvas dimensions
- AC2.1: Given I open the custom size controls, when I enter valid width and height numbers (at least 100px each) and click Apply, then the canvas updates to those exact dimensions.
- AC2.2: Given I leave a dimension field empty, enter zero/negative numbers, or type a value below 100px, when I click Apply, then a warning message appears and the canvas keeps its last valid size.

### Feature: Background Customization
## US3: Apply a solid color or gradient background
- AC3.1: Given I open the background controls, when I pick a solid color or select a gradient preset, then the canvas background updates immediately to that color or gradient.
- AC3.2: Given a gradient is currently active, when I pick a solid color instead, then the gradient is completely replaced by the solid color.

## US4: Apply a pattern overlay to the background
- AC4.1: Given I open the pattern controls, when I select a pattern style (such as Dots, Grid, or Stripes), then the pattern appears over the current background color.
- AC4.2: Given a pattern is currently applied to the canvas, when I select "None" or switch to a plain solid background, then the pattern overlay is removed and only the background color shows.

### Feature: Graphic Elements
## US5: Add, recolor, and resize basic shapes and icons
- AC5.1: Given I open the elements panel, when I click a basic shape (circle, square, star) or icon, then the element appears on the canvas and can be moved, resized, or recolored.
- AC5.2: Given I select an element on the canvas, when I click the Delete/Remove button, then that element is removed from the canvas without deleting other items.

### Feature: Text Editing and Export
## US6: Add and style custom text
- AC6.1: Given I add a text box to the canvas, when I type custom text and change its font family, color, alignment, or font size, then the text on the canvas updates immediately to match my settings.
- AC6.2: Given I try to add text while the text input field is empty or contains only spaces, when I click Add Text, then a warning message appears and no blank text item is added.

## US7: Preview and download finished design as an image
- AC7.1: Given my canvas has at least one text item, shape, or custom background, when I click Export/Download, then a preview dialog opens showing my current design and clicking Confirm downloads it as a PNG image file.
- AC7.2: Given the canvas is completely blank (default white background with no text or shapes added), when I click Export/Download, then a message tells me the design space is empty and no file is downloaded.