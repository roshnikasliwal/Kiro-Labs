(function () {
  'use strict';
  var L = window.KiroLib;
  var THEME_KEY = 'kiro-labs.theme';
  function $(s) { return document.querySelector(s); }
  function esc(s) { return L.escapeHtml(s); }
  function get(u, type) {
    return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r[type](); });
  }
  function initTheme() {
    try { var t = JSON.parse(localStorage.getItem(THEME_KEY)); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) { /* ignore */ }
    var b = $('#theme-toggle');
    if (b) b.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
      var n = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', n);
      try { localStorage.setItem(THEME_KEY, JSON.stringify(n)); } catch (e) { /* ignore */ }
    });
  }
  function list(posts, body) {
    document.title = 'Posts | Kiro Labs';
    body.innerHTML = '<h1>Posts</h1>' + L.groupPosts(posts).map(function (m) {
      return '<h2>' + esc(m.month) + '</h2>' + m.weeks.map(function (w) {
        return '<h3>Week of ' + esc(w.week) + '</h3><ul>' + w.posts.map(function (p) {
          return '<li><a href="posts.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.title) + '</a> <span class="muted">' + esc(p.date) + '</span></li>';
        }).join('') + '</ul>';
      }).join('');
    }).join('');
  }
  function view(posts, id, body) {
    var post = posts.filter(function (p) { return p.id === id; })[0];
    if (!post) { body.innerHTML = '<p>Post not found. <a href="posts.html">All posts</a></p>'; return; }
    document.title = post.title + ' | Kiro Labs';
    get('data/posts/' + encodeURIComponent(id) + '.md', 'text').then(function (md) {
      body.innerHTML = '<p class="muted">' + esc(post.date) + ' | <a href="posts.html">All posts</a></p>' + L.renderMarkdown(md, {});
    }).catch(function () { body.innerHTML = '<p>Could not load this post. <a href="posts.html">All posts</a></p>'; });
  }
  initTheme();
  var body = $('#posts-body');
  get('data/posts.json', 'json').then(function (d) {
    var id = new URLSearchParams(location.search).get('id');
    if (id) view(d.posts, id, body); else list(d.posts, body);
  }).catch(function () { body.innerHTML = '<p>Could not load posts.</p>'; });
})();
