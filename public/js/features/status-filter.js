/**
 * FEATURE: Status Filter (All / To do / Done)
 * Team Member: 2
 *
 * A segmented control that limits the list to one status.
 *
 * - Options: all, todo, done, each showing a live count
 * - Works with search: counts and results reflect the current query
 * - The chosen filter is remembered between visits (handled in app.js)
 * - Native radio buttons, so arrow keys and screen readers work out of the box
 */

(function () {
  'use strict';

  function setupStatusFilter() {
    const group = document.getElementById('statusFilter');
    if (!group) return;

    group.addEventListener('change', (e) => {
      if (e.target.name === 'statusFilter') {
        TaskBoard.setStatusFilter(e.target.value);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', setupStatusFilter);
})();
