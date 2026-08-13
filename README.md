# Rock-Paper-Scissors Game

A sleek, interactive browser-based **Rock-Paper-Scissors** game where a human player competes against a computer opponent in a best-of-5 series.

---

## 🚀 Tech Stack

- **HTML5**: Markup structure defining buttons, containers, and results presentation.
- **CSS3**: Modern layout and styling (flexbox centering, typography using Google Fonts *Roboto*).
- **JavaScript (ES6+)**: DOM manipulation, event delegation, state management, and random choice generation logic.

---

## 🎮 How It Works

1. **User Selection**: The player clicks on one of three buttons (`Rock`, `Paper`, or `Scissors`).
2. **Computer Choice**: The game uses `Math.random()` to generate a choice for the computer with equal probability:
   - `0` $
ightarrow$ **Rock**
   - `1` $
ightarrow$ **Paper**
   - `2` $
ightarrow$ **Scissors**
3. **Round Evaluation**:
   - **Tie**: Both player and computer select the same option.
   - **Win**:
     - Rock beats Scissors
     - Paper beats Rock
     - Scissors beats Paper
   - **Loss**: Any other combination results in a computer win.
4. **Score Tracking**: Scores increment dynamically after each round.
5. **Game Over & Reset**: The first player to reach **5 points** wins the overall match. The score automatically resets for a fresh start.

---

## 🛠️ Project Structure

```text
├── index.html      # Structure & UI markup
├── style.css       # Visual styles & responsiveness
└── script.js       # Game logic & event listeners
```

---

## 🖥️ How to Run Locally

1. Clone or download the project files into a single directory.
2. Ensure `index.html`, `style.css`, and `script.js` are in the same folder.
3. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).
4. Click any button to start playing!