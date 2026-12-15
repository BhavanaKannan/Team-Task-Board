# 👥 Team Member Feature Guide

This document details what each team member needs to implement. Read your feature section completely before starting.

---

## 🎯 Feature 1: Task Search (Team Member 1) ⭐ Easy

**File**: `public/js/features/search.js`

### Objective
Implement real-time search functionality to filter tasks by title or description.

### Requirements
1. ✅ Search must be **case-insensitive**
2. ✅ Both **title and description** should be searchable
3. ✅ **Empty search** should display all tasks
4. ✅ Search results should update **in real-time** as user types
5. ✅ Search must **work together** with status filter

### Acceptance Criteria
- User types "Learn" and sees all tasks containing "learn" in any case
- User clears search box and all tasks appear
- Search works with status filter (shows matching tasks with selected status)
- No errors in browser console

### How It Works
```javascript
// The search input already has an event listener attached
// You need to fetch results from: /api/tasks/search/:query
// Then call renderTasks() to display filtered results

// Example API call:
const response = await fetch(`/api/tasks/search/${encodeURIComponent(query)}`);
const result = await response.json();
// result.data contains the search results
```

### Testing Checklist
- [ ] Type "test" - should show only tasks containing "test"
- [ ] Type "TEST" - should work (case-insensitive)
- [ ] Clear search box - should show all tasks
- [ ] Search with empty string - should show all tasks
- [ ] Try searching for description text - should work
- [ ] Combined with status filter - should work together

### Tips
- Look at `statusFilter.js` to see how to filter and render
- Use `encodeURIComponent()` to safely encode the search query
- Remember to apply status filter if one is selected
- The `allTasks` array contains all tasks in memory

---

## 🎯 Feature 2: Status Filter (Team Member 2) ⭐ Easy

**File**: `public/js/features/status-filter.js`

### Objective
Implement filtering to show tasks by status (All, To Do, Done).

### Requirements
1. ✅ Dropdown should have three options: **All**, **To Do**, **Done**
2. ✅ Filtering should be **instant** (no button needed)
3. ✅ Must **work together** with search functionality
4. ✅ Selected filter should be **visible** in the dropdown

### Acceptance Criteria
- Dropdown shows "All Tasks" - displays all tasks
- Dropdown shows "To Do" - displays only tasks with status = 'todo'
- Dropdown shows "Done" - displays only tasks with status = 'done'
- Switching between options updates immediately
- Works with search (shows matching tasks with selected status)

### How It Works
```javascript
// The status filter dropdown already exists in HTML
// You need to fetch filtered results from: /api/tasks/filter/:status
// Status must be 'todo' or 'done'

// Example API call:
const response = await fetch(`/api/tasks/filter/todo`);
const result = await response.json();
// result.data contains the filtered tasks
```

### Testing Checklist
- [ ] Select "All Tasks" - all tasks visible
- [ ] Select "To Do" - only incomplete tasks visible
- [ ] Select "Done" - only completed tasks visible
- [ ] Switch between options quickly - all work correctly
- [ ] Combined with search - shows only matching tasks with selected status
- [ ] No errors in console

### Tips
- Look at search.js to see how filters and search work together
- The dropdown has id="statusFilter"
- When filter is 'all', apply search to all tasks
- Otherwise, search within the filtered status results

---

## 🎯 Feature 3: Priority Display (Team Member 3) ⭐ Easy

**File**: `public/js/features/priority-display.js`

### Objective
Display task priority with visual styling and color coding.

### Requirements
1. ✅ Each task must show its **priority level** (Low, Medium, High)
2. ✅ Use **different colors** for each priority:
   - 🟢 Low = Green (#2ecc71)
   - 🟠 Medium = Orange (#f39c12)
   - 🔴 High = Red (#e74c3c)
3. ✅ Priority badge should be **clearly visible** in task card
4. ✅ Priority shown **next to the task title**

### Acceptance Criteria
- Each task shows a priority badge
- Low priority tasks show green badge
- Medium priority tasks show orange badge
- High priority tasks show red badge
- Badges are styled consistently across all tasks
- Priority text is uppercase and clear

### How It Works

The HTML already includes the priority badge:
```html
<span class="task-priority priority-${task.priority}">
  ${task.priority.toUpperCase()}
</span>
```

**Your task is to add CSS styling** in `public/css/styles.css`

The CSS classes are already in place:
- `.task-priority` - base styling
- `.priority-low` - for low priority
- `.priority-medium` - for medium priority  
- `.priority-high` - for high priority

### CSS Styling Tips

Add styling for each priority level in styles.css:

```css
.task-priority.priority-low {
  background-color: rgba(46, 204, 113, 0.2);  /* Light green background */
  color: var(--priority-low);                 /* Dark green text */
}

/* Add similar for medium and high */
```

The variables are already defined in styles.css:
- `--priority-low: #2ecc71`
- `--priority-medium: #f39c12`
- `--priority-high: #e74c3c`

### Testing Checklist
- [ ] Task cards show priority badge
- [ ] Low priority = green coloring
- [ ] Medium priority = orange coloring
- [ ] High priority = red coloring
- [ ] Text is readable with background color
- [ ] Badges appear next to title
- [ ] No text overflow issues

### Tips
- Look at existing badge styles in styles.css for reference
- Use rgba() for semi-transparent backgrounds
- Test with different screen sizes
- Ensure good contrast between text and background

---

## 🎯 Feature 4: Priority Selector (Team Member 4) ⭐⭐ Medium

**File**: `public/js/features/priority-selector.js`

### Objective
Allow users to change task priority (Low, Medium, High) with a dropdown.

### Requirements
1. ✅ Add a **dropdown menu** in each task card to change priority
2. ✅ Options: **Low, Medium, High**
3. ✅ Update task **immediately** via API (PUT request)
4. ✅ **Visual changes** reflected right away
5. ✅ Works **without page refresh**

### Acceptance Criteria
- Each task card has a priority dropdown
- Dropdown shows current priority selected
- Changing dropdown value updates the task
- API call is made to `/api/tasks/{id}` with PUT method
- Task card updates visually after change
- No page refresh needed
- Change persists (visible after toggle/filter changes)

### How It Works

**Step 1**: Modify `public/js/app.js` renderTasks() function to include a priority selector.

Add this HTML to each task card in the task-title-section:
```html
<select class="priority-selector" data-id="${task.id}">
  <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Low</option>
  <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Medium</option>
  <option value="high" ${task.priority === 'high' ? 'selected' : ''}>High</option>
</select>
```

**Step 2**: In `priority-selector.js`, listen for changes:

```javascript
document.addEventListener('change', async (e) => {
  if (e.target.classList.contains('priority-selector')) {
    const taskId = e.target.dataset.id;
    const newPriority = e.target.value;
    
    // Send PUT request to update priority
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority: newPriority })
    });
    
    // Handle response and update UI
  }
});
```

### Testing Checklist
- [ ] Dropdown appears in each task card
- [ ] Current priority is selected in dropdown
- [ ] Changing value triggers API call
- [ ] Network tab shows PUT request to correct endpoint
- [ ] Task updates immediately after change
- [ ] Can change priority multiple times
- [ ] Persists after navigation/filter changes
- [ ] No console errors

### Tips
- Remember to reload tasks after update: `await loadTasks()`
- Or update the task directly in allTasks array
- The API accepts priority values: 'low', 'medium', 'high'
- Test that priority-display feature still works after changes
- Use data attributes (data-id) to identify which task to update

---

## 🎯 Feature 5: Task Edit (Enhanced) (Team Member 5) ⭐⭐ Medium

**File**: `public/js/features/task-edit.js`

### Objective
Replace the basic prompt() dialog with a better editing interface.

### Requirements
1. ✅ Replace `prompt()` with a **nicer modal or inline edit interface**
2. ✅ Allow editing **both title and description**
3. ✅ Include **Save button** and **Cancel button**
4. ✅ **Validate** input (don't allow empty titles)
5. ✅ Show **loading state** while saving
6. ✅ Handle **errors gracefully**

### Acceptance Criteria
- Click edit button (✎) opens an edit interface
- Edit interface shows task title and description in input fields
- Save button saves changes via API
- Cancel button closes without saving
- Empty title is rejected with error message
- Success message shows after save
- Loading indicator appears during API call
- Interface closes after successful save
- Task list updates to show new content

### How It Works

**Step 1**: Add a modal/form to `public/index.html`:

```html
<!-- Add before closing main tag -->
<div id="editModal" class="modal hidden">
  <div class="modal-content">
    <h3>Edit Task</h3>
    <input id="editTitle" type="text" placeholder="Task title" />
    <textarea id="editDescription" placeholder="Task description"></textarea>
    <div class="modal-actions">
      <button id="editSave" class="btn btn-primary">Save</button>
      <button id="editCancel" class="btn btn-secondary">Cancel</button>
    </div>
  </div>
</div>
```

**Step 2**: Add CSS for the modal in `public/css/styles.css`:

```css
.modal {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal.hidden {
  display: none;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  /* Add more styling */
}
```

**Step 3**: Implement edit logic in `task-edit.js`:

```javascript
let currentEditingTaskId = null;

// Show edit modal when edit button clicked
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('edit-task')) {
    const taskId = e.target.closest('.task-card').dataset.id;
    showEditModal(taskId);
  }
});

function showEditModal(taskId) {
  const task = allTasks.find(t => t.id === taskId);
  currentEditingTaskId = taskId;
  
  document.getElementById('editTitle').value = task.title;
  document.getElementById('editDescription').value = task.description;
  document.getElementById('editModal').classList.remove('hidden');
}

// Handle save
document.getElementById('editSave').addEventListener('click', saveEdit);

function saveEdit() {
  const title = document.getElementById('editTitle').value.trim();
  const description = document.getElementById('editDescription').value.trim();
  
  if (!title) {
    alert('Title cannot be empty');
    return;
  }
  
  updateTask(currentEditingTaskId, title, description);
}

async function updateTask(taskId, title, description) {
  // Show loading state
  document.getElementById('editSave').disabled = true;
  document.getElementById('editSave').textContent = 'Saving...';
  
  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });
    
    if (response.ok) {
      closeEditModal();
      await loadTasks();
    }
  } catch (error) {
    alert('Error updating task');
  } finally {
    document.getElementById('editSave').disabled = false;
    document.getElementById('editSave').textContent = 'Save';
  }
}

// Handle cancel
document.getElementById('editCancel').addEventListener('click', closeEditModal);

function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
  currentEditingTaskId = null;
}
```

### Testing Checklist
- [ ] Edit button (✎) opens modal
- [ ] Modal shows current task title and description
- [ ] Can edit title and description in modal
- [ ] Save button is enabled when title is not empty
- [ ] Save button is disabled when title is empty
- [ ] "Saving..." text appears during save
- [ ] Modal closes after successful save
- [ ] Task list updates with new content
- [ ] Cancel button closes modal without saving
- [ ] No errors in console

### Tips
- Use `classList.add()` and `classList.remove()` for modal visibility
- Disable save button during API call
- Test all edge cases: empty title, special characters, long text
- Consider adding keyboard shortcuts: Enter to save, Escape to cancel

---

## 🎯 Feature 6: Task Delete (Enhanced) (Team Member 6) ⭐⭐ Medium

**File**: `public/js/features/task-delete.js`

### Objective
Improve task deletion with better confirmation dialog and optional undo feature.

### Requirements
1. ✅ Replace basic `confirm()` with a **styled confirmation dialog**
2. ✅ Show **task title** in confirmation message
3. ✅ Provide **visual feedback** during deletion
4. ✅ Show **success message** after deletion
5. ✅ Optional: Add **undo feature** (keep deleted task for 5 seconds)

### Acceptance Criteria
- Click delete button opens styled confirmation dialog
- Dialog shows task title being deleted
- Confirmation dialog has "Delete" and "Cancel" buttons
- Clicking "Delete" triggers API call and shows loading state
- After deletion, success toast appears
- Task is removed from list
- Cancel closes dialog without deleting
- Optional: Undo button appears for 5 seconds
- Task is permanently deleted or restored via undo

### How It Works

**Step 1**: Add confirmation modal and toast to `public/index.html`:

```html
<!-- Delete Confirmation Modal -->
<div id="deleteModal" class="modal hidden">
  <div class="modal-content modal-delete">
    <h3>Confirm Delete</h3>
    <p id="deleteMessage">Are you sure?</p>
    <div class="modal-actions">
      <button id="deleteConfirm" class="btn btn-danger">Delete</button>
      <button id="deleteCancel" class="btn btn-secondary">Cancel</button>
    </div>
  </div>
</div>

<!-- Toast Notification -->
<div id="toast" class="toast hidden">
  <div id="toastMessage"></div>
  <button id="undoButton" class="btn-link" style="display:none;">Undo</button>
</div>
```

**Step 2**: Add CSS for modal and toast in `public/css/styles.css`:

```css
.modal-delete {
  /* Modal styling */
}

.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #2ecc71;
  color: white;
  padding: 15px 20px;
  border-radius: 5px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out;
}

.toast.hidden {
  display: none;
}
```

**Step 3**: Implement delete logic in `task-delete.js`:

```javascript
let deletedTaskId = null;
let deleteTimeout = null;

// Show delete confirmation when delete button clicked
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-task')) {
    const taskId = e.target.closest('.task-card').dataset.id;
    const task = allTasks.find(t => t.id === taskId);
    showDeleteConfirmation(task);
  }
});

function showDeleteConfirmation(task) {
  deletedTaskId = task.id;
  document.getElementById('deleteMessage').textContent = 
    `Are you sure you want to delete "${task.title}"?`;
  document.getElementById('deleteModal').classList.remove('hidden');
}

document.getElementById('deleteConfirm').addEventListener('click', confirmDelete);
document.getElementById('deleteCancel').addEventListener('click', closeDeleteModal);

async function confirmDelete() {
  document.getElementById('deleteConfirm').disabled = true;
  document.getElementById('deleteConfirm').textContent = 'Deleting...';
  
  try {
    const response = await fetch(`/api/tasks/${deletedTaskId}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      closeDeleteModal();
      await loadTasks();
      showToast(`Task deleted`, true);  // true = show undo
    }
  } catch (error) {
    alert('Error deleting task');
  } finally {
    document.getElementById('deleteConfirm').disabled = false;
    document.getElementById('deleteConfirm').textContent = 'Delete';
  }
}

function closeDeleteModal() {
  document.getElementById('deleteModal').classList.add('hidden');
  deletedTaskId = null;
}

function showToast(message, showUndo = false) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  
  if (showUndo) {
    document.getElementById('undoButton').style.display = 'inline-block';
    clearTimeout(deleteTimeout);
    deleteTimeout = setTimeout(() => {
      toast.classList.add('hidden');
      document.getElementById('undoButton').style.display = 'none';
    }, 5000);
  } else {
    document.getElementById('undoButton').style.display = 'none';
    clearTimeout(deleteTimeout);
    deleteTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }
  
  toast.classList.remove('hidden');
}
```

### Testing Checklist
- [ ] Delete button (🗑) opens confirmation dialog
- [ ] Dialog shows task title
- [ ] "Delete" button triggers deletion
- [ ] "Cancel" button closes without deleting
- [ ] "Deleting..." text appears during delete
- [ ] Success message/toast appears
- [ ] Task is removed from list
- [ ] Optional: Undo button appears for 5 seconds
- [ ] Optional: Undo restores the task
- [ ] Multiple deletions work correctly

### Tips
- Save deleted task data before deletion for undo feature
- Use setTimeout for auto-hiding toast after 5 seconds
- Clear timeouts when user clicks undo
- Test rapid deletions and undo actions
- Ensure proper error handling and cleanup

---

## 🎯 Feature 7: Status Toggle Enhancement (Team Member 7) ⭐⭐⭐ Hard

**File**: `public/js/features/status-toggle.js`

### Objective
Enhance task status toggling with animations, debouncing, loading states, and keyboard shortcuts.

### Requirements
1. ✅ Add **smooth animations** when toggling status
2. ✅ Show **loading indicator** during API call
3. ✅ **Prevent multiple rapid clicks** (debounce)
4. ✅ Add **keyboard shortcut** (space key) to toggle
5. ✅ Show **visual feedback** for completed tasks
6. ✅ Add **undo functionality** if toggle fails

### Acceptance Criteria
- Status toggle button (○/✓) works with smooth animation
- Clicking multiple times doesn't cause issues
- Loading spinner appears during API call
- Space key toggles status of focused task
- Completed tasks show checkmark animation
- Failed toggle shows error notification
- Undo button appears if toggle fails
- No console errors
- Works with all other features

### How It Works

**Step 1**: Add spinner and animations to `public/css/styles.css`:

```css
/* Loading spinner */
.toggle-status.loading::after {
  content: '';
  display: inline-block;
  width: 1em;
  height: 1em;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes checkmark {
  0% { transform: scale(0.5); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.task-card.task-done .toggle-status {
  animation: checkmark 0.5s ease-out;
}
```

**Step 2**: Implement debouncing and keyboard support in `status-toggle.js`:

```javascript
const DEBOUNCE_DELAY = 300; // milliseconds
let lastToggleTime = 0;
let previousStates = new Map(); // For undo

/**
 * Debounced toggle to prevent rapid clicks
 */
function debouncedToggle(taskId, currentStatus) {
  const now = Date.now();
  
  // Check if enough time has passed since last toggle
  if (now - lastToggleTime < DEBOUNCE_DELAY) {
    return;
  }
  
  lastToggleTime = now;
  performToggle(taskId, currentStatus);
}

/**
 * Perform the actual toggle
 */
async function performToggle(taskId, currentStatus) {
  const newStatus = currentStatus === 'done' ? 'todo' : 'done';
  const toggleButton = document.querySelector(
    `.task-card[data-id="${taskId}"] .toggle-status`
  );
  
  // Store previous state for undo
  previousStates.set(taskId, currentStatus);
  
  // Show loading state
  if (toggleButton) {
    toggleButton.classList.add('loading');
    toggleButton.disabled = true;
  }
  
  try {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    
    if (response.ok) {
      // Reload tasks to update UI
      await loadTasks();
    } else {
      throw new Error('Failed to update status');
    }
  } catch (error) {
    // Show error and undo button
    if (toggleButton) {
      toggleButton.classList.remove('loading');
      toggleButton.disabled = false;
    }
    showStatusToggleError(taskId, currentStatus);
  }
}

/**
 * Show error message with undo option
 */
function showStatusToggleError(taskId, previousStatus) {
  const previousButton = document.querySelector(
    `.task-card[data-id="${taskId}"] .toggle-status`
  );
  
  const message = 'Failed to update task status. ';
  alert(message + 'Please try again.');
  
  // Could show a toast with undo button instead
}

/**
 * Override toggle event listener to use debouncing
 */
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('toggle-status')) {
    e.preventDefault();
    const taskCard = e.target.closest('.task-card');
    const taskId = taskCard.dataset.id;
    const task = allTasks.find(t => t.id === taskId);
    
    if (task) {
      debouncedToggle(taskId, task.status);
    }
  }
});

/**
 * Keyboard shortcut: Space key to toggle
 */
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    const taskCard = document.activeElement.closest('.task-card');
    
    if (taskCard) {
      e.preventDefault();
      const taskId = taskCard.dataset.id;
      const task = allTasks.find(t => t.id === taskId);
      
      if (task) {
        debouncedToggle(taskId, task.status);
      }
    }
  }
});
```

**Step 3**: Add visual feedback animations in `public/css/styles.css`:

```css
/* Smooth transition for status change */
.task-card {
  transition: all 0.3s ease;
}

.task-card.task-done {
  opacity: 0.75;
  border-left-color: var(--secondary-color);
}

/* Checkmark animation */
.task-card.task-done .toggle-status::before {
  content: '✓';
  position: absolute;
  font-size: 1.5em;
  animation: checkmark 0.5s ease-out;
}

/* Disabled state during loading */
.toggle-status:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Testing Checklist
- [ ] Click toggle button - smooth animation plays
- [ ] Click multiple times rapidly - only one API call per second
- [ ] Task status updates after toggle
- [ ] Task card styling changes (opacity, color) for done tasks
- [ ] Loading spinner appears during API call
- [ ] Focus on task card and press Space - toggles status
- [ ] Press Space without focus - does nothing
- [ ] Network tab shows debounced requests (not rapid)
- [ ] Animation plays smoothly
- [ ] Failed toggle shows error message
- [ ] No console errors
- [ ] Works with search and filter features

### Tips
- Debouncing prevents the same action from being triggered rapidly
- Store previous state Map to handle undo
- Use requestAnimationFrame for smooth animations
- Test keyboard functionality on different browsers
- Consider adding accessibility features (ARIA labels)
- Test animation performance on slower devices

---

## 🎓 General Guidelines for All Team Members

### Before You Start
1. ✅ Read your feature description completely
2. ✅ Understand the requirements and acceptance criteria
3. ✅ Check the project structure and existing code
4. ✅ Ask questions if anything is unclear

### While Developing
1. ✅ Test your feature thoroughly
2. ✅ Check browser console for errors (F12)
3. ✅ Use Network tab to debug API calls
4. ✅ Test with different data scenarios
5. ✅ Test on different screen sizes
6. ✅ Make sure your feature works with other features

### Code Quality
1. ✅ Write clean, readable code
2. ✅ Add comments explaining complex logic
3. ✅ Follow existing code style and patterns
4. ✅ Don't modify files you're not assigned to
5. ✅ Test before committing

### Git Workflow
1. ✅ Create feature branch: `git switch -c feature/YOUR_FEATURE`
2. ✅ Commit with descriptive message: `git commit -m "Description"`
3. ✅ Push to GitHub: `git push -u origin feature/YOUR_FEATURE`
4. ✅ Create Pull Request with explanation
5. ✅ Wait for review before merging

### Common Issues

**Issue**: "Cannot fetch - 404 error"
- Check API endpoint spelling
- Verify server is running
- Check Network tab in DevTools

**Issue**: "Changes not showing in browser"
- Save your files
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors
- Verify renderTasks() is being called

**Issue**: "Git says branch already exists"
- Use: `git switch feature/name` (instead of switch -c)

**Issue**: "My changes conflict with another branch"
- Talk to your team member
- Merge main into your branch: `git merge main`
- Resolve conflicts and commit

---

Good luck! 🚀 Remember, the goal is to learn while building together!
