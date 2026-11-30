# Assignment 11 - Accessing External APIs with Fetch and jQuery

## Overview
The Coffee Recommendation Demo is an asynchronous web application that fetches random coffee imagery from an external REST API (`https://coffee.alexflipnote.dev/random`) using two distinct approaches: the modern **Native JavaScript Fetch API (`async/await`)** and the classic **jQuery `$.ajax()` utility**. Because the endpoint returns raw binary image data rather than JSON, the application demonstrates handling binary `Blob` responses, converting them into renderable object URLs, managing loading states, and propagating network or HTTP errors cleanly to the UI.

---

## Instructor Resources & Video Walkthroughs

* [Accessing External APIs Repository](https://github.com/profcorrello/Accessing-External-APIs) – Upstream course repository containing the Coffee Recommendation Demo, starter templates, and assignment instructions.
* [Video Lecture: JavaScript API Usage and Comparison](https://www.youtube.com/watch?v=cHrq-8ds2MM&feature=youtu.be) – Course lecture comparing external API consumption techniques using Native JavaScript `fetch()` and jQuery `$.ajax()`.
* [CIS 228 Live Demo: Coffee API Example](https://www.youtube.com/watch?v=xuwS1RemZk0) – Live demonstration walking through the Coffee Recommendation API integration, binary `Blob` handling, and DOM updates.

---

## File Directory

### Primary Application Objects (`/`)
* **`index.html`**: The semantic HTML structure for the Coffee Recommendation Demo, providing trigger buttons for both Native Fetch and jQuery AJAX, a status message container, a hidden result card, a loading spinner, and CDN/local script links.
* **`starter.js`**: The primary JavaScript file containing the provided UI utility functions (`resetUI`, `setLoadingState`, `updateUI`), `DOMContentLoaded` event listeners, and the completed asynchronous implementations of `fetchCoffeeNative()` and `fetchCoffeeJQuery()`.
* **`style.css`**: The application stylesheet defining the coffee-themed layout, button states, result card styling, success/error message boxes, and the CSS keyframe loading spinner.
* **`README.md`**: Project documentation covering the directory layout, program execution flow, key concepts, and usage instructions.

### Documentation Materials (`Docs/`)
* **`Assignment 11 Instructions.pdf`**: Official assignment instructions outlining the API endpoint, task requirements for Native Fetch and jQuery AJAX, implementation hints, and the requirements checklist.

### Reference Demonstration Package (`Example/`)
* **`assignment/`**
  * **`assignment.md`**: Original Markdown instructions and hints guide for the API assignment.
  * **`index.html`**, **`starter.js`**, **`style.css`**: The unmodified starter template files provided for the assignment.
* **`demo/`**
  * **`index.html`**, **`script.js`**, **`style.css`**: Upstream demonstration files showcasing a baseline comparison between Native `fetch()` and jQuery `$.ajax()` for binary image retrieval.
* **`/` (Example Root)**
  * **`README.md`**: Upstream lesson overview explaining the Coffee Recommendation Demo architecture and binary image handling.
  * **`.gitignore`**: Standard repository ignore rules.

---

## Technical Program Flow & Execution Summary

This application coordinates asynchronous network requests and DOM state transitions across five main phases:

### Phase 1: Initialization & Event Binding (`DOMContentLoaded`)
Once the DOM finishes loading, `starter.js` binds asynchronous `click` event listeners to `#nativeButton` and `#jqueryButton`. Each listener wraps its respective fetch function in a `try/catch` block, passing resolved `Blob` data to `updateUI(true, imageBlob)` on success or passing `error.message` to `updateUI(false, null, error.message)` on failure.

### Phase 2: UI Reset & Loading State
Before either network request executes, the script invokes `resetUI()` to clear previous image sources and metadata, followed by `setLoadingState(true)` to disable the buttons, hide any prior status or result cards, and display `#loadingSpinner`.

### Phase 3: Native Fetch API Execution (`fetchCoffeeNative`)
When triggered via `#nativeButton`, `fetchCoffeeNative()` awaits `fetch(API_URL)` inside a `try/catch` block. Because `fetch()` only rejects on network failures, the function explicitly checks `response.ok` and throws an `Error` containing `response.status` for HTTP errors. On a valid response, it converts the binary body using `await response.blob()` and returns the `Blob`. Any caught error is re-thrown to the calling listener.

### Phase 4: jQuery AJAX Execution (`fetchCoffeeJQuery`)
When triggered via `#jqueryButton`, `fetchCoffeeJQuery()` returns a `new Promise((resolve, reject) => { ... })` so the click listener can `await` it identically to the native function. Inside the executor, it calls `$.ajax()` with a custom `xhr` factory function that creates an `XMLHttpRequest` with `xhr.responseType = "blob"`, ensuring jQuery delivers raw binary data instead of attempting to parse text. The `success` callback resolves the promise with the `imageBlob`, while the `error` callback rejects it with a descriptive `Error`.

### Phase 5: UI Resolution (`updateUI`)
After either promise settles, `updateUI()` disables the spinner via `setLoadingState(false)`. On success, it converts the binary `Blob` into a temporary browser URL via `URL.createObjectURL(imageBlob)`, injects it into `#coffeeImage`, populates the simulated coffee metadata, reveals `#resultCard`, and displays a green success banner. On failure, it hides `#resultCard` and displays the propagated error message inside `#statusMessage`.

---

## Key JavaScript Concepts Demonstrated

* **Native Fetch API & `async/await`**: Writing readable asynchronous request flows while explicitly checking `response.ok` to catch HTTP status errors (e.g., 404 or 500) that `fetch()` does not automatically reject.
* **Promisifying jQuery `$.ajax()`**: Wrapping callback-based jQuery AJAX calls inside a `new Promise` constructor so callers can consume both Native and jQuery implementations with uniform `async/await` and `try/catch` syntax.
* **Binary `Blob` & XHR Handling**: Retrieving non-text API responses via `response.blob()` (Fetch) and `xhr.responseType = "blob"` (jQuery/XMLHttpRequest), then rendering them in the DOM using `URL.createObjectURL()`.
* **Centralized Error Propagation**: Re-throwing errors from `fetchCoffeeNative()` and rejecting promises in `fetchCoffeeJQuery()` so UI error rendering stays cleanly decoupled inside the event listeners and `updateUI()`.

---

## Getting Started

Because this application loads jQuery via CDN and fetches images from an external REST API, an active internet connection is required. Running the page through a local HTTP server (such as VS Code's Live Server or integrated browser) is recommended to avoid `file://` CORS restrictions.

1. **Clone or Download** this repository to your local machine.
2. **Launch the Application** by opening `index.html` via a local development server (e.g., VS Code Live Server) or a modern web browser.
3. **Interact:**
   * Click **Native JavaScript (Fetch API)** to fetch and render a random coffee image using `fetch()` and `async/await`.
   * Refresh the page and click **jQuery (`$.ajax`)** to fetch and render a random coffee image using the Promise-wrapped jQuery AJAX implementation.
   * *(Optional)* Temporarily point `API_URL` to an invalid endpoint to verify that both buttons properly catch and display the error banner.