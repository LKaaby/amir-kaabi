(function () {
  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-search-root]'));
  if (roots.length === 0) return;

  var pagefindPromise = null;

  async function loadPagefind() {
    if (!pagefindPromise) {
      pagefindPromise = (async function () {
        try {
          var response = await fetch('/search-index.json', { cache: 'no-store' });
          var manifest = response.ok ? await response.json() : null;
          if (!manifest || !manifest.available) throw new Error('search index unavailable');
          var pagefind = await import('/pagefind/pagefind.js');
          await pagefind.init();
          return pagefind;
        } catch (error) {
          pagefindPromise = null;
          throw error;
        }
      })();
    }
    return pagefindPromise;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function setupSearch(root) {
    var input = root.querySelector('[data-search-input]');
    var form = root.querySelector('[data-search-form]');
    var status = root.querySelector('[data-search-status]');
    var feedback = root.querySelector('[data-search-feedback]');
    var feedbackTitle = root.querySelector('[data-search-feedback-title]');
    var feedbackBody = root.querySelector('[data-search-feedback-body]');
    var results = root.querySelector('[data-search-results]');
    var more = root.querySelector('[data-search-more]');
    var viewAll = root.querySelector('[data-search-view-all]');
    if (!input || !results) return null;

    var limit = parseInt(root.getAttribute('data-search-limit') || '8', 10) || 8;
    var pagePath = root.getAttribute('data-search-page') || '/search/';
    var syncUrl = root.hasAttribute('data-search-sync');

    var labels = {
      loading: root.getAttribute('data-label-loading') || '',
      resultsCount: root.getAttribute('data-label-results') || '{count}',
      resultOne: root.getAttribute('data-label-result-one') || '',
      emptyTitle: root.getAttribute('data-label-empty-title') || '',
      emptyBody: root.getAttribute('data-label-empty-body') || '',
      error: root.getAttribute('data-label-error') || '',
      viewAll: root.getAttribute('data-label-view-all') || '',
    };

    var sequence = 0;
    var timer = 0;

    function setStatus(text) {
      if (status) status.textContent = text;
    }

    function formatCount(count) {
      return count === 1 ? labels.resultOne : labels.resultsCount.replace('{count}', String(count));
    }

    function hideFeedback() {
      if (feedback) feedback.hidden = true;
    }

    function showFeedback(title, body) {
      if (!feedback) return;
      if (feedbackTitle) feedbackTitle.textContent = title;
      if (feedbackBody) feedbackBody.textContent = body;
      feedback.hidden = false;
    }

    function clearResults() {
      clear(results);
      results.hidden = true;
      if (more) more.hidden = true;
      hideFeedback();
    }

    function renderResults(items, total, query) {
      clear(results);

      if (total === 0) {
        results.hidden = true;
        if (more) more.hidden = true;
        setStatus(formatCount(0));
        showFeedback(labels.emptyTitle, labels.emptyBody);
        return;
      }

      hideFeedback();

      items.forEach(function (item) {
        if (!item || !item.url) return;

        var entry = document.createElement('li');
        entry.className = 'search-result';

        var link = document.createElement('a');
        link.className = 'search-result-link';
        link.href = item.url;

        var title = document.createElement('span');
        title.className = 'search-result-title';
        title.textContent = (item.meta && item.meta.title) || item.url;
        link.appendChild(title);

        entry.appendChild(link);

        if (item.excerpt) {
          var excerpt = document.createElement('p');
          excerpt.className = 'search-result-excerpt';
          // Pagefind escapes entities and only adds <mark> tags to excerpts.
          excerpt.innerHTML = item.excerpt;
          entry.appendChild(excerpt);
        }

        results.appendChild(entry);
      });

      results.hidden = results.children.length === 0;
      setStatus(formatCount(total));

      if (more && viewAll) {
        if (total > limit) {
          viewAll.href = pagePath + '?q=' + encodeURIComponent(query);
          viewAll.textContent = labels.viewAll;
          more.hidden = false;
        } else {
          more.hidden = true;
        }
      }
    }

    function run(rawQuery) {
      var query = String(rawQuery || '').trim();
      var current = ++sequence;

      if (syncUrl) {
        try {
          var nextUrl = query ? pagePath + '?q=' + encodeURIComponent(query) : pagePath;
          window.history.replaceState(null, '', nextUrl);
        } catch (error) {
          // History updates are a convenience; searching still works without them.
        }
      }

      if (!query) {
        clearResults();
        setStatus('');
        return;
      }

      setStatus(labels.loading);
      hideFeedback();
      if (more) more.hidden = true;

      loadPagefind()
        .then(function (pagefind) {
          return pagefind.search(query);
        })
        .then(function (search) {
          if (current !== sequence || !search) return null;
          var total = search.results.length;
          var top = search.results.slice(0, limit);
          return Promise.all(
            top.map(function (result) {
              return result.data();
            }),
          ).then(function (items) {
            if (current !== sequence) return;
            renderResults(items, total, query);
          });
        })
        .catch(function () {
          if (current !== sequence) return;
          clearResults();
          setStatus(labels.error);
        });
    }

    function schedule() {
      window.clearTimeout(timer);
      var value = input.value;
      if (!value.trim()) {
        run(value);
        return;
      }
      timer = window.setTimeout(function () {
        run(value);
      }, 220);
    }

    function preload(reportError) {
      loadPagefind().catch(function () {
        // The modal reports the error when a search actually runs; the search
        // page reports it right away so the empty state is never silent.
        if (reportError) setStatus(labels.error);
      });
    }

    input.addEventListener('input', schedule);
    input.addEventListener(
      'focus',
      function () {
        preload(false);
      },
      { once: true },
    );
    input.addEventListener('search', schedule);

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        window.clearTimeout(timer);
        run(input.value);
      });
    }

    return {
      root: root,
      input: input,
      run: run,
      preload: preload,
    };
  }

  var instances = [];
  roots.forEach(function (root) {
    var instance = setupSearch(root);
    if (instance) instances.push(instance);
  });

  function instanceFor(root) {
    for (var i = 0; i < instances.length; i += 1) {
      if (instances[i].root === root) return instances[i];
    }
    return null;
  }

  // Dedicated search pages read ?q= on load and keep the URL in sync while typing.
  instances.forEach(function (instance) {
    if (!instance.root.hasAttribute('data-search-sync')) return;
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('q') || '';
    if (initial) {
      instance.input.value = initial;
      instance.run(initial);
    } else {
      instance.preload(true);
    }
  });

  var dialog = document.querySelector('[data-search-dialog]');
  if (!dialog) return;

  var modalRoot = dialog.querySelector('[data-search-root]');
  var modal = modalRoot ? instanceFor(modalRoot) : null;
  var lastTrigger = null;

  function openDialog(trigger) {
    if (dialog.open) return;
    lastTrigger = trigger || null;

    var header = document.querySelector('[data-site-header]');
    if (header && header.classList.contains('is-open')) {
      var navToggle = header.querySelector('[data-nav-toggle]');
      if (navToggle) navToggle.click();
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }

    if (modal) {
      modal.preload();
      modal.input.focus();
      if (modal.input.value) modal.input.select();
    }
  }

  function closeDialog() {
    if (!dialog.open) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    }
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-search-open]')).forEach(function (button) {
    button.addEventListener('click', function () {
      openDialog(button);
    });
  });

  var closeButton = dialog.querySelector('[data-search-close]');
  if (closeButton) closeButton.addEventListener('click', closeDialog);

  // Chrome treats Escape inside a non-empty search input as "clear the field"
  // instead of closing the dialog, so close the dialog explicitly on Escape.
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault();
      closeDialog();
    }
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', function () {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  document.addEventListener('keydown', function (event) {
    if (dialog.open) return;

    var target = event.target;
    var tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    var editable = tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target && target.isContentEditable);

    var slash = event.key === '/' && !editable && !event.ctrlKey && !event.metaKey && !event.altKey;
    var shortcut = (event.ctrlKey || event.metaKey) && !event.altKey && (event.key === 'k' || event.key === 'K');

    if (slash || shortcut) {
      event.preventDefault();
      openDialog(null);
    }
  });
})();
