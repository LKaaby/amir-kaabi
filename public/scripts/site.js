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
      if (meta) meta.setAttribute('content', isDark ? '#13181b' : '#eff0eb');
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

  function initPageTransitions() {
    var root = document.documentElement;
    var main = document.getElementById('main');
    var bar = document.querySelector('[data-route-progress]');
    var ARRIVAL_KEY = 'route-arrival';
    var ARRIVAL_MAX_AGE = 15000;
    var doneTimer = 0;

    function markArrival() {
      try {
        window.sessionStorage.setItem(ARRIVAL_KEY, String(Date.now()));
      } catch (error) {
        // Storage can be unavailable in private modes; the bar still runs on this page.
      }
    }

    function consumeArrival() {
      try {
        var raw = window.sessionStorage.getItem(ARRIVAL_KEY);
        window.sessionStorage.removeItem(ARRIVAL_KEY);
        var at = Number(raw);
        return at > 0 && Date.now() - at < ARRIVAL_MAX_AGE;
      } catch (error) {
        return false;
      }
    }

    function clearBar() {
      if (!bar) return;
      window.clearTimeout(doneTimer);
      bar.classList.remove('is-loading', 'is-done');
    }

    function startBar() {
      if (!bar) return;
      window.clearTimeout(doneTimer);
      bar.classList.remove('is-done', 'is-loading');
      void bar.offsetWidth;
      bar.classList.add('is-loading');
      markArrival();
    }

    if (bar) {
      if (consumeArrival()) {
        bar.classList.add('is-done');
        doneTimer = window.setTimeout(function () {
          bar.classList.remove('is-done');
        }, 520);
      }
      window.addEventListener('pageshow', function (event) {
        if (event.persisted) clearBar();
      });
    }
    root.removeAttribute('data-arrival');
    window.setTimeout(function () {
      root.removeAttribute('data-enter');
    }, 700);

    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      var link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || link.hasAttribute('data-no-progress')) return;
      var linkTarget = link.getAttribute('target');
      if (linkTarget && linkTarget !== '_self') return;
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (error) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (/\.(?:pdf|xml|json|png|jpe?g|svg|webp|avif|gif|zip|txt)$/i.test(url.pathname)) return;
      startBar();
    });

    document.addEventListener('submit', function (event) {
      if (event.defaultPrevented) return;
      var form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.hasAttribute('data-no-progress')) return;
      var formTarget = form.getAttribute('target');
      if (formTarget && formTarget !== '_self') return;
      var method = (form.getAttribute('method') || 'get').toLowerCase();
      if (method !== 'get') return;
      var action = form.getAttribute('action') || window.location.href;
      var url;
      try {
        url = new URL(action, window.location.href);
      } catch (error) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      startBar();
    });

    if (main && typeof main.animate === 'function') {
      var hiddenAt = 0;
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          hiddenAt = Date.now();
          return;
        }
        var away = hiddenAt ? Date.now() - hiddenAt : 0;
        hiddenAt = 0;
        if (away < 600 || reduceMotion.matches) return;
        main.animate(
          [
            { opacity: 0.86, transform: 'translateY(3px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      });
    }
  }

  initThemeToggle();
  initSiteNav();
  initCodeCopy();
  initPageTransitions();
})();
