let deletedTaskId = null;
let deletedTaskData = null;
let deleteToastTimeout = null;

function setupTaskDelete() {
  document.getElementById('deleteConfirm').addEventListener('click', deleteTask);
  document.getElementById('deleteCancel').addEventListener('click', closeDeleteConfirmation);
  document.getElementById('deleteModal').addEventListener('click', (event) => {
    if (event.target.id === 'deleteModal') {
      closeDeleteConfirmation();
    }
  });
  document.getElementById('undoButton').addEventListener('click', restoreDeletedTask);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !document.getElementById('deleteModal').classList.contains('hidden')) {
      closeDeleteConfirmation();
    }
  });
}

function showDeleteConfirmation(task) {
  deletedTaskId = task.id;
  deletedTaskData = { ...task };
  document.getElementById('deleteMessage').textContent =
    `Are you sure you want to delete "${task.title}"?`;
  document.getElementById('deleteModal').classList.remove('hidden');
  document.getElementById('deleteCancel').focus();
}

function closeDeleteConfirmation() {
  document.getElementById('deleteModal').classList.add('hidden');
  deletedTaskId = null;
  deletedTaskData = null;

  const confirmButton = document.getElementById('deleteConfirm');
  confirmButton.disabled = false;
  confirmButton.textContent = 'Delete';
}

async function deleteTask() {
  if (!deletedTaskId) return;

  const taskId = deletedTaskId;
  const taskData = deletedTaskData;
  const confirmButton = document.getElementById('deleteConfirm');
  confirmButton.disabled = true;
  confirmButton.textContent = 'Deleting...';

  try {
    const response = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to delete task');
    }

    closeDeleteConfirmation();
    await loadTasks();
    showUndoNotification(taskId, taskData);
  } catch (error) {
    console.error('Error deleting task:', error);
    document.getElementById('deleteMessage').textContent =
      `Could not delete this task: ${error.message}`;
  } finally {
    confirmButton.disabled = false;
    confirmButton.textContent = 'Delete';
  }
}

function showUndoNotification(taskId, deletedTask) {
  const toast = document.getElementById('toast');
  const undoButton = document.getElementById('undoButton');

  clearTimeout(deleteToastTimeout);
  deletedTaskId = taskId;
  deletedTaskData = deletedTask ? { ...deletedTask } : null;
  document.getElementById('toastMessage').textContent =
    deletedTask ? `Deleted "${deletedTask.title}"` : 'Task deleted';
  undoButton.hidden = false;
  toast.classList.remove('hidden');

  deleteToastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
    undoButton.hidden = true;
    deletedTaskId = null;
    deletedTaskData = null;
  }, 5000);
}

async function restoreDeletedTask() {
  if (!deletedTaskData) return;

  const undoButton = document.getElementById('undoButton');
  const taskData = { ...deletedTaskData };
  undoButton.disabled = true;
  undoButton.textContent = 'Restoring...';

  try {
    const createResponse = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: taskData.title,
        description: taskData.description || ''
      })
    });
    const createResult = await createResponse.json();

    if (!createResponse.ok || !createResult.success) {
      throw new Error(createResult.message || 'Failed to restore task');
    }

    const restoredTask = createResult.data;
    await fetch(`/api/tasks/${restoredTask.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: taskData.status,
        priority: taskData.priority
      })
    });

    clearTimeout(deleteToastTimeout);
    await loadTasks();
    showToast('Task restored');
  } catch (error) {
    console.error('Error restoring task:', error);
    showToast('Could not restore task');
  } finally {
    undoButton.disabled = false;
    undoButton.textContent = 'Undo';
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const undoButton = document.getElementById('undoButton');

  clearTimeout(deleteToastTimeout);
  document.getElementById('toastMessage').textContent = message;
  undoButton.hidden = true;
  toast.classList.remove('hidden');

  deleteToastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

document.addEventListener('DOMContentLoaded', setupTaskDelete);
