/**
 * FEATURE: Task Edit Modal
 * Team Member: 5
 *
 * Replaces the browser prompt() with an accessible edit dialog.
 *
 * - Edit title, description, priority and status in one place
 * - Title is required, with an inline error message
 * - Save button shows a loading state; the dialog stays open on failure
 * - Esc, Cancel, the close button or a backdrop click discard changes
 * - Ctrl+Enter saves; focus returns to the task afterwards
 * - Uses the native <dialog> element for focus trapping and Esc support
 */

(function () {
  'use strict';

  let currentTaskId = null;
  let saving = false;

  const el = {};

  function showFieldError(message) {
    el.titleError.textContent = message;
    el.title.setAttribute('aria-invalid', message ? 'true' : 'false');
    el.title.closest('.field').classList.toggle('has-error', Boolean(message));
  }

  function showEditModal(task) {
    currentTaskId = task.id;
    el.title.value = task.title;
    el.description.value = task.description;
    el.priority.value = task.priority;
    el.status.value = task.status;
    showFieldError('');
    el.formError.textContent = '';
    el.modal.showModal();
    el.title.focus();
    el.title.select();
  }

  function closeEditModal() {
    if (el.modal.open) el.modal.close();
  }

  async function saveTask() {
    if (saving || !currentTaskId) return;
    const task = TaskBoard.findTask(currentTaskId);
    if (!task) {
      closeEditModal();
      TaskBoard.toast('This task no longer exists', { type: 'error' });
      return;
    }

    const title = el.title.value.trim();
    if (!title) {
      showFieldError('Title can’t be empty.');
      el.title.focus();
      return;
    }

    const changes = {};
    const description = el.description.value.trim();
    if (title !== task.title) changes.title = title;
    if (description !== task.description) changes.description = description;
    if (el.priority.value !== task.priority) changes.priority = el.priority.value;
    if (el.status.value !== task.status) changes.status = el.status.value;

    if (Object.keys(changes).length === 0) {
      closeEditModal();
      return;
    }

    saving = true;
    el.formError.textContent = '';
    TaskBoard.setButtonLoading(el.saveButton, true, 'Saving…');
    try {
      const result = await TaskBoard.api(`/api/tasks/${encodeURIComponent(task.id)}`, {
        method: 'PUT',
        body: changes
      });
      TaskBoard.replaceTask(result.data);
      TaskBoard.state.flash = { id: task.id, className: 'is-updated' };
      closeEditModal();
      TaskBoard.render();
      TaskBoard.toast('Task updated', { type: 'success' });
    } catch (error) {
      el.formError.textContent = error.message;
      if (error.status === 404) {
        closeEditModal();
        TaskBoard.loadTasks();
      }
    } finally {
      saving = false;
      TaskBoard.setButtonLoading(el.saveButton, false);
    }
  }

  function setupTaskEdit() {
    el.modal = document.getElementById('editModal');
    el.form = document.getElementById('editForm');
    el.title = document.getElementById('editTitle');
    el.titleError = document.getElementById('editTitleError');
    el.description = document.getElementById('editDescription');
    el.priority = document.getElementById('editPriority');
    el.status = document.getElementById('editStatus');
    el.formError = document.getElementById('editFormError');
    el.saveButton = document.getElementById('editSaveButton');
    if (!el.modal) return;

    el.form.addEventListener('submit', (e) => {
      e.preventDefault();
      saveTask();
    });

    el.form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        saveTask();
      }
    });

    el.title.addEventListener('input', () => {
      if (el.title.value.trim()) showFieldError('');
    });

    // Don't let Esc discard the dialog mid-save.
    el.modal.addEventListener('cancel', (e) => {
      if (saving) e.preventDefault();
    });

    el.modal.addEventListener('close', () => {
      const id = currentTaskId;
      currentTaskId = null;
      if (id) TaskBoard.focusTask(id);
    });

    TaskBoard.actions.edit = (task) => showEditModal(task);
  }

  document.addEventListener('DOMContentLoaded', setupTaskEdit);
})();
