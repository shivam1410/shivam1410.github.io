/* ─────────────────────────────────────────────────────────────
   Print resume builder.

   The on-screen page is deliberately stylised — literal `**bold**`,
   `# headings`, JSON braces, yaml keys. That reads well as a terminal
   but terribly on paper, and CSS cannot strip literal text. So instead
   of maintaining a second copy of the résumé by hand, this builds a
   clean print-only DOM from resume.json, which stays the single source
   of truth. Hidden on screen; print.css reveals it and hides the rest.
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* "2024-05" → "May 2024"; "2016" → "2016"; falsy → "Present" */
  function fmtDate(s) {
    if (!s) return 'Present';
    var parts = String(s).split('-');
    if (parts.length === 1) return parts[0];
    var m = parseInt(parts[1], 10);
    return (MONTHS[m - 1] || '') + ' ' + parts[0];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Wraps quantities (200,000 · 70% · 12.7 million · 151 · 5+) in an accent
     span so numbers pop the way they do in a well-set résumé.

     Two things it must NOT touch: digits inside a word (EC2, shivam1410,
     SQS2) and bare single digits that are labels rather than quantities
     (the "3" in "SDE 3"). No lookbehind — that would be a parse-time
     SyntaxError on older Safari and take the whole script down. */
  var NUM_RE = /\d[\d.,]*\d(?:\s?(?:%|\+|million|crore|k\b))?|\d\s?(?:%|\+|million|crore|k\b)/gi;

  function withNumbers(text) {
    var frag = document.createDocumentFragment();
    var last = 0, m;
    NUM_RE.lastIndex = 0;
    while ((m = NUM_RE.exec(text)) !== null) {
      var prev = m.index > 0 ? text.charAt(m.index - 1) : '';
      var glued = /[A-Za-z0-9]/.test(prev);          // EC2, shivam1410
      var token = m[0].replace(/[.,]+$/, '');        // don't swallow sentence periods
      if (glued || !token) {
        if (m[0].length === 0) NUM_RE.lastIndex++;
        continue;
      }
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      frag.appendChild(el('b', 'p-num', token));
      last = m.index + token.length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  function section(parent, title) {
    parent.appendChild(el('h2', null, title));
  }

  function build(r) {
    var root = el('div', 'print-resume');
    root.setAttribute('aria-hidden', 'true');

    /* ── header ─────────────────────────────────────────── */
    var head = el('div', 'p-head');
    head.appendChild(el('h1', null, r.basics.name));
    head.appendChild(el('p', 'p-tagline', r.basics.label));

    var contacts = el('p', 'p-contacts');
    var bits = [r.basics.email];
    (r.basics.profiles || []).forEach(function (p) {
      bits.push(p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''));
    });
    bits.push(r.basics.url.replace(/^https?:\/\//, '').replace(/\/$/, ''));
    contacts.textContent = bits.join('  ·  ');
    head.appendChild(contacts);
    root.appendChild(head);

    var grid = el('div', 'p-grid');
    var main = el('div', 'p-main');
    var side = el('div', 'p-side');

    /* ── summary ────────────────────────────────────────── */
    section(main, 'Summary');
    var sum = el('p');
    sum.appendChild(withNumbers(r.basics.summary));
    main.appendChild(sum);

    /* ── experience ─────────────────────────────────────── */
    section(main, 'Experience');
    (r.work || []).forEach(function (job) {
      var wrap = el('div', 'p-job');
      var top = el('div', 'p-job-top');
      top.appendChild(el('span', 'p-job-title', job.position));
      top.appendChild(el('span', 'p-job-dates',
        fmtDate(job.startDate) + ' — ' + fmtDate(job.endDate)));
      wrap.appendChild(top);
      wrap.appendChild(el('div', 'p-job-sub',
        job.name + (job.location ? ' · ' + job.location : '')));
      var ul = el('ul');
      (job.highlights || []).forEach(function (h) {
        var li = el('li');
        li.appendChild(withNumbers(h));
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      main.appendChild(wrap);
    });

    /* ── projects ───────────────────────────────────────── */
    /* Three fits the page. `books` is already credited in the sidebar, so
       cutting it here removes an overflow and a duplication at once. */
    var projects = (r.projects || []).filter(function (p) { return p.description; }).slice(0, 3);
    if (projects.length) {
      section(main, 'Selected Projects');
      projects.forEach(function (p) {
        var wrap = el('div', 'p-project');
        var h = el('div', 'p-project-head');
        h.appendChild(document.createTextNode(p.name + ' '));
        if (p.keywords && p.keywords.length) {
          h.appendChild(el('span', 'p-project-stack', p.keywords.slice(0, 6).join(' · ')));
        }
        wrap.appendChild(h);
        /* First sentence only — the full story lives on the site. Split
           without lookbehind for older-Safari safety. */
        var dot = p.description.indexOf('. ');
        var one = dot === -1 ? p.description : p.description.slice(0, dot + 1);
        var para = el('p');
        para.appendChild(withNumbers(one));
        wrap.appendChild(para);
        main.appendChild(wrap);
      });
    }

    /* ── sidebar: skills ────────────────────────────────── */
    section(side, 'Skills');
    (r.skills || []).forEach(function (s) {
      var g = el('div', 'p-skill-group');
      g.appendChild(el('b', null, s.name));
      g.appendChild(el('span', null, (s.keywords || []).join(', ')));
      side.appendChild(g);
    });

    /* ── sidebar: education ─────────────────────────────── */
    if ((r.education || []).length) {
      section(side, 'Education');
      r.education.forEach(function (e) {
        side.appendChild(el('p', 'p-edu-degree',
          e.studyType + (e.area ? ', ' + e.area : '')));
        var meta = [e.institution];
        if (e.startDate || e.endDate) meta.push(e.startDate + ' – ' + e.endDate);
        if (e.score) meta.push(e.score);
        side.appendChild(el('p', 'p-edu-school', meta.join(' · ')));
      });
    }

    /* ── sidebar: writing + awards ──────────────────────── */
    var pubs = r.publications || [];
    var awards = r.awards || [];
    if (pubs.length || awards.length) {
      section(side, 'Also');
      var ul = el('ul');
      if (pubs.length) {
        var li = el('li');
        li.appendChild(withNumbers(pubs.length + ' published articles on Medium and FAUN — Docker, Linux, Ansible, OAuth 2.0.'));
        ul.appendChild(li);
      }
      awards.forEach(function (a) {
        var li = el('li');
        li.appendChild(withNumbers(a.title));
        ul.appendChild(li);
      });
      var gh = el('li');
      gh.appendChild(withNumbers('Open source at github.com/shivam1410 — most-starred repo at 151 stars.'));
      ul.appendChild(gh);
      side.appendChild(ul);
    }

    grid.appendChild(main);
    grid.appendChild(side);
    root.appendChild(grid);
    return root;
  }

  var ready = null;

  function ensureBuilt() {
    if (ready) return ready;
    ready = fetch('/resume.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('resume.json ' + res.status);
        return res.json();
      })
      .then(function (r) {
        var existing = document.querySelector('.print-resume');
        if (existing) existing.remove();
        document.body.insertBefore(build(r), document.body.firstChild);
      })
      .catch(function (err) {
        /* Printing still works — it just falls back to the styled page.
           Surface the reason rather than failing silently. */
        console.error('print resume unavailable:', err.message);
        ready = null;
        throw err;
      });
    return ready;
  }

  /* Build eagerly so ⌘P (which we cannot intercept) has it ready. */
  ensureBuilt().catch(function () { /* already logged */ });

  /* The in-page button waits for the build, so a fast click still prints
     the clean version rather than the terminal one. */
  window.printResume = function () {
    ensureBuilt().then(function () { window.print(); })
                 .catch(function () { window.print(); });
  };
})();
