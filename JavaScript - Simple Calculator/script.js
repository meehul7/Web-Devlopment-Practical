const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const screenBox = document.getElementById("screen");
const expression = document.getElementById("expression");
const result = document.getElementById("result");

const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" };

// Show a message or an answer on the calculator screen
function show(topLine, mainLine, isError) {
  expression.textContent = topLine;
  result.textContent = mainLine;
  screenBox.classList.toggle("error", isError);
}

function calculate(operation) {
  // Stop if either box is empty or invalid
  if (num1.value === "" || num2.value === "") {
    show("Check your input", "Enter both numbers", true);
    return;
  }

  const a = Number(num1.value);
  const b = Number(num2.value);
  let answer;

  if (operation === "add") {
    answer = a + b;
  } else if (operation === "subtract") {
    answer = a - b;
  } else if (operation === "multiply") {
    answer = a * b;
  } else {
    if (b === 0) {
      show("Check your input", "Cannot divide by zero", true);
      return;
    }
    answer = a / b;
  }

  // Remove tiny decimal errors, such as 0.1 + 0.2
  answer = Number(answer.toPrecision(12));
  show(`${a} ${symbols[operation]} ${b} =`, answer, false);
}

document.querySelectorAll("button").forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});
