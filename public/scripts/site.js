(function () {
  var STORAGE_KEY = 'theme';
  var root = document.documentElement;

  function isTheme(value) {
    return value === 'light' || value === 'dark';
  }

  function initThemeToggle() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
    if (buttons.length === 0) return;

    var media = window.matchMedia('(prefers-color-scheme: light)');

    function currentTheme() {
      return root.dataset.theme === 'light' ? 'light' : 'dark';
    }

    function storedTheme() {
      try {
        var value = window.localStorage.getItem(STORAGE_KEY);
        return isTheme(value) ? value : null;
      } catch (error) {
        return null;
      }
    }

    function updateButtons() {
      var isDark = currentTheme() === 'dark';
      buttons.forEach(function (button) {
        var label = isDark ? button.dataset.labelLight : button.dataset.labelDark;
        if (!label) return;
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
      });
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isDark ? '#0b0f0d' : '#f6f8f6');
    }

    function applyTheme(theme, persist) {
      root.dataset.theme = theme;
      if (persist) {
        try {
          window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
          // Storage can be unavailable in private modes; the theme still applies for this page view.
        }
      }
      updateButtons();
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
      });
    });

    media.addEventListener('change', function (event) {
      if (storedTheme()) return;
      applyTheme(event.matches ? 'light' : 'dark', false);
    });

    window.addEventListener('storage', function (event) {
      if (event.key !== STORAGE_KEY) return;
      var next = isTheme(event.newValue) ? event.newValue : media.matches ? 'light' : 'dark';
      applyTheme(next, false);
    });

    updateButtons();
  }

  function initSiteNav() {
    var header = document.querySelector('[data-site-header]');
    if (!header) return;

    var toggle = header.querySelector('[data-nav-toggle]');
    var label = header.querySelector('[data-nav-toggle-label]');
    var panel = header.querySelector('[data-nav-panel]');
    if (!toggle || !label || !panel) return;

    var mobile = window.matchMedia('(max-width: 899.98px)');

    function isOpen() {
      return header.classList.contains('is-open');
    }

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      var text = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
      if (text) label.textContent = text;
    }

    setOpen(false);

    toggle.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!isOpen() || !(event.target instanceof Node)) return;
      if (!header.contains(event.target)) setOpen(false);
    });

    mobile.addEventListener('change', function (event) {
      if (!event.matches) setOpen(false);
    });

    panel.addEventListener('click', function (event) {
      var target = event.target;
      if (target instanceof Element && target.closest('a') && mobile.matches) setOpen(false);
    });
  }

  initThemeToggle();
  initSiteNav();
})();
