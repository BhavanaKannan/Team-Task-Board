/**
 * Main Application File (Frontend)
 *
 * Core of the Task Board UI. Owns:
 * - Application state (tasks, search query, status filter, sort order)
 * - The API helper used by every feature
 * - Rendering of the task list, statistics and empty/error states
 * - Toast notifications
 * - The "create task" form
 * - Shared keyboard handling (global shortcuts and task-list navigation)
 *
 * Feature files in js/features/ extend the board through the window.TaskBoard
 * namespace instead of declaring globals, so they never overwrite each other:
 * - TaskBoard.actions[name] = (task, event) => {...}
 *     Called when a control with data-action="name" inside a task card is used.
 * - TaskBoard.renderPriorityBadge = (task) => html
 *     Optional custom renderer for the priority control on each card.
 */

(function () {
  'use strict';

  const TaskBoard = (window.TaskBoard = window.TaskBoard || {});

  const PRIORITIES = ['low', 'medium', 'high'];
  const STATUSES = ['todo', 'done'];
  const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
  const PREFS_KEY = 'taskboard:prefs';

  // ==================== State ====================

  const state = {
    tasks: [],
    query: '',
    status: 'all',
    sort: 'newest',
    loaded: false,
    error: null,
    /** Task ids hidden locally while a delete is waiting for its undo window. */
    hiddenIds: new Set(),
    /** Task ids with a request in flight (prevents double submits). */
    busyIds: new Set(),
    /** One-shot visual effect to apply on next render: { id, className }. */
    flash: null
  };

  TaskBoard.state = state;
  TaskBoard.actions = TaskBoard.actions || {};
  TaskBoard.PRIORITIES = PRIORITIES;
  TaskBoard.STATUSES = STATUSES;

  function loadPrefs() {
    try {
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (['all', ...STATUSES].includes(prefs.status)) state.status = prefs.status;
      if (['newest', 'oldest', 'priority', 'title'].includes(prefs.sort)) state.sort = prefs.sort;
    } catch (_) {
      /* storage unavailable or corrupt: use defaults */
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ status: state.status, sort: state.sort }));
    } catch (_) {
      /* ignore */
    }
  }

  // ==================== Utilities ====================

  const $ = (selector, root = document) => root.querySelector(selector);

  function escapeHtml(value) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return String(value === undefined || value === null ? '' : value).replace(/[&<>"']/g, m => map[m]);
  }

  /** Escape text and wrap case-insensitive matches of `query` in <mark>. */
  function highlight(text, query) {
    const source = String(text || '');
    const needle = (query || '').trim().toLowerCase();
    if (!needle) return escapeHtml(source);

    const lower = source.toLowerCase();
    let result = '';
    let index = 0;
    let match = lower.indexOf(needle);
    while (match !== -1) {
      result += escapeHtml(source.slice(index, match));
      result += '<mark>' + escapeHtml(source.slice(match, match + needle.length)) + '</mark>';
      index = match + needle.length;
      match = lower.indexOf(needle, index);
    }
    return result + escapeHtml(source.slice(index));
  }

  const relativeFormatter = typeof Intl !== 'undefined' && Intl.RelativeTimeFormat
    ? new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
    : null;

  function formatRelative(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    const seconds = Math.round((date.getTime() - Date.now()) / 1000);
    const abs = Math.abs(seconds);
    if (abs < 45) return 'just now';
    if (!relativeFormatter) return date.toLocaleDateString();
    const units = [
      ['year', 31536000], ['month', 2592000], ['week', 604800],
      ['day', 86400], ['hour', 3600], ['minute', 60]
    ];
    for (const [unit, size] of units) {
      if (abs >= size) return relativeFormatter.format(Math.round(seconds / size), unit);
    }
    return 'just now';
  }

  function formatFull(iso) {
    const date = new Date(iso);
    return Number.isNaN(date.getTime())
      ? ''
      : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  }

  function normalizeTask(task) {
    return {
      ...task,
      title: String(task.title || 'Untitled task'),
      description: String(task.description || ''),
      status: STATUSES.includes(task.status) ? task.status : 'todo',
      priority: PRIORITIES.includes(task.priority) ? task.priority : 'medium'
    };
  }

  function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function isDialogOpen() {
    return Boolean(document.querySelector('dialog[open]'));
  }

  /** Toggle a button's loading state while keeping its width stable. */
  function setButtonLoading(button, loading, loadingText) {
    if (!button) return;
    const label = button.querySelector('.btn__label');
    if (loading) {
      button.dataset.originalLabel = label ? label.textContent : button.textContent;
      button.disabled = true;
      button.classList.add('is-loading');
      if (label && loadingText) label.textContent = loadingText;
    } else {
      button.disabled = false;
      button.classList.remove('is-loading');
      if (label && button.dataset.originalLabel) label.textContent = button.dataset.originalLabel;
    }
  }

  // ==================== API ====================

  /**
   * Call the backend. Resolves with the parsed JSON body on success; throws an
   * Error carrying the server's message (or a friendly network message).
   */
  async function api(path, { method = 'GET', body, keepalive = false } = {}) {
    let response;
    try {
      response = await fetch(path, {
        method,
        keepalive,
        headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
        body: body !== undefined ? JSON.stringify(body) : undefined
      });
    } catch (_) {
      throw new Error('Cannot reach the server. Check your connection and try again.');
    }

    let result = null;
    try {
      result = await response.json();
    } catch (_) {
      /* non-JSON response */
    }

    if (!response.ok || !result || result.success === false) {
      const message = (result && (result.message || result.error)) ||
        `Request failed (${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }
    return result;
  }

  // ==================== Toasts ====================

  const TOAST_ICONS = {
    success: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
    error: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5v5.5M12 16.5v.01" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"/>',
    info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v5.5M12 7.5v.01" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"/>'
  };

  /**
   * Show a toast notification.
   * @param {string} message
   * @param {Object} [options]
   * @param {'success'|'error'|'info'} [options.type='info']
   * @param {number} [options.duration=4000] ms before auto-dismiss (0 = sticky)
   * @param {string} [options.actionLabel] label for an optional action button
   * @param {Function} [options.onAction] called when the action is clicked
   * @param {Function} [options.onClose] called once when the toast goes away
   *        with the reason: 'action' | 'timeout' | 'dismiss'
   * @returns {{ dismiss: Function }}
   */
  function toast(message, options = {}) {
    const { type = 'info', duration = 4000, actionLabel, onAction, onClose } = options;
    const container = $('#toasts');
    const el = document.createElement('div');
    el.className = `toast toast--${type}`;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = `
      <svg class="toast__icon" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">${TOAST_ICONS[type] || TOAST_ICONS.info}</svg>
      <span class="toast__message">${escapeHtml(message)}</span>
      ${actionLabel ? `<button type="button" class="toast__action">${escapeHtml(actionLabel)}</button>` : ''}
      <button type="button" class="toast__close" aria-label="Dismiss notification">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      ${duration ? `<span class="toast__timer" style="animation-duration:${duration}ms"></span>` : ''}
    `;

    let closed = false;
    let timer = null;
    let remaining = duration;
    let startedAt = 0;

    function close(reason) {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      el.classList.add('toast--leaving');
      el.addEventListener('animationend', () => el.remove(), { once: true });
      setTimeout(() => el.remove(), 400); // fallback when animations are disabled
      if (onClose) onClose(reason);
    }

    function start() {
      if (!duration) return;
      startedAt = Date.now();
      timer = setTimeout(() => close('timeout'), remaining);
    }

    function pause() {
      if (!duration || closed) return;
      clearTimeout(timer);
      remaining -= Date.now() - startedAt;
      el.classList.add('toast--paused');
    }

    function resume() {
      if (!duration || closed) return;
      el.classList.remove('toast--paused');
      start();
    }

    el.querySelector('.toast__close').addEventListener('click', () => close('dismiss'));
    const actionBtn = el.querySelector('.toast__action');
    if (actionBtn) {
      actionBtn.addEventListener('click', () => {
        if (onAction) onAction();
        close('action');
      });
    }
    // Pause the countdown while the user is hovering or focused on the toast.
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);

    container.appendChild(el);
    start();
    return { dismiss: () => close('dismiss') };
  }

  // ==================== Derived data ====================

  /** Tasks the user can currently see (excludes deletes awaiting undo). */
  function getLiveTasks() {
    return state.tasks.filter(task => !state.hiddenIds.has(task.id));
  }

  function matchesQuery(task, query) {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return task.title.toLowerCase().includes(needle) ||
      task.description.toLowerCase().includes(needle);
  }

  /** Apply search first, then status filter, then sort. */
  function getVisibleTasks() {
    const filtered = getLiveTasks()
      .filter(task => matchesQuery(task, state.query))
      .filter(task => state.status === 'all' || task.status === state.status);

    const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
    const sorters = {
      newest: byNewest,
      oldest: (a, b) => -byNewest(a, b),
      priority: (a, b) => (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) || byNewest(a, b),
      title: (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
    };
    return filtered.sort(sorters[state.sort] || byNewest);
  }

  function isVisible(task) {
    return getVisibleTasks().some(t => t.id === task.id);
  }

  // ==================== Rendering ====================

  const ICONS = {
    check: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    edit: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 20h4L19 9a2.83 2.83 0 00-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke="currentColor" stroke-width="2"/></svg>',
    trash: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function defaultPriorityBadge(task) {
    return `<span class="priority-badge priority-${task.priority}">${capitalize(task.priority)}</span>`;
  }

  function renderTaskCard(task) {
    const done = task.status === 'done';
    const busy = state.busyIds.has(task.id);
    const titleId = `task-title-${escapeHtml(task.id)}`;
    const flash = state.flash && state.flash.id === task.id ? ` ${state.flash.className}` : '';
    const priorityHtml = (TaskBoard.renderPriorityBadge || defaultPriorityBadge)(task);
    const edited = task.updatedAt && task.updatedAt !== task.createdAt;
    const safeTitle = escapeHtml(task.title);

    return `
      <article class="task-card priority-${task.priority}${done ? ' is-done' : ''}${busy ? ' is-busy' : ''}${flash}"
               data-id="${escapeHtml(task.id)}" tabindex="0" aria-labelledby="${titleId}" aria-busy="${busy}">
        <button type="button" class="status-toggle" data-action="toggle" role="checkbox"
                aria-checked="${done}" aria-label="Mark “${safeTitle}” as done" ${busy ? 'disabled' : ''}>
          ${ICONS.check}
        </button>
        <div class="task-card__body">
          <div class="task-card__top">
            <h3 class="task-card__title" id="${titleId}">${highlight(task.title, state.query)}</h3>
            ${priorityHtml}
          </div>
          ${task.description
            ? `<p class="task-card__desc">${highlight(task.description, state.query)}</p>`
            : ''}
          <div class="task-card__meta">
            <span class="status-pill status-pill--${task.status}">${done ? 'Done' : 'To do'}</span>
            <time datetime="${escapeHtml(task.createdAt)}" title="Created ${escapeHtml(formatFull(task.createdAt))}">Created ${escapeHtml(formatRelative(task.createdAt))}</time>
            ${edited
              ? `<span class="meta-sep" aria-hidden="true">·</span><time datetime="${escapeHtml(task.updatedAt)}" title="Updated ${escapeHtml(formatFull(task.updatedAt))}">Updated ${escapeHtml(formatRelative(task.updatedAt))}</time>`
              : ''}
          </div>
        </div>
        <div class="task-card__actions">
          <button type="button" class="btn-icon" data-action="edit" aria-label="Edit “${safeTitle}”" title="Edit (E)">${ICONS.edit}</button>
          <button type="button" class="btn-icon btn-icon--danger" data-action="delete" aria-label="Delete “${safeTitle}”" title="Delete (Del)">${ICONS.trash}</button>
        </div>
        <span class="task-card__spinner" aria-hidden="true"></span>
      </article>`;
  }

  function renderEmptyState() {
    const hasAnyTasks = getLiveTasks().length > 0;
    if (!hasAnyTasks) {
      return `
        <div class="empty-state">
          <div class="empty-state__art" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="64" height="64"><rect x="12" y="8" width="40" height="48" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 24h20M22 34h20M22 44h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
          </div>
          <h3>No tasks yet</h3>
          <p>Create your first task to get the team moving.</p>
          <button type="button" class="btn btn-primary btn-sm" data-empty-action="new">Create a task</button>
        </div>`;
    }

    const reasons = [];
    if (state.query.trim()) reasons.push(`matching “${escapeHtml(state.query.trim())}”`);
    if (state.status !== 'all') reasons.push(`marked ${state.status === 'done' ? 'done' : 'to do'}`);
    return `
      <div class="empty-state">
        <div class="empty-state__art" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="64" height="64"><circle cx="28" cy="28" r="16" fill="none" stroke="currentColor" stroke-width="3"/><path d="M40 40l12 12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
        </div>
        <h3>No tasks found</h3>
        <p>There are no tasks ${reasons.join(' and ')}.</p>
        <button type="button" class="btn btn-secondary btn-sm" data-empty-action="clear">Clear filters</button>
      </div>`;
  }

  function renderErrorState() {
    return `
      <div class="empty-state empty-state--error" role="alert">
        <div class="empty-state__art" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 20v15M32 43v.01" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>
        </div>
        <h3>Couldn’t load tasks</h3>
        <p>${escapeHtml(state.error)}</p>
        <button type="button" class="btn btn-primary btn-sm" data-empty-action="retry">Try again</button>
      </div>`;
  }

  /** Remember which control had focus so a re-render doesn't lose it. */
  function captureFocus(list) {
    const active = document.activeElement;
    if (!active || !list.contains(active)) return null;
    const card = active.closest('.task-card');
    if (!card) return null;
    return { id: card.dataset.id, action: active.dataset.action || null };
  }

  function restoreFocus(list, focus) {
    if (!focus) return;
    const card = list.querySelector(`.task-card[data-id="${CSS.escape(focus.id)}"]`);
    if (!card) return;
    const target = focus.action ? card.querySelector(`[data-action="${focus.action}"]`) : card;
    (target || card).focus({ preventScroll: true });
  }

  function renderStats() {
    const live = getLiveTasks();
    const total = live.length;
    const completed = live.filter(t => t.status === 'done').length;
    const remaining = total - completed;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    $('#totalTasks').textContent = total;
    $('#completedTasks').textContent = completed;
    $('#remainingTasks').textContent = remaining;
    $('#progressPercent').textContent = `${percent}%`;
    $('#progressFill').style.width = `${percent}%`;
    $('#progressBar').setAttribute('aria-valuenow', String(percent));

    // Per-status counts shown in the filter control (respect the search query).
    const searched = live.filter(task => matchesQuery(task, state.query));
    const counts = {
      all: searched.length,
      todo: searched.filter(t => t.status === 'todo').length,
      done: searched.filter(t => t.status === 'done').length
    };
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = counts[el.dataset.count];
    });
  }

  function render() {
    const list = $('#tasksList');
    const focus = captureFocus(list);
    if (state.flash && state.flash.until && Date.now() > state.flash.until) state.flash = null;
    list.setAttribute('aria-busy', String(!state.loaded));

    if (state.error && !state.loaded) {
      list.innerHTML = renderErrorState();
      $('#resultCount').textContent = '';
      return;
    }
    if (!state.loaded) return; // skeleton from HTML stays until first load

    const visible = getVisibleTasks();
    list.innerHTML = visible.length ? visible.map(renderTaskCard).join('') : renderEmptyState();

    const liveCount = getLiveTasks().length;
    $('#resultCount').textContent = liveCount === 0
      ? ''
      : visible.length === liveCount
        ? `${liveCount} ${liveCount === 1 ? 'task' : 'tasks'}`
        : `Showing ${visible.length} of ${liveCount}`;

    renderStats();
    restoreFocus(list, focus);
    // Keep a flash effect alive briefly so the follow-up render after an
    // optimistic update doesn't cut its animation short.
    if (state.flash && !state.flash.until) state.flash.until = Date.now() + 700;
  }

  // ==================== Data operations ====================

  async function loadTasks() {
    try {
      const result = await api('/api/tasks');
      state.tasks = (Array.isArray(result.data) ? result.data : []).map(normalizeTask);
      state.loaded = true;
      state.error = null;
    } catch (error) {
      state.error = error.message;
      if (state.loaded) {
        toast(`Couldn’t refresh tasks: ${error.message}`, { type: 'error' });
      }
    }
    render();
  }

  function findTask(id) {
    return state.tasks.find(task => task.id === id) || null;
  }

  function replaceTask(updated) {
    const normalized = normalizeTask(updated);
    const index = state.tasks.findIndex(t => t.id === normalized.id);
    if (index === -1) state.tasks.push(normalized);
    else state.tasks[index] = normalized;
    return normalized;
  }

  /**
   * Update a task on the server.
   * With optimistic: true, the change is shown immediately and rolled back if
   * the request fails. Only one request per task may be in flight at a time.
   * @returns {Promise<Object|null>} the updated task, or null on failure/skip
   */
  async function updateTask(id, changes, { optimistic = false, successMessage, errorMessage } = {}) {
    const original = findTask(id);
    if (!original || state.busyIds.has(id)) return null;

    state.busyIds.add(id);
    if (optimistic) replaceTask({ ...original, ...changes });
    render();

    try {
      const result = await api(`/api/tasks/${encodeURIComponent(id)}`, { method: 'PUT', body: changes });
      const updated = replaceTask(result.data);
      if (successMessage) toast(successMessage, { type: 'success' });
      return updated;
    } catch (error) {
      replaceTask(original);
      toast(`${errorMessage || 'Couldn’t update task'}: ${error.message}`, { type: 'error' });
      if (error.status === 404) await loadTasks();
      return null;
    } finally {
      state.busyIds.delete(id);
      render();
    }
  }

  function setQuery(query) {
    state.query = query;
    render();
  }

  function setStatusFilter(status) {
    state.status = ['all', ...STATUSES].includes(status) ? status : 'all';
    const radio = document.querySelector(`input[name="statusFilter"][value="${state.status}"]`);
    if (radio) radio.checked = true;
    savePrefs();
    render();
  }

  function setSort(sort) {
    state.sort = sort;
    $('#sortSelect').value = sort;
    savePrefs();
    render();
  }

  function clearFilters() {
    const search = $('#searchInput');
    if (search) search.value = '';
    state.query = '';
    setStatusFilter('all');
  }

  function focusTask(id) {
    const card = document.querySelector(`.task-card[data-id="${CSS.escape(id)}"]`);
    if (card) {
      card.focus({ preventScroll: true });
      card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // ==================== Create task form ====================

  function setupCreateForm() {
    const form = $('#taskForm');
    const titleInput = $('#taskTitle');
    const descInput = $('#taskDescription');
    const titleError = $('#taskTitleError');
    const submitButton = $('#addTaskButton');
    let submitting = false;

    function showTitleError(message) {
      titleError.textContent = message;
      titleInput.setAttribute('aria-invalid', message ? 'true' : 'false');
      titleInput.closest('.field').classList.toggle('has-error', Boolean(message));
    }

    titleInput.addEventListener('input', () => {
      if (titleInput.value.trim()) showTitleError('');
    });

    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        form.requestSubmit();
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitting) return;

      const title = titleInput.value.trim();
      const description = descInput.value.trim();
      const priorityInput = form.querySelector('input[name="priority"]:checked');
      const priority = priorityInput ? priorityInput.value : 'medium';

      if (!title) {
        showTitleError('Please enter a task title.');
        titleInput.focus();
        return;
      }

      submitting = true;
      setButtonLoading(submitButton, true, 'Adding…');
      try {
        const result = await api('/api/tasks', { method: 'POST', body: { title, description, priority } });
        const task = replaceTask(result.data);
        form.reset();
        showTitleError('');
        state.flash = { id: task.id, className: 'is-new' };
        render();

        if (isVisible(task)) {
          toast('Task added', { type: 'success' });
        } else {
          toast('Task added, but hidden by your current filters', {
            type: 'info',
            duration: 6000,
            actionLabel: 'Show',
            onAction: () => {
              clearFilters();
              focusTask(task.id);
            }
          });
        }
        titleInput.focus();
      } catch (error) {
        if (error.status === 400) showTitleError(error.message);
        toast(`Couldn’t add task: ${error.message}`, { type: 'error' });
      } finally {
        submitting = false;
        setButtonLoading(submitButton, false);
      }
    });
  }

  // ==================== Task list interactions ====================

  function setupTaskList() {
    const list = $('#tasksList');

    // One delegated listener for every card control (survives re-renders).
    list.addEventListener('click', (e) => {
      const emptyAction = e.target.closest('[data-empty-action]');
      if (emptyAction) {
        const action = emptyAction.dataset.emptyAction;
        if (action === 'new') $('#taskTitle').focus();
        if (action === 'clear') clearFilters();
        if (action === 'retry') {
          state.error = null;
          loadTasks();
        }
        return;
      }

      const control = e.target.closest('[data-action]');
      if (!control || control.tagName === 'SELECT') return;
      const card = control.closest('.task-card');
      const task = card && findTask(card.dataset.id);
      const handler = TaskBoard.actions[control.dataset.action];
      if (task && handler) handler(task, e);
    });

    list.addEventListener('change', (e) => {
      const control = e.target.closest('select[data-action]');
      if (!control) return;
      const card = control.closest('.task-card');
      const task = card && findTask(card.dataset.id);
      const handler = TaskBoard.actions[control.dataset.action];
      if (task && handler) handler(task, e);
    });

    // Keyboard shortcuts when a task card itself has focus.
    list.addEventListener('keydown', (e) => {
      const card = e.target.closest('.task-card');
      if (!card || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (e.target.tagName === 'SELECT') return;
        const cards = Array.from(list.querySelectorAll('.task-card'));
        const next = cards[cards.indexOf(card) + (e.key === 'ArrowDown' ? 1 : -1)];
        if (next) {
          e.preventDefault();
          next.focus();
        }
        return;
      }

      if (e.target !== card) return; // let buttons/selects handle their own keys
      const task = findTask(card.dataset.id);
      if (!task) return;

      const keyMap = { ' ': 'toggle', e: 'edit', E: 'edit', Delete: 'delete', Backspace: 'delete' };
      const action = keyMap[e.key];
      if (action && TaskBoard.actions[action]) {
        e.preventDefault();
        TaskBoard.actions[action](task, e);
      }
    });

    $('#sortSelect').addEventListener('change', (e) => setSort(e.target.value));
  }

  // ==================== Global shortcuts & dialogs ====================

  function setupDialogs() {
    // Any [data-close] button closes its dialog; clicking the backdrop does too.
    document.querySelectorAll('dialog.modal').forEach((dialog) => {
      dialog.addEventListener('click', (e) => {
        if (e.target.closest('[data-close]')) {
          dialog.close('cancel');
          return;
        }
        if (e.target === dialog) {
          const rect = dialog.getBoundingClientRect();
          const inside = e.clientX >= rect.left && e.clientX <= rect.right &&
            e.clientY >= rect.top && e.clientY <= rect.bottom;
          if (!inside) dialog.close('cancel');
        }
      });
    });

    const shortcutsModal = $('#shortcutsModal');
    $('#shortcutsButton').addEventListener('click', () => shortcutsModal.showModal());
  }

  function setupGlobalShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isDialogOpen() || isTypingTarget(e.target)) return;

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        const title = $('#taskTitle');
        title.focus();
        title.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } else if (e.key === '?') {
        e.preventDefault();
        $('#shortcutsModal').showModal();
      }
    });
  }

  // ==================== Public API for feature files ====================

  Object.assign(TaskBoard, {
    api,
    toast,
    render,
    loadTasks,
    findTask,
    replaceTask,
    updateTask,
    setQuery,
    setStatusFilter,
    clearFilters,
    focusTask,
    escapeHtml,
    capitalize,
    setButtonLoading,
    isTypingTarget,
    isDialogOpen
  });

  // ==================== Init ====================

  document.addEventListener('DOMContentLoaded', () => {
    loadPrefs();
    setStatusFilter(state.status);
    $('#sortSelect').value = state.sort;

    setupCreateForm();
    setupTaskList();
    setupDialogs();
    setupGlobalShortcuts();
    loadTasks();

    // Keep relative timestamps ("5 minutes ago") fresh.
    setInterval(() => {
      const active = document.activeElement;
      const interacting = active && active.tagName === 'SELECT' && $('#tasksList').contains(active);
      if (state.loaded && !document.hidden && !isDialogOpen() && !interacting) render();
    }, 60000);
  });
})();
