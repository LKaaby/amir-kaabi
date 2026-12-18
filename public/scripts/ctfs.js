(function () {
  var archive = document.querySelector('[data-ctf-archive]');
  if (!archive) return;

  var cards = Array.prototype.slice.call(archive.querySelectorAll('[data-ctf-card]'));
  var buttons = Array.prototype.slice.call(archive.querySelectorAll('[data-ctf-filter]'));
  var countEl = archive.querySelector('[data-ctf-count]');
  var emptyEl = archive.querySelector('[data-ctf-empty]');
  var grid = archive.querySelector('.ctf-grid');
  var topReset = archive.querySelector('[data-ctf-reset]');
  var resetButtons = Array.prototype.slice.call(
    archive.querySelectorAll('[data-ctf-reset], [data-ctf-reset-empty]'),
  );

  if (cards.length === 0 || buttons.length === 0) return;

  var state = { category: 'all', difficulty: 'all' };

  function apply() {
    var shown = 0;

    cards.forEach(function (card) {
      var matchesCategory =
        state.category === 'all' || card.getAttribute('data-category') === state.category;
      var matchesDifficulty =
        state.difficulty === 'all' || card.getAttribute('data-difficulty') === state.difficulty;
      var visible = matchesCategory && matchesDifficulty;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    buttons.forEach(function (button) {
      var group = button.getAttribute('data-ctf-filter');
      var active = state[group] === button.getAttribute('data-value');
      button.setAttribute('aria-pressed', String(active));
    });

    var filtersActive = state.category !== 'all' || state.difficulty !== 'all';
    if (topReset) topReset.hidden = !filtersActive;
    if (grid) grid.hidden = shown === 0;
    if (emptyEl) emptyEl.hidden = shown !== 0;

    if (countEl) {
      var template = countEl.getAttribute('data-template') || '{shown} / {total}';
      countEl.textContent = template
        .replace('{shown}', String(shown))
        .replace('{total}', String(cards.length));
    }
  }

  function reset() {
    state.category = 'all';
    state.difficulty = 'all';
    apply();
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var group = button.getAttribute('data-ctf-filter');
      if (group !== 'category' && group !== 'difficulty') return;
      state[group] = button.getAttribute('data-value') || 'all';
      apply();
    });
  });

  resetButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      reset();
      var first = archive.querySelector('[data-ctf-filter="category"][data-value="all"]');
      if (first) first.focus();
    });
  });

  apply();
})();
