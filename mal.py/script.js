const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();

  // Prevent adding empty tasks
  if (taskText === '') return;

  // Create list item
  const li = document.createElement('li');

  // Task text span
  const span = document.createElement('span');
  span.textContent = taskText;

  // Toggle completed state when clicking the item
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';

  // Remove task when clicking delete
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevents triggering the 'completed' toggle
    li.remove();
  });

  // Assemble and append to list
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear input field
  taskInput.value = '';
}

// Add task on button click
addBtn.addEventListener('click', addTask);

// Add task when pressing "Enter" key
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});