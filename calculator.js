const buttonContainer = document.querySelector(".container");

const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", 
    "0", ".", "=", "+", "C", "DEL"
];

buttons.forEach(text => {
    const button = document.createElement("button");
    button.textContent = text;
    button.classList.add("btn");
    buttonContainer.appendChild(button);
});

const display = document.querySelector("#display");

let currentInput = "";
let operand1 = null;
let operand2 = null;
let operator = null;

    buttonContainer.addEventListener("mouseover", (e) => {
        if (e.target.matches(".btn")) {
            e.target.style.backgroundColor = "grey";
        }
    });

    buttonContainer.addEventListener("mouseout", (e) => {
        if (e.target.matches(".btn")) {
        e.target.style.backgroundColor = "";
    }
    });

    buttonContainer.addEventListener("click", (e) => {

        if (!e.target.matches(".btn")) return;

        const value = e.target.textContent;

        e.target.style.backgroundColor = "white";

        if (( value >= "0" && value <= "9") || value === ".") {
            if (value === ".") {
                if (currentInput.includes(".")) return;
                if (currentInput === "") {
                    currentInput = "0";
                }
            }
           
            currentInput += value;
            display.value = currentInput;

        } else if (value === "+" || value === "-" || value === "*" || value === "/") {

            if (currentInput === "" && operand1 === null) {
                operator = value; 
                return;
            }

            if (operator !== null && currentInput !== "") {
                operand2 = Number(currentInput);
                operand1 = operate(operand1, operand2, operator);
                display.value = operand1;
            } 
            
            else if (currentInput !== ""){
                operand1 = Number(currentInput);
            }

            operator = value;
            currentInput = "";
            console.log({operand1, operand2, operator});

        } else if (value === "=") {

            if (currentInput === "" || operator === null) return;

            operand2 = Number(currentInput);
            const result = operate(operand1, operand2, operator);
            display.value = result;
            operand1 = result;
            currentInput = "";
            operand2 = null;
            operator = null;

        } else if (value === "C") {
            display.value = "";
            currentInput = "";
            operand1 = null;
            operand2 = null;
            operator = null;

        } else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }

    });
    
    function add(num1, num2) {
        let result = num1 + num2;
        return result;
    }

    function subtract(num1, num2) {
        let result = num1 - num2;
        return result;
    }
    
    function multiply(num1, num2) {
        let result = num1 * num2;
        return result;
    }

    function divide(num1, num2) {
        let result = num1 / num2;
        if (num2 === 0) return "ERROR";
        return result;
    }




    function operate(operand1, operand2, operator){
        if (operator === "+"){
            return add(operand1, operand2);
        } else if (operator === "-") {
            return subtract(operand1, operand2);
        } else if (operator === "*") {
            return multiply(operand1, operand2);
        } else if (operator === "/") {
            return divide(operand1, operand2);
        }
    }