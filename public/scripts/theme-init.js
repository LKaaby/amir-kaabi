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
  var arrivalAt = 0;
  try {
    arrivalAt = Number(window.sessionStorage.getItem('route-arrival')) || 0;
  } catch (error) {
    arrivalAt = 0;
  }
  if (arrivalAt > 0 && Date.now() - arrivalAt < 15000) {
    root.dataset.arrival = 'true';
  } else {
    root.dataset.enter = 'true';
  }
  root.dataset.js = 'true';
  root.dataset.theme = theme;
})();
