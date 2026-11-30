# ☕ Coffee Recommendation Demo: JS vs. jQuery API Calls

## 📄 Overview

This project is a practical demonstration for the **CIS 228: Intro to JavaScript** course. Its primary goal is to illustrate how to fetch data from an external REST API endpoint using two distinct JavaScript methods: the modern **Native `fetch` API** and the established **jQuery `$.ajax`** utility.

Since the target API (`https://coffee.alexflipnote.dev/random`) returns a binary image file (a `.jpg` or similar) instead of structured JSON, the code is specifically designed to handle this binary data type, updating the DOM to display the fetched image while maintaining the structure of the educational comparison.

## ✨ Features

*   **Dual Mechanism Demo:** Provides two distinct buttons, allowing the user to explicitly trigger the Native JavaScript implementation or the jQuery implementation.
*   **Asynchronous Handling:** Demonstrates robust asynchronous programming patterns (`async/await` and `.ajax()` callbacks) to prevent blocking the main thread while waiting for the network response.
*   **Image Handling:** Successfully fetches and displays the image content retrieved from the external API, proving capability beyond simple JSON parsing.
*   **Modular Code:** Separates concerns into `index.html` (structure), `style.css` (presentation), and `script.js` (logic).

## 🚀 Setup and Running

**Prerequisites:**
*   A modern web browser (Chrome, Firefox, etc.).
*   Basic understanding of HTML, CSS, and JavaScript.

**Setup Steps:**
1.  Create a new folder named `coffee-demo`.
2.  Save the following three files into this folder:
    *   `index.html`
    *   `style.css`
    *   `script.js`
3.  Open `index.html` in your web browser.

**How to Use:**
1.  Click the **"Native JavaScript (Fetch API)"** button to execute the modern, promise-based fetching mechanism.
2.  Click the **"jQuery ($.ajax)"** button to execute the traditional jQuery AJAX method.
3.  Observe the result card updating with a new coffee image and the simulated metadata.

## 💻 Code Structure

### `index.html`
This file contains the structural markup (HTML). It links the CSS file and includes the necessary external jQuery library via a CDN, while referencing the custom logic in `script.js`. It holds two dedicated buttons to control the demonstration flow.

### `style.css`
This file handles all the visual presentation and styling. It ensures the layout is clean, responsive, and clearly separates the two mechanisms while making the image the central focus of the demo.

### `script.js`
This is the core logic file, containing three main parts:
1.  **`displayCoffeeData(imageBlob, metadata)`**: A utility function responsible for updating the DOM elements (image source, name, method, etc.) regardless of which fetching method was used.
2.  **`fetchCoffeeNative()`**: Implements the modern approach using `async/await` and the browser's built-in `fetch` API. It uses `response.blob()` to handle the binary image data.
3.  **`fetchCoffeeJQuery()`**: Implements the legacy/educational approach using `$.ajax()`. It utilizes the `xhr` property to force the response type to a `Blob`, ensuring compatibility with the image API.

---
***Note on API Data:*** *Since the external API only returns an image, the metadata (Coffee Name, Brew Method, Notes, Tip) is simulated using dummy data in `script.js` to ensure the educational structure of the demo remains intact.*