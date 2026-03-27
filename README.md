🚀 Overview

Neon Calculator is a modern, responsive web calculator built with a custom blue + luminous green design system.
It focuses on clean UI, smooth UX, and scalable structure.

✨ Features
🔢 Basic arithmetic operations (+, −, ×, ÷)
⌫ Backspace & Clear (C)
💯 Percentage calculations
⌨️ Keyboard support
🧠 Smart operator handling
📜 Calculation history preview
🎨 Neon UI (blue + luminous green glow)


🧱 Project Structure
calculator/
│── index.html     # UI structure
│── style.css      # Design system (tokens + components)
│── script.js      # Logic & interactions


🖥️ Application Architecture
        ┌───────────────┐
        │   User Input  │
        │ (Buttons/Keys)│
        └──────┬────────┘
               ↓
        ┌───────────────┐
        │ Input Handler │
        └──────┬────────┘
               ↓
        ┌───────────────┐
        │ State Manager │
        │ (currentInput)│
        └──────┬────────┘
               ↓
        ┌───────────────┐
        │ Calculation   │
        │    Engine     │
        └──────┬────────┘
               ↓
        ┌───────────────┐
        │ Display UI    │
        │ (screen + log)│
        └───────────────┘



        🎨 UI Structure (Illustration)
┌──────────────────────────┐
│     Neon Calculator      │
├──────────────────────────┤
│   45 + 10                │  ← History
│   55                     │  ← Display
├──────────────────────────┤
│ C  ⌫  %   ÷              │
│ 7  8  9   ×              │
│ 4  5  6   −              │
│ 1  2  3   +              │
│ 0      .   =             │
└──────────────────────────┘







⚙️ How It Works
1. Input Handling
Captures button clicks & keyboard input
Sends values to the calculator state
2. State Management
Stores:
Current input
Last calculation
Result
3. Calculation Engine
Evaluates mathematical expressions
Handles:
Invalid input
Division errors
Operator conflicts
4. Display Rendering
Updates UI in real-time
Shows:
Current expression
Final result
🧩 Core Logic Flow
User Action → Update Input → Validate → Calculate → Render Result
🎯 Design System
🎨 Colors
Background: Deep blue
Accent: Luminous green
Text: Soft white
Error: Red
💡 Effects
Neon glow (buttons & display)
Smooth transitions
Subtle shadows & depth
📱 Responsiveness
Desktop: Centered calculator card
Mobile: Full-width with larger buttons
🚀 Future Improvements
📜 Full history panel
🧮 Scientific calculator mode
🌗 Light/Dark theme toggle
🔊 Sound feedback
⚡ Faster expression parser (no Function)
🛠️ Getting Started
Download project files
Open index.html in your browser

No dependencies required ✅

💡 Developer Notes
Built with pure HTML, CSS, and JavaScript
Uses a custom design system (no external UI frameworks)
Easily scalable into:
React app
PWA
Mobile app
🔥 Final Thought

This project is not just a calculator —
it’s a foundation for building polished UI-driven web apps.
