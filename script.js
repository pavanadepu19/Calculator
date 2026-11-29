const result = document.querySelector(".result");
const expression = document.querySelector(".expression");
const numbers = document.querySelector(".numbers");
const operators = document.querySelector(".operators");
let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldReset = false;
function updateDisplay() {
    if (operator !== null && previousValue !== null) {
        result.textContent = shouldReset ? `${previousValue} ${operator}` : `${previousValue} ${operator} ${currentValue}`;
    } else {
        result.textContent = currentValue;
    }
    let fontSize = 42;
    result.style.fontSize = fontSize + "px";
    while (result.scrollWidth > result.clientWidth && fontSize > 12) {
        fontSize--;
        result.style.fontSize = fontSize + "px";
    }
}
function inputNumber(number) {
    if (shouldReset || currentValue === "Error") {
        currentValue = number;
        shouldReset = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}
function inputDecimal() {
    if (shouldReset || currentValue === "Error") {
        currentValue = "0";
        shouldReset = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}
function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    shouldReset = false;

    expression.textContent = "0";
    updateDisplay();
}
function toggleSign() {
    if (currentValue === "Error" || Number(currentValue) === 0) {
        return;
    }

    currentValue = String(Number(currentValue) * -1);
    updateDisplay();
}
function percentage() {
    if (currentValue === "Error") {
        return;
    }

    currentValue = String(Number(currentValue) / 100);
    updateDisplay();
}
function calculate() {
    if (operator === null || previousValue === null || currentValue === "Error") {
        return;
    }

    const firstNumber = Number(previousValue);
    const secondNumber = Number(currentValue);

    const firstValue = previousValue;
    const secondValue = currentValue;
    const selectedOperator = operator;

    let answer;

    switch (selectedOperator) {
        case "+":
            answer = firstNumber + secondNumber;
            break;

        case "-":
            answer = firstNumber - secondNumber;
            break;

        case "×":
            answer = firstNumber * secondNumber;
            break;

        case "÷":
            if (secondNumber === 0) {
                currentValue = "Error";
                expression.textContent =
                    `${firstValue} ${selectedOperator} ${secondValue}`;

                previousValue = null;
                operator = null;
                shouldReset = true;

                updateDisplay();
                return;
            }

            answer = firstNumber / secondNumber;
            break;

        default:
            return;
    }

    expression.textContent =
        `${firstValue} ${selectedOperator} ${secondValue}`;

    currentValue = String(Number(answer.toPrecision(12)));

    previousValue = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}
function chooseOperator(selectedOperator) {
    if (currentValue === "Error") {
        return;
    }
    if (operator !== null && !shouldReset) {
        calculate();
    }
    previousValue = currentValue;
    operator = selectedOperator;
    expression.textContent = `${previousValue} ${operator}`;
    shouldReset = true;
    updateDisplay();
}
numbers.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !numbers.contains(button)) {
        return;
    }

    if (button.classList.contains("clear")) {
        clearCalculator();
    } else if (button.classList.contains("minus")) {
        toggleSign();
    } else if (button.classList.contains("percentage")) {
        percentage();
    } else if (button.classList.contains("dot")) {
        inputDecimal();
    } else {
        const value = button.textContent.trim();

        if (/^[0-9]$/.test(value)) {
            inputNumber(value);
        }
    }
});
operators.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !operators.contains(button)) {
        return;
    }

    if (button.classList.contains("divide")) {
        chooseOperator("÷");
    } else if (button.classList.contains("multiplication")) {
        chooseOperator("×");
    } else if (button.classList.contains("addition")) {
        chooseOperator("+");
    } else if (button.classList.contains("subtraction")) {
        chooseOperator("-");
    } else if (button.classList.contains("equal")) {
        calculate();
    }
});
updateDisplay();