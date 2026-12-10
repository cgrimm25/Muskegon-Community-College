# Assignment 4: Advanced Scope and Nested Scope
# Functions & Scope

## Overview

This laboratory assignment demonstrates advanced JavaScript scoping mechanisms, lexical environment bindings, and function closures with private mutable state. Building upon the course's baseline logger factory starter package (`Example/`), the application implements a `counterFactory` higher-order function that encapsulates a private `counter` variable within an outer function scope. Two isolated closure instances (`userCounter` and `dataCounter`) retain and mutate their respective counter values independently across repeated button clicks without leaking state into the global namespace.

---

## Live Preview

### Initial State (`assignment.html`)
![Assignment 4 - Initial State](Images/preview-initial.png)

### Closure Execution & Scope Isolation (`assignment.html`)
![Assignment 4 - Closure Execution Output](Images/preview-output.png)

---

## Project Structure

```text
Assignment 4 - Functions & Scope/
├── Documents/
│   └── Assignment #4 Instructions.pdf
├── Example/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── style.css
├── Images/
│   ├── preview-initial.png
│   └── preview-output.png
├── assignment.html
├── assignment.js
├── README.md
└── style.css
```

---

## File Directory

### Web Source Files
* **`assignment.html`**: Single-page application markup containing the heading, assignment description, independent counter trigger buttons (`#button1` and `#button2`), and preformatted terminal output area (`#output`).
* **`assignment.js`**: Core JavaScript implementation defining the `counterFactory(initialValue)` closure factory, instantiating `userCounter` and `dataCounter`, and wiring DOM `click` event listeners to append state logs to `#output`.
* **`style.css`**: Application stylesheet configuring flexbox centering, card layout styling, green button hover/transition states, and dark terminal formatting for `#output`.

### Reference Starter Package (`Example/`)
* **`Example/index.html`**: Baseline starter HTML file demonstrating the logger factory interface and trigger controls.
* **`Example/script.js`**: Baseline JavaScript file illustrating lexical closure encapsulation with immutable context prefixes (`userLogger` and `dataLogger`).
* **`Example/style.css`**: Baseline presentation stylesheet for the logger factory demo.
* **`Example/README.md`**: Upstream instructor documentation detailing the logger factory architecture and closure principles.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #4 Instructions.pdf`**: Official assignment prompt detailing the counter factory requirements, expected implementation pattern, and verification steps.
* **`Images/preview-initial.png`**: Browser screenshot showing `assignment.html` on initial load with the guiding prompt displayed inside `#output`.
* **`Images/preview-output.png`**: Browser screenshot demonstrating independent state retention across alternating clicks (`[User Counter]: 1, 6` → `[Data Counter]: 110, 130` → `[Data Counter]: 140, 160` → `[User Counter]: 7, 12`).

---

## Resources & Reference Materials

The following instructional videos were utilized to review advanced JavaScript scoping, nested functions, closures, and the factory pattern:

**Course Video Resources:**
* [CIS 228 Live Video Advanced Scope and Functions](https://www.youtube.com/watch?v=eMqTrQt43AA) – Instructor live session covering advanced scope principles, function contexts, and implementation guidance.
* [CIS 228 JavaScript Nested Functions](https://www.youtube.com/watch?v=6to_U4ey0r8) – Topic lecture detailing functional abstraction, scope chains, lexical scoping, and design patterns.
* [CIS 228 Nested Scope Assignment Review](https://www.youtube.com/watch?v=xJr7lmt3NQo) – Assignment review covering nested lexical scope, closure implementation details, and factory patterns.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

The implementation satisfies all Assignment #4 specifications by replacing the immutable logger factory with a stateful counter factory in `assignment.js`:

| Requirement / Stage | Mechanism / Code | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Counter Factory Definition** | `counterFactory(initialValue)` | Declares a private mutable variable `let counter = initialValue` inside the outer scope and returns an inner `increment(incrementBy)` closure that adds to and returns `counter`. |
| **2. Isolated Instance Creation** | `userCounter = counterFactory(0)`<br>`dataCounter = counterFactory(100)` | Invokes the factory twice to create two separate lexical environments with distinct private starting values (`0` and `100`). |
| **3. Scope 1 Event Listener** | `#button1` → `userCounter(1)`, `userCounter(5)` | Triggers two sequential increments (`+1`, `+5`) on `userCounter` and appends `[User Counter]: val1, val2` to `#output` (e.g., `1, 6`, then `7, 12`). |
| **4. Scope 2 Event Listener** | `#button2` → `dataCounter(10)`, `dataCounter(20)` | Triggers two sequential increments (`+10`, `+20`) on `dataCounter` and appends `[Data Counter]: val1, val2` to `#output` (e.g., `110, 130`, then `140, 160`). |
| **5. Closure Persistence & Isolation** | Lexical Scope Retention | Each closure preserves its updated `counter` value between clicks without cross-contamination between Scope 1 and Scope 2. |

### Key JavaScript Concepts Demonstrated
* **Closures with Mutable State**: Inner functions retain live read/write access to outer-scope variables (`counter`) even after `counterFactory` has returned.
* **Function Factory Pattern**: Reusing a single higher-order function to generate multiple specialized, stateful function instances.
* **Lexical Scoping & Encapsulation**: Keeping `counter` private to each factory invocation so external code cannot accidentally overwrite or collide with internal state.
* **Scope Isolation**: Confirming that invoking `userCounter` and `dataCounter` mutates completely separate memory bindings.
* **DOM Event Integration**: Binding `addEventListener("click", ...)` handlers to execute closures and append live output to a `<pre>` element via `.textContent`.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `assignment.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Click **Increment 'User Counter' (Scope 1)** and **Increment 'Data Counter' (Scope 2)** alternately to verify that each counter retains and increments its own private value independently.
4. *(Optional)* Open `Example/index.html` to compare the baseline logger factory demo, or review `Documents/Assignment #4 Instructions.pdf` for the full assignment prompt.