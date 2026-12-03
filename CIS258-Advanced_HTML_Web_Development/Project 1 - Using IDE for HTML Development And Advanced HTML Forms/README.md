# Project 1: Homework Home Page
# Using IDE for HTML Development and Advanced HTML Forms

## Overview

This assignment establishes the foundational web development workflow in Visual Studio Code and deploys an initial coursework home page (`index.html`) to the remote student web server. Converted from the baseline instructor template, the document implements standard HTML5 boilerplate structure, customized metadata headers, W3C-validated markup, and live remote server publishing.

---

## Live Preview

![Chris Grimm's Homework Home Page](Images/preview.png)

---

## Project Structure

```text
Project 1 - Using IDE for HTML Development and Advanced HTML Forms/
├── Documents/
│   └── Project #1 Instructions.pdf
├── Images/
│   └── preview.png
├── index.html
└── README.md
```

---

## File Directory

### Web Source Files
* **`index.html`**: The root coursework home page providing HTML5 document structure, assignment documentation metadata, and initial landing page content.

### Documentation & Visual Assets (`Documents/` & `Images/`)
* **`Documents/Project #1 Instructions.pdf`**: Official assignment specifications, starter template code, W3C validation requirements, and submission criteria.
* **`Images/preview.png`**: Browser screenshot of the deployed `index.html` page on the student server.

---

## Resources & Reference Materials

The following instructional videos were utilized to set up Visual Studio Code, import course files, configure Live Preview, and connect to the remote student server via SFTP:

**VS Code Setup & Deployment:**
* [Downloading and Installing VS Code For HTML CIS Courses](https://www.youtube.com/watch?v=B9j6AnTvPv8)
* [Importing Data Files Into VS Code for HTML Class](https://www.youtube.com/watch?v=UYvUCuxm8aQ)
* [Using Browser Connections and Live Preview Panes To Preview Your Work in VS Code](https://www.youtube.com/watch?v=pNzzPoNUnhs)
* [Connecting VS Code to Remote Server](https://www.youtube.com/watch?v=wL9NCLYHp-c)

---

## Live Deployment & Validation Links

* **Live Student Server URL**: [http://157.245.246.41:8014/index.html](http://157.245.246.41:8014/index.html)
* **W3C Markup Validation Service**: [https://validator.w3.org/](https://validator.w3.org/)

---

## Technical Summary & Requirements Implementation

The project fulfills the Project #1 workflow requirements across four core stages:

| Stage | Component / Tool | Implementation Details & Behavior |
| :--- | :--- | :--- |
| **1. Document Structure** | `<!DOCTYPE html>` & `<html lang="en">` | Defines standard HTML5 document rendering and English language semantics. |
| **2. Head Metadata** | `<meta>` & `<title>` | Configures `utf-8` character encoding, responsive `viewport` scaling, custom page title (`Christopher Grimm`), and structured comment header. |
| **3. Body Content** | `<h1>` & `<p>` | Replaces template placeholders with personalized student heading (`Chris Grimm's Homework Home Page`) and semester overview text. |
| **4. Validation & Publishing** | VS Code & W3C Validator | Verifies zero syntax errors via W3C validation and publishes `index.html` to the root student web server directory (`html5/index.html`). |

---

## Getting Started

1. Clone or download this repository to your local machine.
2. Open `index.html` locally in any modern web browser, or visit the live deployment at [http://157.245.246.41:8014/index.html](http://157.245.246.41:8014/index.html).