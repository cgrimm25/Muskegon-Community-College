# Assignment 9: Advanced Form Validation with jQuery
# jQuery Core & Form Validation

## Overview

This laboratory assignment implements an interactive **Student Registration Portal** demonstrating client-side form validation with **jQuery**. Before permitting form submission, `starter.js` intercepts the `submit` event with `e.preventDefault()`, resets prior error states, and validates four required fields (**Full Name**, **Username**, **Email Address**, and **Password**) against emptiness, minimum length, and regular expression constraints. Invalid fields receive contextual inline `.error-message` warnings, `.error` border/background highlighting, automatic cursor focus on the first invalid input, and live per-field feedback on `blur`.

---

## Live Preview

### Initial Form & Live Blur Validation (`index.html`)
![Assignment 9 - Initial Form and Live Blur Validation](Images/preview-initial.png)

### Validated Submission & Confirmation Alert (`index.html`)
![Assignment 9 - Validated Submission and Success Alert](Images/preview-input.png)

---

## Project Structure

```text
Assignment 9 - jQuery Core & Form Validation/
├── Assignment/
│   ├── assignment.md
│   ├── index.html
│   ├── starter.js
│   └── style.css
├── Documents/
│   └── Assignment #9 Instructions.pdf
├── Example/
│   ├── ajax_demo/
│   │   ├── AJAX_DEMO.md
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── style.css
├── Images/
│   ├── preview-initial.png
│   └── preview-input.png
├── index.html
├── README.md
├── starter.js
└── style.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: Semantic HTML5 registration form containing inputs and `.error-message` containers for Full Name, Username, Email Address, and Password, loading jQuery 3.6.0 via CDN alongside local CSS and JavaScript.
* **`starter.js`**: Core jQuery validation script handling `submit` and live `blur` events, field constraint checks, error state rendering, first-error focus management, success alert confirmation, and form reset.
* **`style.css`**: Application stylesheet defining the centered registration card layout, input focus states, inline `.error-message` styling, and `.error` validation highlights.

### Student Starter Package (`Assignment/`)
* **`Assignment/assignment.md`**: Guided assignment specification outlining objectives, prerequisites, validation rules, deliverables, and the 100-point grading rubric.
* **`Assignment/index.html`**: Baseline HTML5 starter markup for the Student Registration Portal.
* **`Assignment/starter.js`**: Baseline jQuery starter script containing the core `submit` validation logic and placeholder `blur` event listener.
* **`Assignment/style.css`**: Baseline stylesheet defining the registration form layout and error state classes.

### Reference Demonstration Package (`Example/`)
* **`Example/index.html`**: Upstream jQuery form validation demonstration page featuring Name, Email, and Password fields.
* **`Example/script.js`**: Baseline jQuery validation script implementing `submit` and `blur` handlers with a 6-character minimum password rule.
* **`Example/style.css`**: Presentation stylesheet for the baseline form validation demonstration.
* **`Example/README.md`**: Upstream lesson walkthrough summarizing the jQuery validation setup and code snippets.
* **`Example/ajax_demo/index.html`**: Supplementary demonstration page loading jQuery 3.7.1 via CDN to illustrate asynchronous server requests.
* **`Example/ajax_demo/script.js`**: Demonstration script calling `$.ajax()` against the JSONPlaceholder API to update `#statusMessage` and `#resultsArea` dynamically without a page reload.
* **`Example/ajax_demo/style.css`**: Presentation stylesheet defining status banners (`.loading`, `.success`, `.error`) and fetched data cards.
* **`Example/ajax_demo/AJAX_DEMO.md`**: Upstream guide explaining AJAX request flow, callbacks (`success`, `error`, `complete`), and execution steps.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #9 Instructions.pdf`**: Official course assignment prompt detailing validation requirements, deliverables, and rubric point breakdown.
* **`Images/preview-initial.png`**: Browser screenshot showing the Student Registration Portal layout and live `blur` validation feedback on the Full Name input.
* **`Images/preview-input.png`**: Browser screenshot showing a fully validated registration entry triggering the confirmation alert dialog prior to form reset.

---

## Resources & Reference Materials

The following course repository and instructional walkthroughs were utilized to review jQuery selectors, event handling, regular expressions, and asynchronous AJAX patterns:

**Course Repository & Video Resources:**
* [JavaScript, jQuery, and Form Validation Repository](https://github.com/profcorrello/JavaScript-JQuery-and-Form-Validation) – Upstream course repository containing baseline validation strategies, DOM targeting via jQuery, AJAX demonstrations, and starter templates.
* [CIS 228 JavaScript JQuery Form Validation](https://www.youtube.com/watch?v=rARPeeRMJOA&list=PLfFD6-ie4BBUPWxOW-iQtEwtj0gHKHa6F) – Instructor lecture and demonstration covering client-side form validation, jQuery event handlers (`submit`, `blur`), and DOM manipulation for visual error feedback.
* [CIS 228 JavaScript JQuery and Form Validation](https://www.youtube.com/watch?v=KSd7yu4u4-4) – Additional instructor walkthrough detailing the integration of regular expressions (regex) and field constraint logic.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`starter.js` initializes inside `$(document).ready()` and enforces all form validation requirements across `submit` and live `blur` listeners:

| Stage / Field | Event / Rule | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Default Prevention & Reset** | `#registrationForm` (`submit`) | Calls `e.preventDefault()`, clears all `.error-message` text via `.text('')`, strips `.error` from all `<input>` elements, and initializes `isValid = true`. |
| **2. Full Name** | Required | Trims `$('#name').val()` and flags empty values with `Full Name is required.` and `.error`. |
| **3. Username** | Required, min 5 chars | Trims `$('#username').val()`, checking emptiness first and then `username.length < 5`. |
| **4. Email Address** | Required, valid regex | Trims `$('#email').val()`, checking emptiness and validating format with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)`. |
| **5. Password** | Required, min 8 chars | Trims `$('#password').val()`, checking emptiness first and then `password.length < 8`. |
| **6. Submission Resolution** | Success vs. Failure | On pass, displays the confirmation `alert()` and resets the form via `$('#registrationForm')[0].reset()`; on failure, moves focus to `$('.error').first().focus()`. |
| **7. Live Blur Validation** | `#name, #username, #email, #password` (`blur`) | Re-evaluates each individual field as soon as focus leaves it, applying or clearing `.error` and its `.error-message` immediately. |

### Key JavaScript & jQuery Concepts Demonstrated
* **jQuery DOM Ready & Event Binding**: Initializing listeners inside `$(document).ready()` and binding `.on('submit')` and `.on('blur')` handlers.
* **Form Submission Control**: Calling `e.preventDefault()` to halt native page reload and resetting inputs via `$('#registrationForm')[0].reset()`.
* **Chained DOM Manipulation & Focus Management**: Reading trimmed values with `.val().trim()`, toggling `.error` with `.addClass()` / `.removeClass()`, writing inline messages via `.text()`, and targeting `$('.error').first().focus()`.
* **Regular Expression Validation**: Evaluating email syntax client-side using `RegExp.prototype.test()`.
* **Asynchronous Requests (Reference Demo)**: Reviewing `$.ajax()` GET requests with `success`, `error`, and `complete` callbacks in `Example/ajax_demo/`.

---

## Getting Started

Because this application loads jQuery from a CDN, an active internet connection is required to run it in the browser.

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Test the validation rules:
   * Click **Register Account** with blank fields to verify all four required-field error messages and automatic focus on the first invalid input.
   * Click into and out of individual fields (`blur`) to observe live error feedback and real-time clearing once valid values are entered.
   * Enter short values for **Username** (< 5 chars) or **Password** (< 8 chars), or an invalid **Email Address**, to trigger specific constraint warnings.
   * Enter valid data across all four fields and submit to trigger the success confirmation alert and automatic form reset.
4. *(Optional)* Open `Example/index.html` or `Example/ajax_demo/index.html` to explore the baseline validation and jQuery AJAX demos, or review `Documents/Assignment #9 Instructions.pdf` for the full grading rubric.
