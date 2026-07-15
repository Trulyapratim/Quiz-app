# 🧠 Vanilla JavaScript Quiz Application

A dynamic and interactive web-based quiz application built entirely with Vanilla JavaScript, HTML, and CSS. This project focuses on clean software architecture, state management, and separation of concerns.

## 🚀 Features

* **Dynamic Rendering:** Questions and options are generated dynamically from an external ES6 module (`questions.js`).
* **Instant Feedback:** Users receive immediate visual feedback (green for correct, red for incorrect) upon selecting an answer.
* **Automatic Progression:** The quiz automatically advances to the next question after a brief 1-second delay for better UX.
* **State Management:** Accurately tracks the current question index and the user's running score without relying on cluttered global variables.
* **Comprehensive Results Screen:** Calculates the final score, percentage, and assigns a dynamic "PASS" or "FAIL" status (75% threshold).
* **Restart Functionality:** Users can seamlessly reset the application state and retake the quiz without refreshing the browser.

## 🛠️ Tech Stack

* **HTML5:** Semantic structure and Single Page Application (SPA) view toggling.
* **CSS3:** Styling and visual feedback classes (`.correct`, `.wrong`).
* **JavaScript (ES6+):** Pure functions, DOM manipulation, event delegation, and asynchronous timing (`setTimeout`).

## 🧠 What I Learned

Building this project was a deep dive into frontend software engineering. Key takeaways include:
* **Separation of Concerns:** Keeping UI rendering logic separate from business logic (like calculating percentages).
* **Application State:** Understanding the difference between global state (score, current question) and derived state.
* **Function Composition:** Building small, pure functions (like `calculatePercentage()`) that feed into larger UI orchestrators.
* **Avoiding "Magic Numbers":** Using dynamic variables (like `questions.length`) to ensure the app scales automatically if more questions are added.

## 💻 How to Run Locally

1. Clone this repository:
   ```bash
   git clone [https://github.com/Trulyapratim/Quiz-app.git]