# Assignment 2: Letter Guessing Game
# Data Types & Operators

## Overview

This laboratory assignment demonstrates JavaScript primitive data types, string indexing, input normalization, regular expression validation, and conditional decision logic. Converted from the baseline Number Guessing Game (`Example/index.html`), the application generates a pseudorandom target character from the English alphabet (`A`–`Z`) and processes user guesses through an event-driven `click` listener. The game standardizes input casing, validates single-letter entries before incrementing the attempt counter, provides alphabetical guidance hints ("too high" / "too low"), and dynamically updates DOM styling and control states upon victory.

---

## Live Preview

### Mid-Game Hint Feedback (`letters_game.html`)
![Assignment 2 - Letter Guessing Game Hint Feedback](Images/preview-hint.png)

### Victory State (`letters_game.html`)
![Assignment 2 - Letter Guessing Game Victory State](Images/preview-win.png)

---

## Project Structure

```text
Assignment 2 - Data Types & Operators/
├── Documents/
│   ├── Assignment #2 Instructions.pdf
│   └── README.md for the Letter Picking Example.pdf
├── Example/
│   ├── index.html
│   └── README.md
├── Images/
│   ├── preview-hint.png
│   └── preview-win.png
├── letters_game.html
└── README.md
```

---

## File Directory

### Web Source Files
* **`letters_game.html`**: The complete single-page application containing HTML5 markup, internal CSS styles, and client-side JavaScript logic for the interactive Letter Guessing Game.

### Reference Example Files (`Example/`)
* **`Example/index.html`**: The original Number Guessing Game starter file provided in the course example archive and used as the baseline for conversion.
* **`Example/README.md`**: Upstream reference documentation outlining the original Number Guessing Game logic sequence and JavaScript concepts.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #2 Instructions.pdf`**: Official assignment prompt detailing the conversion plan, implementation steps, and submission requirements.
* **`Documents/README.md for the Letter Picking Example.pdf`**: Instructor reference guide outlining the alternative character-code (`String.fromCharCode` / `charCodeAt`) logic sequence, key concepts, and student takeaways.
* **`Images/preview-hint.png`**: Browser screenshot showing mid-game alphabetical hint feedback and the active guess counter.
* **`Images/preview-win.png`**: Browser screenshot capturing the victory state with the congratulatory banner, total guess count, and disabled input controls.

---

## Resources & Reference Materials

The following instructional videos were utilized to review JavaScript variables, expressions, data types, and the baseline number-picking game conversion:

**Course Video Resources:**
* [CIS 228 Live Demo Number Picking Game](https://www.youtube.com/watch?v=w1PAkhGVBUU) – Instructor assignment walkthrough covering the baseline number-picking game demonstration, code analysis, and conversion guidelines.
* [CIS 228 JavaScript Variables and Expressions](https://www.youtube.com/watch?v=aD8UJziG6JE) – Lecture reference video covering data storage, naming standards, expression hierarchies, and variable mechanics.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The script operates through an event-driven flow triggered by the `click` event listener on `#guessBtn`:

| Stage / Requirement | Mechanism / Code | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Initialization** | `letters[Math.floor(Math.random() * letters.length)]` | Selects a random target character from the `"ABCDEFGHIJKLMNOPQRSTUVWXYZ"` lookup string, initializes `guessCount = 0`, and caches DOM element references (`messageDiv`, `guessCountSpan`, `guessBtn`, `guessInput`). |
| **2. Input Sanitization** | `guessInput.value.trim().toUpperCase()` | Trims leading/trailing whitespace and normalizes character casing so lowercase and uppercase entries evaluate identically (`'a' === 'A'`). |
| **3. Input Validation** | `/^[A-Z]$/.test(guess)` | Verifies that the sanitized input is a single alphabetic character (`A`–`Z`). Invalid entries display a prompt and exit early without incrementing `guessCount`. |
| **4. Comparison Logic** | `guess > targetLetter` / `guess < targetLetter` | Evaluates alphabetical order using relational operators and updates `#message` with contextual feedback and `.too-high` or `.too-low` styling. |
| **5. Victory & Termination** | `guess === targetLetter` | Displays the congratulatory message with total attempts, applies the `.correct` class, and disables both `#guessBtn` and `#guessInput` (`disabled = true`). |

### Key JavaScript Concepts Demonstrated
* **Random Character Selection**: Combining `Math.random()` and `Math.floor()` to index into a 26-character lookup string.
* **Input Normalization**: Using `.trim()` and `.toUpperCase()` for consistent, case-insensitive comparison.
* **Regular Expression Validation**: Enforcing a strict single-letter character boundary via `/^[A-Z]$/` prior to state updates.
* **Relational & Conditional Logic**: Comparing alphabetical characters with `>`, `<`, and `===` inside an `if / else if / else` chain.
* **Dynamic DOM Manipulation**: Updating `.textContent`, toggling CSS classes (`.too-high`, `.too-low`, `.correct`), managing input focus, and disabling form controls upon completion.

### Student Takeaways
* Converting a numeric guessing algorithm into an alphabetical character-matching game.
* Validating and normalizing user input before mutating application state.
* Structuring multi-branch conditional logic to drive real-time UI feedback without page reloads.
* Tracking state across repeated user interactions using persistent counter variables.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `letters_game.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Enter a single letter between **A** and **Z** and click **Submit Guess**.
4. Use the alphabetical hints (**Too high** / **Too low**) to narrow down and guess the target letter.
5. Refer to `Documents/Assignment #2 Instructions.pdf` and `Documents/README.md for the Letter Picking Example.pdf` for the original prompt and reference logic guide.