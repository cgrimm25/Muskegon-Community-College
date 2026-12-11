# Assignment 8: Digital Sorting Station
# Drag & Drop Interactions

## Overview

This laboratory assignment implements an interactive **Digital Sorting Station** using the native HTML5 Drag and Drop API and vanilla JavaScript. Users categorize unsorted digital asset cards from a source inventory into three departmental drop zones (**Needs Review**, **Complete**, and **Archived**). Rather than moving elements out of the source list, `solution.js` transfers each item's `data-id` via `dataTransfer`, manages real-time drag and hover visual feedback classes (`.dragging` and `.drag-over`), deep-clones the matched card with `cloneNode(true)`, strips the active `.dragging` state from the clone, and appends the copy into the target zone while preserving the original inventory intact.

---

## Live Preview

### Initial State (`index.html`)
![Assignment 8 - Initial State](Images/preview-initial.png)

### Categorized Assets State (`index.html`)
![Assignment 8 - Categorized Assets](Images/preview-output.png)

---

## Project Structure

```text
Assignment 8 - Drag & Drop Interactions/
├── Assignment/
│   ├── assignment.md
│   ├── index.html
│   └── style.css
├── Documents/
│   └── Assignment #8 Instructions.pdf
├── Example/
│   ├── enhanced_with_jquery/
│   │   ├── index.html
│   │   ├── JQueryEnhanced.md
│   │   ├── script.js
│   │   └── style.css
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── style.css
├── Images/
│   ├── preview-initial.png
│   └── preview-output.png
├── index.html
├── README.md
├── solution.js
└── style.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: Semantic HTML5 host document defining the **Unsorted Inventory** container with four `draggable="true"` asset cards (`asset_A`–`asset_D`) and three categorization drop zones (`#review-zone`, `#complete-zone`, `#archive-zone`).
* **`solution.js`**: Core vanilla JavaScript implementation handling `dragstart`, `dragend`, `dragover`, `dragleave`, and `drop` events, `dataTransfer` ID persistence, visual state toggling, and non-destructive node cloning.
* **`style.css`**: Application stylesheet defining the flexbox station layout, source inventory styling, drop zone hover highlights (`.drop-zone.drag-over`), and active drag feedback (`.dragging`).

### Student Starter Package (`Assignment/`)
* **`Assignment/assignment.md`**: Guided assignment specification outlining learning objectives, detailed requirements, and starter code templates.
* **`Assignment/index.html`**: Baseline HTML5 starter markup for the Digital Sorting Station.
* **`Assignment/style.css`**: Baseline stylesheet defining layout containers and drag/hover feedback classes.

### Reference Demonstration Package (`Example/`)
* **`Example/index.html`**: Upstream vanilla JavaScript demonstration page featuring a single Source Inventory and Processing Drop Zone.
* **`Example/script.js`**: Baseline drag-and-drop script demonstrating `dataTransfer`, `preventDefault()`, and `cloneNode(true)`.
* **`Example/style.css`**: Presentation stylesheet for the baseline vanilla JavaScript demonstration.
* **`Example/README.md`**: Upstream lesson walkthrough summarizing the HTML5 Drag and Drop event flow and key code snippets.
* **`Example/enhanced_with_jquery/index.html`**: Alternative demonstration page loading jQuery via CDN alongside the drag-and-drop containers.
* **`Example/enhanced_with_jquery/script.js`**: jQuery-refactored implementation using `$(document).ready()`, `.on()`, `e.originalEvent.dataTransfer`, and `.clone()`.
* **`Example/enhanced_with_jquery/style.css`**: Presentation stylesheet for the jQuery demonstration.
* **`Example/enhanced_with_jquery/JQueryEnhanced.md`**: Upstream comparison guide contrasting vanilla JavaScript DOM APIs with jQuery equivalents.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #8 Instructions.pdf`**: Official course assignment prompt detailing technical requirements, starter structures, and submission expectations.
* **`Images/preview-initial.png`**: Browser screenshot showing the initial station layout with all four unsorted asset cards in **Unsorted Inventory** and three empty target zones.
* **`Images/preview-output.png`**: Browser screenshot showing cloned assets categorized into **Needs Review** (`Client Meeting Notes`), **Complete** (`Budget Proposal Draft`), and **Archived** (`Project Report Q3`) while all four original cards remain untouched in **Unsorted Inventory**.

---

## Resources & Reference Materials

The following course repository and instructional walkthroughs were utilized to review the native HTML5 Drag and Drop API, `dataTransfer` state passing, and jQuery event wrappers:

**Course Repository & Video Resources:**
* [JavaScript Drag and Drop Operations Repository](https://github.com/profcorrello/JavaScript-Drag-and-Drop-Operations) – Upstream course repository containing the baseline drag-and-drop demonstrations, jQuery comparison, and starter templates.
* [CIS 228 JavaScript Drag and Drop Live Lecture](https://www.youtube.com/watch?v=eMMNpxFBH4M) – Live class recording covering native HTML5 drag-and-drop event flows.
* [CIS 228 JavaScript Drag and Drop](https://www.youtube.com/watch?v=Fm_34EyXd58) – Instructor walkthrough of the core native JavaScript assignment requirements and implementation.
* [CIS 228 JavaScript Drag and Drop with JQuery](https://www.youtube.com/watch?v=5Uiezk4cRbE) – Additional walkthrough covering the jQuery-enhanced implementation of the drag-and-drop API.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`solution.js` attaches native HTML5 drag-and-drop listeners inside a `DOMContentLoaded` bootstrap block to manage the complete lifecycle across all draggable cards and drop zones:

| Phase / Requirement | Event / Target | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Drag Initialization** | `.draggable-item` (`dragstart`) | Captures `e.target.dataset.id`, stores it via `e.dataTransfer.setData("text/plain", ...)`, and applies the `.dragging` class for opacity/scale feedback. |
| **2. Hover Target Enablement** | `.drop-zone` (`dragover`) | Calls `e.preventDefault()` to override default browser drop rejection and adds `.drag-over` to `e.currentTarget` for green highlight feedback. |
| **3. Hover Exit Cleanup** | `.drop-zone` (`dragleave`) | Removes `.drag-over` from `e.currentTarget` when the dragged card leaves a zone boundary. |
| **4. Drop & Non-Destructive Clone** | `.drop-zone` (`drop`) | Calls `e.preventDefault()`, strips `.drag-over`, retrieves the card ID via `e.dataTransfer.getData("text/plain")`, locates the source element with `document.querySelector('[data-id="..."]')`, deep-clones it via `cloneNode(true)`, removes the copied `.dragging` class, and appends the clone to `e.currentTarget`. |
| **5. Drag Completion Cleanup** | `.draggable-item` (`dragend`) | Strips `.dragging` from the original inventory card whether the drop succeeded or was canceled. |

### Key JavaScript Concepts Demonstrated
* **HTML5 Drag and Drop Lifecycle**: Coordinating source events (`dragstart`, `dragend`) and target events (`dragover`, `dragleave`, `drop`) across multiple elements via `NodeList.forEach()`.
* **DataTransfer Payload Persistence**: Passing custom `data-id` identifiers cleanly across decoupled drag and drop listeners using `setData()` and `getData()`.
* **Default Browser Behavior Override**: Calling `e.preventDefault()` in `dragover` and `drop` handlers to authorize drop acceptance.
* **Non-Destructive DOM Cloning**: Using `cloneNode(true)` alongside `.classList.remove("dragging")` to duplicate cards into departmental zones at full contrast while keeping the source inventory unchanged.
* **State-Driven CSS Feedback**: Toggling `.dragging` and `.drag-over` dynamically via `classList` on `e.target` and `e.currentTarget`.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Drag any card from **Unsorted Inventory** over **Needs Review**, **Complete**, or **Archived** to observe the active drag fade and green drop-zone highlight.
4. Release the card inside a target zone to append a clean clone while keeping the original asset intact in **Unsorted Inventory**.
5. *(Optional)* Open `Example/index.html` or `Example/enhanced_with_jquery/index.html` to compare the vanilla JavaScript and jQuery reference demos, or review `Documents/Assignment #8 Instructions.pdf` for the full assignment guide.