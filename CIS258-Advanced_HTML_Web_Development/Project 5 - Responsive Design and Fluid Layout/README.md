# Project 5: Responsive Homework Home Page
# Responsive Design and Fluid Layout

## Overview

This assignment upgrades the CIS-258 homework home page (`index.html`) into a responsive layout based on Chapter 7 of *HTML5: The Missing Manual*. The page implements a percentage-based fluid two-column design, relative REM typography across three distinct sizes, and a mobile media query targeting screen widths of `384px` or smaller to restyle and stack columns vertically.

---

## Live Preview

![Chris Grimm's Responsive Homework Home Page](Images/preview.png)

---

## Project Structure

```text
Project 5 - Responsive Design and Fluid Layout/
├── Documents/
│   └── Project #5 Instructions.pdf
├── Images/
│   └── preview.png
├── index.html
├── style.css
└── README.md
```

---

## File Directory

### Web Source Files
* **`index.html`**: The root homework home page containing the semantic row wrapper, fluid column containers (`.col1` and `.col2`), coursework directory navigation links, and styled content boxes.
* **`style.css`**: The external stylesheet defining global `box-sizing: border-box`, fluid column widths, percentage margins, REM typography rules, clearfix logic, and the `384px` responsive media query.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #5 Instructions.pdf`**: Official assignment instructions detailing requirements for columns, margins, typography, and media query breakpoints.
* **`Images/preview.png`**: Browser screenshot of the deployed `index.html` page on the student server.

---

## Resources & Reference Materials

The following instructional video was utilized to review responsive design principles, fluid column math, and CSS media query implementation:

**Responsive Design & Media Queries:**
* [Welcome to Week 4 - Responsive Design Using HTML5 and CSS](https://www.youtube.com/watch?v=RElq0Av1A9Q)

---

## Live Deployment & Validation Links

* [Live Student Server URL](http://157.245.246.41:8014/index.html)
* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation satisfies all five Chapter 7 responsive design specifications:

| Requirement | Textbook Reference | Implementation Details & Selector Rules |
| :--- | :--- | :--- |
| **1. Unequal Columns** | pp. 222–223 | Built with an asymmetric fluid layout: `.col1` is set to `28.6%` and `.col2` is set to `68.6%`, avoiding a 50%/50% split. |
| **2. Column Margins** | pp. 223–225 | Applied `margin-right: 2.8%` to `.col1`, resulting in a total row width of `28.6% + 2.8% + 68.6% = 100%`. |
| **3. REM Text Sizes** | pp. 228–230 | Defined three distinct scalable text sizes: `1rem` on `body`, `1.25rem` on `h2`, and `1.8rem` on `h1`. |
| **4. Color Shift at ≤ 384px** | p. 235 | An `@media screen and (max-width: 384px)` query switches `.col1` background to `#3b0764` and `.col2` background to `#064e3b`. |
| **5. Column Stacking at ≤ 384px** | p. 238 | Inside the `384px` media query, `float: none;`, `width: auto;`, and `margin-right: 0;` remove floats and stack columns vertically. |

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Ensure `index.html` and `style.css` remain in the same root directory.
3. Open `index.html` locally in any modern web browser, or visit the live deployment at <http://157.245.246.41:8014/index.html>.
