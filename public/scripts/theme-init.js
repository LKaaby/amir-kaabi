(function () {
  var root = document.documentElement;
  var stored = null;
  try {
    stored = window.localStorage.getItem('theme');
  } catch (error) {
    stored = null;
  }
  var theme =
    stored === 'light' || stored === 'dark'
      ? stored
      : window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark';
  root.dataset.js = 'true';
  root.dataset.theme = theme;
})();
