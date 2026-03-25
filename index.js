const num1 = Math.ceil(Math.random() * 10);
const num2 = Math.ceil(Math.random() * 10);

let score = JSON.parse(localStorage.getItem("score"));

if (!score) { score = 0 };

const questionEl = document.getElementById("question");
questionEl.innerText = `What is ${num1} multiply by ${num2}?`

const inputEl = document.getElementById("input");

const formEl = document.getElementById("form");

const scoreEl = document.getElementById("score");

const correctAns = num1 * num2

formEl.addEventListener("submit", () => {
    const userAns = +inputEl.value   // the + converts to number
    if (userAns === correctAns) { score++; updateLocalStorage() } 
    else { score--; updateLocalStorage() }
})

function updateLocalStorage() {
    localStorage.setItem ("score", JSON.stringify(score))
}

scoreEl.innerText = `score: ${score}`