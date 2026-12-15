/**
 * FEATURE: Task Search
 * Team Member: 1
 *
 * Filters the task list in real time as the user types.
 *
 * - Case-insensitive match on title or description
 * - Debounced so the list does not re-render on every keystroke
 * - Matches are highlighted in the cards (rendering lives in app.js)
 * - Works together with the status filter: search is applied first, then status
 * - Shortcuts: "/" focuses the search box, Esc clears it
 *
 * Search runs on the tasks already loaded in the browser, so results are
 * instant and cannot arrive out of order. The equivalent server endpoint
 * (GET /api/tasks/search/:query) remains available for other clients.
 */

(function () {
  'use strict';

  const SEARCH_DELAY_MS = 150;

  function debounce(fn, delay) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function setupSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    const performSearch = debounce((query) => TaskBoard.setQuery(query), SEARCH_DELAY_MS);

    input.addEventListener('input', () => performSearch(input.value));

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (input.value) {
          e.preventDefault();
          input.value = '';
          TaskBoard.setQuery('');
        } else {
          input.blur();
        }
      } else if (e.key === 'ArrowDown') {
        // Jump from the search box into the results.
        const firstCard = document.querySelector('#tasksList .task-card');
        if (firstCard) {
          e.preventDefault();
          firstCard.focus();
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (TaskBoard.isTypingTarget(e.target) || TaskBoard.isDialogOpen()) return;
      e.preventDefault();
      input.focus();
      input.select();
    });
  }

  document.addEventListener('DOMContentLoaded', setupSearch);
})();
