const screen = document.getElementById('screen');

let num1 = null;
let num2 = null;
let operator = null;
let display = '';

// Number button clicks
document.querySelectorAll('.number').forEach(button => {
  button.addEventListener('click', function() {
    const numberPressed = this.textContent;
    display += numberPressed;
    screen.textContent = display;
    
    // Store the numbers
    if (operator === null) {
      num1 = display;
    } else {
      num2 = display;
    }
  });
});

// Operator button clicks
document.querySelectorAll('.operator').forEach(button => {
  button.addEventListener('click', function() {
    const operatorPressed = this.textContent;
    
    // If we already have a calculation pending, calculate it first
    if (num1 !== null && operator !== null && num2 !== null) {
      calculateResult();
      display = num1; // Show the result
      screen.textContent = display;
    }
    
    operator = operatorPressed;
    display = '';
  });
});

// Equals button
document.getElementById('equals').addEventListener('click', function() {
  if (num1 !== null && operator !== null && display !== '') {
    num2 = display;
    calculateResult();
    display = num1;
    screen.textContent = display;
    operator = null;
    num2 = null;
  }
});

// Clear button
document.getElementById('clear').addEventListener('click', function() {
  num1 = null;
  num2 = null;
  operator = null;
  display = '';
  screen.textContent = '';
});

// Calculate function
function calculateResult() {
  num1 = parseFloat(num1);
  num2 = parseFloat(num2);
  let answer;
  
  switch(operator) {
    case '+':
      answer = num1 + num2;
      break;
    case '-':
      answer = num1 - num2;
      break;
    case 'x':
      answer = num1 * num2;
      break;
    case '/':
      answer = num1 / num2;
      break;
    default:
      answer = num1;
  }
  
  num1 = answer;
}