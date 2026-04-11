
const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
const errorMessagesDiv = document.getElementById('error-message');


function updateDisplay(value){
display.value = value || '0';
}

function getDisplayValue(){
    return display.value;
}

function showError(msg){
    errorMessagesDiv.textContent= msg;
    errorMessagesDiv.classList.add('show');
    setTimeout(() => {
        errorMessagesDiv.classList.remove('show');
    },3000);
}

function clearError(){
    errorMessagesDiv.classList.remove('show');
    errorMessagesDiv.textContent = "";
}

// Calculator Functions

function appendNumber(num){
    clearError();
    let current = getDisplayValue();
    if(current === '0' &&num !=='.'){
        current ="";
    }
    updateDisplay(current + num);
}

function appendOperator(op){
    clearError();
    let current = getDisplayValue();
    const lastchar = current.slice(-1);
    if(['+','-','*','/'].includes(lastchar))
    {
        current= current.slice(0,-1) + op;
        updateDisplay(current);
    }else{
        updateDisplay(current + op);
    }

}

function appendDecimal(){
    clearError();
    let current = getDisplayValue();
    const tokens = current.split(/[/+\-\*V]/);

    const lastNumber = tokens[tokens.length - 1];
    if(!lastNumber.includes('.')){
        updateDisplay(current + '.');
    }
}

function clearDIsplay(){
    clearError();
    updateDisplay('-'+current);
}

function deleteLast(){
    clearError();
    let current = getDisplayValue();
    if(current.length === 1|| current.length === 2 && current[0]==='-'){
        updateDisplay('0');
    }else{
        updateDisplay(current.slice(0,-1));
    }
}

function togglesign(){
    clearError();
    let current = getDisplayValue();
    if(current ==='0'|| current ==="")
        return;
    if(current[0] === '-'){
        updateDisplay('-' + current);

    }
}

function appendPercentage(){
    clearError();
    let current = getDisplayValue();
    let num = parselFloat(current);
    if (!isNaN(num)){
        updateDisplay((num/100).toString());
    }else{
        showError('invalid number for percentage');
    }
}

function calculate(){
    clearError();
    let expression = getDisplayValue();
    if(expression === "|| expression ==='0")return;

    let result;
    try{
        const sanitized =
        expression.replace("/[0-9+\-*/.()]/g",);
    }
}



