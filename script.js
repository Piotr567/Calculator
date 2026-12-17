const numbers = document.querySelectorAll(".number");
const field_memory = document.querySelector(".field-memory");
const result = document.querySelector(".field-result");
const backspace_operator = document.querySelector(".backspace-symbol");
const addition_operator = document.querySelector(".addition-symbol");
const substraction_operator = document.querySelector(".substraction-symbol");
const multiplication_operator = document.querySelector(".multiplication-symbol");
const division_operator = document.querySelector(".division-symbol");
const square_operator = document.querySelector(".square-symbol");
const root_operator = document.querySelector(".root-symbol");
const inversion_operator = document.querySelector(".inversion-symbol");
const negate_operator = document.querySelector(".opposite-number");
const percente_operator = document.querySelector(".percente-symbol");
const dot_operator = document.querySelector(".dot-symbol");
const clear_operator = document.querySelector(".clear-symbol");
const clear_entry_operator = document.querySelector(".clear-entry-symbol");
const result_operator = document.querySelector(".result-symbol");

let newNumber = false;
let calculationDone = false;

let firstNumber = 0;
let secondNumber = 0;

let operator = "";
let lastOperator = "";
let lastNumber = 0;

let firstNumberExpression = "";
let secondNumberExpression = "";


function onClick(element, callback)
{
    element.addEventListener("click", callback);
}

numbers.forEach(button => 
{
    onClick(button, ()=> buttonNumbers(button));
});

onClick(addition_operator, ()=> setOperator("+"));
onClick(substraction_operator, ()=> setOperator("-"));
onClick(multiplication_operator, ()=> setOperator("x"));
onClick(division_operator, ()=> setOperator("÷"));
onClick(square_operator, squareNumbers);
onClick(root_operator, rootNumbers);
onClick(inversion_operator, inverseNumbers);
onClick(negate_operator, negateNumbers);
onClick(percente_operator, percentNumbers);
onClick(dot_operator, dotNumbers);
onClick(backspace_operator, backspaceNumbers);
onClick(clear_operator, clearNumbers);
onClick(clear_entry_operator, clearEntryNumbers);
onClick(result_operator, resultFunction);

const message = {
    pl: {
        title: "Kalkulator matematyczny",
        error1: "Wynik jest poza zakresem",
        error2: "Nie można obliczyć pierwiastka z liczby ujemnej",
        error3: "Nie można dzielić przez 0"
        },
    en: {
        title: "Math calculator",
        error1: "The result is out of range",
        error2: "Cannot calculate the root of a negative number",
        error3: "Cannot divide by zero"
    }
};

let language = "pl";
let currentError = null;

function buttonNumbers(button)
{

    if (calculationDone)
    {
        clearCalculator();
        newNumber = true;

    }
        
    if (result.classList.contains("error-message")) 
    {
        currentError = null;
        
        result.classList.remove("error-message");
        result.textContent = button.textContent;
        newNumber = false;
        return;
    }

    if (newNumber || result.textContent === "0") 
    {
        result.textContent = button.textContent;
        newNumber = false;
    }
    else 
    {
        if (result.textContent.length >= 15)
        {
            return;
        }

        result.textContent += button.textContent;
    }
}

function clearNumbers()
{
    clearCalculator();
    result.textContent = "0";
    newNumber = false;
}

function clearEntryNumbers()
{
    resetError();
    result.textContent = "0";

    if (calculationDone)
    {
        clearCalculator();
    }
    else if (operator === "")
    {
        firstNumber = 0;
        firstNumberExpression = "";
    }
    else
    {
        secondNumber = 0;
        secondNumberExpression = "";
    }

    newNumber = true;
}

function backspaceNumbers()
{
    if (newNumber)
    {
        clearCalculator();
        result.textContent = "0";
        newNumber = false;
        
    }
    else if (result.textContent !== "0")
    {
        result.textContent = result.textContent.slice(0, -1);

        if (result.textContent === "")
        {
            result.textContent = "0";
        }
    }
}

function dotNumbers()
{
    if (calculationDone)
    {
        clearCalculator();
        result.textContent = "0.";
        newNumber = false;
        return;
    }

    if (newNumber || result.textContent === "")
    {
        result.textContent = "0.";
        newNumber = false;
        return;
    }

    if (!result.textContent.includes("."))
    {
        result.textContent += ".";
    }
}

function clearCalculator()
{
    currentError = null;

    result.classList.remove("error-message");
    field_memory.textContent = "";
    firstNumber = 0;
    secondNumber = 0;
    operator = "";
    lastOperator = "";
    lastNumber = 0;
    firstNumberExpression = "";
    secondNumberExpression = "";
    calculationDone = false;
}

function getCurrentNumber()
{
    resetError();

    if (operator !== "" && !newNumber)
    {
        if (!calculate())
        {
            return;
        }

        firstNumberExpression = result.textContent;
        secondNumberExpression = "";
    }
    else if (operator === "")
    {
        firstNumber = Number(result.textContent);
    }

    return firstNumber;
}

function startNewNumber()
{
    calculationDone = false;
    newNumber = true;
}

function stopCalculate()
{
    calculationDone = true;
    newNumber = true;
}

function formatNumber(number)
{
    if (!Number.isFinite(number))
    {
        showError("error1");
        return;
    }

    return Number(number.toPrecision(15)).toString();
}

function prepareUnaryOperation()
{
    if (result.classList.contains("error-message"))
    {
        return null;
    }

    let previousNumber = Number(result.textContent);

    if (!Number.isFinite(previousNumber))
    {
        return null;
    }

    if (calculationDone)
    {
        operator = "";
        lastOperator = "";
        lastNumber = 0;

        secondNumber = 0;
        secondNumberExpression = "";

        calculationDone = false;
    }

    if (operator !== "" && newNumber)
    {
        return null;
    }

    return { previousNumber: previousNumber, isFirstNumber: operator === "" };
}

function updateDisplay(number)
{
    currentError = null;

    result.classList.remove("error-message");
    result.textContent = formatNumber(number);
}

function saveUnaryResult(value, expression, isFirstNumber)
{
    updateDisplay(value);

    if (isFirstNumber)
    {
        firstNumber = value;
        firstNumberExpression = expression;

        field_memory.textContent = expression;
    }
    else
    {
        secondNumber = value;
        secondNumberExpression = expression;

        updateMemory(firstNumberExpression, operator, secondNumberExpression);
    }

    newNumber = false;
}

function setOperator(symbol)
{
    let currentNumber = getCurrentNumber();

    if (currentNumber === undefined)
    {
        return;
    }

    if (calculationDone)
    {
        firstNumberExpression = result.textContent;
        secondNumberExpression = "";
        calculationDone = false;
    }
    else if (operator !== "" && !newNumber)
    {
        firstNumberExpression = result.textContent;
        secondNumberExpression = "";
    }
    else if (operator === "" && firstNumberExpression === "")
    {
        firstNumberExpression = result.textContent;
    }

    operator = symbol;

    field_memory.textContent = `${firstNumberExpression} ${operator}`;

    startNewNumber();
}

function updateMemory(firstNumberExpression, operator, secondNumberExpression)
{
    field_memory.textContent = `${firstNumberExpression} ${operator} ${secondNumberExpression}`;
}

function squareNumbers()
{
    let operation = prepareUnaryOperation();

    if (operation === null)
    {
        return;
    }

    let previousNumber = operation.previousNumber;


    let squareResult = previousNumber * previousNumber;
    let expression = "(" + previousNumber + ")²";

    if (!Number.isFinite(squareResult))
    {
        showError("error1");
        return;
    }

    saveUnaryResult(squareResult, expression, operation.isFirstNumber);
}

function rootNumbers()
{
    let operation = prepareUnaryOperation();

    if (operation === null)
    {
        return;
    }

    let previousNumber = operation.previousNumber;

    if (previousNumber < 0)
    {
        showError("error2");
        return;
    }

    let rootResult = Math.sqrt(previousNumber);
    let expression = "√(" + previousNumber + ")";

    saveUnaryResult(rootResult, expression, operation.isFirstNumber);
}

function inverseNumbers()
{
    let operation = prepareUnaryOperation();

    if (operation === null)
    {
        return;
    }

    let previousNumber = operation.previousNumber;

    if (previousNumber === 0)
    {
        showError("error3");
        return;
    }

    let inverseResult = 1 / previousNumber;
    let expression = "1/(" + previousNumber + ")";

    saveUnaryResult(inverseResult, expression, operation.isFirstNumber);
}

function negateNumbers()
{
    let operation = prepareUnaryOperation();

    if (operation === null)
    {
        return;
    }

    let number = operation.previousNumber;

    if (number === 0)
    {
        return;
    }

    let newValue = -number;

    let expression = operation.isFirstNumber
        ? firstNumberExpression || result.textContent
        : secondNumberExpression || result.textContent;

   if (expression.startsWith("(-") && expression.endsWith(")"))
    {
        expression = expression.slice(2, -1);
    }
    else if (expression.startsWith("-"))
    {
        expression = expression.slice(1);
    }
    else
    {
        expression = "(-" + expression + ")";
    }

    if (operation.isFirstNumber)
    {
        firstNumber = newValue;
        firstNumberExpression = expression;
    }
    else
    {
        secondNumber = newValue;
        secondNumberExpression = expression;
    }

    updateDisplay(newValue);

    if (operation.isFirstNumber)
    {
        field_memory.textContent = expression;
    }
    else
    {
        updateMemory(firstNumberExpression, operator, secondNumberExpression);
    }

    newNumber = false;
}

function percentNumbers()
{
    let operation = prepareUnaryOperation();

    if (operation === null)
    {
        return;
    }

    let number = operation.previousNumber;
    let percentResult;

    if (!operation.isFirstNumber)
    {
        if (operator === "+" || operator === "-")
        {
            percentResult = firstNumber * number / 100;
        }
        else if (operator === "x" || operator === "÷")
        {
            percentResult = number / 100;
        }
        else
        {
            return;
        }

        secondNumber = percentResult;
        secondNumberExpression = formatNumber(percentResult);

        updateDisplay(percentResult);
        
        updateMemory(firstNumberExpression, operator, secondNumberExpression);
    }
    else
    {
        percentResult = number / 100;

        firstNumber = percentResult;

        firstNumberExpression = formatNumber(number) + " x 1/(100)";

        updateDisplay(percentResult);

        field_memory.textContent = firstNumberExpression;
    }

    newNumber = false;
}

function performCalculation(number1, number2, symbol)
{
    let calculationResult;

    switch (symbol)
    {
        case "+":
            calculationResult = number1 + number2;
            break;

        case "-":
            calculationResult = number1 - number2;
            break;

        case "x":
            calculationResult = number1 * number2;
            break;

        case "÷":
            if (number2 === 0)
            {
                showError("error3");
                return;
            }

            calculationResult = number1 / number2;
            break;

        default:
            return;
    }

    if (!Number.isFinite(calculationResult))
    {
        showError("error1");
        return;
    }

    return calculationResult;
}

function calculate()
{
    let number = Number(result.textContent);

    let calculationResult = performCalculation(firstNumber, number, operator);

    if (calculationResult === undefined)
    {
        return false;
    }

    firstNumber = calculationResult;

    updateDisplay(firstNumber);

    return true;
}

function resultFunction()
{
    if (operator === "" && lastOperator === "")
    {
        return;
    }

    if (!newNumber)
    {
        secondNumber = Number(result.textContent);

        if (secondNumberExpression === "")
        {
            secondNumberExpression = result.textContent;
        }

        lastNumber = secondNumber;
        lastOperator = operator;
    }
    else
    {
        if (lastOperator === "")
        {
            return;
        }

        secondNumber = lastNumber;
        operator = lastOperator;
        secondNumberExpression = String(lastNumber);
    }

    let calculationResult = performCalculation(firstNumber, secondNumber, operator);

    if (calculationResult === undefined)
    {
        return;
    }

    firstNumber = calculationResult;

    updateDisplay(firstNumber);

    field_memory.textContent = 
    `${firstNumberExpression} ${operator} ${secondNumberExpression} =`;

    firstNumberExpression = String(firstNumber);

    stopCalculate();
}

function showError(errorCode)
{
    clearCalculator();

    currentError = errorCode;
    
    result.textContent = message[language][errorCode];

    result.classList.add("error-message");

    startNewNumber();
}

function changeLanguage(lang) 
{
    language = lang;

    document.querySelectorAll(".lang-btn").forEach(btn => 
    {
        btn.classList.toggle( "active", btn.textContent.toLowerCase() === lang);
    });

    document.title = message[language].title;

    if (currentError) 
    {
        result.textContent = message[language][currentError];
    }
}

function resetError()
{
    currentError = null;

    if (!result.classList.contains("error-message"))
    {
        return;
    }

    clearCalculator();
    result.textContent = "0";
    newNumber = false;
}