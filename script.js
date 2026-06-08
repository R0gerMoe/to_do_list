const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const dueDate = document.getElementById('dueDate');

loadTasks();

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = getTasks();
  tasks.push({ text: text, dueDate:dueDate.value, completed: false });
  saveTasks(tasks);

  taskInput.value = "";
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const today = new Date();
    const due = new Date(task.dueDate);

    if (due < today && !task.completed) {
      li.classList.add("overdue");
    }

    const span = document.createElement("span");

    span.innerHTML = `
    <strong>${task.text}</strong><br>
    <small>Due: ${task.dueDate}</small>
    `;
    if (task.completed) span.classList.add("completed");

    span.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks(tasks);
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";

    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks(tasks);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  renderTasks();
}
