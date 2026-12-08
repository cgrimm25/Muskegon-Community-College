# Project 4: Enhanced Apocalypse Now Article
# Using CSS3, Transitions, and Web Fonts

## Overview

This assignment extends an article-based web page (`week3project2.html`) with advanced Chapter 6 CSS3 features. Built upon the baseline *Apocalypse Now* starter template, the application incorporates five distinct visual and interactive customizations: Google Web Fonts, multi-stop linear gradients and drop shadows, RGBA semi-transparent rounded boxes, image card framing with hover transitions and 2D transforms, and interactive subheading hover effects.

---

## Live Preview

![Apocalypse Now Enhanced Article](Images/preview.png)

---

## Project Structure

```text
Project 4 - Using CSS3, Transitions, and Web Fonts/
├── Assignment/
│   ├── ApocalypsePage_Revised.css
│   ├── ApocalypsePage_Revised.html
│   ├── ImpactLabel.css
│   ├── Metrophobic.css
│   └── ZeroZero.css
├── Documents/
│   └── Project #4 Instructions.pdf
├── Images/
│   ├── human_skull.jpg
│   ├── preview.png
│   ├── quotes_end.png
│   └── quotes_start.png
├── README.md
└── week3project2.html
```

---

## File Directory

### Web Source Files
* **`week3project2.html`**: The customized HTML5 Apocalypse article incorporating Google Web Fonts, semantic structures, and enhanced CSS styling.

### Assignment Starter Package & Stylesheets (`Assignment/`)
* **`Assignment/ApocalypsePage_Revised.css`**: The main external CSS3 stylesheet defining layout columns, gradient headers, rounded box backgrounds, shadows, and interactive hover transitions.
* **`Assignment/ApocalypsePage_Revised.html`**: The original instructor-provided starter template page.
* **`Assignment/ImpactLabel.css`**: External `@font-face` stylesheet defining the `ImpactLabelRegular` and `ImpactLabelReversedRegular` font families.
* **`Assignment/Metrophobic.css`**: External `@font-face` stylesheet defining the `MetrophobicRegular` font family.
* **`Assignment/ZeroZero.css`**: External `@font-face` stylesheet defining the `ZeroZeroIsRegular` font family.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #4 Instructions.pdf`**: Official assignment specifications, enhancement requirements, live deployment links, and front-end verification details.
* **`Images/human_skull.jpg`**: Supporting JPEG photographic image featured inside the span figure card.
* **`Images/preview.png`**: Browser screenshot of the deployed `week3project2.html` page on the student server.
* **`Images/quotes_start.png` & `Images/quotes_end.png`**: Graphic quotation mark assets used within the pull-quote layout.

---

## Live Deployment & Validation Links

* [Live Student Server URL](http://157.245.246.41:8014/Chapter06/Fonts/week3project2.html)
* [W3C Markup Validation Service](https://validator.w3.org/)

---

## Technical Summary & Requirements Implementation

The project implements five distinct Chapter 6 enhancements:

| Enhancement | Feature / Property | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Web Fonts** | Google Fonts API (`Special Elite`, `Oswald`) | Integrates cloud-hosted font stylesheets to style header subtitles and article lead-in text. |
| **2. Gradients & Shadows** | `linear-gradient`, `box-shadow`, `text-shadow` | Replaces the flat header background with a multi-stop linear gradient and adds depth with text and box shadows. |
| **3. Rounded RGBA Boxes** | `rgba()`, `border-radius`, `box-shadow` | Styles pull-quotes and the footer with semi-transparent background alpha-channels and asymmetric rounded corners. |
| **4. Card Framing & Transforms** | `transition`, `transform: scale()` | Frames the skull figure as a card with a hover effect that smoothly enlarges and tilts the image. |
| **5. Interactive Subheadings** | `transition: transform 0.3s ease` | Enhances article subheadings (`h2`) with smooth hover transitions, leveling out rotations and shifting font color. |

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Ensure `week3project2.html` remains alongside the `Assignment/` and `Images/` folders in the same directory structure.
3. Open `week3project2.html` locally in any modern web browser, or visit the live deployment at <http://157.245.246.41:8014/Chapter06/Fonts/week3project2.html>.