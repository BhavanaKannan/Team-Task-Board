/**
 * FEATURE: Priority Selector
 * Team Member: 4
 *
 * Lets users change a task's priority from the badge on its card.
 *
 * - Updates optimistically: the colour changes immediately
 * - Saves via PUT /api/tasks/:id with { priority }
 * - Rolls back and shows an error toast if the save fails
 * - No page refresh needed
 */

(function () {
  'use strict';

  async function updateTaskPriority(task, newPriority) {
    if (!TaskBoard.PRIORITIES.includes(newPriority) || newPriority === task.priority) return;
    await TaskBoard.updateTask(task.id, { priority: newPriority }, {
      optimistic: true,
      successMessage: `Priority set to ${TaskBoard.capitalize(newPriority)}`,
      errorMessage: 'Couldn’t change priority'
    });
  }

  TaskBoard.actions.priority = (task, event) => updateTaskPriority(task, event.target.value);
})();
