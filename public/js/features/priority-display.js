/**
 * FEATURE: Priority Display
 * Team Member: 3
 *
 * Renders the colour-coded priority badge on each task card:
 *   Low = green, Medium = orange, High = red
 *
 * The badge is also the control for changing priority: it is a <select>
 * styled as a badge, so users see and change priority in one place.
 * Colours come from the --priority-* CSS variables in styles.css.
 * Change handling lives in priority-selector.js (data-action="priority").
 */

(function () {
  'use strict';

  const LABELS = { low: 'Low', medium: 'Medium', high: 'High' };

  TaskBoard.renderPriorityBadge = function renderPriorityBadge(task) {
    const { escapeHtml } = TaskBoard;
    const busy = TaskBoard.state.busyIds.has(task.id);
    const options = TaskBoard.PRIORITIES.map(p =>
      `<option value="${p}"${p === task.priority ? ' selected' : ''}>${LABELS[p]}</option>`
    ).join('');

    return `
      <label class="priority-badge priority-${task.priority}" title="Change priority">
        <span class="visually-hidden">Priority for “${escapeHtml(task.title)}”</span>
        <span class="priority-badge__dot" aria-hidden="true"></span>
        <select class="priority-badge__select" data-action="priority"${busy ? ' disabled' : ''}>${options}</select>
        <svg class="priority-badge__chevron" aria-hidden="true" viewBox="0 0 24 24" width="12" height="12"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </label>`;
  };
})();
