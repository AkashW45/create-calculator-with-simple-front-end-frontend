// Calculator state
let currentNumber = '0';
let previousNumber = null;
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');

function updateDisplay() {
    display.value = currentNumber;
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentNumber = number;
        shouldResetDisplay = false;
    } else {
        if (number === '.' && currentNumber.includes('.')) return;
        if (currentNumber === '0' && number !== '.') {
            currentNumber = number;
        } else {
            currentNumber += number;
        }
    }
    updateDisplay();
}

function chooseOperator(op) {
    if (operator !== null) compute();
    previousNumber = currentNumber;
    operator = op;
    shouldResetDisplay = true;
}

function compute() {
    if (previousNumber === null || operator === null) return;
    const prev = parseFloat(previousNumber);
    const curr = parseFloat(currentNumber);
    let result;
    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            result = curr === 0 ? 'Error' : prev / curr;
            break;
        default:
            return;
    }
    currentNumber = result.toString();
    operator = null;
    previousNumber = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clear() {
    currentNumber = '0';
    previousNumber = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentNumber.length === 1 || (currentNumber.length === 2 && currentNumber.startsWith('-'))) {
        currentNumber = '0';
    } else {
        currentNumber = currentNumber.slice(0, -1);
    }
    updateDisplay();
}

// Event listeners
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === 'number') appendNumber(value);
        else if (action === 'decimal') appendNumber('.');
        else if (action === 'operator') chooseOperator(value);
        else if (action === 'equals') compute();
        else if (action === 'clear') clear();
        else if (action === 'delete') deleteLast();
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (/\d/.test(key)) appendNumber(key);
    else if (key === '.') appendNumber('.');
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        chooseOperator(key);
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        compute();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clear();
    }
});

// Initialize display
updateDisplay();
