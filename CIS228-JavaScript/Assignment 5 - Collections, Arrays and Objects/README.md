# Assignment 5: Convenience Store Inventory Manager
# Collections, Arrays and Objects

## Overview

This laboratory assignment demonstrates the modeling, transformation, filtering, and aggregation of JavaScript Collections (arrays of objects). Building upon the course's baseline data-structures demonstration (`Example/`), the application models a 10-item convenience store inventory in `inventory.js` and processes it through pure functional array pipelines—`map()`, `filter()`, and `reduce()`. The script extracts formatted product views, isolates stock subsets by availability, category, quantity, and price thresholds, computes aggregate inventory financials, and solves the bonus challenge of identifying the highest-priced item per category in the browser console.

---

## Live Preview

### Map Operations Console Output (`index.html` & `inventory.js`)
![Assignment 5 - Map Operations Console Output](Images/preview-console-1.png)

### Filter, Reduce & Bonus Challenge Output (`index.html` & `inventory.js`)
![Assignment 5 - Filter, Reduce, and Bonus Challenge Output](Images/preview-console-2.png)

---

## Project Structure

```text
Assignment 5 - Collections, Arrays and Objects/
├── Documents/
│   └── Assignment #5 Instructions.pdf
├── Example/
│   ├── index.html
│   ├── JavaScript Demonstration of Collections, Arrays and Objects.pdf
│   ├── README.md
│   ├── script.js
│   └── style.css
├── Images/
│   ├── preview-console-1.png
│   └── preview-console-2.png
├── index.html
├── inventory.js
└── README.md
```

---

## File Directory

### Web Source Files
* **`index.html`**: HTML5 host document displaying the page heading, console prompt (`F12`), and `<script>` entry point for `inventory.js`.
* **`inventory.js`**: Core JavaScript implementation defining the 10-item `groceryItems` collection, executing all required `map()`, `filter()`, and `reduce()` operations plus the category-max bonus challenge, and logging the formatted inventory report to the console.

### Reference Starter Package (`Example/`)
* **`Example/index.html`**: Baseline demonstration page featuring structured `<pre>` output containers for Objects, Arrays, and Collections.
* **`Example/script.js`**: Baseline script illustrating object properties/methods, primitive array transformations, and product collection operations.
* **`Example/style.css`**: Presentation stylesheet formatting the baseline demonstration header, layout, and `<pre>` panels.
* **`Example/README.md`**: Upstream instructor guide walking through the three baseline files and core data structure concepts.
* **`Example/JavaScript Demonstration of Collections, Arrays and Objects.pdf`**: Printable PDF reference copy of the baseline demonstration walkthrough.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Assignment #5 Instructions.pdf`**: Official assignment requirements, starter code template, sample dataset, grading rubric, and bonus challenge prompt.
* **`Images/preview-console-1.png`**: Browser and DevTools Console screenshot displaying the webpage prompt and expanded `MAP OPERATIONS` results (`itemNames`, `priceTags`, `itemTotalValues`).
* **`Images/preview-console-2.png`**: DevTools Console screenshot displaying `FILTER OPERATIONS`, `REDUCE OPERATIONS`, and `BONUS CHALLENGE - MOST EXPENSIVE ITEM PER CATEGORY`.

---

## Resources & Reference Materials

The following instructional videos were utilized to review JavaScript objects, arrays, collections, and functional array methods (`map`, `filter`, `reduce`):

**Course Video Resources:**
* [CIS 228 Collections, Arrays, and Objects Lecture](https://www.youtube.com/watch?v=cI2Wvkmq5Ts) – Course topic lecture covering JavaScript objects, array structures, collection design, and transformation methods.
* [CIS 228 Convenience Store Inventory Manager Walkthrough](https://www.youtube.com/watch?v=DY9IYaFX6pE) – Assignment walkthrough detailing collection modeling, `map`/`filter`/`reduce` implementation, and console report formatting.

---

## Validation Links

* [W3C Markup Validation Service](https://validator.w3.org/)

---

## Technical Summary & Requirements Implementation

`inventory.js` processes a 10-item `groceryItems` collection (exceeding the 8-item minimum and including a `< 5` quantity test case) through sequential non-mutating pipelines:

| Requirement / Stage | Method / Pipeline | Implementation Details & Verified Output |
| :--- | :--- | :--- |
| **1. Data Collection** | `const groceryItems = [...]` | Defines 10 convenience store product objects with `id`, `name`, `category`, `price`, `inStock`, and `quantity` across 6 categories (`beverages`, `snacks`, `dairy`, `bakery`, `canned`, `frozen`). |
| **2. Extract Item Names** | `groceryItems.map(item => item.name)` | Projects the collection into a 10-element string array of product names. |
| **3. Create Price Tags** | ``groceryItems.map(item => `$${item.price.toFixed(2)} - ${item.name}`)`` | Formats each item into a currency-labeled string (e.g., `"$1.49 - Bottled Water"`). |
| **4. Item Total Values** | `groceryItems.map(item => ({ name, totalValue }))` | Maps each item into a projected summary object pairing `name` with `price * quantity`. |
| **5. In-Stock Items** | `groceryItems.filter(item => item.inStock)` | Filters boolean availability to return the 9 currently in-stock items (excluding out-of-stock `White Bread`). |
| **6. Items by Category** | `groceryItems.filter(item => item.category === "beverages")` | Isolates the 2 beverage records (`Bottled Water`, `Energy Drink`). |
| **7. Low Stock & Expensive Items** | `filter(item => item.quantity < 5)`<br>`filter(item => item.price > 5.00)` | Flags 2 low-stock items (`White Bread`, `Gum Pack`) and 1 premium item over `$5.00` (`Frozen Pizza`). |
| **8. Total & Category Inventory Value** | `reduce((sum, item) => sum + (item.price * item.quantity), 0)` | Computes grand inventory value (`$292.72`) and chains `.filter().reduce()` for beverages total value (`$70.66`). |
| **9. In-Stock Count & Average Price** | `reduce()` ternary counter & sum/length | Tallies `9` in-stock items via `item.inStock ? 1 : 0` and calculates the mean item price (`$2.75`). |
| **10. Category Leader (Bonus)** | `groceryItems.reduce((acc, item) => ..., {})` | Groups records into a category dictionary retaining the single highest-priced item in each of the 6 categories. |

### Key JavaScript Concepts Demonstrated
* **Collections (Arrays of Objects)**: Storing structured domain records with mixed primitive properties (`number`, `string`, `boolean`) inside an iterable array.
* **Non-Mutating Transformations (`map`)**: Projecting objects into string arrays, formatted labels, and computed summary objects without altering `groceryItems`.
* **Declarative Filtering (`filter`)**: Extracting targeted subsets using boolean flags, strict string equality, and numeric threshold predicates.
* **Numeric & Object Reduction (`reduce`)**: Aggregating collections into scalar totals, counts, and averages (`0` initial value) as well as dynamic category lookup maps (`{}` initial value).
* **Method Chaining**: Composing `.filter()` directly into `.reduce()` to calculate category-scoped financial totals in a single expression.

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Press **F12** (or right-click → **Inspect**) and select the **Console** tab to inspect the complete `CONVENIENCE STORE INVENTORY REPORT`.
4. *(Optional)* Open `Example/index.html` to view the baseline Objects, Arrays, and Collections demo, or review `Documents/Assignment #5 Instructions.pdf` for the full assignment rubric.