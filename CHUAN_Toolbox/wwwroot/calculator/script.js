const displayEl = document.getElementById("display");
const historyListEl = document.getElementById("historyList");
const historyPanelEl = document.getElementById("historyPanel");
const historyToggleBtn = document.getElementById("historyToggleBtn");
const calcLayoutEl = document.getElementById("calcLayout");
const angleModeBtn = document.getElementById("angleModeBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let isDeg = true;

// Map button labels to C# scientific operations
const unaryOps = {
    "√": "sqrt",
    "∛": "cbrt",
    "x²": "sq",
    "1/x": "inv",
    "+/-": "neg",
    "%": "pct",
    "sin": "sin",
    "cos": "cos",
    "tan": "tan",
    "log": "log",
    "ln": "ln",
    "e^x": "exp",
    "10^x": "pow10",
    "n!": "fact"
};

// Listen for calculation results forwarded from the parent page (wwwroot/index.html)
window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data || data.action !== "calcResult") return;

    if (data.ok) {
        expression = data.result;
        displayEl.textContent = expression;

        if (data.history) {
            const li = document.createElement("li");
            li.textContent = data.history;
            li.addEventListener("click", () => {
                const parts = data.history.split("=");
                if (parts.length === 2) {
                    expression = parts[1].trim();
                    displayEl.textContent = expression;
                }
            });
            historyListEl.prepend(li);
        }
    } else {
        displayEl.textContent = "Error";
        expression = "";
    }
});

// Toggle history panel visibility
historyToggleBtn.addEventListener("click", () => {
    const isHidden = historyPanelEl.classList.toggle("hidden");
    calcLayoutEl.classList.toggle("show-history", !isHidden);
    historyToggleBtn.classList.toggle("active", !isHidden);
    historyToggleBtn.setAttribute("aria-expanded", String(!isHidden));
});

angleModeBtn.addEventListener("click", () => {
    isDeg = !isDeg;
    angleModeBtn.textContent = isDeg ? "DEG" : "RAD";
});

clearHistoryBtn.addEventListener("click", () => {
    historyListEl.innerHTML = "";
});

function sendCalc(op) {
    if (!expression) return;
    window.parent.postMessage({
        action: "calc",
        op: op,
        expr: expression,
        deg: isDeg
    }, "*");
}

function handleKeyInput(key) {
    if (key === "C") {
        expression = "";
        displayEl.textContent = "0";
        return;
    }

    if (key === "DEL") {
        expression = expression.slice(0, -1);
        displayEl.textContent = expression || "0";
        return;
    }

    if (key === "=") {
        sendCalc("=");
        return;
    }

    if (unaryOps[key]) {
        sendCalc(unaryOps[key]);
        return;
    }

    if (!expression && ["+", "*", "/", "^", ")"].includes(key)) {
        return;
    }

    if (expression.length < 40) {
        expression += key;
        displayEl.textContent = expression;
    }
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        handleKeyInput(btn.dataset.key);
    });
});

// Keyboard shortcuts support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9]$/.test(key) || ["+", "-", "*", "/", ".", "(", ")", "^", "%"].includes(key)) {
        event.preventDefault();
        handleKeyInput(key);
        return;
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleKeyInput("=");
        return;
    }

    if (key === "Backspace") {
        event.preventDefault();
        handleKeyInput("DEL");
        return;
    }

    if (key === "Escape" || key.toLowerCase() === "c") {
        event.preventDefault();
        handleKeyInput("C");
    }
});