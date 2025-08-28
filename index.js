let count = 0;

function increment() {
    count += 1;
    document.getElementById("count-el").innerText = count;
}

function save(){
    let save = count + " - ";
    document.getElementById("count-el-save").innerText += save;
    count = 0;
    document.getElementById("count-el").innerText = count
}

//calculator.html
let currentInput = '';
let operator = '';
let firstNumber = null;

function define(event) {
  const value = event.target.innerText;
  currentInput += value;
  document.getElementById("el-one").innerText = currentInput;
}

function setOperator(op) {
  if (currentInput === '') return;

  firstNumber = Number(currentInput);
  operator = op;
  currentInput = '';
  document.getElementById("el-one").innerText = '0';
  document.getElementById("el-two").innerText = `${firstNumber} ${operator}`;
}

function calculate() {
  if (currentInput === '' || firstNumber === null || operator === '') return;

  const secondNumber = Number(currentInput);
  let result = 0;

  switch (operator) {
    case '+':
      result = firstNumber + secondNumber;
      break;
    case '-':
      result = firstNumber - secondNumber;
      break;
    case '*':
      result = firstNumber * secondNumber;
      break;
    case '/':
      result = secondNumber !== 0 ? firstNumber / secondNumber : 'Error (÷0)';
      break;
  }

  document.getElementById("sum-el").innerText = "sum : " + result;
  document.getElementById("el-two").innerText = `${firstNumber} ${operator} ${secondNumber}`;
  document.getElementById("el-one").innerText = result;

  // Reset
  currentInput = '';
  operator = '';
  firstNumber = null;
}
