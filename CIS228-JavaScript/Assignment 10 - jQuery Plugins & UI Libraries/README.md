# Assignment 10: Student Portfolio
# jQuery Plugins & UI Libraries

## Overview

This laboratory assignment implements a responsive **Personal Portfolio Landing Page** using **Bootstrap 5** and **jQuery**. Built around a navigation bar, hero section, three-column skill card grid (`My Core Skills`), and contact form (`Get In Touch`), `starter.js` initializes inside `$(document).ready()` to collapse `.hidden-content` panels on load, disable native HTML5 validation popups (`novalidate`) in favor of custom jQuery handling, smoothly toggle card details via event delegation (`.on('click', '.learn-more-btn', ...)` with `.closest('.card')`, `.find('.hidden-content')`, and `.slideToggle()`), and validate `#emailInput` on form submission with inline `#emailError` feedback, focus management, success alert, and form reset.

---

## Live Preview

### Initial Landing Page Layout (`index.html`)
![Assignment 10 - Initial Landing Page Layout](Images/preview-initial.png)

### Expanded Feature Cards & Email Validation (`index.html`)
![Assignment 10 - Expanded Feature Cards and Email Validation](Images/preview-output.png)

---

## Project Structure

```text
Assignment 10 - Using jQuery and Bootstrap
├── Assignment/
│   ├── assignment.md
│   ├── index.html
│   ├── starter.js
│   └── style.css
├── Documents/
│   └── Assignment 10 Instructions.pdf
├── Example/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── style.css
├── Images/
│   ├── preview-initial.png
│   └── preview-output.png
├── index.html
├── README.md
├── starter.js
└── style.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: Responsive HTML5 portfolio page structuring the navbar, `#home` hero banner, `#features` three-card grid, and `#contact` form using Bootstrap 5.3.3 classes, loading Bootstrap CSS/JS and jQuery 3.7.1 via CDN alongside `style.css` and `starter.js`.
* **`starter.js`**: Core jQuery script hiding `.hidden-content` on load, setting `novalidate` on `#contactForm`, toggling skill card details via delegated click events and `.slideToggle()`, and validating `#emailInput` on `submit`.
* **`style.css`**: Custom stylesheet defining `.hero-section` styling, `.hidden-content` card detail appearance, and `.error-message` spacing/typography.

### Student Starter Package (`Assignment/`)
* **`Assignment/assignment.md`**: Guided assignment specification outlining the three core tasks, setup instructions, and jQuery implementation hints.
* **`Assignment/index.html`**: Baseline HTML5 starter markup for the Personal Portfolio Landing Page.
* **`Assignment/starter.js`**: Baseline jQuery starter script with an empty `$(document).ready()` block for student tasks.
* **`Assignment/style.css`**: Baseline stylesheet including `.hero-section`, `.hidden-content`, `.error-message`, and `#start-btn:hover`.

### Reference Demonstration Package (`Example/`)
* **`Example/index.html`**: Upstream Bootstrap and jQuery demonstration page showcasing a responsive card grid and interactive tabs.
* **`Example/script.js`**: Upstream demonstration script binding tab and card click handlers to log events, show alerts, and briefly toggle `.card-clicked-effect`.
* **`Example/style.css`**: Presentation stylesheet for the upstream demonstration page.
* **`Example/README.md`**: Upstream lesson walkthrough summarizing the live demo and assignment goals.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment 10 Instructions.pdf`**: Official course assignment instructions covering responsiveness, interactivity, contact form validation, and jQuery hints.
* **`Images/preview-initial.png`**: Browser screenshot showing the initial portfolio layout with collapsed skill cards and an unsubmitted contact form.
* **`Images/preview-output.png`**: Browser screenshot showing all three **My Core Skills** cards expanded via `.slideToggle()` and `#emailError` displaying `Please enter your email address.` on an empty email submission.

---

## Resources & Reference Materials

The following course repository and video walkthrough were utilized to review Bootstrap 5 grid layout and jQuery event/animation methods:

**Course Repository & Video Resources:**
* [jQuery and Bootstrap Repository](https://github.com/profcorrello/JQuery-and-Bootstrap) – Upstream course repository containing the responsive Bootstrap and jQuery live demonstration, starter templates, and assignment instructions.
* [CIS 228 Modern JavaScript Frameworks](https://www.youtube.com/watch?v=VSa8NS9UncQ&feature=youtu.be) – Course lecture and demonstration covering modern JavaScript libraries and frameworks, Bootstrap integration, and jQuery interactivity.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`starter.js` executes inside `$(document).ready()` to coordinate initial DOM setup, delegated card animation, and contact form email validation:  \vert{} Stage / Feature \vert{} Event / Target \vert{} Implementation Details & Behavior \vert{} \vert{} :--- \vert{} :--- \vert{} :--- \vert{} \vert{} **1. Initial Setup** \vert{} `$(document).ready()` | Calls `$('.hidden-content').hide()` so skill card details start collapsed and sets `novalidate` on `#contactForm` via `.attr('novalidate', 'novalidate')`. \vert{} \vert{} **2. Feature Card Toggle** \vert{} `#features` (`click` delegated to `.learn-more-btn`) \vert{} Traverses up with `$(this).closest('.card')`, locates `.find('.hidden-content')`, and toggles visibility smoothly with `.slideToggle()`. |
| **3. Form Interception & Reset** | `#contactForm` (`submit`) | Calls `event.preventDefault()` to stop page reload and clears prior text in `#emailError` via `.text('')`. |
| **4. Email Validation & Submit** | `#emailInput` (`trim() === ''`) | If empty, writes `Please enter your email address.` into `#emailError` and focuses `$('#emailInput')`; otherwise shows an `alert()` confirmation and resets the form via `$('#contactForm')[0].reset()`. |

### Key JavaScript & jQuery Concepts Demonstrated
* **Event Delegation & Scoped Traversal**: Binding `#features` with `.on('click', '.learn-more-btn', ...)` and navigating cleanly with `.closest()` and `.find()`.
* **Animated Visibility**: Using jQuery's `.hide()` and `.slideToggle()` for smooth expand/collapse transitions.
* **Form Submission Control & Validation**: Preventing default submission with `event.preventDefault()`, trimming input values with `.val().trim()`, focusing invalid fields, and resetting forms via `.reset()`.
* **Bootstrap 5 + jQuery CDN Ordering**: Loading jQuery 3.7.1 before the Bootstrap 5.3.3 bundle and custom `starter.js`.

---

## Getting Started

Because this application loads Bootstrap 5 and jQuery via CDN, an active internet connection is required to run it in the browser.

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Test the interactive features:
   * Resize the browser window to see the Bootstrap navbar collapse and `.col-md-4` skill cards stack responsively.
   * Click **Learn More** on any skill card under **My Core Skills** to smoothly expand or collapse its detail panel.
   * Scroll to **Get In Touch** and click **Send Message** with **Email Address** left blank to verify `#emailError` and focus on `#emailInput`.
   * Enter an email address and click **Send Message** to see the confirmation alert and automatic form reset.
4. *(Optional)* Open `Example/index.html` to inspect the upstream Bootstrap and jQuery demo, or review `Documents/Assignment 10 Instructions.pdf` for full assignment details.