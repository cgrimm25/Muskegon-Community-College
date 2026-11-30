# Assignment: Accessing External APIs with Fetch and jQuery

## Overview

In this assignment you will complete `starter.js` so that the Coffee Recommendation page fetches a random coffee image from an external API using **two different techniques**:

1. **Native JavaScript** — the modern `fetch` API with `async`/`await`
2. **jQuery** — the classic `$.ajax` utility

The API endpoint returns a **binary image** (not JSON), so you will also learn how to handle non-text responses as a `Blob`.

**API URL:** `https://coffee.alexflipnote.dev/random`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure — already complete |
| `style.css` | Styling — already complete |
| `starter.js` | **You edit this file** |
| `solution.js` | Reference solution (after the due date) |

Open `index.html` in a browser to test your work. The page loads `starter.js`.

## What Is Already Provided

Do **not** change these parts of `starter.js`:

- `API_URL` constant and DOM element lookups
- `resetUI()` — clears previous results and restores the buttons
- `setLoadingState(isLoading)` — disables buttons and shows/hides the spinner
- `updateUI(success, imageBlob, errorMessage)` — displays the image or an error message
- The `DOMContentLoaded` event listeners — these call your two functions and pass the result to `updateUI`

## Your Tasks

### Task 1: `fetchCoffeeNative()` (Native Fetch API)

Implement the `async` function `fetchCoffeeNative` so that it:

1. Calls `resetUI()` and `setLoadingState(true)` to prepare the UI.
2. Uses `fetch(API_URL)` to request the image.
3. Checks `response.ok`. If the response is not OK, **throw** an `Error` that includes `response.status`.
4. Converts the response body to binary data with `await response.blob()`.
5. Returns the image `Blob`.
6. If anything fails, **re-throws** the error so the event listener can call `updateUI(false, null, error.message)`.

**Expected signature:** returns `Promise<Blob>`

### Task 2: `fetchCoffeeJQuery()` (jQuery `$.ajax`)

Implement `fetchCoffeeJQuery` so that it:

1. Returns a `new Promise(...)` so callers can use `await` on it (just like the native version).
2. Calls `resetUI()` and `setLoadingState(true)` to prepare the UI.
3. Calls `$.ajax` with:
   - `url: API_URL`
   - `method: 'GET'`
   - an `xhr` function that creates a new `XMLHttpRequest` and sets `xhr.responseType = 'blob'` — **required** so jQuery delivers binary image data instead of trying to parse it as text
4. In the `success` callback, **resolves** the promise with the image blob.
5. In the `error` callback, **rejects** the promise with a `new Error(...)` describing the failure.

**Expected signature:** returns `Promise<Blob>`

## Hints

### Hints for `fetchCoffeeNative`

- `async` functions can use `await` for any expression that returns a promise.
- Basic shape:

  ```js
  const response = await fetch(API_URL);
  if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}...`);
  }
  const imageBlob = await response.blob();
  return imageBlob;
  ```

- Wrap the work in `try`/`catch`. In the `catch`, simply `throw error;` again — the event listener already handles displaying the message.
- `fetch` only rejects on *network* failures. HTTP errors (404, 500, etc.) still resolve, which is why you must check `response.ok` yourself.

### Hints for `fetchCoffeeJQuery`

- jQuery's `$.ajax` does not return a promise you can `await` directly for blob responses in the same way — wrap it yourself:

  ```js
  return new Promise((resolve, reject) => {
      $.ajax({
          url: API_URL,
          method: 'GET',
          xhr: function () {
              const xhr = new XMLHttpRequest();
              xhr.responseType = 'blob';
              return xhr;
          },
          success: (imageBlob) => resolve(imageBlob),
          error: (xhr, status, error) => reject(new Error(`jQuery failed... ${status}`))
      });
  });
  ```

- Without `xhr.responseType = 'blob'`, jQuery will hand you a string (or fail) instead of a `Blob`, and `URL.createObjectURL` in `updateUI` will not work.
- Put `resetUI()` and `setLoadingState(true)` inside the `Promise` executor, before `$.ajax` runs.

### General hints

- Both buttons should behave the same way from the user's perspective: spinner appears, then either the result card or an error message shows.
- Test error handling by temporarily using a bad URL (e.g. `https://coffee.alexflipnote.dev/not-a-real-endpoint`) and confirming the error message appears.
- Do not modify `solution.js` while working — it is for reference after submission.

## Requirements Checklist

- [ ] `fetchCoffeeNative` returns a `Promise<Blob>` on success
- [ ] Native version checks `response.ok` and throws on HTTP errors
- [ ] `fetchCoffeeJQuery` returns a `Promise<Blob>` wrapping `$.ajax`
- [ ] jQuery version sets `xhr.responseType = 'blob'`
- [ ] Both functions call `resetUI()` and `setLoadingState(true)` before fetching
- [ ] Errors propagate to the event listeners so `updateUI` shows the error message
- [ ] Provided utility functions and event listeners are unchanged

## How to Submit

1. Complete both functions in `starter.js`.
2. Verify both buttons display a coffee image when the API is reachable.
3. Submit `starter.js`.
