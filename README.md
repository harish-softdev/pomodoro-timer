# Pomodoro Timer

#### Video Demo: [Watch on YouTube](https://youtu.be/bLHHt9EOmRk?si=haJ77TKfoKveXyI3)

#### GitHub Repo: [View Repository](https://github.com/harish-softdev/pomodoro-timer)

#### Author: Harish Meganathan

#### Location: India

#### Date: November 8, 2025

---

## 📌 Overview

The **Pomodoro Timer** is a simple, browser‑based productivity tool that helps users structure focused work sessions followed by short breaks. Inspired by the Pomodoro Technique, this project allows users to set custom work/break durations, track their progress visually, and receive an audio notification when a session ends.

The entire application runs on the front end using **HTML, CSS, and JavaScript** — no installs or accounts required.

---

## ✅ Key Features

* ⏱ **Custom Timer Settings**: Users choose work and break durations.
* 🔁 **Automatic Switching**: Transitions between work and break sessions.
* 🔔 **Alarm Alert**: Plays when the timer reaches zero.
* 🌓 **Dark Mode Toggle**: One‑click light/dark theme switch.
* 📊 **Progress Indicator**: Visual bar that fills as the timer counts down.
* ▶ **Timer Controls**: Start, Pause, Reset, Apply.

---

## 🛠 Technologies Used

| Technology | Purpose                                         |
| ---------- | ----------------------------------------------- |
| HTML5      | Structure and UI elements (including audio tag) |
| CSS3       | Styling, dark mode theme, animations            |
| JavaScript | Timer countdown, UI updates, event handling     |

---

## 📁 Project Structure

```plaintext
/project
│
├── index.html      # UI structure + audio element
├── style.css       # Styling and theme variables (light/dark mode)
├── script.js       # Timer logic, event handling, progress updates
└── README.md       # Project documentation
```

---

## 💻 How It Works (Simplified)

* The user enters work and break durations.
* The timer counts down using `setInterval()`.
* When the timer hits zero, the alarm plays and the session switches.
* Dark mode is handled by toggling a `.dark` class on the `body`.

---

## 🚀 Running the Project

1. Download/clone the project folder.
2. Open `index.html` in your browser.

💡 *No dependencies, no setup — just open and start using it.*

---

## 🌱 Future Enhancements

* Long‑break cycle (after multiple sessions)
* Session statistics/history
* Option to disable alarm
* Saving settings using `localStorage`

---

## 🙏 Credits

* Pomodoro Technique — Francesco Cirillo
* Mixkit — alarm sound asset
* CS50 — course inspiration

> "This is CS50 — and this was my final project."
