let tasks = [];
let currentFilter = 'all';

// 2. DOM Elements select 
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');

// 3. Event Listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    updateActiveFilter();
    renderTasks();
  });
});

clearCompletedBtn.addEventListener('click', clearCompleted);

// 4. Functions - Core Logic

// Add Task Function
function addTask() {
  const taskText = taskInput.value.trim();
  
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }
  
  // Array me naya object push karo
  const newTask = {
    id: Date.now(), // Unique ID
    text: taskText,
    completed: false
  };
  
  tasks.push(newTask);
  taskInput.value = '';
  renderTasks();
}

// Delete Task Function
function deleteTask(id) {
  // Filter karke hata do
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

// Toggle Complete Function
function toggleComplete(id) {
  // Map karke status change karo
  tasks = tasks.map(task => {
    if (task.id === id) {
      return {...task, completed: !task.completed};
    }
    return task;
  });
  renderTasks();
}

// Clear Completed Tasks
function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
}

// Render Tasks - DOM Manipulation
function renderTasks() {
  // 1. Filter tasks based on current filter
  let filteredTasks = tasks;
  
  if (currentFilter === 'active') {
    filteredTasks = tasks.filter(task => !task.completed);
  } else if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(task => task.completed);
  }
  
  // 2. Clear list
  taskList.innerHTML = '';
  
  // 3. Create DOM elements for each task
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} 
             onchange="toggleComplete(${task.id})">
      <span>${task.text}</span>
      <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
    `;
    
    taskList.appendChild(li);
  });
  
  // 4. Update stats
  updateStats();
}

// Update Stats
function updateStats() {
  const activeTasks = tasks.filter(task => !task.completed).length;
  taskCount.textContent = `${activeTasks} tasks left`;
}

// Update Active Filter Button
function updateActiveFilter() {
  filterBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add('active');
    }
  });
}

// Initial render
renderTasks();