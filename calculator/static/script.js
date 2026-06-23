const display = document.getElementById("display");
const history = document.getElementById("history");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function backspace(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        let item = document.createElement("li");

        item.textContent =
        expression + " = " + result;

        history.prepend(item);

        saveHistory();

        display.value = result;

    }
    catch{

        display.value = "Error";
    }
}

function squareRoot(){

    display.value =
    Math.sqrt(display.value);
}

function square(){

    display.value =
    Math.pow(display.value,2);
}

function clearHistory(){

    history.innerHTML = "";

    localStorage.removeItem(
        "calculatorHistory"
    );
}

function toggleTheme(){

    document.body.classList.toggle(
        "light-mode"
    );

    const btn =
    document.getElementById(
        "themeBtn"
    );

    if(
        document.body.classList.contains(
            "light-mode"
        )
    ){
        btn.innerText = "🌙";
    }
    else{
        btn.innerText = "☀️";
    }
}

function saveHistory(){

    localStorage.setItem(
        "calculatorHistory",
        history.innerHTML
    );
}

function loadHistory(){

    const saved =
    localStorage.getItem(
        "calculatorHistory"
    );

    if(saved){

        history.innerHTML = saved;
    }
}

window.onload = loadHistory;

document.addEventListener(
    "keydown",
    function(event){

        const key = event.key;

        if(
            !isNaN(key) ||
            "+-*/.%".includes(key)
        ){
            appendValue(key);
        }

        if(key === "Enter"){
            calculate();
        }

        if(key === "Backspace"){
            backspace();
        }

        if(key === "Escape"){
            clearDisplay();
        }
    }
);