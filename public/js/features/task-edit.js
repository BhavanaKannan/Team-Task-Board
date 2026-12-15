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

// TODO: Create a function to set up the edit feature
// This function should run when the page loads
function setupTaskEdit() {
  // TODO: Listen for edit button clicks on task cards
  // TODO: When edit button is clicked, open the modal with current task data
  // TODO: Pre-fill title and description fields with current values
  // TODO: Set up Save and Cancel button handlers
}

// TODO: Create a function to show the edit modal
// This function receives the task data
function showEditModal(task) {
  // TODO: Get the modal element from HTML
  // TODO: Fill the title field with task.title
  // TODO: Fill the description field with task.description
  // TODO: Set up the Save button to call updateTask with this task ID
  // TODO: Show the modal (remove hidden class or set display to block)
}

// TODO: Create a function to close the edit modal
function closeEditModal() {
  // TODO: Hide the modal (add hidden class or set display to none)
  // TODO: Clear the form fields
}

// TODO: Create a function to save the edited task
// This function should send the new data to the API
async function updateTask(taskId) {
  // TODO: Get the new title from the title input field
  // TODO: Get the new description from the description textarea
  // TODO: Validate that title is not empty
  // TODO: Show loading indicator
  // TODO: Send PUT request to /api/tasks/{taskId}
  // TODO: Send the new title and description in request body
  // TODO: If successful, close modal and reload tasks
  // TODO: If error, show error message to user
  // TODO: Hide loading indicator
}

// Make the setupTaskEdit function run when the page loads
document.addEventListener('DOMContentLoaded', setupTaskEdit);
