// Get elements
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Load tasks from localStorage
document.addEventListener('DOMContentLoaded', loadTasks);

// Add task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText !== '') {
    addTask(taskText);
    saveTask(taskText);
    taskInput.value = '';
  }
});

// Add task to DOM
function addTask(text, isCompleted = false) {
  const li = document.createElement('li');
  if (isCompleted) li.classList.add('completed');

  const span = document.createElement('span');
  span.textContent = text;

  const buttons = document.createElement('div');
  buttons.classList.add('task-buttons');

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.innerHTML = '✔️';
  completeBtn.title = "Mark as done";
  completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
    updateStorage();
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.title = "Delete task";
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateStorage();
  });

  buttons.appendChild(completeBtn);
  buttons.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttons);

  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(text) {
  const tasks = getTasksFromStorage();
  tasks.push({ text, completed: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = getTasksFromStorage();
  tasks.forEach(task => addTask(task.text, task.completed));
}

// Get tasks from localStorage
function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

// Update localStorage
function updateStorage() {
  const tasks = [];
  document.querySelectorAll('#task-list li').forEach(li => {
    const text = li.querySelector('span').textContent;
    const completed = li.classList.contains('completed');
    tasks.push({ text, completed });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
