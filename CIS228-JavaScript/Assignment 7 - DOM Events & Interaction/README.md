# Assignment 7: Advanced DOM Event Handling Lab
# DOM Events & Interaction

## Overview

This laboratory assignment demonstrates advanced client-side JavaScript event handling patterns within an interactive **Component Interaction Dashboard**. Moving beyond basic individual element listeners, `assignment.js` implements three scalable, performance-focused architectures: a custom `debounce()` utility for rapid search input handling, parent-level **Event Delegation** using `e.target.closest()` for feature cards, and unified **Pointer Events** with pointer capture and bubbling `CustomEvent` dispatching (`swipeMove` and `swipe`) for directional drag gestures.

---

## Live Preview

### Dashboard & Feature Cards (`index.html`)
![Assignment 7 - Dashboard and Feature Cards](Images/preview-initial.png)

### Pointer Interaction & Event Log (`index.html`)
![Assignment 7 - Pointer Interaction and Event Log](Images/preview-output.png)

---

## Project Structure

```text
Assignment 7 - DOM Events & Interaction/
├── Assignment/
│   ├── index.html
│   ├── starter.js
│   └── styles.css
├── Documents/
│   └── Assignment #7 Instructions.pdf
├── Example/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── styles.css
├── Images/
│   ├── preview-initial.png
│   └── preview-output.png
├── assignment.js
├── index.html
├── README.md
└── styles.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: Semantic HTML5 host document rendering the Component Interaction Dashboard, including `#feature-search`, the `#feature-cards` grid with `data-feature` attributes, `#drag-handle`, and the `#log-list` interaction log.
* **`assignment.js`**: Core client-side JavaScript implementing the debounced search handler, delegated card button click handler, pointer tracking with `setPointerCapture()`, and bubbling custom `swipe` event dispatching.
* **`styles.css`**: Application stylesheet styling the dashboard card layout, search section, feature grid flexbox cards, dashed drag handle, and interaction log panel.

### Student Starter Package (`Assignment/`)
* **`Assignment/index.html`**: Unmodified baseline assignment markup provided with the lab package.
* **`Assignment/starter.js`**: Original assignment JavaScript template containing the three structural `TODO` blocks for debouncing, delegation, and pointer/custom events.
* **`Assignment/styles.css`**: Original baseline stylesheet provided for the dashboard.

### Reference Demonstration Package (`Example/`)
* **`Example/index.html`**: Upstream interactive course enrollment dashboard demonstrating parent-level event delegation on `#card-container`.
* **`Example/script.js`**: Demonstration script analyzing `e.target`, `e.currentTarget`, and `e.target.closest('.card')` with detailed DevTools console logging.
* **`Example/styles.css`**: Presentation stylesheet for the upstream event delegation demonstration.
* **`Example/README.md`**: Upstream instructor lesson guide covering event propagation phases, bubbling, delegation patterns, and further study challenges.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #7 Instructions.pdf`**: Official assignment guide outlining required concepts (Event Delegation, Debouncing, Pointer & Custom Events) and step-by-step implementation criteria.
* **`Images/preview-initial.png`**: Browser screenshot displaying the Component Interaction Dashboard header, debounced search input, and all four Available Features cards.
* **`Images/preview-output.png`**: Browser screenshot displaying the Pointer/Drag Interaction handle and populated Interaction Log recording debounced searches, directional `swipe` completions (`left`, `right`, `up`), and all four delegated feature selections.

---

## Resources & Reference Materials

The following course repository and lecture presentation were utilized to review event propagation, delegation, debouncing, and unified pointer interactions:

**Course Repository & Video Resources:**
* [DOM Events and Interactions Example Repository](https://github.com/profcorrello/Lab-Assignments---DOM-Events-and-Interactions) – Upstream course repository containing the baseline event delegation demonstration, event object analysis, and assignment starter templates.
* [CIS 228 DOM Events and Interactions Presentation](https://www.youtube.com/watch?v=vo45Z6MuKK8) – Course lecture and demonstration presentation covering event propagation, bubbling phases, delegation patterns, and performance optimization techniques.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`assignment.js` implements all three advanced event patterns inside a `DOMContentLoaded` bootstrap block and logs every resolved interaction safely to `#log-list` via `.textContent`:

| Feature / Stage | Trigger / Listener | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Debounced Search** | `#feature-search` (`input`) | Wraps `searchHandler` in a custom `debounce(func, delay)` utility (`300ms` delay) that clears and resets a timer on each keystroke so `Searched: ${query}` logs only after typing pauses. |
| **2. Event Delegation** | `#feature-cards` (`click`) | Attaches a single listener to the parent container, checks `e.target.closest(".card-button")`, traverses to `.feature-card`, extracts `card.dataset.feature`, and logs `Feature selected: ${featureId}`. |
| **3. Pointer Capture Start** | `#drag-handle` (`pointerdown`) | Prevents default browser drag behavior, stores `startX` and `startY`, sets `isDragging = true`, and invokes `e.target.setPointerCapture(e.pointerId)`. |
| **4. Active Drag Tracking** | `#drag-handle` (`pointermove`) | Dispatches a bubbling `CustomEvent("swipeMove", { detail: { moving: true }, bubbles: true })` while `isDragging` is active. |
| **5. Swipe Direction Resolution** | `#drag-handle` (`pointerup`) | Compares horizontal (`diffX`) vs. vertical (`diffY`) displacement to classify the primary gesture (`left`, `right`, `up`, `down`) and dispatches a bubbling `CustomEvent("swipe", { detail: { direction }, bubbles: true })`. |
| **6. Custom Event Listener** | `document` (`swipe`) | Captures the bubbled `swipe` event at the document level and appends `Swipe finished: ${e.detail.direction}` to `#log-list`. |

### Key JavaScript Concepts Demonstrated
* **Event Delegation**: Handling clicks across multiple feature cards with a single parent container listener for better scalability and memory efficiency.
* **DOM Ancestry Lookup (`closest()`)**: Reliably matching clicked buttons and locating their enclosing `.feature-card` element to read `data-*` attributes via `dataset`.
* **Execution Debouncing**: Using closures with `clearTimeout()` and `setTimeout()` to rate-limit high-frequency `input` events.
* **Unified Pointer Events & Capture**: Handling mouse, touch, and stylus input uniformly through `pointerdown`, `pointermove`, and `pointerup` with `setPointerCapture()`.
* **Decoupled Custom Events**: Constructing and dispatching bubbling `CustomEvent` payloads (`detail`) via `dispatchEvent()` for document-level consumption.
* **Safe DOM Injection (`textContent`)**: Appending dynamic log entries with `document.createElement("li")` and `.textContent` to avoid `innerHTML` injection risks.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Press **F12** (or right-click → **Inspect**) and open the **Console** tab to observe detailed event logs alongside the on-page Interaction Log.
4. Test all three interactive sections:
   * Type into **Search Features** and pause briefly to observe debounced logging.
   * Click **Use** on any of the four **Available Features** cards to trigger the delegated container listener.
   * Click and drag the yellow **Pointer/Drag Interaction** handle in any direction and release to trigger a custom `swipe` event.
5. *(Optional)* Open `Example/index.html` to view the baseline Event Delegation demo, or review `Documents/Assignment #7 Instructions.pdf` for the full assignment guide.