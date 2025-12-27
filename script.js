let expression = "";
let currentInput = "";
let history = [];

const exprEl = document.getElementById("expressionDisplay");
const previewEl = document.getElementById("previewDisplay");

function updateDisplay(){
  exprEl.textContent = expression + currentInput;

  try{
    let exp = (expression + currentInput)
      .replace(/×/g,'*').replace(/÷/g,'/');

    if(exp){
      let r = Function("return " + exp)();
      previewEl.textContent = Number.isFinite(r) ? r : "";
    }
  }catch{
    previewEl.textContent = "";
  }
}

function pressNumber(n){
  currentInput += n;
  updateDisplay();
}

function pressOperator(op){
  if(currentInput === "") return;
  expression += currentInput + op;
  currentInput = "";
  updateDisplay();
}

function calculate(){
  let exp = (expression + currentInput)
    .replace(/×/g,'*').replace(/÷/g,'/');

  let result = Function("return " + exp)();

  // 🔒 Hidden Add ONLY HERE
  if(localStorage.getItem("hiddenEnable") === "1"){
    let hv = parseFloat(localStorage.getItem("hiddenValue")) || 0;
    result += hv;
  }

  history.unshift(exp + " = " + result);
  localStorage.setItem("history", JSON.stringify(history.slice(0,20)));

  expression = "";
  currentInput = String(result);
  previewEl.textContent = "";
  exprEl.textContent = result;
}

function clearAll(){
  expression = "";
  currentInput = "";
  previewEl.textContent = "";
  exprEl.textContent = "";
}

function backspace(){
  currentInput = currentInput.slice(0,-1);
  updateDisplay();
}

/* SETTINGS */
document.getElementById("settingsBtn").onclick = ()=>{
  document.getElementById("settingsPanel").style.display="flex";
  document.getElementById("hiddenEnable").checked =
    localStorage.getItem("hiddenEnable")==="1";
  document.getElementById("hiddenValue").value =
    localStorage.getItem("hiddenValue") || "";
};

function closeSettings(){
  localStorage.setItem("hiddenEnable",
    document.getElementById("hiddenEnable").checked ? "1":"0");
  localStorage.setItem("hiddenValue",
    document.getElementById("hiddenValue").value);
  document.getElementById("settingsPanel").style.display="none";
}

/* HISTORY */
document.getElementById("historyBtn").onclick = ()=>{
  document.getElementById("historyPanel").style.display="flex";
  renderHistory();
};

function closeHistory(){
  document.getElementById("historyPanel").style.display="none";
}

function renderHistory(){
  history = JSON.parse(localStorage.getItem("history")||"[]");
  const list = document.getElementById("historyList");
  list.innerHTML="";
  history.forEach(h=>{
    const div = document.createElement("div");
    div.textContent = h;
    list.appendChild(div);
  });
}

function clearHistory(){
  history=[];
  localStorage.removeItem("history");
  renderHistory();
}
