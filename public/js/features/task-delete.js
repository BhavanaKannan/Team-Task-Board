/**
 * FEATURE: Task Delete with Confirmation and Undo
 * Team Member: 6
 *
 * - A confirmation dialog names the task being deleted
 * - After confirming, the task disappears immediately and an "Undo" toast
 *   is shown for UNDO_WINDOW_MS
 * - The DELETE request is only sent when the undo window ends, so Undo is
 *   lossless: the task keeps its id, dates and status
 * - If the page is closed during the undo window, pending deletes are sent
 *   with fetch keepalive so they still complete
 * - If the delete fails, the task reappears and an error toast is shown
 */

(function () {
  'use strict';

  const UNDO_WINDOW_MS = 6000;

  /** taskId -> { commit: Function } for deletes waiting on the undo window. */
  const pending = new Map();

  let el = {};
  let taskToDelete = null;

  function showDeleteConfirmation(task) {
    taskToDelete = task;
    el.title.textContent = task.title;
    el.modal.returnValue = '';
    el.modal.showModal();
  }

  async function sendDelete(taskId, { keepalive = false } = {}) {
    return TaskBoard.api(`/api/tasks/${encodeURIComponent(taskId)}`, { method: 'DELETE', keepalive });
  }

  function restoreTask(taskId) {
    TaskBoard.state.hiddenIds.delete(taskId);
    TaskBoard.state.flash = { id: taskId, className: 'is-new' };
    TaskBoard.render();
  }

  function deleteTask(task) {
    const { state } = TaskBoard;
    state.hiddenIds.add(task.id);
    TaskBoard.render();

    let committed = false;
    async function commit() {
      if (committed) return;
      committed = true;
      pending.delete(task.id);
      try {
        await sendDelete(task.id);
        state.tasks = state.tasks.filter(t => t.id !== task.id);
        state.hiddenIds.delete(task.id);
        TaskBoard.render();
      } catch (error) {
        if (error.status === 404) {
          // Already gone on the server: treat as success.
          state.tasks = state.tasks.filter(t => t.id !== task.id);
          state.hiddenIds.delete(task.id);
          TaskBoard.render();
          return;
        }
        restoreTask(task.id);
        TaskBoard.toast(`Couldn’t delete “${task.title}”: ${error.message}`, { type: 'error' });
      }
    }

    pending.set(task.id, { commit });

    TaskBoard.toast(`Deleted “${task.title}”`, {
      type: 'info',
      duration: UNDO_WINDOW_MS,
      actionLabel: 'Undo',
      onAction: () => {
        committed = true;
        pending.delete(task.id);
        restoreTask(task.id);
        TaskBoard.focusTask(task.id);
      },
      onClose: (reason) => {
        if (reason !== 'action') commit();
      }
    });
  }

  /** Move focus to a neighbouring card so keyboard users don't lose their place. */
  function focusNeighbour(taskId) {
    const cards = Array.from(document.querySelectorAll('#tasksList .task-card'));
    const index = cards.findIndex(c => c.dataset.id === taskId);
    const neighbour = cards[index + 1] || cards[index - 1];
    return neighbour ? neighbour.dataset.id : null;
  }

  function setupTaskDelete() {
    el = {
      modal: document.getElementById('deleteModal'),
      title: document.getElementById('deleteTaskTitle')
    };
    if (!el.modal) return;

    el.modal.addEventListener('close', () => {
      const task = taskToDelete;
      taskToDelete = null;
      if (!task) return;

      if (el.modal.returnValue === 'confirm') {
        const nextId = focusNeighbour(task.id);
        deleteTask(task);
        if (nextId) TaskBoard.focusTask(nextId);
        else document.getElementById('tasksHeading').focus();
      } else {
        TaskBoard.focusTask(task.id);
      }
    });

    // Flush pending deletes if the user leaves during the undo window.
    window.addEventListener('pagehide', () => {
      pending.forEach((_, taskId) => {
        sendDelete(taskId, { keepalive: true }).catch(() => {});
      });
      pending.clear();
    });

    TaskBoard.actions.delete = (task) => showDeleteConfirmation(task);
  }

  document.addEventListener('DOMContentLoaded', setupTaskDelete);
})();
