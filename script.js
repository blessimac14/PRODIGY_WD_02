let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let lapCount = 0;

const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsContainer = document.getElementById("laps");
const themeBtn = document.getElementById("themeBtn");

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;
  let milliseconds = Math.floor((ms % 1000) / 10);

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(2, "0")
  );
}

function updateTime() {
  const currentTime = Date.now() - startTime + elapsedTime;
  timeDisplay.textContent = formatTime(currentTime);
}

startBtn.addEventListener("click", () => {
  startTime = Date.now();
  timerInterval = setInterval(updateTime, 10);
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  lapCount = 0;
  timeDisplay.textContent = "00:00:00.00";
  lapsContainer.innerHTML = "";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
});

lapBtn.addEventListener("click", () => {
  if (timeDisplay.textContent !== "00:00:00.00") {
    lapCount++;
    const lapTime = document.createElement("li");
    lapTime.innerHTML = `<span>Lap ${lapCount}</span><span>${timeDisplay.textContent}</span>`;
    lapsContainer.prepend(lapTime); 
  }
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark")
    ? "☀ Light Mode"
    : "🌙 Dark Mode";
});
