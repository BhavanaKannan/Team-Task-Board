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

let latestSearchRequest = 0;

function setupSearch() {
  const searchInput = document.getElementById('searchInput');

  if (!searchInput) {
    console.error('Search input element was not found');
    return;
  }

  searchInput.addEventListener('input', () => performSearch(searchInput.value));
}

async function performSearch(query) {
  const requestId = ++latestSearchRequest;
  const normalizedQuery = query.trim();
  let matchingTasks = allTasks;

  if (normalizedQuery) {
    try {
      const response = await fetch(
        `/api/tasks/search/${encodeURIComponent(normalizedQuery)}`
      );
      const result = await response.json();

      if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || 'Search request failed');
      }

      matchingTasks = result.data;
    } catch (error) {
      if (requestId === latestSearchRequest) {
        console.error('Error searching tasks:', error);
        document.getElementById('tasksList').innerHTML =
          '<div class="empty-state"><p>Search failed. Please try again.</p></div>';
      }
      return;
    }
  }

  if (requestId !== latestSearchRequest) {
    return;
  }

  const statusFilter = document.getElementById('statusFilter');
  const selectedStatus = statusFilter ? statusFilter.value : 'all';

  if (selectedStatus !== 'all') {
    matchingTasks = matchingTasks.filter(task => task.status === selectedStatus);
  }

  const hasActiveFilters = normalizedQuery || selectedStatus !== 'all';
  const emptyMessage = hasActiveFilters
    ? 'Hurray no tasks! Enjoy your day Folks!'
    : 'No tasks yet. Create one to get started! ✨';

  renderTasks(matchingTasks, emptyMessage);
}

document.addEventListener('DOMContentLoaded', setupSearch);
