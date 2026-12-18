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

  function initCodeCopy() {
    var blocks = Array.prototype.slice.call(document.querySelectorAll('.prose pre'));
    if (blocks.length === 0) return;

    function legacyCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.className = 'copy-helper';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      var legacyDocument = /** @type {any} */ (document);
      try {
        ok = legacyDocument.execCommand('copy');
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(area);
      return ok;
    }

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return;
        } catch (error) {
          if (legacyCopy(text)) return;
          throw error;
        }
      }
      if (legacyCopy(text)) return;
      throw new Error('copy failed');
    }

    blocks.forEach(function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains('code-block')) return;

      var holder = pre.closest('[data-copy-labels]');
      var labels = {
        copy: (holder && holder.getAttribute('data-copy-label')) || 'Copy',
        copied: (holder && holder.getAttribute('data-copied-label')) || 'Copied',
        error: (holder && holder.getAttribute('data-copy-error-label')) || 'Copy failed',
      };

      var wrapper = document.createElement('div');
      wrapper.className = 'code-block';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'code-copy';
      button.textContent = labels.copy;
      button.setAttribute('aria-live', 'polite');
      button.setAttribute('data-code-copy', '');

      var resetTimer = 0;

      button.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = (code || pre).textContent || '';
        copyText(text)
          .then(
            function () {
              button.textContent = labels.copied;
              button.classList.add('is-copied');
            },
            function () {
              button.textContent = labels.error;
            },
          )
          .then(function () {
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(function () {
              button.textContent = labels.copy;
              button.classList.remove('is-copied');
            }, 2000);
          });
      });

      wrapper.appendChild(button);
    });
  }

  initThemeToggle();
  initSiteNav();
  initCodeCopy();
})();
