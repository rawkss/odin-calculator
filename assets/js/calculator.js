function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let currentValue = '0';
let previousValue = '';
let operator = '';

function operate(a, b, operator) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
    }
}

const numberButtons = document.querySelectorAll('.number-button');
const display = document.getElementById('display');

function updateDisplay() {
    display.textContent = currentValue;
}

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const digit = button.textContent;
        if (currentValue === '0') {
            currentValue = digit;
        } else {
            currentValue += digit;
        }
        updateDisplay();
    });
});

const operatorButtons = document.querySelectorAll('.operator-button');
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (operator !== '' && previousValue !== '') {
            const result = operate(parseFloat(previousValue), parseFloat(currentValue), operator);
            currentValue = String(result);
            updateDisplay();
        }
        previousValue = currentValue;
        operator = button.textContent;
        currentValue = '0';
    });
});

const equalsButton = document.getElementById('equals');
equalsButton.addEventListener('click', () => {
    if (operator === '') {
        return;
    }
    const result = operate(parseFloat(previousValue), parseFloat(currentValue), operator);
    display.textContent = String(result);
    currentValue = '0';
    previousValue = '';
    operator = '';
});

const clearButton = document.getElementById('clear');
clearButton.addEventListener('click', () => {
    currentValue = '0';
    previousValue = '';
    operator = '';
    updateDisplay();
});

const decimalButton = document.getElementById('decimal');
decimalButton.addEventListener('click', () => {
    if (currentValue.includes('.')) {
        return;
    }
    currentValue = currentValue === '0' ? '0.' : currentValue + '.';
    updateDisplay();
});
