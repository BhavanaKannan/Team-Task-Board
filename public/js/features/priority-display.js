/**
 * Render a task priority badge with a safe label and matching style class.
 */
function renderPriorityBadge(priority) {
  const priorityLabels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High'
  };
  const normalizedPriority = typeof priority === 'string'
    ? priority.toLowerCase()
    : '';
  const isKnownPriority = Object.prototype.hasOwnProperty.call(
    priorityLabels,
    normalizedPriority
  );
  const label = isKnownPriority ? priorityLabels[normalizedPriority] : 'Unknown';
  const priorityClass = isKnownPriority
    ? `priority-${normalizedPriority}`
    : 'priority-unknown';

  return `<span class="task-priority ${priorityClass}">${label}</span>`;
}
