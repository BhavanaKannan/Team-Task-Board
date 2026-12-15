/**
 * Main Application File (Frontend)
 * 
 * This file handles:
 * - Loading and displaying tasks
 * - Creating new tasks
 * - Managing UI interactions
 * - Calling API endpoints
 */

let allTasks = [];

/**
 * Fetch all tasks from the API
 */
async function loadTasks() {
  try {
    const response = await fetch('/api/tasks');
    const result = await response.json();

    if (result.success) {
      allTasks = result.data;
      renderTasks(allTasks);
      updateStats();
    }
  } catch (error) {
    console.error('Error loading tasks:', error);
  }
}

/**
 * Render tasks to the DOM
 */
function renderTasks(tasksToRender) {
  const tasksList = document.getElementById('tasksList');

  if (tasksToRender.length === 0) {
    tasksList.innerHTML = '<div class="empty-state"><p>No tasks yet. Create one to get started! ✨</p></div>';
    return;
  }

  tasksList.innerHTML = tasksToRender.map(task => `
    <div class="task-card task-${task.status}" data-id="${task.id}">
      <div class="task-header">
        <div class="task-title-section">
          <h3 class="task-title">${escapeHtml(task.title)}</h3>
          <span class="task-priority priority-${task.priority}">${task.priority.toUpperCase()}</span>
        </div>
        <div class="task-actions">
          <select class="priority-selector" data-task-id="${task.id}" title="Change priority">
            <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Low</option>
            <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Medium</option>
            <option value="high" ${task.priority === 'high' ? 'selected' : ''}>High</option>
          </select>
          <button class="btn-icon toggle-status" title="Toggle status">
            ${task.status === 'done' ? '✓' : '○'}
          </button>
          <button class="btn-icon edit-task" title="Edit task">✎</button>
          <button class="btn-icon delete-task" title="Delete task">🗑</button>
        </div>
      </div>
      <div class="task-description">
        ${task.description ? escapeHtml(task.description) : '<em>No description</em>'}
      </div>
      <div class="task-footer">
        <span class="task-status ${task.status}">${task.status === 'done' ? '✓ Done' : '⏳ To Do'}</span>
        <span class="task-date">${new Date(task.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  `).join('');

  attachTaskEventListeners();
}

/**
 * Update task statistics
 */
async function updateStats() {
  try {
    const response = await fetch('/api/tasks/stats');
    const result = await response.json();

    if (result.success) {
      const { total, completed, remaining, percentageComplete } = result.data;
      document.getElementById('totalTasks').textContent = total;
      document.getElementById('completedTasks').textContent = completed;
      document.getElementById('remainingTasks').textContent = remaining;
      document.getElementById('progressPercent').textContent = percentageComplete + '%';
    }
  } catch (error) {
    console.error('Error updating stats:', error);
  }
}

/**
 * Handle task form submission
 */
document.getElementById('taskForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('taskTitle').value.trim();
  const description = document.getElementById('taskDescription').value.trim();

  if (!title) {
    alert('Please enter a task title');
    return;
  }

  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });

    const result = await response.json();

    if (result.success) {
      document.getElementById('taskTitle').value = '';
      document.getElementById('taskDescription').value = '';
      await loadTasks();
    } else {
      alert('Error: ' + result.message);
    }
  } catch (error) {
    console.error('Error creating task:', error);
    alert('Failed to create task');
  }
});

/**
 * Attach event listeners to task cards
 */
function attachTaskEventListeners() {
  // Toggle status buttons
  document.querySelectorAll('.toggle-status').forEach(button => {
    button.addEventListener('click', (e) => {
      const taskId = e.target.closest('.task-card').dataset.id;
      const task = allTasks.find(t => t.id === taskId);
      toggleTaskStatus(taskId, task.status);
    });
  });

  // Edit buttons
  document.querySelectorAll('.edit-task').forEach(button => {
    button.addEventListener('click', (e) => {
      const taskId = e.target.closest('.task-card').dataset.id;
      editTask(taskId);
    });
  });

  // Delete buttons
  document.querySelectorAll('.delete-task').forEach(button => {
    button.addEventListener('click', (e) => {
      const taskId = e.target.closest('.task-card').dataset.id;
      // PENDING IMPLEMENTATION: Delete feature is being built by team
      showDeletePendingMessage();
    });
  });
}

/**
 * Toggle task status (todo <-> done)
 */
async function toggleTaskStatus(taskId, currentStatus) {
  const newStatus = currentStatus === 'done' ? 'todo' : 'done';

  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });

    const result = await response.json();

    if (result.success) {
      await loadTasks();
    }
  } catch (error) {
    console.error('Error toggling task status:', error);
  }
}

/**
 * Edit task (open edit dialog)
 */
function editTask(taskId) {
  const task = allTasks.find(t => t.id === taskId);
  const newTitle = prompt('Edit task title:', task.title);

  if (newTitle && newTitle.trim()) {
    updateTaskTitle(taskId, newTitle.trim());
  }
}

/**
 * Update task title via API
 */
async function updateTaskTitle(taskId, newTitle) {
  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    });

    const result = await response.json();

    if (result.success) {
      await loadTasks();
    }
  } catch (error) {
    console.error('Error updating task:', error);
  }
}

/**
 * Show pending implementation message for delete feature
 * This prevents data loss while the team builds the delete feature
 */
function showDeletePendingMessage() {
  const message = `
    ⏳ Delete Feature Pending Implementation
    
    This feature is being built by the team.
    Your task data is safe and has not been deleted.
    
    Check back soon! 🚀
  `;
  alert(message);
}

/**
 * Delete task via API
 * NOTE: This function is disabled until the delete feature is implemented by the team
 * To enable, uncomment the code below and modify the delete button event listener
 */
// async function deleteTaskItem(taskId) {
//   try {
//     const response = await fetch(`/api/tasks/${taskId}`, {
//       method: 'DELETE'
//     });
//
//     const result = await response.json();
//
//     if (result.success) {
//       await loadTasks();
//     }
//   } catch (error) {
//     console.error('Error deleting task:', error);
//   }
// }

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Initialize application on page load
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Task Board Application initialized');
  loadTasks();
});
