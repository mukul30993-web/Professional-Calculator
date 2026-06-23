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
        item.textContent = expression + " = " + result;
        history.prepend(item);

        display.value = result;
    }
    catch{
        display.value = "Error";
    }
}

document.addEventListener("keydown",function(event){

    const key = event.key;

    if(!isNaN(key) || "+-*/.%".includes(key)){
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
});