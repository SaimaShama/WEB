// Initialize task counters
let totalTasks = 2;
let completedTasks = 1;
let pendingTasks = 1;

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

// Update task counters display
function updateCounters() {
    totalTasksEl.textContent = totalTasks;
    completedTasksEl.textContent = completedTasks;
    pendingTasksEl.textContent = pendingTasks;
}

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create task item
    const taskId = 'task' + (totalTasks + 1);
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.innerHTML = `
        <div class="task-content">
            <input type="checkbox" id="${taskId}" class="task-checkbox">
            <label for="${taskId}" class="task-text">${taskText}</label>
        </div>
        <div class="task-actions">
            <button class="edit-btn" aria-label="Edit task">
                <i class="fas fa-edit"></i>
            </button>
            <button class="delete-btn" aria-label="Delete task">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `;
    
    // Add to task list
    taskList.appendChild(taskItem);
    
    // Clear input
    taskInput.value = '';
    
    // Update counters
    totalTasks++;
    pendingTasks++;
    updateCounters();
    
    // Add event listeners for new task
    const checkbox = taskItem.querySelector('.task-checkbox');
    const editBtn = taskItem.querySelector('.edit-btn');
    const deleteBtn = taskItem.querySelector('.delete-btn');
    
    // Toggle task completion
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            taskItem.classList.add('completed');
            completedTasks++;
            pendingTasks--;
        } else {
            taskItem.classList.remove('completed');
            completedTasks--;
            pendingTasks++;
        }
        updateCounters();
    });
    
    // Edit task
    editBtn.addEventListener('click', function() {
        const taskLabel = taskItem.querySelector('.task-text');
        const newText = prompt('Edit your task:', taskLabel.textContent);
        
        if (newText !== null && newText.trim() !== '') {
            taskLabel.textContent = newText.trim();
        }
    });
    
    // Delete task
    deleteBtn.addEventListener('click', function() {
        if (taskItem.classList.contains('completed')) {
            completedTasks--;
        } else {
            pendingTasks--;
        }
        totalTasks--;
        updateCounters();
        taskItem.remove();
    });
}

// Event Listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initialize counters
updateCounters();

// Add event listeners to existing tasks
document.querySelectorAll('.task-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const taskItem = this.closest('.task-item');
        if (this.checked) {
            taskItem.classList.add('completed');
            completedTasks++;
            pendingTasks--;
        } else {
            taskItem.classList.remove('completed');
            completedTasks--;
            pendingTasks++;
        }
        updateCounters();
    });
});

document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const taskItem = this.closest('.task-item');
        const taskLabel = taskItem.querySelector('.task-text');
        const newText = prompt('Edit your task:', taskLabel.textContent);
        
        if (newText !== null && newText.trim() !== '') {
            taskLabel.textContent = newText.trim();
        }
    });
});

document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const taskItem = this.closest('.task-item');
        if (taskItem.classList.contains('completed')) {
            completedTasks--;
        } else {
            pendingTasks--;
        }
        totalTasks--;
        updateCounters();
        taskItem.remove();
    });
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get filter type
        const filter = this.textContent.toLowerCase();
        const tasks = document.querySelectorAll('.task-item');
        
        tasks.forEach(task => {
            switch(filter) {
                case 'all':
                    task.style.display = 'flex';
                    break;
                case 'active':
                    if (task.classList.contains('completed')) {
                        task.style.display = 'none';
                    } else {
                        task.style.display = 'flex';
                    }
                    break;
                case 'completed':
                    if (task.classList.contains('completed')) {
                        task.style.display = 'flex';
                    } else {
                        task.style.display = 'none';
                    }
                    break;
            }
        });
    });
});