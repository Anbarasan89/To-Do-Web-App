document.addEventListener('DOMContentLoaded', () => {

  const taskInput = document.getElementById('task-input');
  const taskForm = document.querySelector('.input-area');
  const taskList = document.getElementById('task-list');
  const emptyImage = document.querySelector('.empty-image');

  // Load tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  };

  const toggleEmptyState = () => {
    emptyImage.style.display = tasks.length === 0 ? 'block' : 'none';
  };

  const renderTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      if (task.completed) li.classList.add('completed');

      li.innerHTML = `
        <div class="task-left">
          <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
          <span>${task.text}</span>
        </div>
        <button class="delete-btn" data-index="${index}">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;

      taskList.appendChild(li);
    });

    toggleEmptyState();
  };

  const addTask = (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';
  };

  const updateTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  };

  const deleteTask = (index) => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  };

  // Add Task
  taskForm.addEventListener('submit', addTask);

  // Toggle & Delete using Event Delegation
  taskList.addEventListener('click', (e) => {
    if (e.target.type === 'checkbox') {
      updateTask(e.target.dataset.index);
    }

    if (e.target.closest('.delete-btn')) {
      deleteTask(e.target.closest('.delete-btn').dataset.index);
    }
  });

  renderTasks();
});
