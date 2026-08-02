/* ─────────────────────────────────────────────────────────────
   shivam1410.github.io — shared behaviour
   Loaded by every page. Every block is defensive: a page that
   lacks an element simply skips that feature.
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var THEMES = ['matrix', 'dark', 'light'];
  var THEME_META = { matrix: '#000401', dark: '#0a0e12', light: '#f3f4f6' };
  var THEME_LABEL = { matrix: '◉ matrix', dark: '🌙 dark', light: '☀️ light' };

  var CONTACT = {
    email: 'gargshivam482@gmail.com',
    github: 'https://github.com/shivam1410',
    linkedin: 'https://www.linkedin.com/in/shivam1410/',
    medium: 'https://medium.com/@shivam1410',
    instagram: 'https://www.instagram.com/shhi_va_m'
  };

  /* ── toast ─────────────────────────────────────────────── */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* ── theme ─────────────────────────────────────────────── */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'matrix';
  }

  function applyTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode: theme is session-only */ }
    var meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', THEME_META[next] || THEME_META.matrix);
    var btn = document.getElementById('theme-btn');
    if (btn) {
      btn.textContent = THEME_LABEL[next];
      btn.setAttribute('aria-label', 'Theme: ' + next + '. Click to cycle.');
    }
    next === 'matrix' ? rainStart() : rainStop();
  }

  function cycleTheme() {
    var idx = THEMES.indexOf(currentTheme());
    applyTheme(THEMES[(idx + 1) % THEMES.length]);
  }

  var themeBtn = document.getElementById('theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', cycleTheme);

  /* ── matrix digital rain ───────────────────────────────── */
  var canvas = document.getElementById('rain');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var rainRAF = null;
  var cols = [];
  var FONT = 15;
  var GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789';

  function rainResize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = new Array(Math.ceil(canvas.width / FONT)).fill(0).map(function () {
      return Math.floor(Math.random() * (canvas.height / FONT));
    });
  }

  function rainDraw() {
    if (!ctx) return;
    ctx.fillStyle = 'rgba(0,4,1,0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#39ff14';
    ctx.font = FONT + 'px monospace';
    for (var i = 0; i < cols.length; i++) {
      ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], i * FONT, cols[i] * FONT);
      if (cols[i] * FONT > canvas.height && Math.random() > 0.975) cols[i] = 0;
      cols[i]++;
    }
    rainRAF = requestAnimationFrame(rainDraw);
  }

  function rainStart() {
    if (!ctx || reduce) return;
    rainResize();
    if (rainRAF) cancelAnimationFrame(rainRAF);
    rainDraw();
  }

  function rainStop() {
    if (rainRAF) cancelAnimationFrame(rainRAF);
    rainRAF = null;
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  window.addEventListener('resize', function () { if (rainRAF) rainResize(); });

  applyTheme(currentTheme());

  /* ── copy buttons ──────────────────────────────────────── */
  function flash(btn, original) {
    btn.textContent = '✓ copied';
    btn.classList.add('copied');
    setTimeout(function () { btn.textContent = original; btn.classList.remove('copied'); }, 1400);
  }

  document.querySelectorAll('.copy-btn[data-copy]').forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-copy'));
      if (!target || !navigator.clipboard) return;
      navigator.clipboard.writeText(target.innerText)
        .then(function () { flash(btn, original); })
        .catch(function () { showToast('clipboard blocked by the browser'); });
    });
  });

  document.querySelectorAll('.copy-btn[data-link]').forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      var url = location.origin + location.pathname + '#' + btn.getAttribute('data-link');
      navigator.clipboard.writeText(url)
        .then(function () { flash(btn, original); })
        .catch(function () { showToast('clipboard blocked by the browser'); });
    });
  });

  /* ── clock ─────────────────────────────────────────────── */
  var clock = document.getElementById('sb-clock');
  if (clock) {
    var tick = function () {
      clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ── cursor-tracked glow ───────────────────────────────── */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.term').forEach(function (term) {
      term.addEventListener('pointermove', function (e) {
        var r = term.getBoundingClientRect();
        term.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
        term.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
      });
    });
  }

  /* ── scroll progress + back to top ─────────────────────── */
  /* Print button. Bound here rather than via an inline onclick so the
     Content-Security-Policy can forbid inline handlers outright. */
  var printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', function () {
    if (window.printResume) window.printResume();
    else window.print();
  });

  var progress = document.getElementById('progress');
  var topBtn = document.getElementById('top-btn');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (progress) progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (topBtn) topBtn.classList.toggle('show', h.scrollTop > 400);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ── scroll reveal + active tab ────────────────────────── */
  var sections = document.querySelectorAll('section');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    sections.forEach(function (s) { io.observe(s); });
  } else {
    sections.forEach(function (s) { s.classList.add('in'); });
  }

  var tabs = document.querySelectorAll('nav.tabbar a');
  if (tabs.length && 'IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = document.querySelector('nav.tabbar a[href="#' + e.target.id + '"]');
        if (!link) return;
        link.classList.toggle('active', e.isIntersecting);
        if (e.isIntersecting) {
          link.setAttribute('aria-current', 'page');
          var sb = document.getElementById('sb-section');
          if (sb) sb.textContent = link.textContent;
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (s) { navIo.observe(s); });
  }

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function typingInField() {
    var a = document.activeElement;
    return !!(a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable));
  }

  /* j / k section hopping */
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key !== 'j' && e.key !== 'k') return;
    if (typingInField() || !tabs.length) return;
    var links = Array.prototype.slice.call(tabs);
    var idx = links.findIndex(function (a) { return a.classList.contains('active'); });
    if (idx === -1) idx = 0;
    var next = e.key === 'j' ? Math.min(idx + 1, links.length - 1) : Math.max(idx - 1, 0);
    scrollToId(links[next].getAttribute('href').slice(1));
  });

  /* ── ⌘K: command palette + full-text search ────────────── */
  var overlay = document.getElementById('cmdk-overlay');
  var input = document.getElementById('cmdk-input');
  var list = document.getElementById('cmdk-list');
  var lastFocused = null;

  var commands = [
    { label: 'Go to summary', kind: 'nav', run: function () { goto('/#summary'); } },
    { label: 'Go to experience', kind: 'nav', run: function () { goto('/#experience'); } },
    { label: 'Go to projects', kind: 'nav', run: function () { goto('/#projects'); } },
    { label: 'Go to writing', kind: 'nav', run: function () { goto('/#writing'); } },
    { label: 'Go to skills', kind: 'nav', run: function () { goto('/#skills'); } },
    { label: 'Go to education', kind: 'nav', run: function () { goto('/#education'); } },
    { label: 'Read: Activity Hub', kind: 'nav', hint: 'article', run: function () { goto('/projects/activity-hub.html'); } },
    { label: 'Read: gi-hub', kind: 'nav', hint: 'article', run: function () { goto('/projects/gi-hub.html'); } },
    { label: 'Read: Local Expenses', kind: 'nav', hint: 'article', run: function () { goto('/projects/local-expenses.html'); } },
    { label: 'Read: Sketch Seed', kind: 'nav', hint: 'article', run: function () { goto('/projects/sketch-seed.html'); } },
    { label: 'Read: AI Feed', kind: 'nav', hint: 'article', run: function () { goto('/projects/ai-feed.html'); } },
    { label: 'Cycle theme', kind: 'action', hint: 'matrix / dark / light', run: cycleTheme },
    { label: 'Copy email address', kind: 'action', hint: CONTACT.email, run: function () {
        if (!navigator.clipboard) return showToast('clipboard unavailable');
        navigator.clipboard.writeText(CONTACT.email)
          .then(function () { showToast('email copied'); })
          .catch(function () { showToast('clipboard blocked by the browser'); });
      } },
    { label: 'Open GitHub', kind: 'link', hint: '↗', run: function () { open(CONTACT.github); } },
    { label: 'Open LinkedIn', kind: 'link', hint: '↗', run: function () { open(CONTACT.linkedin); } },
    { label: 'Open Medium', kind: 'link', hint: '↗', run: function () { open(CONTACT.medium); } },
    { label: 'Open Instagram', kind: 'link', hint: '↗', run: function () { open(CONTACT.instagram); } },
    { label: 'Open resume.json', kind: 'link', hint: 'machine-readable', run: function () { open('/resume.json'); } },
    { label: 'Print / save as PDF', kind: 'action', hint: '⌘P', run: function () { window.print(); } },
    { label: 'Keyboard shortcuts', kind: 'action', hint: '?', run: function () { helpOpen(); } }
  ];

  function open(url) { window.open(url, '_blank', 'noopener'); }

  function goto(href) {
    var hash = href.indexOf('#');
    var path = hash === -1 ? href : href.slice(0, hash);
    var onSamePage = path === '/' ? (location.pathname === '/' || location.pathname === '/index.html') : location.pathname === path;
    if (hash !== -1 && onSamePage) { scrollToId(href.slice(hash + 1)); return; }
    location.href = href;
  }

  var docs = (window.SITE_INDEX || []);

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Highlight the query inside a snippet. Both arguments are escaped first,
     so the only markup we ever inject is our own <mark>. */
  function snippetFor(text, q) {
    var i = text.toLowerCase().indexOf(q);
    if (i === -1) return escapeHtml(text.slice(0, 90)) + '…';
    var start = Math.max(0, i - 32);
    var head = (start > 0 ? '…' : '') + escapeHtml(text.slice(start, i));
    var hit = '<mark>' + escapeHtml(text.substr(i, q.length)) + '</mark>';
    var tail = escapeHtml(text.substr(i + q.length, 60)) + '…';
    return head + hit + tail;
  }

  function results() {
    var q = input.value.trim().toLowerCase();
    if (!q) return commands.slice(0, 8).map(function (c) { return { type: 'cmd', cmd: c }; });

    var out = commands
      .filter(function (c) { return c.label.toLowerCase().indexOf(q) !== -1; })
      .map(function (c) { return { type: 'cmd', cmd: c }; });

    docs.forEach(function (d) {
      var hay = (d.title + ' ' + d.tags.join(' ') + ' ' + d.text).toLowerCase();
      var i = hay.indexOf(q);
      if (i === -1) return;
      out.push({ type: 'doc', doc: d, snippet: snippetFor(d.text, q) });
    });

    return out;
  }

  function render() {
    var items = results();
    list.innerHTML = '';
    if (!items.length) {
      var empty = document.createElement('div');
      empty.className = 'cmdk-empty';
      empty.textContent = 'No commands or content match that.';
      list.appendChild(empty);
      return;
    }
    var lastType = null;
    items.forEach(function (item, i) {
      if (item.type !== lastType) {
        var g = document.createElement('div');
        g.className = 'cmdk-group';
        g.textContent = item.type === 'cmd' ? 'commands' : 'content';
        list.appendChild(g);
        lastType = item.type;
      }
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      if (i === 0) li.classList.add('active');

      var label = document.createElement('span');
      label.className = 'cmdk-label';

      if (item.type === 'cmd') {
        label.textContent = item.cmd.label;
        li.appendChild(label);
        if (item.cmd.hint) {
          var h = document.createElement('span');
          h.className = 'cmdk-hint';
          h.textContent = item.cmd.hint;
          li.appendChild(h);
        }
      } else {
        var strong = document.createElement('strong');
        strong.textContent = item.doc.title;
        label.appendChild(strong);
        var sub = document.createElement('span');
        sub.className = 'cmdk-sub';
        sub.innerHTML = item.snippet; // escaped in snippetFor()
        label.appendChild(sub);
        li.appendChild(label);
        var loc = document.createElement('span');
        loc.className = 'cmdk-hint';
        loc.textContent = item.doc.where;
        li.appendChild(loc);
      }

      li.addEventListener('click', function () { run(item); });
      list.appendChild(li);
    });
  }

  function run(item) {
    close();
    if (item.type === 'cmd') item.cmd.run();
    else goto(item.doc.url);
  }

  function openPalette() {
    if (!overlay) return;
    lastFocused = document.activeElement;
    overlay.hidden = false;
    input.value = '';
    render();
    input.focus();
  }

  function close() {
    if (!overlay) return;
    overlay.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (overlay && input && list) {
    input.addEventListener('input', render);

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      var items = list.querySelectorAll('li');
      if (!items.length) return;
      var idx = -1;
      items.forEach(function (li, i) { if (li.classList.contains('active')) idx = i; });

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (items[idx]) items[idx].classList.remove('active');
        var next = e.key === 'ArrowDown'
          ? items[Math.min(idx + 1, items.length - 1)]
          : items[Math.max(idx - 1, 0)];
        next.classList.add('active');
        next.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var all = results();
        var pick = all[idx === -1 ? 0 : idx];
        if (pick) run(pick);
      }
    });

    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        overlay.hidden ? openPalette() : close();
        return;
      }
      /* bare "/" focuses search, the way most docs sites do it */
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !typingInField()) {
        e.preventDefault();
        openPalette();
      }
    });

    var cmdkBtn = document.getElementById('sb-cmdk-btn');
    if (cmdkBtn) cmdkBtn.addEventListener('click', openPalette);
  }

  /* ── help overlay ──────────────────────────────────────── */
  var helpOverlay = document.getElementById('help-overlay');
  var helpLastFocused = null;

  function helpOpen() {
    if (!helpOverlay) return;
    helpLastFocused = document.activeElement;
    helpOverlay.hidden = false;
  }

  function helpClose() {
    if (!helpOverlay) return;
    helpOverlay.hidden = true;
    if (helpLastFocused && helpLastFocused.focus) helpLastFocused.focus();
  }

  if (helpOverlay) {
    helpOverlay.addEventListener('click', function (e) { if (e.target === helpOverlay) helpClose(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !helpOverlay.hidden) { helpClose(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey || e.key !== '?') return;
      if (typingInField()) return;
      e.preventDefault();
      helpOverlay.hidden ? helpOpen() : helpClose();
    });
    var helpBtn = document.getElementById('sb-help-btn');
    if (helpBtn) helpBtn.addEventListener('click', helpOpen);
  }

  /* ── traffic-light dots ────────────────────────────────── */
  var dotClose = document.getElementById('dot-close');
  var dotMin = document.getElementById('dot-minimize');
  var dotFull = document.getElementById('dot-fullscreen');

  var closeLines = [
    'permission denied: you are not root',
    'segmentation fault (core dumped) — just kidding, stay a while',
    'rm -rf ./resume — aborted, 1 reviewer still reading',
    'connection to shivam@localhost closed. reopen? [Y/n]',
    'this button is decorative. the ⌘K one is not.',
    'wait — did you try the Konami code yet?'
  ];
  var lastLine = -1;

  if (dotClose) dotClose.addEventListener('click', function () {
    var i = Math.floor(Math.random() * closeLines.length);
    if (i === lastLine) i = (i + 1) % closeLines.length;
    lastLine = i;
    showToast(closeLines[i]);
  });

  if (dotMin) dotMin.addEventListener('click', function () {
    var min = document.body.classList.toggle('minimized');
    dotMin.setAttribute('aria-pressed', String(min));
    showToast(min ? 'minimized — click the yellow dot to restore' : 'restored');
    if (min && !reduce) window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (dotFull) dotFull.addEventListener('click', function () {
    var el = document.documentElement;
    if (!document.fullscreenElement) {
      var req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!req) return showToast('fullscreen not supported here');
      Promise.resolve(req.call(el))
        .then(function () { dotFull.setAttribute('aria-pressed', 'true'); })
        .catch(function () { showToast("couldn't enter fullscreen"); });
    } else {
      var exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) Promise.resolve(exit.call(document))
        .then(function () { dotFull.setAttribute('aria-pressed', 'false'); })
        .catch(function () { showToast("couldn't exit fullscreen"); });
    }
  });

  document.addEventListener('fullscreenchange', function () {
    if (dotFull) dotFull.setAttribute('aria-pressed', document.fullscreenElement ? 'true' : 'false');
  });

  /* ── konami → force matrix + louder rain ───────────────── */
  var KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  var kpos = 0;
  document.addEventListener('keydown', function (e) {
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
    if (key === KONAMI[kpos]) {
      kpos++;
      if (kpos === KONAMI.length) {
        kpos = 0;
        applyTheme('matrix');
        document.documentElement.style.setProperty('--rain-opacity', '0.45');
        showToast(reduce ? 'matrix mode locked in (motion reduced)' : 'wake up, Neo…');
      }
    } else {
      kpos = key === KONAMI[0] ? 1 : 0;
    }
  });

  /* ── header boot sequence ──────────────────────────────── */
  var bootEl = document.getElementById('boot');
  if (bootEl) {
    var lines = JSON.parse(bootEl.getAttribute('data-lines') || '[]');

    if (reduce) {
      bootEl.innerHTML = lines.map(function (l) {
        return l.t === 'blank' ? '\n' : '<span class="' + l.t + '">' + escapeHtml(l.text) + '</span>\n';
      }).join('') + '<span class="cursor"></span>';
    } else {
      var li = 0, ci = 0, built = [];
      (function tick() {
        if (li >= lines.length) {
          bootEl.innerHTML = built.join('') + '<span class="cursor"></span>';
          return;
        }
        var line = lines[li];
        if (line.t === 'blank') { built.push('\n'); li++; return setTimeout(tick, 120); }
        ci++;
        bootEl.innerHTML = built.join('')
          + '<span class="' + line.t + '">' + escapeHtml(line.text.slice(0, ci)) + '</span>'
          + '<span class="cursor"></span>';
        if (ci === line.text.length) {
          built.push('<span class="' + line.t + '">' + escapeHtml(line.text) + '</span>\n');
          ci = 0; li++;
          setTimeout(tick, 240);
        } else {
          setTimeout(tick, 13);
        }
      })();
    }
  }
})();
