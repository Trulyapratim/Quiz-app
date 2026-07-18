# 🧠 Vanilla JavaScript Quiz Application

An interactive quiz application built with **Vanilla JavaScript**, **HTML5**, and **CSS3**.

> A project focused on **DOM Manipulation**, **State Management**, **Dynamic Rendering**, and **Clean Software Architecture** without using any frontend frameworks.

---

## 🎯 Project Goal

The goal of this project was to strengthen my understanding of JavaScript fundamentals by building a fully interactive quiz application from scratch.

While developing this project, I focused on writing clean, modular, and maintainable code while practicing:

- DOM Manipulation
- Event Handling
- State Management
- Dynamic Rendering
- Separation of Concerns
- Responsive UI Design

---

## 🌐 Live Demo

🔗 https://dynamicquiz-app.netlify.app/

---

## 📸 Screenshots

### Welcome Screen

![Welcome Screen](./assets/Welcome.png)

---

### Quiz Screen

![Quiz Screen](./assets/quiz.png)

---

### Result Screen

![Result Screen](./assets/result.png)

---

## ✨ Features

- ✅ Dynamic rendering of questions and answer options
- ✅ Questions loaded from an ES6 module (`questions.js`)
- ✅ Instant visual feedback for correct and incorrect answers
- ✅ Automatic progression to the next question after 1 second
- ✅ Progress indicator showing the current question
- ✅ Score tracking throughout the quiz
- ✅ Automatic percentage calculation
- ✅ Dynamic PASS / FAIL status based on the final score
- ✅ Restart quiz functionality without refreshing the page
- ✅ Responsive and modern user interface

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6 Modules)

---

## 📂 Project Structure

```
Quiz-app/
│
├── index.html
│
├── assets/
│   ├── Welcome.png
│   ├── quiz.png
│   └── result.png
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   └── questions.js
│
└── README.md
```

---

## 🧠 What I Learned

Building this project helped me understand several important frontend development concepts.

### 📌 DOM Manipulation

- Dynamically creating and rendering HTML elements using JavaScript.
- Updating the UI based on application state.

### 📌 Application State

- Managing shared application state using global variables only when necessary.
- Understanding the difference between mutable application state and derived values.

### 📌 Function Composition

- Breaking large problems into small reusable functions with a single responsibility.
- Designing functions that are easy to test, reuse, and maintain.

### 📌 Separation of Concerns

- Keeping rendering logic separate from business logic.
- Writing cleaner and more maintainable code.

### 📌 Responsive UI Design

- Building a clean, modern, and responsive user interface using CSS Flexbox.
- Creating reusable CSS utility classes.

---

## 🚧 Challenges Faced

During development, I encountered and solved several interesting problems:

- Managing application state across multiple questions.
- Preventing users from selecting multiple answers.
- Dynamically generating option buttons using JavaScript.
- Designing reusable CSS classes instead of duplicating styles.
- Keeping UI rendering separate from business logic.
- Updating the interface without refreshing the page.

---

## 🔮 Future Improvements

Some features I plan to add in future versions:

- ⏱️ Timer for each question
- 📊 Progress bar
- 🔀 Randomized question order
- 🎯 Multiple difficulty levels
- 🌙 Dark mode
- 💾 High score storage using Local Storage
- 🌐 Fetch quiz questions from an external API
- 🔊 Sound effects
- 📱 Improved mobile experience

---

## 💻 How to Run Locally

Clone the repository:

```bash
git clone https://github.com/Trulyapratim/Quiz-app.git
```

Navigate to the project directory:

```bash
cd Quiz-app
```

Open `index.html` in your preferred web browser.

---

## 👨‍💻 Author

**Aman Prakash Sharma**

- GitHub: https://github.com/Trulyapratim

---

## 📄 License

This project is open source and available under the **MIT License**.

---

⭐ If you found this project helpful or interesting, consider giving it a **Star** on GitHub!


## 💭 Reflection

This was my first complete JavaScript project. Instead of following a step-by-step tutorial, I focused on understanding the reasoning behind each implementation decision, including state management, DOM rendering, reusable CSS, and function responsibilities.

This project helped me build confidence in creating interactive web applications using only Vanilla JavaScript and prepared me for more advanced frontend projects involving APIs, asynchronous programming, and React. I am going to start React projects very soon.