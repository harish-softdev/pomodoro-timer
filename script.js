let time;
let totalTime;
let timerInterval = null;
let isWorkSession = true;

const timerDisplay = document.getElementById("timer");
const modeLabel = document.getElementById("modeLabel");
const progressBar = document.getElementById("progressBar");
const alarm = document.getElementById("alarmSound");

function updateTimerDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  progressBar.style.width = `${((totalTime - time) / totalTime) * 100}%`;
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimerDisplay();
    } else {
      alarm.play();
      clearInterval(timerInterval);
      timerInterval = null;

      // Switch mode
      isWorkSession = !isWorkSession;
      startNextSession();
    }
  }, 1000);
}

function startNextSession() {
  const workMinutes = document.getElementById("workTime").value;
  const breakMinutes = document.getElementById("breakTime").value;

  time = (isWorkSession ? workMinutes : breakMinutes) * 60;
  totalTime = time;

  modeLabel.textContent = isWorkSession ? "Work Session" : "Break Time ☕";
  updateTimerDisplay();
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  startNextSession();
}

document.getElementById("apply").addEventListener("click", resetTimer);
document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);

// Dark Mode Toggle
document.getElementById("darkMode").addEventListener("click", () =>
  document.body.classList.toggle("dark")
);

// Load first session
startNextSession();
