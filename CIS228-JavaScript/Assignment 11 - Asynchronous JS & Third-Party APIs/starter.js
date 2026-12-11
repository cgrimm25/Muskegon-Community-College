/*
//==================================================================================
// Institution: Muskegon Community College
// Semester:    Fall 2026
// Course:      CIS-228-F01X JavaScript
// Instructor:  Clayton Corrello
// Project:     Assignment #11 - Coffee Recommendation Demo
// File Name:   starter.js
// Author:      Chris Grimm
// Date:        11/30/2026
//
// Description:
//   Implements asynchronous coffee image fetching using both the native Fetch API
//   (async/await) and jQuery $.ajax with XMLHttpRequest Blob response handling.
//
// Input File:  None (Fetch API and jQuery $.ajax DOM click events)
// Output File: Object URL Image (#coffeeImage), Status Banner (#statusMessage), 
// and Result Card (#resultCard)
//==================================================================================
*/

// --- Constants ---
const API_URL = "https://coffee.alexflipnote.dev/random";

// --- DOM Elements ---
const nativeButton = document.getElementById("nativeButton");
const jqueryButton = document.getElementById("jqueryButton");
const resultCard = document.getElementById("resultCard");
const statusMessage = document.getElementById("statusMessage");
const loadingSpinner = document.getElementById("loadingSpinner");

/**
 * 🔄 Utility: Resets the entire UI state for a new fetch request.
 * (Provided — no changes needed)
 */
const resetUI = () => {
  // 1. Clear all visible data
  document.getElementById("coffeeImage").src = "";
  document.getElementById("coffeeName").textContent = "N/A";
  document.getElementById("brewMethod").textContent = "N/A";
  document.getElementById("notes").textContent = "N/A";
  document.getElementById("tip").textContent = "N/A";

  // 2. Hide results and status messages
  resultCard.classList.add("hidden");
  statusMessage.classList.add("hidden");

  // 3. Reset button states and the spinner
  nativeButton.disabled = false;
  jqueryButton.disabled = false;
  nativeButton.textContent = "Native JavaScript (Fetch API)";
  jqueryButton.textContent = "jQuery ($.ajax)";
  loadingSpinner.classList.add("hidden");
  loadingSpinner.style.display = "none";
};

/**
 * 🔄 Utility: Sets the loading state across the UI.
 * (Provided — no changes needed)
 */
const setLoadingState = (isLoading) => {
  if (isLoading) {
    // 1. Disable buttons
    nativeButton.disabled = true;
    jqueryButton.disabled = true;
    nativeButton.textContent = "Loading...";
    jqueryButton.textContent = "Loading...";

    // 2. Show spinner and hide results/status
    loadingSpinner.classList.remove("hidden");
    loadingSpinner.style.display = "block";
    statusMessage.classList.add("hidden");
    resultCard.classList.add("hidden");
  } else {
    // 1. Hide spinner and restore button text
    loadingSpinner.classList.add("hidden");
    loadingSpinner.style.display = "none";
  }
};

/**
 * ♻️ Utility: Updates the UI based on the result (Success, Error, or Loading).
 * (Provided — no changes needed)
 * @param {boolean} success - True if the fetch succeeded.
 * @param {Blob} [imageBlob] - The binary data if successful.
 * @param {string} [errorMessage] - The error message if failure.
 */
const updateUI = (success, imageBlob = null, errorMessage = null) => {
  // 1. Hide loading state
  setLoadingState(false);

  if (success) {
    // --- SUCCESS STATE ---

    // Set Image
    const imageUrl = URL.createObjectURL(imageBlob);
    document.getElementById("coffeeImage").src = imageUrl;

    // Simulate metadata (since API is image-only)
    document.getElementById("coffeeName").textContent = "Arabica Blend";
    document.getElementById("brewMethod").textContent = "Pour Over";
    document.getElementById("notes").textContent = "Chocolate, Caramel";
    document.getElementById("tip").textContent =
      "Try grinding beans right before brewing!";

    // Display results and success message
    resultCard.classList.remove("hidden");
    statusMessage.textContent = "✅ Recommendation successfully loaded!";
    statusMessage.className = "message-box success";
    statusMessage.classList.remove("hidden");
  } else {
    // --- ERROR STATE ---

    // Display error message
    statusMessage.textContent = `❌ Error: ${errorMessage}`;
    statusMessage.className = "message-box error";
    statusMessage.classList.remove("hidden");

    // Ensure results are hidden
    resultCard.classList.add("hidden");
  }
};

/**
 * 🚀 Method 1: Native JavaScript (Fetch API with async/await)
 * TODO: Implement this function so it returns a Promise<Blob> of the coffee image.
 *
 * Your task:
 * 1. Call resetUI() and setLoadingState(true) to prepare the UI.
 * 2. Fetch the image from API_URL using fetch().
 * 3. Check response.ok — if the request failed, throw an Error that includes response.status.
 * 4. Convert the response to binary data with response.blob().
 * 5. Return the image blob.
 * 6. If anything goes wrong, make sure the error is re-thrown so the
 *    event listener can call updateUI(false, null, error.message).
 *
 * @returns {Promise<Blob>} The image blob on success.
 */
const fetchCoffeeNative = async () => {

  // 1. Call resetUI() and setLoadingState(true) to prepare the UI.
  resetUI();
  setLoadingState(true);

  try {
    // 2. Fetch the image from API_URL using fetch().
    const response = await fetch(API_URL);

    // 3. Check response.ok — if the request failed, throw an Error that includes response.status.
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 4. Convert the response to binary data with response.blob().
    const imageBlob = await response.blob();

    // 5. Return the image blob.
    return imageBlob;

  } catch (error) {

    // 6. If anything goes wrong, make sure the error is re-thrown so the
    //    event listener can call updateUI(false, null, error.message).
    throw error;
  }
};

/**
 * ☕ Method 2: jQuery ($.ajax)
 * TODO: Implement this function so it returns a Promise<Blob> of the coffee image.
 *
 * Your task:
 * 1. Return a new Promise that wraps the jQuery call.
 * 2. Call resetUI() and setLoadingState(true) to prepare the UI.
 * 3. Use $.ajax() with url: API_URL and method: 'GET'.
 * 4. Use the xhr option to create an XMLHttpRequest with responseType set to 'blob'
 *    (required so jQuery delivers binary image data instead of text).
 * 5. In the success callback, resolve() the promise with the image blob.
 * 6. In the error callback, reject() the promise with a new Error.
 *
 * @returns {Promise<Blob>} A promise resolving with the image blob on success.
 */
const fetchCoffeeJQuery = () => {

  // 1. Return a new Promise that wraps the jQuery call.
  return new Promise((resolve, reject) => {

    // 2. Call resetUI() and setLoadingState(true) to prepare the UI.
    resetUI();
    setLoadingState(true);

    // 3. Use $.ajax() with url: API_URL and method: 'GET'.
    $.ajax({
      url: API_URL,
      method: "GET",

      // 4. Use the xhr option to create an XMLHttpRequest with responseType set to 'blob'
      //    (required so jQuery delivers binary image data instead of text).
      xhr: function () {
        const xhr = new XMLHttpRequest();
        xhr.responseType = "blob";
        return xhr;
      },

      // 5. In the success callback, resolve() the promise with the image blob.
      success: (imageBlob) => {
        resolve(imageBlob);
      },

      // 6. In the error callback, reject() the promise with a new Error.
      error: (xhr, status, error) => {
        reject(
          new Error(
            `jQuery AJAX request failed! Status: ${status}${xhr.status ? ` (${xhr.status})` : ""}`,
          ),
        );
      },
    });
  });
};

// --- Event Listeners (Initialization) ---
// (Provided — wires the buttons to your functions)
document.addEventListener("DOMContentLoaded", () => {
  // 1. Native JS Listener
  nativeButton.addEventListener("click", async () => {
    try {
      const imageBlob = await fetchCoffeeNative();
      // On successful fetch, update the UI with the image
      updateUI(true, imageBlob);
    } catch (error) {
      // On fetch error, update the UI with the error message
      updateUI(false, null, error.message);
    }
  });

  // 2. jQuery Listener
  jqueryButton.addEventListener("click", async () => {
    try {
      // Since jQuery returns a promise, we can use await
      const imageBlob = await fetchCoffeeJQuery();
      // On successful fetch, update the UI with the image
      updateUI(true, imageBlob);
    } catch (error) {
      // On fetch error, update the UI with the error message
      updateUI(false, null, error.message);
    }
  });
});
