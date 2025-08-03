let startTime, updatedTime, difference, tInterval;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById("display");
const statusText = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

function startTimer() {
  if (!isRunning) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 10);
    isRunning = true;
    statusText.textContent = "Running";
  }
}

function pauseTimer() {
  if (isRunning) {
    clearInterval(tInterval);
    isRunning = false;
    statusText.textContent = "Paused";
  }
}

function resetTimer() {
  clearInterval(tInterval);
  isRunning = false;
  difference = 0;
  display.textContent = "00:00.00";
  statusText.textContent = "Stopped";
  laps.innerHTML = "";
  lapCount = 0;
}

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let minutes = Math.floor(difference / 60000);
  let seconds = Math.floor((difference % 60000) / 1000);
  let milliseconds = Math.floor((difference % 1000) / 10);

  display.textContent =
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + "." +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds);
}

function addLap() {
  if (!isRunning && !difference) return;
  const li = document.createElement("li");
  li.textContent = `Lap ${++lapCount} - ${display.textContent}`;
  laps.appendChild(li);
}
