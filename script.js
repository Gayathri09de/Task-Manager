 const taskListElem = document.getElementById('task-list');
    const newTaskInput = document.getElementById('new-task');
    const addTaskBtn = document.getElementById('add-task-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
      taskListElem.innerHTML = '';
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTaskCompletion(index));

        const label = document.createElement('label');
        label.textContent = task.text;
        label.addEventListener('dblclick', () => editTask(index, label));

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit-btn';
        editBtn.addEventListener('click', () => editTask(index, label));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskListElem.appendChild(li);
      });
      updateProgress();
    }

    function toggleTaskCompletion(index) {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    }

    function editTask(index, label) {
      const li = label.parentElement;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = tasks[index].text;
      input.addEventListener('blur', () => {
        tasks[index].text = input.value.trim() || tasks[index].text;
        saveTasks();
        renderTasks();
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          input.blur();
        }
      });
      li.replaceChild(input, label);
      input.focus();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }

    function addTask() {
      let taskText = newTaskInput.value.trim();
      if (taskText === '') return;
      tasks.push({ text: taskText, completed: false });
      saveTasks();
      renderTasks();
      newTaskInput.value = '';
    }

    function updateProgress() {
      if (tasks.length === 0) {
        progressBar.style.width = '0%';
        progressText.textContent = '0% Completed';
        return;
      }
      const completedCount = tasks.filter(t => t.completed).length;
      const percent = Math.round((completedCount / tasks.length) * 100);
      progressBar.style.width = percent + '%';
      progressText.textContent = `${percent}% Completed`;
    }

    addTaskBtn.addEventListener('click', addTask);
    newTaskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addTask();
    });

    renderTasks();