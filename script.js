// const timerDisplay = document.getElementById("timer"); 
const timerDisplay = document.querySelector("#timer");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("reset");
const minutesInput = document.getElementById("minutes");
const bbqSound = document.getElementById("bbqsound");

let timeLeft = 0;
let timerInterval = null;

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent =
    `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function startTimer() {
  if (timerInterval) return;

  const minutes = parseInt(minutesInput.value);
  if (isNaN(minutes) || minutes <= 0) {
    alert("Enter how long to BBQ that chicken, chef 🍗🔥");
    return;
  }

  timeLeft = minutes * 60;
  updateDisplay();

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;

      document.body.style.background =
        "radial-gradient(circle, #ffff00, #ff0000)";

      bbqSound.play();
      alert("🗣️🗣️ BBQ CHICKEN ALERT 🍗🍗🍗‼️‼️‼️🔥🔥🔥");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 0;
  updateDisplay();
  document.body.style.background =
    "radial-gradient(circle at center, #ff6600, #cc0000)";
}

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
