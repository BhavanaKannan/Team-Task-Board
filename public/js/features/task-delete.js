/**
 * FEATURE: Task Delete (Enhanced with Confirmation Modal)
 * Team Member: 6
 * 
 * GOAL: Replace the ugly confirm() dialog with a beautiful confirmation modal
 * 
 * WHAT YOU NEED TO DO:
 * 1. Find where tasks are deleted (currently uses confirm() in app.js)
 * 2. Create a beautiful confirmation modal dialog
 * 3. Show the task title in the confirmation message
 * 4. Add Delete and Cancel buttons
 * 5. BONUS: Implement undo feature (keep deleted task for 5 seconds)
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ User can click Delete button on a task
 * ✓ Beautiful confirmation modal opens (not ugly confirm box)
 * ✓ Modal shows the task title being deleted
 * ✓ User can click Delete to confirm or Cancel to close
 * ✓ After confirming, the task is deleted from the page
 * ✓ No page refresh needed
 * ✓ BONUS: "Undo" message appears for 5 seconds after deletion
 * ✓ BONUS: User can click Undo to restore the task
 * 
 * HINTS:
 * - Create a modal HTML structure in index.html
 * - Modal should show: "Are you sure you want to delete [TASK TITLE]?"
 * - Add Delete and Cancel buttons
 * - Add a toast/notification area for undo message
 * - API endpoint: DELETE /api/tasks/{taskId}
 * - For undo feature: store deleted task in a variable, wait 5 seconds
 * - You'll need to modify app.js delete button click handler
 * - Show/hide modal using CSS (display: none/block or add class)
 * - Reload tasks after successful delete using loadTasks()
 * 
 * TESTING IN BROWSER:
 * 1. Create a task
 * 2. Click the Delete button on the task
 * 3. Confirmation modal should open showing task title
 * 4. Click Cancel → modal closes, task remains
 * 5. Click Delete button again
 * 6. Click Delete on confirmation → task should disappear
 * 7. BONUS: Undo message should appear for 5 seconds
 * 8. BONUS: Click Undo within 5 seconds → task should come back
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to show the task title in the message
 * - Not closing the modal after deleting
 * - Not refreshing the display after deletion
 * - Undo feature: not resetting timer when creating new one
 * - Not handling API errors gracefully
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - Delete feature is independent of other features
 * - Works alongside edit, priority, and status features
 * - All features update the same tasks data
 */

// TODO: Create a function to set up the delete feature
// This function should run when the page loads
function setupTaskDelete() {
  // TODO: Listen for delete button clicks on task cards
  // TODO: When delete button is clicked, show confirmation modal
  // TODO: Pass the task ID and task title to the confirmation modal
}

// TODO: Create a function to show the delete confirmation modal
// This function receives the task (or task ID and title)
function showDeleteConfirmation(task) {
  // TODO: Get the modal element from HTML
  // TODO: Update the modal message to show the task title
  // TODO: Set up the Delete button to call deleteTask with this task ID
  // TODO: Show the modal (remove hidden class or set display to block)
}

// TODO: Create a function to close the delete confirmation modal
function closeDeleteConfirmation() {
  // TODO: Hide the modal (add hidden class or set display to none)
}

// TODO: Create a function to delete the task
// This function sends a delete request to the API
async function deleteTask(taskId) {
  // TODO: Send DELETE request to /api/tasks/{taskId}
  // TODO: If successful, close modal and reload tasks
  // TODO: Show undo notification with 5-second timer
  // TODO: If error, show error message to user
}

// BONUS: Implement undo feature
// TODO: Create a function to show undo notification
// This notification should appear after deletion with an Undo button
function showUndoNotification(taskId, deletedTask) {
  // TODO: Display an "Undo" message in a notification area
  // TODO: Set a 5-second timer
  // TODO: If user clicks Undo before 5 seconds, restore the task
  // TODO: After 5 seconds, permanently delete the task
}

// BONUS: Implement restore task function
// This function restores a previously deleted task
async function restoreTask(taskId, taskData) {
  // TODO: Send POST request to recreate the task
  // TODO: Or implement a restore endpoint on the backend
  // TODO: Reload tasks to show the restored task
}

// Make the setupTaskDelete function run when the page loads
document.addEventListener('DOMContentLoaded', setupTaskDelete);
