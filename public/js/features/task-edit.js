/**
 * FEATURE: Task Edit (Enhanced Modal Interface)
 * Team Member: 5
 * 
 * GOAL: Replace the ugly prompt() dialog with a nice edit modal
 * 
 * WHAT YOU NEED TO DO:
 * 1. Find where tasks are edited (currently uses prompt() in app.js)
 * 2. Create a better editing interface (modal dialog or inline form)
 * 3. Allow editing both title AND description (not just title)
 * 4. Add Save and Cancel buttons
 * 5. Validate that title is not empty before saving
 * 6. Show loading indicator while saving
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ User can click Edit button on a task
 * ✓ Beautiful modal/dialog opens (not ugly prompt box)
 * ✓ User can edit both title and description
 * ✓ Title field is required (can't be empty)
 * ✓ Description field is optional
 * ✓ User can click Save to update or Cancel to close
 * ✓ After saving, the task updates immediately on the page
 * ✓ No page refresh needed
 * 
 * HINTS:
 * - Create a modal HTML structure in index.html (a div that looks like a dialog)
 * - Add two input fields: title input and description textarea
 * - Add Save and Cancel buttons
 * - Use CSS to style it nicely (use existing color variables)
 * - API endpoint: PUT /api/tasks/{taskId}
 * - Send JSON: { title: "new title", description: "new description" }
 * - You'll need to modify app.js edit button click handler
 * - Show/hide the modal using CSS (display: none/block or add class)
 * - Reload tasks after successful save using loadTasks()
 * 
 * TESTING IN BROWSER:
 * 1. Create a task
 * 2. Click the Edit button on the task
 * 3. Modal should open with current title and description
 * 4. Change the title and description
 * 5. Click Save → task should update on the page
 * 6. Click Edit again → should show the new values
 * 7. Try clearing title and clicking Save → should show error (title required)
 * 8. Click Cancel → modal should close without saving changes
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to validate that title is not empty
 * - Not showing loading state while saving
 * - Not closing the modal after successful save
 * - Forgetting to refresh the display after update
 * - Not handling API errors gracefully
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - Edit feature is independent of other features
 * - Works alongside delete, priority, and status features
 * - All features update the same tasks data
 */

const SAVE_TIMEOUT_MS = 10000;

let editingTaskId = null;
let saveInProgress = false;
let returnFocusEl = null;

/**
 * Wire up the modal's Save, Cancel, backdrop click, and Escape key handlers
 */
function setupTaskEdit() {
  const modal = document.getElementById('editModal');

  document.getElementById('editSave').addEventListener('click', () => updateTask(editingTaskId));
  // Enter in the single-line title field saves; the description keeps Enter for newlines
  document.getElementById('editTitle').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      updateTask(editingTaskId);
    }
  });
  document.getElementById('editCancel').addEventListener('click', requestCloseEditModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) requestCloseEditModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) requestCloseEditModal();
  });
}

/**
 * Close the modal unless a save is in flight, so a pending save can't
 * close a different task's modal when it finishes
 */
function requestCloseEditModal() {
  if (!saveInProgress) closeEditModal();
}

/**
 * Open the edit modal pre-filled with the task's current values
 * @param {Object} task - The task being edited
 */
function showEditModal(task) {
  if (saveInProgress) return;
  returnFocusEl = document.activeElement;
  editingTaskId = task.id;
  document.getElementById('editTitle').value = task.title;
  document.getElementById('editDescription').value = task.description || '';
  setEditError('');
  setSaving(false);
  document.getElementById('editModal').classList.remove('hidden');
  document.getElementById('editTitle').focus();
}

/**
 * Hide the edit modal and reset its state
 */
function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
  document.getElementById('editTitle').value = '';
  document.getElementById('editDescription').value = '';
  setEditError('');
  editingTaskId = null;
  if (returnFocusEl && returnFocusEl.isConnected) returnFocusEl.focus();
  returnFocusEl = null;
}

/**
 * Validate the form and save the task via PUT /api/tasks/:id
 * @param {string} taskId - ID of the task to update
 */
async function updateTask(taskId) {
  if (!taskId || saveInProgress) return;

  const title = document.getElementById('editTitle').value.trim();
  const description = document.getElementById('editDescription').value.trim();

  if (!title) {
    setEditError('Title is required.');
    document.getElementById('editTitle').focus();
    return;
  }

  if (!description) {
    setEditError('Description is required.');
    document.getElementById('editDescription').focus();
    return;
  }

  setEditError('');
  saveInProgress = true;
  setSaving(true);

  // Abort hung requests so the modal doesn't stay stuck on "Saving..."
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SAVE_TIMEOUT_MS);

  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
      signal: controller.signal
    });

    // Non-JSON bodies (e.g. an HTML error page) are treated as a failed save
    let result = null;
    try {
      result = await response.json();
    } catch (parseError) {
      result = null;
    }

    if (!response.ok || !result || !result.success) {
      setEditError((result && result.message) || 'Failed to save task. Please try again.');
      return;
    }

    closeEditModal();
    await loadTasks();
    showSuccessToast('Task updated successfully');
  } catch (error) {
    console.error('Error updating task:', error);
    setEditError(error.name === 'AbortError'
      ? 'Save timed out. Please try again.'
      : 'Could not reach the server. Please try again.');
  } finally {
    clearTimeout(timeoutId);
    saveInProgress = false;
    setSaving(false);
  }
}

/**
 * Show a brief success message after a save, then hide it
 * @param {string} message - Text to display
 */
let toastTimerId = null;
function showSuccessToast(message) {
  const toast = document.getElementById('editToast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimerId);
  toastTimerId = setTimeout(() => { toast.hidden = true; }, 3000);
}

/**
 * Show or clear the inline error message in the modal
 * @param {string} message - Message to show; empty string hides the error
 */
function setEditError(message) {
  const errorEl = document.getElementById('editError');
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

/**
 * Toggle the loading state of the Save button
 * @param {boolean} isSaving - Whether a save request is in progress
 */
function setSaving(isSaving) {
  const saveBtn = document.getElementById('editSave');
  saveBtn.disabled = isSaving;
  saveBtn.textContent = isSaving ? 'Saving...' : 'Save';
  document.getElementById('editCancel').disabled = isSaving;
}

// Make the setupTaskEdit function run when the page loads
document.addEventListener('DOMContentLoaded', setupTaskEdit);
