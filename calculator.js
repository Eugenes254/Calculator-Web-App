const screen = document.getElementById("screen");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let lastResult = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // CLEAR ALL
    if (value === "C") {
      currentInput = "";
      lastResult = "";
      screen.value = "";
      historyDisplay.textContent = "";
      return;
    }

    // BACKSPACE
    if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      screen.value = currentInput;
      return;
    }

    // PERCENT
    if (value === "%") {
      try {
        currentInput = (parseFloat(currentInput) / 100).toString();
        screen.value = currentInput;
      } catch {
        screen.value = "Error";
      }
      return;
    }

    // CALCULATE
    if (value === "=") {
      try {
        lastResult = currentInput;
        currentInput = Function("return " + currentInput)().toString();
        
        historyDisplay.textContent = lastResult + " =";
        screen.value = currentInput;
      } catch {
        screen.value = "Error";
        currentInput = "";
      }
      return;
    }

    // PREVENT DOUBLE OPERATORS
    const operators = ["+", "-", "*", "/"];
    const lastChar = currentInput.slice(-1);

    if (operators.includes(value) && operators.includes(lastChar)) {
      currentInput = currentInput.slice(0, -1) + value;
    } else {
      currentInput += value;
    }

    screen.value = currentInput;
  });
});


// 🔥 KEYBOARD SUPPORT (UPGRADE)
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    currentInput += key;
  } 
  else if (key === "Enter") {
    try {
      lastResult = currentInput;
      currentInput = Function("return " + currentInput)().toString();
      historyDisplay.textContent = lastResult + " =";
    } catch {
      currentInput = "Error";
    }
  } 
  else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } 
  else if (key === "Escape") {
    currentInput = "";
    historyDisplay.textContent = "";
  }

  screen.value = currentInput;
});