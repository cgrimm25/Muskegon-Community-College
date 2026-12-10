# Assignment 3: Dynamic Input for Control Flows and Loops
# Control Flow & Loops

## Overview

This laboratory assignment demonstrates JavaScript control flow, multi-branch decision logic, and user-driven DOM input processing within the browser runtime. Building upon the hardcoded baseline starter package (`Example/`), the application replaces static test values with interactive numeric `<input>` controls. It evaluates numeric polarity (positive, negative, or zero) using an `if / else if / else` chain and maps integer day indices (`0`–`6`) to weekday names via a `switch` statement with `default` fallback handling for out-of-range inputs.

---

## Live Preview

### Initial State (`dynamic_input.html`)
![Assignment 3 - Initial State](Images/preview-initial.png)

### Valid Input Output (`dynamic_input.html`)
![Assignment 3 - Valid Input Output](Images/preview-output.png)

### Zero & Out-of-Range Validation Output (`dynamic_input.html`)
![Assignment 3 - Edge Case and Validation Output](Images/preview-invalid.png)

---

## Project Structure

```text
Assignment 3 - Control Flow & Loops/
├── Assignment/
│   └── starter.html
├── Documents/
│   └── Assignment #3 Instructions.pdf
├── Example/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── styles.css
├── Images/
│   ├── preview-initial.png
│   ├── preview-invalid.png
│   └── preview-output.png
├── dynamic_input.html
├── README.md
├── script.js
└── styles.css
```

---

## File Directory

### Web Source Files
* **`dynamic_input.html`**: Primary single-page application containing semantic HTML5 structure, numeric `<input>` fields, `onclick` triggers, and output containers for both control flow exercises.
* **`script.js`**: External JavaScript file reading live values from the DOM, converting string inputs via `Number()`, and executing `runIfElse()` and `runSwitch()`.
* **`styles.css`**: External stylesheet defining page width, typography, button hover states, and `.output` result panel styling.

### Starter Scaffold (`Assignment/`)
* **`Assignment/starter.html`**: Baseline assignment HTML scaffold provided as the starting point prior to final dynamic input integration.

### Reference Starter Package (`Example/`)
* **`Example/index.html`**: Unmodified course starter demonstrating hardcoded implementations of five core control flow constructs (`if-else`, `switch`, `for`, `while`, and `do-while`).
* **`Example/script.js`**: Baseline JavaScript file executing static conditional checks and fixed-count/condition-checked loop demos.
* **`Example/styles.css`**: Baseline presentation stylesheet for the reference example.
* **`Example/README.md`**: Upstream instructor documentation detailing the five-concept control flow demo.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #3 Instructions.pdf`**: Official laboratory assignment guidelines, expected behavior, and conversion hints.
* **`Images/preview-initial.png`**: Browser screenshot showing `dynamic_input.html` in its initial loaded state before user input.
* **`Images/preview-output.png`**: Browser screenshot demonstrating valid dynamic outputs (`5` → positive, `4` → `Thursday`).
* **`Images/preview-invalid.png`**: Browser screenshot demonstrating zero handling (`0` → zero) and `switch` `default` fallback handling (`8` → invalid day prompt).

---

## Resources & Reference Materials

The following instructional videos were utilized to review JavaScript control flow, conditional branching, switch statements, and dynamic DOM input handling:

**Course Video Resources:**
* [CIS 228 JavaScript Control Flow Lab Assignment](https://www.youtube.com/watch?v=yxnE5XNocRE) – Instructor lab walkthrough demonstrating control flow mechanics, baseline starter review, and dynamic input conversion.
* [CIS 228 JavaScript Flows and Functions](https://www.youtube.com/watch?v=9vomgcqEwig) – Lecture reference video covering Boolean logic, conditional execution, switch branching, and code scoping.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation converts the static examples into two interactive, button-triggered evaluation routines in `script.js`:

| Requirement / Function | Target Input & Output | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Positive / Negative Number (`runIfElse()`)** | `#num-input` → `#if-else-output` | Reads `#num-input` and coerces the string via `Number()`. Uses an `if / else if / else` chain to output `"The number X is positive."` (`num > 0`), `"The number X is negative."` (`num < 0`), or `"The number is zero."` (`num === 0`). |
| **2. Day of the Week (`runSwitch()`)** | `#day-input` → `#switch-output` | Reads `#day-input` and coerces the string via `Number()`. Uses a `switch (day)` statement with explicit `break` clauses to map `0`–`6` to `Sunday`–`Saturday`, falling back to `"Invalid day! Please enter a number from (0-6)."` in the `default` branch for out-of-range values. |

### Key JavaScript Concepts Demonstrated
* **Dynamic DOM Reading**: Retrieving real-time string values from `<input>` elements via `document.getElementById().value`.
* **Explicit Type Conversion**: Converting numeric string inputs with `Number()` prior to relational and strict comparisons.
* **Multi-Branch Conditionals**: Evaluating sign polarity (`num > 0`, `num < 0`, zero fallback) through `if / else if / else`.
* **Multi-Way Branching (`switch`)**: Mapping discrete integer cases (`0`–`6`) cleanly with `break` guards and a `default` fallback branch.
* **DOM Output Injection**: Updating `#if-else-output` and `#switch-output` dynamically using `.innerText`.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `dynamic_input.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Test both interactive control flow sections:
   * **If-Else Section**: Enter positive, negative, and `0` values, then click **Run** to verify polarity messages.
   * **Switch Section**: Enter integers `0`–`6` to verify weekday mappings, and enter an out-of-range value (e.g., `8`) to verify the `default` validation message.
4. *(Optional)* Open `Example/index.html` to compare the original hardcoded five-concept demo, or review `Documents/Assignment #3 Instructions.pdf` for the full lab prompt.