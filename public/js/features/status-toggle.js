/**
 * FEATURE: Status Toggle Enhancement (Advanced)
 * Team Member: 7
 * 
 * GOAL: Make task status toggling smooth, fast, and user-friendly
 * 
 * WHAT YOU NEED TO DO:
 * 1. Add smooth animations when task status toggles
 * 2. Show loading indicator while the API request is processing
 * 3. Prevent user from clicking multiple times quickly (debouncing)
 * 4. Add keyboard shortcut: press SPACE to toggle task status
 * 5. Show visual feedback (like a checkmark) when task is marked done
 * 6. If the toggle fails, revert back to previous status
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ Task status toggles smoothly with animation
 * ✓ Loading spinner shows during API call
 * ✓ User can't toggle same task twice within 300ms (debouncing)
 * ✓ User can press SPACE key on a task to toggle its status
 * ✓ When task is marked done, show completion feedback (checkmark animation)
 * ✓ If API fails, task reverts to previous status
 * ✓ All status changes are saved to backend
 * 
 * HINTS:
 * - Current toggle is in app.js, enhance it in this file
 * - Use setInterval or setTimeout for debouncing
 * - Add CSS class to show loading state (task card gets "loading" class)
 * - Use CSS animations from styles.css (they already exist)
 * - API endpoint: PUT /api/tasks/{taskId}
 * - Send JSON: { status: "todo" or "done" }
 * - Keyboard listener: listen for keydown event with code === "Space"
 * - If toggle fails, store previous status and restore it
 * 
 * TESTING IN BROWSER:
 * 1. Create a task (default status: todo)
 * 2. Click the status toggle → should animate smoothly to "done"
 * 3. Try clicking multiple times quickly → only one toggle should happen
 * 4. Try clicking task and pressing SPACE → both should toggle status
 * 5. Reload page → status changes should persist
 * 6. Try disconnecting internet during toggle → should revert to previous state
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to implement debouncing (allowing rapid clicks)
 * - Not showing loading state during API call
 * - Not reverting status if API fails
 * - Keyboard shortcut interfering with other features
 * - Missing animations or visual feedback
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - Status toggle works with other features (search, filter, priority)
 * - When status changes, all features should update correctly
 * - Status is used by: status-filter.js and priority-display.js
 * - All features read the same 'status' property from tasks
 */

// TODO: Create a function to set up the enhanced status toggle
// This function should run when the page loads
function setupStatusToggle() {
  // TODO: Listen for status toggle button clicks
  // TODO: Listen for keyboard shortcuts (SPACE key)
  // TODO: When toggle is triggered, call the enhanced toggle function
}

// TODO: Create a debounce helper function
// This prevents the toggle from happening too quickly
function createDebounce(func, delay) {
  // TODO: Track the last time the function was called
  // TODO: If called again within delay ms, ignore it
  // TODO: Otherwise, call the function and reset timer
}

// TODO: Create the enhanced status toggle function
// This handles the toggle with animation, loading state, and error recovery
async function toggleTaskStatus(taskId) {
  // TODO: Get the task from allTasks array
  // TODO: Determine new status (if todo, change to done; if done, change to todo)
  // TODO: Store the previous status (for error recovery)
  // TODO: Add "loading" class to task card for spinner animation
  // TODO: Send PUT request to /api/tasks/{taskId}
  // TODO: Send JSON: { status: newStatus }
  // TODO: If successful, reload tasks to show changes
  // TODO: If error, remove loading class and revert to previous status
  // TODO: Show error message if toggle fails
}

// TODO: Create a function to set up keyboard shortcuts
// This allows users to press SPACE to toggle task status
function setupKeyboardShortcuts() {
  // TODO: Listen for 'keydown' events on the document
  // TODO: Check if the key pressed is SPACE (code === "Space")
  // TODO: Check if a task card is currently focused/hovered
  // TODO: If so, call toggleTaskStatus for that task
  // TODO: Use debouncing to prevent multiple toggles
}

// TODO: Create a function to show loading indicator
// This shows a spinner on the task card during API call
function showLoadingState(taskId) {
  // TODO: Find the task card with this taskId
  // TODO: Add "loading" class to show spinner
}

// TODO: Create a function to hide loading indicator
// This hides the spinner after API call completes
function hideLoadingState(taskId) {
  // TODO: Find the task card with this taskId
  // TODO: Remove "loading" class to hide spinner
}

// TODO: Create a function to show completion animation
// This shows a visual checkmark when task is marked done
function showCompletionAnimation(taskId) {
  // TODO: Find the task card with this taskId
  // TODO: Add "completed" class to trigger checkmark animation
  // TODO: Animation already exists in styles.css
}

// Make the setupStatusToggle function run when the page loads
document.addEventListener('DOMContentLoaded', setupStatusToggle);
document.addEventListener('DOMContentLoaded', setupKeyboardShortcuts);
