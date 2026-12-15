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

const VALID_PRIORITIES = ['low', 'medium', 'high'];

// Delegated on the list container because task cards are re-rendered on every load
function setupPrioritySelector() {
  const tasksList = document.getElementById('tasksList');
  if (!tasksList) return;

  tasksList.addEventListener('change', (e) => {
    const select = e.target.closest('.priority-selector');
    if (!select) return;

    const taskId = select.dataset.taskId || select.closest('.task-card').dataset.id;
    updateTaskPriority(taskId, select.value.toLowerCase());
  });
}

async function updateTaskPriority(taskId, newPriority) {
  if (!VALID_PRIORITIES.includes(newPriority)) {
    alert('Invalid priority: ' + newPriority);
    return;
  }

  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority: newPriority })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      await loadTasks();
    } else {
      alert('Failed to update priority: ' + (result.message || 'Unknown error'));
      await loadTasks();
    }
  } catch (error) {
    console.error('Error updating task priority:', error);
    alert('Failed to update priority');
    await loadTasks();
  }
}

// Make the setupPrioritySelector function run when the page loads
document.addEventListener('DOMContentLoaded', setupPrioritySelector);
