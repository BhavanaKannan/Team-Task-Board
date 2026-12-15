/**
 * FEATURE: Status Toggle
 * Team Member: 7
 *
 * Marks tasks done / to do from the round checkbox on each card.
 *
 * - Optimistic: the card updates immediately, with a completion animation
 * - A spinner shows on the card while the request is in flight
 * - Repeated clicks are ignored until the request finishes (and within
 *   DEBOUNCE_MS), so a double-click can't flip the status twice
 * - If the request fails, the previous status is restored and an error toast
 *   is shown
 * - Keyboard: with a task card focused, press Space to toggle it
 *   (wired up in app.js; the checkbox button also responds to Space/Enter)
 */

(function () {
  'use strict';

  const DEBOUNCE_MS = 300;
  const lastToggleAt = new Map();

  async function toggleTaskStatus(task) {
    const now = Date.now();
    if (now - (lastToggleAt.get(task.id) || 0) < DEBOUNCE_MS) return;
    if (TaskBoard.state.busyIds.has(task.id)) return;
    lastToggleAt.set(task.id, now);

    const newStatus = task.status === 'done' ? 'todo' : 'done';
    if (newStatus === 'done') {
      TaskBoard.state.flash = { id: task.id, className: 'is-completing' };
    }

    await TaskBoard.updateTask(task.id, { status: newStatus }, {
      optimistic: true,
      errorMessage: 'Couldn’t update status'
    });
  }

  TaskBoard.actions.toggle = (task) => toggleTaskStatus(task);
})();
