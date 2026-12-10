# Assignment 6: Interactive Study Task List
# JavaScript DOM Manipulation

## Overview

This laboratory assignment demonstrates core client-side Document Object Model (DOM) manipulation, dynamic node creation and removal, defensive input handling, and event delegation using vanilla JavaScript. Built on the provided HTML/CSS scaffold (`Assignment/`) and guided by the Student Profile Card reference demo (`Example/dom-basics-demo/`), the application implements an interactive Study Task List manager in `script.js`. It tracks tasks in real time, validates user input before creating and appending list nodes via `textContent`, safely guards against deleting from an empty list, displays random motivational messages, and toggles both batch and individual task completion states via `classList.toggle()`.

---

## Live Preview

### Initial State (`index.html`)
![Assignment 6 - Initial State](Images/preview-initial.png)

### Dynamic Task Addition (`index.html`)
![Assignment 6 - Dynamic Task Addition](Images/preview-output.png)

### Empty-Input Guard & Completed State (`index.html`)
![Assignment 6 - Guard Clause and Completed State](Images/preview-guard.png)

---

## Project Structure

```text
Assignment 6 - JavaScript DOM Manipulation/
├── Assignment/
│   ├── Assignment.md
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── Documents/
│   └── Assignment #6 Instructions.pdf
├── Example/
│   ├── dom-basics-demo/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── styles.css
│   ├── DOM Manipulation Example.md
│   └── README.md
├── Images/
│   ├── preview-guard.png
│   ├── preview-initial.png
│   └── preview-output.png
├── index.html
├── README.md
├── script.js
└── styles.css
```

---

## File Directory

### Web Source Files
* **`index.html`**: Semantic HTML5 host document providing the study task list, text input row, action buttons (`#btn-add`, `#btn-remove`, `#btn-motivate`, `#btn-done-all`), live task counter (`#task-count`), and feedback banner (`#message`).
* **`script.js`**: Core client-side JavaScript implementing all six required DOM manipulation steps plus both bonus features (keyboard `Enter` submission and delegated per-task completion toggling).
* **`styles.css`**: Application stylesheet defining CSS custom properties, card layout, button styling, accessibility focus states, and the `.task-item.done` completed visual state.

### Student Starter Package (`Assignment/`)
* **`Assignment/Assignment.md`**: Guided assignment sheet with step-by-step instructions, grading rubric, self-check list, and troubleshooting table.
* **`Assignment/index.html`**: Unmodified starter markup scaffold for the Study Task List interface.
* **`Assignment/script.js`**: Starter JavaScript template containing element references, the `QUOTES` array, inline cheat sheet, and the six `TODO` markers.
* **`Assignment/styles.css`**: Provided starter stylesheet for the assignment.

### Reference Demonstration Package (`Example/`)
* **`Example/dom-basics-demo/index.html`**: Interactive Student Profile Card demonstration page featuring a control panel, courses list, skill badges, activity log, and educational sidebar.
* **`Example/dom-basics-demo/script.js`**: Reference demonstration script covering element caching, `textContent` vs. `innerHTML`, `dataset`, event delegation, dynamic creation/removal, DOM traversal, and `window.DOMDemo` console helpers.
* **`Example/dom-basics-demo/styles.css`**: Presentation stylesheet for the Student Profile Card demo, including grid layout, animations, and reduced-motion media queries.
* **`Example/DOM Manipulation Example.md`**: Upstream lesson document containing annotated source listings and learning objectives for the class demo.
* **`Example/README.md`**: Upstream repository overview documenting the lesson package, demo helpers, and assignment structure.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #6 Instructions.pdf`**: Official course assignment prompt, element map, coding rules, bonus criteria, and grading rubric.
* **`Images/preview-initial.png`**: Browser screenshot showing `index.html` on initial load with the three starter tasks and `Total Tasks: 3`.
* **`Images/preview-output.png`**: Browser screenshot showing a dynamically added task (`Finish Lab 3`), updated counter (`Total Tasks: 4`), and confirmation banner (`Added: Finish Lab 3`).
* **`Images/preview-guard.png`**: Browser screenshot showing all four tasks toggled `.done` (green highlight and strikethrough) alongside the empty-input guard message (`Please type a task first!`).

---

## Resources & Reference Materials

The following course repository and instructional videos were utilized to review DOM element selection, dynamic node creation, event delegation, and debugging workflows:

**Course Repository & Video Resources:**
* [DOM Manipulation Example Repository](https://github.com/profcorrello/DOM-Manipulation-Example) – Upstream course repository containing the baseline Student Profile Card demo, interactive control patterns, and assignment starter templates.
* [CIS 228 JavaScript DOM Manipulation Presentation](https://www.youtube.com/watch?v=CrjF447wRUU) – Instructor walkthrough covering core DOM manipulation concepts, element caching, dynamic event listeners, and assignment implementation steps.
* [CIS 228 Dom Manipulation](https://www.youtube.com/watch?v=XcG2Il_bhyw) – Instructor video walkthrough covering hands-on DOM manipulation implementation, assignment workflows, and debugging techniques.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)
* [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)

---

## Technical Summary & Requirements Implementation

`script.js` implements all six required DOM manipulation steps and both bonus features without modifying the provided HTML or CSS structure:

| Step / Requirement | Function / Listener | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **Step 1: Wire Up Buttons** | `setupEventListeners()` | Binds `click` listeners to `#btn-add`, `#btn-remove`, `#btn-motivate`, and `#btn-done-all` using named function references (without parentheses). |
| **Step 2: Keep Counter Updated** | `updateCount()` | Queries `taskList.querySelectorAll('.task-item').length` and writes `Total Tasks: ${total}` to `#task-count` on startup and after every add/remove action. |
| **Step 3: Add a Task** | `addTask()` | Trims `#task-input`, guards against empty submissions (`Please type a task first!`), creates an `<li>` with `.className = 'task-item'` and safe `.textContent`, appends it to `#task-list`, clears the input, updates the count, and confirms `Added: ${text}`. |
| **Step 4: Remove Last Task** | `removeLastTask()` | Selects all `.task-item` nodes, guards against an empty list (`No tasks left to remove!`), captures the final task's `.textContent`, removes the node with `.remove()`, updates the count, and confirms `Removed: ${removedText}`. |
| **Step 5: Motivate Me!** | `changeMessage()` | Selects a random quote from `QUOTES` using `Math.floor(Math.random() * QUOTES.length)` and writes it to `#message.textContent`. |
| **Step 6: Toggle All Tasks** | `markAllDone()` | Iterates over every `.task-item` via `.forEach()` and calls `item.classList.toggle('done')` to mark or un-mark all tasks in both directions. |
| **Bonus 1: Enter Key Submission** | `taskInput` (`keydown`) | Listens for `event.key === 'Enter'` inside `#task-input` and invokes `addTask()` directly from the keyboard. |
| **Bonus 2: Click Single Task** | `taskList` (`click` delegation) | Delegates clicks on `#task-list`, checking `event.target.classList.contains('task-item')` to toggle `.done` on both starter and dynamically added tasks. |

### Key JavaScript Concepts Demonstrated
* **Safe Content Injection (`textContent`)**: Prevents Cross-Site Scripting (XSS) by inserting all user-supplied text via `.textContent` instead of `.innerHTML`.
* **Defensive Guard Clauses**: Exits early on blank task submissions and empty-list deletions to preserve list integrity and prevent runtime `TypeError` crashes.
* **Dynamic Node Lifecycle**: Builds elements programmatically with `document.createElement()`, attaches them via `.appendChild()`, and deletes them cleanly with `.remove()`.
* **Event Delegation**: Handles clicks for both pre-existing and runtime-created `<li>` elements through a single listener attached to parent `#task-list`.
* **State-Driven CSS Toggling**: Synchronizes task completion styling (strikethrough and green border) with interactive user actions using `classList.toggle('done')`.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Press **F12** (or right-click → **Inspect**) and open the **Console** tab to verify error-free execution.
4. Test the interactive controls:
   * Type a task and click **Add Task** or press **Enter** (also test clicking **Add Task** with an empty box to trigger the input guard).
   * Click **Remove Last Task** repeatedly to verify dynamic count updates and the empty-list guard.
   * Click **Motivate Me!** to display random motivational quotes.
   * Click **Toggle Done (All)** or click individual task items directly to toggle `.done` completion styling.
5. *(Optional)* Open `Example/dom-basics-demo/index.html` to explore the Student Profile Card reference demo, or review `Documents/Assignment #6 Instructions.pdf` for the full rubric.