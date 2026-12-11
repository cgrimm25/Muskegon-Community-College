/*
//==================================================================================
// Institution: Muskegon Community College
// Semester:    Fall 2026
// Course:      CIS-228-F01X JavaScript
// Instructor:  Clayton Corrello
// Project:     Assignment #11 - Coffee Recommendation Demo
// File Name:   script.js
// Author:      Clayton Corrello
// Date:        11/30/2026
//
// Description:
//   Upstream demonstration script comparing Native Fetch API (async/await) and
//   jQuery $.ajax with XMLHttpRequest Blob handling for binary image retrieval.
//
// Input File:  None (Fetch API and jQuery $.ajax DOM click events)
// Output File: Object URL Image (#coffeeImage), Result Card (#resultCard), 
// and Console Logs
//==================================================================================
*/

// --- API Endpoint ---
const API_URL = 'https://coffee.alexflipnote.dev/random';

/**
 * Displays the fetched coffee data and image onto the DOM.
 * @param {Blob} imageBlob - The binary data stream for the image.
 * @param {object} metadata - The JSON object containing textual details.
 */
const displayCoffeeData = (imageBlob, metadata) => {
    // 1. Display Image
    const imageUrl = URL.createObjectURL(imageBlob);
    document.getElementById('coffeeImage').src = imageUrl;
    
    // 2. Display Metadata (Using fallback text since API is image-only)
    document.getElementById('coffeeName').textContent = metadata.coffee || 'N/A (Image API)';
    document.getElementById('brewMethod').textContent = metadata.method || 'N/A';
    document.getElementById('notes').textContent = metadata.notes || 'N/A';
    document.getElementById('tip').textContent = metadata.tip || 'N/A';
    
    // Show the result card
    document.getElementById('resultCard').classList.remove('hidden');
    
    // Disable buttons and show loading state
    const nativeButton = document.getElementById('nativeButton');
    const jqueryButton = document.getElementById('jqueryButton');
    
    nativeButton.disabled = true;
    jqueryButton.disabled = true;
    nativeButton.textContent = 'Loading...';
    jqueryButton.textContent = 'Loading...';
    
    // Reset button state after a short delay
    setTimeout(() => {
        nativeButton.disabled = false;
        jqueryButton.disabled = false;
        nativeButton.textContent = 'Native JavaScript (Fetch API)';
        jqueryButton.textContent = 'jQuery ($.ajax)';
    }, 1000);
};

/**
 * 🚀 Method 1: Native JavaScript (Fetch API with async/await)
 * Fetches coffee data using modern Fetch API, handling binary image data.
 */
const fetchCoffeeNative = async () => {
    console.log("--- Running Fetch API (Native JS) ---");
    try {
        // 1. Fetch the data as a Blob (binary data)
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // 2. Process the image data (Blob)
        const imageBlob = await response.blob();
        
        // 3. Dummy metadata for demonstration purposes
        const dummyMetadata = {
            coffee: 'Arabica Blend', 
            method: 'Pour Over', 
            notes: 'Chocolate, Caramel', 
            tip: 'Try grinding beans right before brewing!'
        };
        
        // 4. Display the results
        displayCoffeeData(imageBlob, dummyMetadata);
        
    } catch (error) {
        console.error("Error fetching coffee data (Native JS):", error);
        alert(`Failed to fetch data: ${error.message}. Check console for details.`);
    }
};


/**
 * ☕ Method 2: jQuery ($.ajax)
 * Fetches coffee data using the jQuery AJAX utility, handling binary image data.
 */
const fetchCoffeeJQuery = () => {
    console.log("--- Running jQuery AJAX ---");

    // Use jQuery's AJAX method
    $.ajax({
        url: API_URL,
        method: 'GET', 
        // Crucial change: Use XHR to force blob handling
        xhr: function () {
            const xhr = new XMLHttpRequest();
            xhr.responseType = 'blob'; // Set response type to Blob
            return xhr;
        },
        success: (imageBlob, textStatus, xhr) => {
            // Success callback: Image Blob received
            
            // Dummy metadata for successful display
            const dummyMetadata = {
                coffee: 'Robusta Blend', 
                method: 'French Press', 
                notes: 'Spicy, Earthy', 
                tip: 'Experiment with different water temperatures!'
            };
            
            // Display the results
            displayCoffeeData(imageBlob, dummyMetadata);
            
        },
        error: (xhr, status, error) => {
            // Error callback: Handle API or network errors
            console.error("Error fetching coffee data (jQuery):", status, error);
            alert(`Failed to fetch data using jQuery: ${error}`);
        }
    });
};


// --- Initialization and Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    const nativeButton = document.getElementById('nativeButton');
    const jqueryButton = document.getElementById('jqueryButton');

    // Attach the specific functions to the respective buttons
    nativeButton.addEventListener('click', fetchCoffeeNative);
    jqueryButton.addEventListener('click', fetchCoffeeJQuery);
});
