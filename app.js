/*-------------------------------- Constants --------------------------------*/

const operatorsObj = {
  plus: (a, b) => a + b,
  minus: (a, b) => a - b,
  times: (a, b) => a * b,
  divided: (a, b) => a / b,
};

/*-------------------------------- Variables --------------------------------*/
let returnValue = 0;
let num1 = "";
let num2 = "";
let currentOperator = null;

/*------------------------ Cached Element References ------------------------*/
const buttonsElement = document.querySelectorAll(".button");
let displayTxt = document.querySelector(".display");
let displayTxtContent = displayTxt.textContent;
/*----------------------------- Event Listeners -----------------------------*/
buttonsElement.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (event.target.textContent === "C") {
      num1 = "";
      num2 = "";
      currentOperator = null;
      returnValue = 0;
      displayTxt.textContent = "0";
      console.log("Calculator reset");
      return;
    }

    if (event.target.classList.contains("number") && currentOperator === null) {
      num1 += event.target.textContent;
      displayTxt.innerText = num1;
      console.log(num1);
    } else if (event.target.classList.contains("operator")) {
      currentOperator = event.target.textContent;
      console.log(currentOperator);
      // console.log("let's operate!")
      displayTxt.innerText += currentOperator;
    } else if (
      event.target.classList.contains("number") &&
      currentOperator !== null
    ) {
      num2 += event.target.textContent;
      console.log(num2);
      displayTxt.innerText = `${num1} ${currentOperator} ${num2}`;
    }

    if (event.target.classList.contains("equals") && currentOperator === "+") {
      console.log("inside plus");
      returnValue = operatorsObj.plus(parseInt(num1), parseInt(num2));
      displayTxt.textContent = returnValue;
    } else if (
      event.target.classList.contains("equals") &&
      currentOperator === "-"
    ) {
      console.log("inside second");
      returnValue = operatorsObj.minus(parseInt(num1), parseInt(num2));
      displayTxt.textContent = returnValue;
    } else if (
      event.target.classList.contains("equals") &&
      currentOperator === "*"
    ) {
      console.log("inside second");
      returnValue = operatorsObj.times(parseInt(num1), parseInt(num2));
      displayTxt.textContent = returnValue;
    } else if (
      event.target.classList.contains("equals") &&
      currentOperator === "/"
    ) {
      console.log("inside fourth");
      returnValue = operatorsObj.divided(parseInt(num1), parseInt(num2));
      displayTxt.textContent = returnValue;
    }
  });
});

/*-------------------------------- Functions --------------------------------*/
