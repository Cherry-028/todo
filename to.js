const speed = 200;
let i = 0;
let text = "";

// dynamic greeting
function typeWriter() {
  if (i < text.length) {
    document.getElementById("greet").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
function greeting() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        text = "Good morning - Make every day count";
    } else if (hour >= 12 && hour < 17) {
        text = "Good afternoon - Drink water";
    } else if (hour >= 17 && hour < 21) {
        text = "Good evening - Keep screen time less";
    } else {
        text = "Dumbass its late, go sleep";
    }

    document.getElementById("greet").innerHTML = ""; 
    typeWriter();
}
greeting();

// todo 
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;

  // create delete button
  let deleteBtn = document.createElement("span");
  deleteBtn.textContent = "🗙";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.cursor = "pointer";

  // delete task on click
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}

//pomodoro
// Elements
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const statusDisplay = document.getElementById("status");

let workTime = 25 * 60;   // 25 minutes in seconds
let breakTime = 5 * 60;   // 5 minutes in seconds
let timeLeft = workTime;
let timer = null;
let isWork = true;        // Track if work or break

// Helper function to format seconds to MM:SS
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`;
}

// Update timer display
function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
  statusDisplay.textContent = isWork ? "Work" : "Break";
}

// Start Timer
function startTimer() {
  if (timer) return; // prevent multiple intervals

  timer = setInterval(() => {
    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(timer);
      timer = null;

      // Switch between work and break
      isWork = !isWork;
      timeLeft = isWork ? workTime : breakTime;
      updateDisplay();

      // Auto-start next session (optional)
      startTimer();
    }
    updateDisplay();
  }, 1000);
}

// Stop Timer
function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

// Reset Timer
function resetTimer() {
  stopTimer();
  timeLeft = isWork ? workTime : breakTime;
  updateDisplay();
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

// Initial display
updateDisplay();

//analytics
let pomodoroCount = 0;
let focusTime = 0;
let streakCount = 0;

const pomoEl = document.getElementById("pomo");
const focusEl = document.getElementById("focus");
const streakEl = document.getElementById("streak");
if (isWork && timeLeft < 0) {
  pomodoroCount++;
  focusTime += 25;
  streakCount++;

  pomoEl.textContent = pomodoroCount;
  focusEl.textContent = focusTime;
  streakEl.textContent = streakCount;
}

// Weather Elements
const weatherDiv = document.getElementById("weather");

// Weather Function
function getWeather() {
  const apiKey = "76b2057fa95e4351a5a112221260303";
  const city = "Indore";

  fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
    .then(response => response.json())
    .then(data => {
      const temp = data.current.temp_c;
      const condition = data.current.condition.text;
      const icon = data.current.condition.icon;

      weatherDiv.innerHTML = `
        <img src="https:${icon}" alt="weather icon" />
        <div><strong>${city}</strong></div>
        <div>${temp}°C</div>
        <div>${condition}</div>
      `;
    })
    .catch(() => {
      weatherDiv.textContent = "Weather not available";
    });
}
// — QUOTE CODE —
const quoteDiv = document.getElementById("quote");

function getQuoteOfTheDay() {
  const apiKey = "fNTsRkHopFtwzirbkA0BQkNwflvCK5E6UKVx96O3";

  fetch("https://api.api-ninjas.com/v2/quoteoftheday", {
    headers: { "X-Api-Key": apiKey }
  })
    .then(response => response.json())
    .then(data => {
      const quoteText = data[0].quote;
      const quoteAuthor = data[0].author;

      quoteDiv.textContent = `"${quoteText}" — ${quoteAuthor}`;
    })
    .catch(() => {
      quoteDiv.textContent = "Unable to fetch quote";
    });
}


getQuoteOfTheDay();
getWeather();
