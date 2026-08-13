# Rock Paper Scissors Game

A simple interactive Rock, Paper, Scissors game built with JavaScript as part of **The Odin Project - JavaScript Basics** course.

---

## 📌 Project Overview

This project is a console-based game that allows a user to play a 5-round match of Rock, Paper, Scissors against the computer.

---

## 📜 How `script.js` Works

The game logic in `script.js` is structured around several primary functions:

* **`getComputerChoice()`** – Uses `Math.random()` to randomly select between Rock, Paper, or Scissors for the computer.
* **`getHumanChoice()`** – Prompts the user for input, sanitizes the string using `.trim().toLocaleLowerCase()` to handle case sensitivity, and returns the formatted choice.
* **`playRound(humanChoice, computerChoice)`** – Compares choices using conditional logic (`if/else`) to determine who wins the round.
* **`playGame()`** – Runs a `for` loop to play 5 rounds sequentially, updates `humanScore` and `computerScore`, and logs the progress to the console.

---

## 🛠️ Tech Stack

* **JavaScript (ES6+)** – Basic control flow, functions, loops, user prompts, and console logging.