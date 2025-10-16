const CURRENT_USER = "momo_current_user";
const user = localStorage.getItem(CURRENT_USER);

if (!user) window.location = "login.html";
else document.getElementById("username").textContent = user;

const evenBtn = document.getElementById("evenBtn");
const oddBtn = document.getElementById("oddBtn");
const amountInput = document.getElementById("amount");
const resultBox = document.getElementById("result");
const spinner = document.getElementById("spinner");
const histBox = document.getElementById("history");
const logoutBtn = document.getElementById("logoutBtn");

let userChoice = null;
let isPlaying = false;
const HISTORY_KEY = `history_${user}`;

let history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
renderHistory();

evenBtn.addEventListener("click", () => choose("even"));
oddBtn.addEventListener("click", () => choose("odd"));
amountInput.addEventListener("input", tryPlay);
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER);
});

function choose(type) {
  userChoice = type;
  evenBtn.classList.remove("active");
  oddBtn.classList.remove("active");
  document.getElementById(type + "Btn").classList.add("active");
  tryPlay();
}

function tryPlay() {
  if (isPlaying) return;
  const amount = parseInt(amountInput.value);
  if (!userChoice || !amount || amount < 1000) return;
  play(amount);
}

function play(amount) {
  isPlaying = true;
  spinner.classList.remove("hidden");
  resultBox.textContent = "";
  setTimeout(() => {
    const num = Math.floor(Math.random() * 10);
    const even = num % 2 === 0;
    const win = (even && userChoice === "even") || (!even && userChoice === "odd");
    const money = Math.round(amount * 1.9);
    spinner.classList.add("hidden");
    resultBox.innerHTML = `🎲 ${num} (${even ? "Chẵn" : "Lẻ"}) → ${win ? `🏆 Thắng ${money.toLocaleString()}đ` : "❌ Thua"}`
    const entry = { num, even, win, amount, time: new Date().toLocaleTimeString() };
    history.unshift(entry);
    if (history.length > 20) history.pop();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderHistory();
    isPlaying = false;
  }, 1200);
}

function renderHistory() {
  histBox.innerHTML = "<strong>Lịch sử:</strong><br>" + history.map(
    h => `${h.time} - ${h.even ? "Chẵn" : "Lẻ"} (${h.num}) → ${h.win ? "🏆" : "❌"}`
  ).join("<br>");
}
