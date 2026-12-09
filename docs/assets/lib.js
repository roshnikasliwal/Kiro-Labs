(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KiroLib = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function safeUrl(u) {
    return /^\s*(javascript|data|vbscript):/i.test(u) ? '#' : u;
  }

  function inline(text) {
    var codes = [];
    var s = escapeHtml(text).replace(/`([^`]+)`/g, function (_, c) {
      codes.push('<code>' + c + '</code>');
      return '\u0000' + (codes.length - 1) + '\u0000';
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
        return '<a href="' + safeUrl(u) + '">' + t + '</a>';
      });
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return codes[+i]; });
  }

  // Split markdown into segments; "::: track-<id>" ... ":::" opens a track block.
  function splitTrackBlocks(md) {
    var segs = [], cur = { track: null, lines: [] }, inFence = false;
    String(md).replace(/\r\n?/g, '\n').split('\n').forEach(function (line) {
      if (/^```/.test(line)) inFence = !inFence;
      var open = !inFence && /^:::\s*track-([\w-]+)\s*$/.exec(line);
      if (open && cur.track === null) {
        segs.push(cur);
        cur = { track: open[1], lines: [] };
      } else if (!inFence && cur.track !== null && /^:::\s*$/.test(line)) {
        segs.push(cur);
        cur = { track: null, lines: [] };
      } else {
        cur.lines.push(line);
      }
    });
    segs.push(cur);
    return segs.map(function (s) { return { track: s.track, text: s.lines.join('\n') }; });
  }

  function renderBlock(text, counter) {
    var lines = text.split('\n'), out = [], i = 0;
    while (i < lines.length) {
      var line = lines[i], m;
      if (/^\s*$/.test(line)) { i++; continue; }
      if ((m = /^```\s*([\w-]*)\s*$/.exec(line))) {
        var buf = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push('<pre><code' + (m[1] ? ' class="lang-' + escapeHtml(m[1]) + '"' : '') + '>' + escapeHtml(buf.join('\n')) + '</code></pre>');
      } else if ((m = /^(#{1,6})\s+(.*)$/.exec(line))) {
        var lvl = m[1].length;
        out.push('<h' + lvl + ' id="' + slugify(m[2]) + '">' + inline(m[2]) + '</h' + lvl + '>');
        i++;
      } else if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        var ordered = /^\s*\d+\./.test(line), items = [];
        while (i < lines.length && (m = /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(lines[i]))) {
          var t = m[1], c = /^\[([ xX])\]\s+(.*)$/.exec(t);
          if (c) {
            var idx = counter.n++;
            items.push('<li class="checkpoint"><label><input type="checkbox" data-check="' + idx + '"' +
              (c[1] !== ' ' ? ' checked' : '') + '> <span>' + inline(c[2]) + '</span></label></li>');
          } else items.push('<li>' + inline(t) + '</li>');
          i++;
        }
        var tag = ordered ? 'ol' : 'ul';
        out.push('<' + tag + '>' + items.join('') + '</' + tag + '>');
      } else if (/^>\s?/.test(line)) {
        var q = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<blockquote>' + inline(q.join(' ')) + '</blockquote>');
      } else {
        var p = [];
        while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(```|#{1,6}\s|>\s?|\s*([-*]|\d+\.)\s)/.test(lines[i])) p.push(lines[i++]);
        out.push('<p>' + inline(p.join(' ')) + '</p>');
      }
    }
    return out.join('\n');
  }

  function slugify(s) {
    return String(s).toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  }

  // Renders markdown. Blocks for other tracks are hidden; checkpoint numbering
  // counts all blocks so saved progress stays stable when the track changes.
  function renderMarkdown(md, opts) {
    var track = opts && opts.track;
    var counter = { n: 0 };
    return splitTrackBlocks(md).map(function (seg) {
      var html = renderBlock(seg.text, counter);
      if (seg.track === null) return html;
      return seg.track === track ? '<div class="track-block" data-track="' + escapeHtml(seg.track) + '">' + html + '</div>' : '';
    }).filter(Boolean).join('\n');
  }

  // Markdown with only the selected track's blocks kept (markers removed).
  function filterTracks(md, track) {
    return splitTrackBlocks(md).filter(function (s) { return s.track === null || s.track === track; })
      .map(function (s) { return s.text; }).join('\n');
  }

  function emptyProgress() { return { labs: {} }; }

  function getLab(progress, id) {
    var l = progress && progress.labs && progress.labs[id];
    return l || { done: false, checks: {} };
  }

  function setLabDone(progress, id, done) {
    var p = clone(progress), l = getLab(p, id);
    l.done = !!done;
    p.labs[id] = l;
    return p;
  }

  function setCheck(progress, id, idx, checked) {
    var p = clone(progress), l = getLab(p, id);
    if (checked) l.checks[idx] = true; else delete l.checks[idx];
    p.labs[id] = l;
    return p;
  }

  function clone(p) {
    var c = JSON.parse(JSON.stringify(p && p.labs ? p : emptyProgress()));
    return c;
  }

  function pathProgress(path, progress) {
    var total = path.labs.length;
    var done = path.labs.filter(function (id) { return getLab(progress, id).done; }).length;
    return { done: done, total: total, percent: total ? Math.round(done * 100 / total) : 0 };
  }

  function computeStats(data) {
    var labs = data.labs || [], minutes = labs.reduce(function (a, l) { return a + (l.minutes || 0); }, 0);
    return {
      labs: labs.length,
      paths: (data.paths || []).length,
      hours: Math.round(minutes / 60 * 10) / 10,
      tracks: (data.tracks || []).length
    };
  }

  // Monday (YYYY-MM-DD) of the week containing the given date, computed in UTC.
  function weekStart(date) {
    var d = new Date(date + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    return d.toISOString().slice(0, 10);
  }

  // Groups posts by month, then by week, both ascending. Posts in a week are sorted by date.
  function groupPosts(posts) {
    var months = [], byMonth = {};
    posts.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }).forEach(function (p) {
      var key = p.date.slice(0, 7), m = byMonth[key];
      if (!m) { m = byMonth[key] = { month: key, weeks: [] }; months.push(m); }
      var ws = weekStart(p.date), w = m.weeks.filter(function (x) { return x.week === ws; })[0];
      if (!w) { w = { week: ws, posts: [] }; m.weeks.push(w); }
      w.posts.push(p);
    });
    return months;
  }

  return {
    weekStart: weekStart, groupPosts: groupPosts,
    escapeHtml: escapeHtml, renderMarkdown: renderMarkdown, filterTracks: filterTracks,
    splitTrackBlocks: splitTrackBlocks, emptyProgress: emptyProgress, getLab: getLab,
    setLabDone: setLabDone, setCheck: setCheck, pathProgress: pathProgress, computeStats: computeStats
  };
});
