let taskList = JSON.parse(localStorage.getItem("tasks")) || [];

function updateCounter() {
  const total = taskList.length;
  const completed = taskList.filter(t => t.completed).length;
  document.getElementById("counter").textContent = `${completed}/${total}`;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(taskList));
  renderTasks();
  updateCounter();
}

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task) {
    taskList.push({ text: task, completed: false });
    input.value = "";
    saveTasks();
  }
}

function toggleComplete(index) {
  taskList[index].completed = !taskList[index].completed;
  saveTasks();
}

function deleteTask(index) {
  taskList.splice(index, 1);
  saveTasks();
}

function editTask(index) {
  const newText = prompt("Edit your task:", taskList[index].text);
  if (newText !== null) {
    taskList[index].text = newText.trim();
    saveTasks();
  }
}

function renderTasks() {
  const ul = document.getElementById("taskList");
  ul.innerHTML = "";
  taskList.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = task.text;

    const buttons = document.createElement("div");

    const checkBtn = document.createElement("button");
    checkBtn.innerHTML = "✔";
    checkBtn.className = "check";
    checkBtn.onclick = () => toggleComplete(index);

    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => deleteTask(index);

    buttons.append(checkBtn, editBtn, deleteBtn);
    li.append(span, buttons);
    ul.appendChild(li);
  });
}

window.onload = () => {
  renderTasks();
  updateCounter();
};
