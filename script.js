const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";

function updateDisplay() {
  display.value = currentInput;
}

function handleInput(value) {
  if (!isNaN(value) || value === ".") {
    if (currentInput === "0" && value !== ".") {
      currentInput = value;
    } else {
      currentInput += value;
    }
  } else if (value === "C") {
    currentInput = "0";
  } else if (value === "±") {
    currentInput = String(parseFloat(currentInput) * -1);
  } else if (value === "%") {
    currentInput = String(parseFloat(currentInput) / 100);
  } else if (["+", "−", "×", "÷"].includes(value)) {
    currentInput +=
      value === "×" ? "*" : value === "÷" ? "/" : value === "−" ? "-" : "+";
  } else if (value === "=") {
    try {
      currentInput = eval(currentInput).toString();
    } catch {
      currentInput = "Erro";
    }
  }
  updateDisplay();
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn.textContent));
});

document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") {
    handleInput(e.key);
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    handleInput(e.key);
  } else if (e.key === "Enter") {
    handleInput("=");
  } else if (e.key === "Backspace") {
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
    updateDisplay();
  } else if (e.key === "Escape") {
    handleInput("C");
  } else if (e.key === "%") {
    handleInput("%");
  }
});
