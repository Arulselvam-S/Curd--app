document.addEventListener('DOMContentLoaded', () => {

 
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const message = document.getElementById('login-message');
      if (email === 'test@test.com' && password === '123456') {
        localStorage.setItem('token', 'dummy-token');
        message.textContent = 'Login successful! Redirecting...';
        message.style.color = 'green';
        setTimeout(() => window.location.href = 'index.html', 1000);
      } else {
        message.textContent = 'Invalid email or password!';
        message.style.color = 'red';
      }
    });
  }

  // =============== REGISTER ==================
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name').value;
      const email = document.getElementById('register-email').value;
      const password = document.getElementById('register-password').value;
      const message = document.getElementById('register-message');

      if (name && email && password) {
        // NOTE: No real user registration logic here
        message.textContent = 'Registered successfully! Redirecting...';
        message.style.color = 'green';
        setTimeout(() => window.location.href = 'login.html', 1200);
      } else {
        message.textContent = 'Please fill all fields';
        message.style.color = 'red';
      }
    });
  }

  // =============== TODO LIST (Protected by token) ==================
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');
  const logoutBtn = document.getElementById('logout-btn');

  if (taskForm && taskInput && taskList) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => localStorage.setItem('tasks', JSON.stringify(tasks));

    const renderTasks = () => {
      taskList.innerHTML = '';
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
          <span>${task.title}</span>
          <div class="task-actions">
            <button class="toggle-btn ${task.completed ? 'completed' : ''}" data-index="${index}">
              ${task.completed ? 'Undo' : 'Complete'}
            </button>
            <button class="delete-btn" data-index="${index}">Delete</button>
          </div>
        `;
        taskList.appendChild(li);
      });
    };

    taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = taskInput.value.trim();
      if (!title) return;
      tasks.push({ title, completed: false });
      saveTasks();
      renderTasks();
      taskInput.value = '';
    });

    taskList.addEventListener('click', (e) => {
      if (e.target.classList.contains('toggle-btn')) {
        const idx = e.target.dataset.index;
        tasks[idx].completed = !tasks[idx].completed;
        saveTasks();
        renderTasks();
      }
      if (e.target.classList.contains('delete-btn')) {
        const idx = e.target.dataset.index;
        tasks.splice(idx, 1);
        saveTasks();
        renderTasks();
      }
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
      });
    }

    renderTasks();
  }

});
