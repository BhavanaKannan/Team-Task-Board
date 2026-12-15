/**
 * FEATURE: Priority Selector (Change Task Priority)
 * Team Member: 4
 * 
 * GOAL: Allow users to change a task's priority level (Low, Medium, High)
 * 
 * WHAT YOU NEED TO DO:
 * 1. Add a priority selector dropdown to each task card
 * 2. When user selects a new priority, send it to the API to update
 * 3. Update the task immediately with the new priority
 * 4. Show the new color after priority changes
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ Each task has a priority dropdown (Low, Medium, High)
 * ✓ User can click and select a different priority
 * ✓ When user changes priority, it updates the task via API
 * ✓ The priority badge color changes immediately
 * ✓ No page refresh needed
 * ✓ All priority changes are saved to the backend
 * 
 * HINTS:
 * - You need to modify renderTasks() function in app.js
 * - Add a <select> dropdown to each task card
 * - Each option: <option value="low">Low</option>, etc.
 * - Use the 'change' event listener on the dropdown
 * - API endpoint to update: PUT /api/tasks/{taskId}
 * - Send JSON: { priority: "low" or "medium" or "high" }
 * - After successful update, refresh the tasks list by calling loadTasks()
 * - Add a unique class or data attribute to identify priority dropdowns
 * 
 * TESTING IN BROWSER:
 * 1. Create a task (default is Medium priority)
 * 2. Click the priority dropdown on that task
 * 3. Select "Low" → badge should change to GREEN
 * 4. Select "High" → badge should change to RED
 * 5. Refresh page → priority should still be changed (saved correctly)
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to add event listener for dropdown changes
 * - Not sending API request to update on backend
 * - Using wrong API endpoint or format
 * - Not refreshing the display after update
 * - Case sensitivity (use lowercase: "low", "medium", "high")
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - Works together with priority-display.js (which shows the colors)
 * - Priority selector changes the value, display shows the colors
 * - Both features modify the same task priority property
 */

// TODO: Create a function to set up the priority selector
// This function should run when the page loads
function setupPrioritySelector() {
  // TODO: Listen for 'change' events on priority dropdown elements
  // TODO: When user changes priority, get the task ID and new priority
  // TODO: Send PUT request to API to update the task
  // TODO: Handle the API response
  // TODO: Refresh the task display if update was successful
}

// TODO: Create a function to update task priority via API
// This function sends the new priority to the backend
async function updateTaskPriority(taskId, newPriority) {
  // TODO: Send PUT request to /api/tasks/{taskId}
  // TODO: Send the new priority in the request body
  // TODO: Check if response is successful
  // TODO: If successful, reload the tasks to show updates
  // TODO: If error, show error message to user
}

// Make the setupPrioritySelector function run when the page loads
document.addEventListener('DOMContentLoaded', setupPrioritySelector);
