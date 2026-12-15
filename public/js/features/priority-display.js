/**
 * FEATURE: Priority Display (Styling Priority Badges)
 * Team Member: 3
 * 
 * GOAL: Add color-coded styling to show task priorities visually
 * 
 * WHAT YOU NEED TO DO:
 * 1. Find where tasks are displayed on the page (task cards)
 * 2. Add a priority badge/label to each task showing its priority level
 * 3. Style the badges with different colors:
 *    - GREEN for Low priority
 *    - ORANGE for Medium priority
 *    - RED for High priority
 * 4. Make sure the colors are easy to see and professional looking
 * 
 * ACCEPTANCE CRITERIA (Test these when done):
 * ✓ Each task shows its priority level
 * ✓ Low priority tasks show GREEN badge
 * ✓ Medium priority tasks show ORANGE badge
 * ✓ High priority tasks show RED badge
 * ✓ Badges are visible and easy to understand
 * ✓ All tasks display properly with their colors
 * 
 * HINTS:
 * - Each task has a 'priority' property: "low", "medium", or "high"
 * - You need to modify the renderTasks() function in app.js
 * - Add a priority badge element inside each task card
 * - Use CSS classes to style: priority-low, priority-medium, priority-high
 * - CSS for these classes already exists in styles.css
 * - Look for --priority-low, --priority-medium, --priority-high CSS variables
 * - Display the priority as a badge (small box with color and text)
 * 
 * TESTING IN BROWSER:
 * 1. Create a task with Low priority → should see GREEN badge
 * 2. Create a task with Medium priority → should see ORANGE badge
 * 3. Create a task with High priority → should see RED badge
 * 4. The badges should match the CSS color variables
 * 
 * COMMON MISTAKES TO AVOID:
 * - Forgetting to add the badge to task cards
 * - Using wrong class names or CSS variables
 * - Making colors too light/dark to see
 * - Hardcoding colors instead of using CSS classes
 * 
 * RELATIONSHIP WITH OTHER FEATURES:
 * - This feature only displays priority, it doesn't change it
 * - See priority-selector.js for changing priority
 * - Both features work together: display shows colors, selector changes value
 */

// TODO: This feature requires you to modify the renderTasks() function in app.js
// You need to add a priority badge to each task card

// STEPS TO IMPLEMENT:
// 1. Open app.js and find the renderTasks() function
// 2. Inside the function, find where the task card HTML is created
// 3. Add a priority badge element inside the task card
// 4. Use the task's priority property to show the correct color
// 5. The badge should display: "Low", "Medium", or "High" text
// 6. Apply the appropriate CSS class: priority-low, priority-medium, priority-high

// EXAMPLE of what to add (use this as a guide):
// In the task card HTML, add something like:
// <span class="priority-badge priority-${task.priority}">${task.priority}</span>

// Once you've modified renderTasks() in app.js, this feature is complete!
// The CSS styling is already done for you in styles.css
