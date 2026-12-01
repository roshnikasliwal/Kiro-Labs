(function () {
  'use strict';
  var L = window.KiroLib;
  var TRACK_KEY = 'kiro-labs.track', PROGRESS_KEY = 'kiro-labs.progress', THEME_KEY = 'kiro-labs.theme';
  var data = null;

  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  function getProgress() { return load(PROGRESS_KEY) || L.emptyProgress(); }
  function getTrack() {
    var t = load(TRACK_KEY);
    return data.tracks.some(function (x) { return x.id === t; }) ? t : data.tracks[0].id;
  }
  function $(s) { return document.querySelector(s); }
  function esc(s) { return L.escapeHtml(s); }
  function fetchJson(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); }); }

  function initTheme() {
    var t = load(THEME_KEY);
    if (t) document.documentElement.setAttribute('data-theme', t);
    var b = $('#theme-toggle');
    if (b) b.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
      var n = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', n);
      save(THEME_KEY, n);
    });
  }

  function renderTrackPicker(el, onChange) {
    var cur = getTrack();
    el.innerHTML = data.tracks.map(function (t) {
      return '<button class="track" data-id="' + esc(t.id) + '" aria-pressed="' + (t.id === cur) + '"><b>' +
        esc(t.name) + '</b><span>' + esc(t.description || '') + '</span></button>';
    }).join('');
    el.onclick = function (e) {
      var b = e.target.closest('button.track');
      if (!b) return;
      save(TRACK_KEY, b.dataset.id);
      renderTrackPicker(el, onChange);
      if (onChange) onChange();
    };
  }

  function renderHome() {
    var s = L.computeStats(data);
    $('#stats').innerHTML = [['Labs', s.labs], ['Learning paths', s.paths], ['Hands-on time', s.hours + ' h'], ['Tracks per lab', s.tracks]]
      .map(function (x) { return '<div class="stat"><b>' + x[1] + '</b><span>' + x[0] + '</span></div>'; }).join('');
    renderTrackPicker($('#tracks'));
    renderPaths();
  }

  function renderPaths() {
    var progress = getProgress(), byId = {};
    data.labs.forEach(function (l) { byId[l.id] = l; });
    $('#paths').innerHTML = data.paths.map(function (p) {
      var pp = L.pathProgress(p, progress);
      return '<div class="card"><h3>' + esc(p.title) + '</h3><p class="muted">' + esc(p.description || '') + '</p>' +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + pp.total + '" aria-valuenow="' + pp.done + '"><i style="width:' + pp.percent + '%"></i></div>' +
        '<div class="muted">' + pp.done + '/' + pp.total + ' complete</div><ol class="labs">' +
        p.labs.map(function (id) {
          var l = byId[id];
          if (!l) return '';
          return '<li' + (L.getLab(progress, id).done ? ' class="done"' : '') + '><span><a href="lab.html?id=' + encodeURIComponent(id) + '">' +
            esc(l.title) + '</a> <span class="muted">(' + l.minutes + ' min)</span></span></li>';
        }).join('') + '</ol></div>';
    }).join('');
  }

  function renderLab() {
    var id = new URLSearchParams(location.search).get('id');
    var lab = data.labs.filter(function (l) { return l.id === id; })[0];
    var body = $('#lab-body');
    if (!lab) { body.innerHTML = '<p>Lab not found. <a href="index.html">Back to home</a></p>'; return; }
    document.title = lab.title + ' | Kiro Labs';
    fetch('data/labs/' + encodeURIComponent(id) + '.md').then(function (r) {
      if (!r.ok) throw new Error('missing');
      return r.text();
    }).then(function (md) {
      function draw() {
        body.innerHTML = L.renderMarkdown(md, { track: getTrack() });
        var lp = L.getLab(getProgress(), id);
        body.querySelectorAll('input[data-check]').forEach(function (c) { c.checked = !!lp.checks[c.dataset.check]; });
        var done = $('#mark-complete');
        done.textContent = lp.done ? 'Completed (undo)' : 'Mark complete';
        done.classList.toggle('primary', !lp.done);
      }
      renderTrackPicker($('#tracks'), draw);
      body.addEventListener('change', function (e) {
        var c = e.target.closest('input[data-check]');
        if (c) save(PROGRESS_KEY, L.setCheck(getProgress(), id, c.dataset.check, c.checked));
      });
      $('#mark-complete').addEventListener('click', function () {
        save(PROGRESS_KEY, L.setLabDone(getProgress(), id, !L.getLab(getProgress(), id).done));
        draw();
      });
      draw();
    }).catch(function () { body.innerHTML = '<p>Could not load this lab.</p>'; });
  }

  initTheme();
  fetchJson('data/labs.json').then(function (d) {
    data = d;
    if (document.body.dataset.page === 'lab') renderLab(); else renderHome();
  }).catch(function () {
    var m = $('main'); if (m) m.insertAdjacentHTML('afterbegin', '<p>Could not load lab data.</p>');
  });
})();
