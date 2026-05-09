let screen = document.getElementById('screen');
let firstNum = "";
let operator = "";
let waitingForSecondNum = false;

// Function for Numbers
function pushNum(number) {
    if (screen.innerText === "0" || waitingForSecondNum) {
        screen.innerText = number;
        waitingForSecondNum = false;
    } else {
        screen.innerText = screen.innerText + number;
    }
}

// Function to set +, -, *, /
function setOperator(op) {
    firstNum = screen.innerText;
    operator = op;
    waitingForSecondNum = true;
}

// Function for the Equals (=) button
function calculate() {
    let secondNum = screen.innerText;
    let result = 0;
    let n1 = parseFloat(firstNum);
    let n2 = parseFloat(secondNum);

    if (operator === '+') result = n1 + n2;
    if (operator === '-') result = n1 - n2;
    if (operator === '*') result = n1 * n2;
    if (operator === '/') result = n1 / n2;

    screen.innerText = result;
    waitingForSecondNum = false;
    firstNum = "";
    operator = "";
}

// Function for AC (Clear)
function clearScreen() {
    screen.innerText = "0";
    firstNum = "";
    operator = "";
    waitingForSecondNum = false;
}

// Function for %
function makePercentage() {
    screen.innerText = parseFloat(screen.innerText) / 100;
}

// Function for +/-
function changeSign() {
    screen.innerText = parseFloat(screen.innerText) * -1;
}