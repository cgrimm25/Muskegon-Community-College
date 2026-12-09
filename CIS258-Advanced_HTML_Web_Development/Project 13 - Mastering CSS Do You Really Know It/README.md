# Project 13: Top Apple Producing States
# Mastering CSS Do You Really Know It

## Overview

This assignment completes the Week 11 project focused on CSS selectors, pseudo-elements, structural pseudo-classes, and responsive media queries without altering the provided HTML structure. All visual formatting, `::before` generated text, alternating row styling, responsive breakpoints, and additional CSS enhancements are implemented in `style.css`.

---

## Live Preview

![Top Apple Producing States in the U.S.](Images/preview.png)

---

## Project Structure

```text
Project 13 - Mastering CSS Do You Really Know It/
├── Documents/
│   ├── Project #13 Instructions.pdf
│   └── Reading.pdf
├── Images/
│   └── preview.png
├── index.html
├── README.md
└── style.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: The structural HTML document provided by the instructor, kept unmodified as required.
* **`style.css`**: External stylesheet implementing typography, container borders and drop shadow, centered headline, `::before` state prefix, `:nth-child` row styling, four media query breakpoints, and the `h4 + ol` adjacent sibling rule.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #13 Instructions.pdf`**: Official assignment requirements, styling criteria, and enhancement summary.
* **`Documents/Reading.pdf`**: Course reading notes covering CSS rule anatomy, selectors, combinators, pseudo-classes, and media queries.
* **`Images/preview.png`**: Browser screenshot of the styled `index.html` page.

---

## Resources & Reference Materials

The following reference materials and practice environments were used alongside the Week 11 reading:

**Responsive Design:**
* [Alternating Row Background Colors Upon Resize (YouTube Demonstration)](https://www.youtube.com/watch?v=WZZfjIbKf28)

**CSS Selectors & Combinators:**
* [Element Element Combinator Practice](https://www.w3schools.com/css/tryit.asp?filename=trycss_sel_element_element)
* [Child Combinator Practice](https://www.w3schools.com/css/tryit.asp?filename=trycss_sel_element_gt)
* [Adjacent Sibling Combinator Practice](https://www.w3schools.com/css/tryit.asp?filename=trycss_sel_element_pluss)
* [General Sibling Combinator Practice](https://www.w3schools.com/css/tryit.asp?filename=trycss_sel_element_tilde)
* [Attribute Selector Practice](https://www.w3schools.com/css/tryit.asp?filename=trycss_sel_attribute)

---

## Live Deployment & Validation Links

* [Live Student Server URL](http://157.245.246.41:8014/Project13/index.html)
* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation satisfies all Project #13 requirements:

| Requirement | Implementation Details & Methods |
| :--- | :--- |
| **1. Text Style & Container Border** | Applied a `Segoe UI` sans-serif font stack to `body` and styled `.container` with a `#4caf50` border, rounded corners, and `#83b632` background. |
| **2. Centered Headline** | Centered `h4` with `text-align: center;` and set custom font sizing and color. |
| **3. Generated Content Prefix** | Used `li::before` with `content: "State of ";` to prepend the state label without changing the HTML markup. |
| **4. Alternating Typography & Colors** | Used `:nth-child(odd)` and `:nth-child(even)` on `li` to alternate background colors and apply bold weight to even items. |
| **5. Responsive Media Queries** | Added `@media` rules at `max-width` breakpoints of `1000px`, `900px`, `800px`, and `700px` to update alternating list item background colors across viewport widths. |
| **6. Enhancement 1: Container Box Shadow** | Added `box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.15);` on `.container` for depth. |
| **7. Enhancement 2: Adjacent Sibling Combinator** | Used `h4 + ol` to apply a `25px` top margin when the ordered list immediately follows the `h4` heading. |

---

## Submission Details

* **Live URL:** <http://157.245.246.41:8014/Project13/index.html>
* **Additional Enhancements:**
  1. **Container Box Shadow:** Added `box-shadow` to `.container` to create depth against the page background.
  2. **Adjacent Sibling Combinator (`h4 + ol`):** Applied `margin-top: 25px` to `ol` directly following `h4` to separate the heading from the list.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Ensure `index.html` and `style.css` remain in the same root directory alongside `Documents/` and `Images/`.
3. Open `index.html` locally in any modern web browser, or visit the live deployment at <http://157.245.246.41:8014/Project13/index.html>.