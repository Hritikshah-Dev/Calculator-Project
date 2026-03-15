let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value="";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{

let result = eval(display.value);

let historyItem = document.createElement("li");

historyItem.textContent = display.value + " = " + result;

historyList.appendChild(historyItem);

display.value = result;

}

catch{
display.value="Error";
}

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

document.addEventListener("keydown",(e)=>{

if(!isNaN(e.key) || "+-*/.".includes(e.key)){

display.value += e.key;

}

if(e.key==="Enter"){

calculate();

}

if(e.key==="Backspace"){

deleteLast();

}

});