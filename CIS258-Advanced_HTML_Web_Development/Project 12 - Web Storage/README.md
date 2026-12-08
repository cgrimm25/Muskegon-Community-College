# Project 12: Saving and Displaying Data with Web Storage
# Web Storage

## Overview

This assignment completes the Week 10 Web Storage project focused on saving and displaying data with HTML5 Web Storage (`localStorage`). It consists of two components: modifying a Canvas Maze game to automatically save and restore player coordinates, and upgrading a data-dump utility page to read and display stored items in a formatted, ordered list.

---

## Live Preview

### Canvas Maze Game (`Maze.html`)
![Canvas Maze Game](Images/preview1.png)

### Local Storage Dump (`FindAllItems.html`)
![Local Storage Dump](Images/preview2.png)

---

## Project Structure

```text
Project 12 - Web Storage/
├── Documents/
│   └── Project #12 Instructions.pdf
├── Images/
│   ├── face.png
│   ├── maze.png
│   ├── preview1.png
│   └── preview2.png
├── Starter/
│   ├── FindAllItems.html
│   ├── Maze.css
│   ├── Maze.html
│   └── Maze.js
├── FindAllItems.css
├── FindAllItems.html
├── FindAllItems.js
├── Maze.css
├── Maze.html
├── Maze.js
└── README.md
```

---

## File Directory

### Web Source Files
* **`Maze.html`**: The main game interface containing the HTML5 Canvas element, reset button, and player sprite element.
* **`Maze.css`**: External stylesheet governing the visual presentation of the maze interface and canvas borders.
* **`Maze.js`**: Core game logic handling movement, collision detection, and `localStorage` integration to save and restore player X and Y coordinates across sessions.
* **`FindAllItems.html`**: Utility page that dumps and displays the contents of the browser's `localStorage` in a numbered list.
* **`FindAllItems.css`**: External stylesheet formatting dumped list items with bold text.
* **`FindAllItems.js`**: External JavaScript logic iterating through `localStorage` keys and appending items to the DOM.

### Reference & Visual Assets (`Documents/`, `Images/`, & `Starter/`)
* **`Documents/Project #12 Instructions.pdf`**: Official assignment requirements specifying auto-save behavior, list formatting, and browser compatibility notes.
* **`Images/face.png`**: Player sprite icon used on the maze canvas.
* **`Images/maze.png`**: Maze background image used for rendering and collision detection.
* **`Images/preview1.png`**: Browser screenshot of the deployed `Maze.html` application.
* **`Images/preview2.png`**: Browser screenshot of the deployed `FindAllItems.html` application.
* **`Starter/`**: Unmodified publisher starter files kept for reference (`FindAllItems.html`, `Maze.css`, `Maze.html`, `Maze.js`).

---

## Live Deployment & Validation Links

* [Live Maze Game URL](http://157.245.246.41:8014/Chapter10/Maze.html)
* [Live Local Storage Dump URL](http://157.245.246.41:8014/Chapter10/FindAllItems.html)
* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation satisfies all Project #12 criteria and resolves legacy browser issues:

| Requirement / Bug Fix | Implementation Details & Methods |
| :--- | :--- |
| **1. Save Player Position** | Removed the legacy `confirm()` dialog from `window.onbeforeunload` so `localStorage.setItem()` saves coordinates automatically when leaving the page. |
| **2. Global Variable Scoping** | Removed local `var` declarations for `x` and `y` inside `window.onload` so global coordinate variables stay in sync with keyboard handlers. |
| **3. Infinite Loop Prevention** | Passed the function reference directly to `setTimeout(drawFrame, 10)` rather than using a string call. |
| **4. Collision Box Eraser** | Updated the canvas trail eraser rectangle to `16x16` pixels to prevent edge pixels from trapping the sprite. |
| **5. Scrolling Prevention** | Added `e.preventDefault()` inside `processKey()` for arrow keys so the page does not scroll during gameplay. |
| **6. Numbered, Bold List Output** | Updated `FindAllItems.html` to use `<ol id="itemList">` and styled `#itemList` in `FindAllItems.css` with `font-weight: bold;`. |
| **7. Separation of Concerns** | Moved inline styles and `<script>` blocks from `FindAllItems.html` into `FindAllItems.css` and `FindAllItems.js`. |

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Ensure `Maze.html`, `Maze.css`, `Maze.js`, `FindAllItems.html`, `FindAllItems.css`, `FindAllItems.js`, and `README.md` reside in the root directory alongside `Documents/`, `Images/`, and `Starter/`.
3. Because `localStorage` behaves inconsistently over `file://` URLs in some browsers, open the files through a local development server (such as VS Code Live Server) or visit the live deployments at <http://157.245.246.41:8014/Chapter10/Maze.html> and <http://157.245.246.41:8014/Chapter10/FindAllItems.html>.