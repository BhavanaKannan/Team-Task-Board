/**
 * FEATURE: Task Search Functionality
 * Team Member: 1
 * 
 * GOAL: Create a search feature that filters tasks in real-time
 * 
 * WHAT YOU NEED TO DO:
 * 1. Find the search input element (id="searchInput") on the page
 * 2. Listen for when the user types in the search box (use 'input' event)
 * 3. When user types, send their query to the API endpoint: /api/tasks/search/{query}
 * 4. Display only the tasks that match the search
 * 5. If search is empty, show all tasks
 * 6. Make sure search is case-insensitive (covered by backend API)
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ User can type in search box and results update instantly
 * ✓ Searching for "buy" shows tasks with "buy" in title or description
 * ✓ Search is case-insensitive (typing "BUY" shows same results as "buy")
 * ✓ Clearing search box shows all tasks again
 * ✓ Search works together with status filter
 * 
 * HINTS:
 * - The API endpoint exists at: GET /api/tasks/search/:query
 * - Use fetch() to call the API
 * - The API returns: { success: true, data: [...tasks] }
 * - Use renderTasks() function (from app.js) to display results
 * - The global array 'allTasks' contains all tasks
 * - Don't forget to handle the status filter too (check statusFilter element)
 * 
 * TESTING IN BROWSER:
 * 1. Create a task with title "Buy Groceries"
 * 2. Create another task with title "Write Report"
 * 3. Type "Buy" in search box → should show only first task
 * 4. Clear search box → should show both tasks
 * 5. Use status filter + search together → both should work
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to trim() the search input
 * - Not using encodeURIComponent() for special characters
 * - Not checking if search input is empty
 * - Forgetting to call renderTasks() after getting results
 */

// TODO: Create a function to set up the search feature
// This function should run when the page loads
function setupSearch() {
  // TODO: Get the search input element from HTML
  // TODO: Listen for 'input' event on the search box
  // TODO: When user types, call a function to perform the search
}

// TODO: Create a function to perform the actual search
// This function receives the search query as parameter
async function performSearch(query) {
  // TODO: If query is empty, show all tasks
  // TODO: If query has text, fetch from API: /api/tasks/search/{query}
  // TODO: Get the results from API response
  // TODO: Also check the status filter and apply it too
  // TODO: Call renderTasks() to show the filtered results
  // TODO: Handle any errors that might occur
}

// Make the setupSearch function run when the page loads
document.addEventListener('DOMContentLoaded', setupSearch);
