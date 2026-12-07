# Project 2: Library Volunteer Application Form
# Using IDE for HTML Development and Advanced HTML Forms

## Overview

This assignment demonstrates the implementation of HTML5 web forms, semantic input types, regular expression pattern validation, and client-side JavaScript fallback validation. Adapted from the baseline *Zookeeper Application Form* starter package, the application models a **Library Volunteer Application Form** deployed to a URL-safe `Chapter04` server directory.

---

## Live Preview

![Library Volunteer Application Form](Images/preview.png)

---

## Project Structure

```text
Project 2 - Using IDE for HTML Development and Advanced HTML Forms/
├── Assignment/
│   ├── modernizr-latest.js
│   ├── ZooKeeperForm_Revised.html
│   └── ZookeeperForm.css
├── Documents/
│   └── Project #2 Instructions.pdf
├── Images/
│   └── preview.png
├── week2project2.html
└── README.md
```

---

## File Directory

### Web Source Files
* **`week2project2.html`**: The modified Library Volunteer Application Form featuring custom HTML5 input validation attributes, regex patterns, placeholders, and JavaScript fallback logic.

### Assignment Starter Package (`Assignment/`)
* **`Assignment/ZookeeperForm.css`**: External stylesheet providing typography, fieldset framing, inline-block label alignment, and focus/input dimensions.
* **`Assignment/modernizr-latest.js`**: Modernizr v2.6.3 library used to detect native browser support for HTML5 form attributes (`Modernizr.input.required`).
* **`Assignment/ZooKeeperForm_Revised.html`**: Baseline starter HTML form provided by the instructor prior to organization customization and validation enhancements.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #2 Instructions.pdf`**: Official assignment specifications, URL naming standards, form validation requirements, live deployment links, and front-end verification screenshot.
* **`Images/preview.png`**: Browser screenshot of the deployed `week2project2.html` form on the student server.

---

## Resources & Reference Materials

The following instructional video was utilized to review HTML5 form controls, client-side validation attributes, regular expression patterns, and the client-server publishing workflow:

**HTML5 Forms & Validation:**
* [Week 2 - Using HTML Forms and the Client Server Relationship on the Internet](https://www.youtube.com/watch?v=FWSqoaunFmQ)

---

## Live Deployment & Validation Links

* [Live Student Server URL](http://157.245.246.41:8014/Chapter04/week2project2.html)
* [W3C Markup Validation Service](https://validator.w3.org/)

---

## Technical Summary & Requirements Implementation

The form adapts the starter template to fulfill all Project #2 specifications across six core stages:

| Stage | Feature / Element | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. URL-Safe Directory** | `Chapter04/` | Eliminates folder spaces (`Chapter 04` to `Chapter04`) to comply with standard web server URL conventions. |
| **2. Domain Adaptation** | `<title>`, `<h1>`, `<legend>`, `<label>` | Re-themes the Zookeeper application into a **Library Volunteer Application Form** with eight library-specific volunteer area checkboxes. |
| **3. Input Placeholders** | `placeholder="..."` | Adds user input hints across the `name` (`"Chris Grimm"`), `telephone` (`"6165551234"`), and `email` (`"chrisgrimm@example.com"`) fields. |
| **4. Regex Phone Validation** | `pattern="[0-9]{10}"` & `required` | Enforces mandatory telephone entry restricted strictly to 10 numeric digits with a descriptive `title` tooltip on validation failure. |
| **5. Numeric Step Control** | `<input id="age" step="1">` | Modifies the `age` number input increment from `0.1` (tenths of a year) to `1` (whole-year increments) within a `0` to `120` range. |
| **6. Custom & Fallback JS** | `validateComments()` & `validateForm()` | Enforces a 20-character minimum on `<textarea id="comments">` via `setCustomValidity()` and uses Modernizr to provide required-field fallback checks. |

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `week2project2.html` locally in any modern web browser, or visit the live deployment at <http://157.245.246.41:8014/Chapter04/week2project2.html>.


