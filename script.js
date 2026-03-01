let timer;
let timeLeft = 1500;
let totalTime = 1500;

// LOGIN
function login() {
  const username = document.getElementById("username").value;
  if (!username) return alert("Enter name");

  localStorage.setItem("focusUser", username);
  showApp();
}

function logout() {
  localStorage.removeItem("focusUser");
  location.reload();
}

function showApp() {
  const user = localStorage.getItem("focusUser");
  if (user) {
    document.getElementById("loginContainer").classList.add("hidden");
    document.getElementById("appContainer").classList.remove("hidden");
    document.getElementById("displayUser").innerText = user;
    loadTasks();
  }
}

showApp();

// TIMER MODES
function setFocus() {
  totalTime = 1500;
  timeLeft = 1500;
  updateTimer();
}

function setBreak() {
  totalTime = 300;
  timeLeft = 300;
  updateTimer();
}

// TIMER
function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      document.getElementById("alarmSound").play();
      alert("Session Complete 🎉");
      return;
    }

    timeLeft--;
    updateTimer();
    updateProgress();
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = totalTime;
  updateTimer();
  updateProgress();
}

function updateTimer() {
  const min = Math.floor(timeLeft / 60);
  const sec = timeLeft % 60;
  document.getElementById("timer").innerText =
    `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function updateProgress() {
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

// TASKS
function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: input.value, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  loadTasks();
}

function loadTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.done ? "completed" : "";

    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

function toggleTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].done = !tasks[index].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}