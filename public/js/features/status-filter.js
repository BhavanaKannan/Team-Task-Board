/**
 * FEATURE: Status Filter (All / To Do / Done)
 * Team Member: 2
 * 
 * GOAL: Create a dropdown filter that shows tasks by their status
 * 
 * WHAT YOU NEED TO DO:
 * 1. Find the status filter dropdown element (id="statusFilter") on the page
 * 2. Listen for when user changes the dropdown (use 'change' event)
 * 3. When user selects a status, filter the tasks to show only that status
 * 4. Options: "all" (show everything), "todo", "done"
 * 5. Filtering should work instantly without page refresh
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ Dropdown has three options: All, To Do, Done
 * ✓ Selecting "All" shows all tasks
 * ✓ Selecting "To Do" shows only tasks with status "todo"
 * ✓ Selecting "Done" shows only tasks with status "done"
 * ✓ Filter works together with search feature
 * 
 * HINTS:
 * - Each task has a 'status' property: either "todo" or "done"
 * - Use JavaScript array filter() method: tasks.filter(task => task.status === selectedStatus)
 * - The global array 'allTasks' contains all tasks
 * - Use renderTasks() function (from app.js) to display filtered results
 * - The HTML already has the select dropdown with id="statusFilter"
 * - When combining with search, apply search FIRST then apply filter
 * 
 * TESTING IN BROWSER:
 * 1. Create multiple tasks
 * 2. Mark some as done, leave some as todo
 * 3. Click "All" → see all tasks
 * 4. Click "To Do" → see only todo tasks
 * 5. Click "Done" → see only done tasks
 * 6. Use search + filter together → both should work
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to get the selected value from dropdown
 * - Using wrong status values ("completed" instead of "done")
 * - Not calling renderTasks() after filtering
 * - Filtering the wrong array
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - This filter must work together with search.js
 * - If both search and filter are active, apply search first, then filter
 */

function setupStatusFilter() {
  const statusFilter = document.getElementById('statusFilter');
  const searchInput = document.getElementById('searchInput');

  statusFilter.addEventListener('change', () => {
    performStatusFilter(statusFilter.value);
  });

  searchInput.addEventListener('input', () => {
    performStatusFilter(statusFilter.value);
  });
}

async function performStatusFilter(selectedStatus) {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const matchingSearch = query
    ? allTasks.filter(task =>
        `${task.title} ${task.description || ''}`.toLowerCase().includes(query)
      )
    : allTasks;
  const matchingStatus = selectedStatus === 'all'
    ? matchingSearch
    : matchingSearch.filter(task => task.status === selectedStatus);

  renderTasks(matchingStatus);
}

document.addEventListener('DOMContentLoaded', setupStatusFilter);
