# Project 10: Customized Video Player
# Digital Sound and Audio

## Overview

This assignment builds upon the textbook's *World's Ugliest Video Player* (Chapter 10 / Video and Audio material, pp. 289–305) of *HTML5: The Missing Manual, 2nd Edition*. The application customizes the HTML5 video player layout, controls, and styling while maintaining a unified coursework portal, external stylesheet and script architecture, and bidirectional navigation.

---

## Live Preview

### Updated Homework Home Page (`index.html`)
![Chris Grimm's Homework Home Page](Images/preview1.png)

### Customized HTML5 Video Player (`UglyPlayer.html`)
![Customized HTML5 Video Player](Images/preview2.png)

---

## Project Structure

```text
Project 10 - Digital Sound and Audio/
├── Documents/
│   └── Project #10 Instructions.pdf
├── Images/
│   ├── preview1.png
│   └── preview2.png
├── Videos/
│   ├── butterfly.mp4
│   └── butterfly.webm
├── index.html
├── README.md
├── script.js
├── SoundEffects.html
├── style.css
└── UglyPlayer.html
```

---

## File Directory

### Web Source Files
* **`index.html`**: The root coursework portal defining the responsive two-column layout, interactive DOM event handlers, and directory links to published assignments including Project #10 (`UglyPlayer.html`).
* **`UglyPlayer.html`**: The dedicated project page featuring a consistent site header, return navigation link to the home page, responsive container, customized playback controls, and real-time progress bar tracking.
* **`SoundEffects.html`**: The previous week's Project #9 canvas and audio simulation page, maintained for portfolio continuity.
* **`style.css`**: The master external stylesheet servicing all pages, managing fluid layout columns, theme colors, button interactions, video container sizing, and customized player styles (`#durationBar`, `#positionBar`, `#bufferBar`).
* **`script.js`**: The consolidated client-side script managing time-of-day greetings, Canvas drawing graphics, Bouncing Ball physics, and Project #10 video playback controls (`play()`, `pause()`, `stop()`, `speedUp()`, `slowDown()`, `normalSpeed()`, and `progressUpdate()`).

### Video Assets (`Videos/`)
* **`Videos/butterfly.mp4`**, **`Videos/butterfly.webm`**: Multi-format video streams loaded into the customized HTML5 player.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #10 Instructions.pdf`**: Official assignment requirements specifying the starting point, player customization rules, five distinct alterations, consistent headers, and navigation links.
* **`Images/preview1.png`**: Browser screenshot of the updated `index.html` coursework portal with the Project #10 link.
* **`Images/preview2.png`**: Browser screenshot of the deployed `UglyPlayer.html` customized video player.

---

## Live Deployment & Validation Links

* [Live Student Server URL (Project #10)](http://157.245.246.41:8014/UglyPlayer.html)
* [Live Student Server URL (Home Page)](http://157.245.246.41:8014/index.html)
* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation satisfies all Project #10 criteria:

| Requirement | Textbook Reference | Implementation Details & Methods |
| :--- | :--- | :--- |
| **1. Consistent Header** | Course Guidelines | Applied the identical `<h1>Chris Grimm's Home Page</h1>` header across `index.html` and `UglyPlayer.html`. |
| **2. Player Customization** | pp. 289–305 | Implemented five distinct visual and structural alterations to upgrade the default player appearance. |
| **3. Navigation Links** | Course Guidelines | Established bidirectional navigation linking `index.html` to `UglyPlayer.html` and vice versa. |
| **4. External Architecture** | Course Standards | Maintained strict separation of concerns by placing all styles in `style.css` and scripts in `script.js`. |
| **5. Video Source Files** | pp. 289–291 | Configured dual-format video sources (`butterfly.mp4`, `butterfly.webm`) inside the `Videos/` directory. |

---

## Submission Details

* **Live URL:** <http://157.245.246.41:8014/UglyPlayer.html>
* **5 Player Alterations:**
  1. **Customized Video Border & Shadow:** Replaced the double light-gray border with a `2px` cyan border (`#38bdf8`), `12px` rounded corner radius, and a dark drop shadow (`box-shadow`).
  2. **Enlarged Responsive Container:** Increased the maximum container width from `445px` to `600px` with clean vertical spacing and fluid scaling.
  3. **Styled Duration Bar Track:** Upgraded the duration bar container with a dark-slate background (`#0f172a`), `1px` cyan border, rounded edges, and internal shadow clipping.
  4. **Gradient Progress Fill:** Replaced the plain steelblue fill with a blue-to-cyan gradient (`#0284c7` to `#38bdf8`) paired with real-time tracking typography.
  5. **Enhanced Control Buttons:** Upgraded the control buttons with theme background colors (`#38bdf8`), bold typography, rounded corners, and hover elevation effects.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Ensure `index.html`, `UglyPlayer.html`, `SoundEffects.html`, `style.css`, and `script.js` remain alongside the `Videos/` folder in the same directory structure.
3. Open `index.html` or `UglyPlayer.html` locally in any modern web browser, or visit the live deployment at <http://157.245.246.41:8014/UglyPlayer.html>.