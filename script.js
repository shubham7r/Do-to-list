const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

// Load tasks on page start
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (savedTasks) {
    tasks = savedTasks;
    tasks.forEach(createTaskElement);
  }
};

// Add task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;

  const task = {
    text: text,
    done: false,
  };

  tasks.push(task);
  createTaskElement(task);
  saveTasks();

  taskInput.value = "";
});

// Create task element
function createTaskElement(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = task.text;

  if (task.done) li.classList.add("done");

  // Toggle complete
  li.addEventListener("click", () => {
    task.done = !task.done;
    li.classList.toggle("done");
    saveTasks();
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.className = "delete-btn";

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    taskList.removeChild(li);
    tasks = tasks.filter((t) => t !== task);
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save to Local Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
