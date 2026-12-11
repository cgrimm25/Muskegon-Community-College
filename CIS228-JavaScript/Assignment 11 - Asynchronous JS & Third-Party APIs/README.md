# Assignment 11: Coffee Recommendation Demo
# Asynchronous JS & Third-Party APIs

## Overview

This laboratory assignment implements the **Coffee Recommendation Demo**, an asynchronous web application that fetches random coffee imagery from an external REST API (`https://coffee.alexflipnote.dev/random`) using two approaches: the modern **Native JavaScript Fetch API (`async/await`)** and the classic **jQuery `$.ajax()` utility**. Because the endpoint returns binary image data rather than JSON, `starter.js` handles binary `Blob` responses, converts them via `URL.createObjectURL()`, manages loading and status states, and propagates network or HTTP errors cleanly to `updateUI()`.

---

## Live Preview

### Initial Coffee Recommendation View (`index.html`)
![Assignment 11 - Initial Coffee Recommendation View](Images/preview-initial.png)

### Fetched Coffee Recommendation & Status Banner (`index.html`)
![Assignment 11 - Fetched Coffee Recommendation and Status Banner](Images/preview-output.png)

---

## Project Structure

```text
Assignment 11 - Asynchronous JS & Third-Party APIs/
├── Assignment/
│   ├── assignment.md
│   ├── index.html
│   ├── starter.js
│   └── style.css
├── Documents/
│   └── Assignment #11 Instructions.pdf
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
* **`index.html`**: Semantic HTML5 markup for the Coffee Recommendation Demo providing `#nativeButton` and `#jqueryButton`, `#statusMessage`, `#resultCard`, `#loadingSpinner`, and CDN/local script and stylesheet links.
* **`starter.js`**: Core JavaScript module containing the provided UI utilities (`resetUI`, `setLoadingState`, `updateUI`), `DOMContentLoaded` button listeners, and `fetchCoffeeNative()` and `fetchCoffeeJQuery()` returning `Promise<Blob>`.
* **`style.css`**: Application stylesheet defining the coffee-themed card layout, button states, `.message-box.success` and `.message-box.error` banners, responsive image sizing, and the `.spinner` keyframe animation.

### Student Starter Package (`Assignment/`)
* **`Assignment/assignment.md`**: Guided assignment specification outlining tasks, API endpoint details, and implementation hints.
* **`Assignment/index.html`**: Baseline HTML5 starter markup for the Coffee Recommendation Demo.
* **`Assignment/starter.js`**: Baseline JavaScript starter file with provided UI helpers and task placeholders.
* **`Assignment/style.css`**: Baseline stylesheet for the Coffee Recommendation Demo.

### Reference Demonstration Package (`Example/`)
* **`Example/index.html`**: Upstream demonstration markup comparing binary image retrieval flows.
* **`Example/script.js`**: Upstream demonstration script illustrating Native Fetch and jQuery AJAX patterns.
* **`Example/style.css`**: Upstream demonstration stylesheet.
* **`Example/README.md`**: Upstream lesson walkthrough summarizing the Coffee Recommendation Demo and binary `Blob` handling.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #11 Instructions.pdf`**: Official course assignment prompt detailing tasks, hints, error handling, and the requirements checklist.
* **`Images/preview-initial.png`**: Browser screenshot showing the initial Coffee Recommendation Demo view with both fetch buttons and the loading spinner.
* **`Images/preview-output.png`**: Browser screenshot showing a fetched coffee recommendation card, centered coffee image, metadata, and success status banner.

---

## Resources & Reference Materials

The following course repository and video walkthroughs were utilized to review external API consumption, `Blob` handling, and error propagation:

**Course Repository & Video Resources:**
* [Accessing External APIs Repository](https://github.com/profcorrello/Accessing-External-APIs) – Upstream course repository containing the Coffee Recommendation Demo, starter templates, and assignment instructions.
* [Video Lecture: JavaScript API Usage and Comparison](https://www.youtube.com/watch?v=cHrq-8ds2MM&feature=youtu.be) – Course lecture comparing external API consumption techniques using Native JavaScript `fetch()` and jQuery `$.ajax()`.
* [CIS 228 Live Demo: Coffee API Example](https://www.youtube.com/watch?v=xuwS1RemZk0) – Live demonstration walking through the Coffee Recommendation API integration, binary `Blob` handling, and DOM updates.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`starter.js` wires `#nativeButton` and `#jqueryButton` inside `DOMContentLoaded` and resolves both async flows to `Promise<Blob>`:

| Stage / Function | Trigger / Config | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. UI Preparation** | Before request starts | Calls `resetUI()` and `setLoadingState(true)` to clear prior output, disable buttons, hide `#resultCard`/`#statusMessage`, and display `#loadingSpinner`. |
| **2. `fetchCoffeeNative()`** | `fetch(API_URL)` (`async/await`) | Checks `response.ok` and throws `Error` with `response.status` on non-OK HTTP responses; returns `await response.blob()` and re-throws errors on failure. |
| **3. `fetchCoffeeJQuery()`** | `$.ajax()` wrapped in `Promise` | Uses `url: API_URL`, `method: 'GET'`, and `xhr` returning an `XMLHttpRequest` with `xhr.responseType = 'blob'`; resolves `imageBlob` in `success` and rejects an `Error` in `error`. |
| **4. UI Resolution** | `updateUI(success, blob, err)` | Calls `setLoadingState(false)`; on success creates an object URL with `URL.createObjectURL(imageBlob)`, populates `#resultCard`, and shows `#statusMessage`; on failure displays `❌ Error: ${errorMessage}`. |

### Key JavaScript & jQuery Concepts Demonstrated
* **Native Fetch API & `async/await`**: Awaiting `fetch(API_URL)` and explicitly checking `response.ok` because `fetch()` only rejects on network failures.
* **Promisifying `$.ajax()`**: Wrapping jQuery AJAX in `new Promise((resolve, reject) => { ... })` so callers can `await` it uniformly with `try/catch`.
* **Binary `Blob` & Object URLs**: Reading binary image payloads via `response.blob()` and `xhr.responseType = 'blob'`, then rendering via `URL.createObjectURL()`.
* **Error Propagation**: Re-throwing or rejecting errors so `DOMContentLoaded` listeners route failures consistently through `updateUI(false, null, error.message)`.

---

## Getting Started

Because this application loads jQuery via CDN and requests images from an external API, an active internet connection is required.

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari) or via a local development server.
3. Test both fetch methods:
   * Click **Native JavaScript (Fetch API)** to test `fetchCoffeeNative()` and verify the spinner, image card, and success message.
   * Click **jQuery ($.ajax)** to test `fetchCoffeeJQuery()` and verify identical UI behavior.
   * *(Optional)* Temporarily point `API_URL` to an invalid endpoint to verify error banner rendering.