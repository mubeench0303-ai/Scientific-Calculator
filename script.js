let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function appendValue(value) {
    display.value += value;
}

function appendFunc(func) {
    display.value += func;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        addToHistory(expression + " = " + result);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

function addToHistory(text) {
    let li = document.createElement("li");
    li.textContent = text;

    li.onclick = () => {
        display.value = text.split("=")[0].trim();
    };

    historyList.prepend(li);

    if (historyList.children.length > 10) {
        historyList.removeChild(historyList.lastChild);
    }
}
