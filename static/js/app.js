(function () {
  'use strict';

  var DATA = window.NAV_DATA || [];
  var ENGINES = window.SEARCH_ENGINES || [];
  var KEYS = { theme: 'dh-theme', favs: 'dh-favs', recent: 'dh-recent', engine: 'SearchType' };

  var ICONS = {
    car: '<path d="M5 17h14M5 17l-1.2-4.6a3 3 0 0 1 .3-2.3L6.6 6A2 2 0 0 1 8.3 5h7.4a2 2 0 0 1 1.7 1l2.5 4.1a3 3 0 0 1 .3 2.3L19 17"/><path d="M3 17h18v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="13.5" r=".8"/><circle cx="16.5" cy="13.5" r=".8"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3z"/><path d="M14.7 6.3 17 4a4.2 4.2 0 0 0 3 7.3"/>',
    building: '<path d="M4 21V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15"/><path d="M15 10h3a2 2 0 0 1 2 2v9"/><path d="M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
    sparkles: '<path d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    download: '<path d="M12 3v11"/><path d="M8 10.5 12 15l4-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    bolt: '<path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
    tool: '<path d="M9.5 4.5 12 7l-2.4 2.4L7 7z"/><path d="M12 7l7.5 7.5a2.1 2.1 0 0 1-3 3L9 10z"/><path d="M4 17l3 3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.7l5.9-.8z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 7.1 5a1.6 1.6 0 0 0 1.8 0L20 7"/>',
    arrow: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>',
    empty: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/><path d="M8.5 11h5"/>'
  };

  function svg(name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') + '</svg>';
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function store(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var favs = store(KEYS.favs, []);
  var recent = store(KEYS.recent, []);
  if (!Array.isArray(favs)) favs = [];
  if (!Array.isArray(recent)) recent = [];

  var allLinks = [];
  DATA.forEach(function (cat) {
    cat.links.forEach(function (link) {
      allLinks.push({ n: link.n, u: link.u, cat: cat.name, catId: cat.id, hue: cat.hue });
    });
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    save(KEYS.theme, theme);
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
  }
  var savedTheme = store(KEYS.theme, null);
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  document.getElementById('themeIconSun').innerHTML = svg('sun');
  document.getElementById('themeIconMoon').innerHTML = svg('moon');
  document.getElementById('searchIcon').innerHTML = svg('search');
  document.getElementById('searchBtnIcon').innerHTML = svg('arrow');
  document.getElementById('favIcon').innerHTML = svg('star');
  document.getElementById('recentIcon').innerHTML = svg('clock');
  document.getElementById('emptyIcon').innerHTML = svg('empty');
  document.getElementById('mailIcon').innerHTML = svg('mail');

  var mailLink = document.getElementById('mailLink');
  if (mailLink) {
    mailLink.href = 'mailto:' + 'mooneyzw' + String.fromCharCode(64) + 'foxmail.com';
  }

  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  var clockEl = document.getElementById('clock');
  var greetEl = document.getElementById('greet');
  var WH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function tick() {
    var now = new Date();
    var h = now.getHours();
    var hh = String(h).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    clockEl.innerHTML = '<span class="t">' + hh + ':' + mm + '</span><span class="d">' +
      (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + WH[now.getDay()] + '</span>';

    var greet;
    if (h >= 5 && h < 9) greet = '早上好，愿你今天顺利';
    else if (h < 12) greet = '上午好，开始高效的一天';
    else if (h < 14) greet = '中午好，记得稍作休息';
    else if (h < 18) greet = '下午好，继续加油';
    else if (h < 23) greet = '晚上好，欢迎回来';
    else greet = '夜深了，注意休息';
    greetEl.querySelector('.txt').textContent = greet;
  }
  tick();
  setInterval(tick, 1000);

  var hkBox = document.getElementById('hitokoto');
  var hkText = document.getElementById('hitokotoText');
  var hkFrom = document.getElementById('hitokotoFrom');

  (function loadHitokoto() {
    if (!hkBox || !window.fetch) return;
    fetch('https://v1.hitokoto.cn/')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data || !data.hitokoto) return;
        hkText.textContent = data.hitokoto;
        var src = data.from && ['网络', '原创'].indexOf(data.from) === -1 ? data.from : '';
        var from = [src, data.from_who || ''].filter(Boolean).join(' · ');
        hkFrom.textContent = from ? '—— ' + from : '';
        hkBox.classList.add('show');
      })
      .catch(function () {});
  })();

  var engineSelect = document.getElementById('engine');
  var savedEngine = localStorage.getItem(KEYS.engine) || 'baidu';
  ENGINES.forEach(function (e) {
    var opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = e.name;
    if (e.id === savedEngine) opt.selected = true;
    engineSelect.appendChild(opt);
  });
  function currentEngine() {
    var id = engineSelect.value;
    return ENGINES.filter(function (e) { return e.id === id; })[0] || ENGINES[0];
  }

  var catnav = document.getElementById('catnav');
  var grid = document.getElementById('grid');
  var HUE = {
    blue: ['#2f6bff', '47, 107, 255'],
    teal: ['#0aa8a0', '10, 168, 160'],
    amber: ['#f59e0b', '245, 158, 11'],
    violet: ['#7c5cff', '124, 92, 255'],
    pink: ['#ec4899', '236, 72, 153'],
    sky: ['#0ea5e9', '14, 165, 233'],
    emerald: ['#10b981', '16, 185, 129'],
    indigo: ['#6366f1', '99, 102, 241'],
    orange: ['#f97316', '249, 115, 22']
  };

  function hueOf(name) { return HUE[name] || HUE.blue; }

  DATA.forEach(function (cat) {
    var h = hueOf(cat.hue);
    var a = document.createElement('a');
    a.href = '#card-' + cat.id;
    a.style.setProperty('--h', h[0]);
    a.style.setProperty('--h-rgb', h[1]);
    a.innerHTML = '<span class="hue-dot"></span>' + esc(cat.name) + '<span class="n">' + cat.links.length + '</span>';
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      var qEl = document.getElementById('q');
      if (qEl.value) { qEl.value = ''; filter(''); }
      var card = document.getElementById('card-' + cat.id);
      if (!card) return;
      card.classList.remove('is-hidden', 'collapsed', 'flash');
      void card.offsetWidth;
      card.classList.add('flash');
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { card.classList.remove('flash'); }, 1600);
    });
    catnav.appendChild(a);

    var card = document.createElement('section');
    card.className = 'card';
    card.id = 'card-' + cat.id;
    card.dataset.total = cat.links.length;
    card.style.setProperty('--h', h[0]);
    card.style.setProperty('--h-rgb', h[1]);

    var items = cat.links.map(function (link, i) {
      var starOn = favs.indexOf(link.u) !== -1;
      return '<div class="link" data-url="' + esc(link.u) + '" data-name="' + esc(link.n) + '">' +
        '<a href="' + esc(link.u) + '" target="_blank" rel="noopener noreferrer" title="' + esc(link.n) + ' — ' + esc(link.u) + '">' +
        '<span class="txt" data-raw="' + esc(link.n) + '">' + esc(link.n) + '</span>' +
        '<span class="go">↗</span></a>' +
        '<button class="star' + (starOn ? ' on' : '') + '" type="button" aria-label="收藏 ' + esc(link.n) + '" aria-pressed="' + starOn + '">' +
        svg('star') + '</button></div>';
    }).join('');

    card.innerHTML =
      '<button class="card-head" type="button" aria-expanded="true">' +
        '<span class="card-icon">' + svg(cat.icon) + '</span>' +
        '<span class="card-title"><span class="t">' + esc(cat.name) + '</span>' +
        '<span class="s">' + esc(cat.desc || cat.links.length + ' 个入口') + '</span></span>' +
        '<span class="card-meta"><span class="card-count">' + cat.links.length + '</span>' +
        svg('chevron', 'card-chevron') + '</span>' +
      '</button>' +
      '<div class="card-body">' + items + '</div>';

    var head = card.querySelector('.card-head');
    head.addEventListener('click', function () {
      var collapsed = card.classList.toggle('collapsed');
      head.setAttribute('aria-expanded', String(!collapsed));
    });

    grid.appendChild(card);
  });

  if (window.matchMedia && window.matchMedia('(max-width: 720px)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.card'), function (c) {
      c.classList.add('collapsed');
      var h = c.querySelector('.card-head');
      if (h) h.setAttribute('aria-expanded', 'false');
    });
  }

  document.getElementById('totalInline').textContent = allLinks.length;

  var favChips = document.getElementById('favChips');
  var favCount = document.getElementById('favCount');
  var recentStrip = document.getElementById('recentStrip');
  var recentChips = document.getElementById('recentChips');

  function chipHTML(item) {
    return '<a class="pill" href="' + esc(item.u) + '" target="_blank" rel="noopener noreferrer" data-url="' + esc(item.u) + '">' +
      '<span class="p-name">' + esc(item.n) + '</span><span class="p-go">↗</span></a>';
  }

  function renderFavs() {
    var items = favs.map(function (u) {
      return allLinks.filter(function (l) { return l.u === u; })[0];
    }).filter(Boolean);
    favCount.textContent = items.length ? items.length + ' 个' : '';
    favChips.innerHTML = items.length
      ? items.map(chipHTML).join('')
      : '<span class="placeholder">还没有收藏 —— 悬停任意入口，点右侧 ☆ 即可置顶</span>';
  }

  function renderRecent() {
    var items = recent.map(function (u) {
      return allLinks.filter(function (l) { return l.u === u; })[0];
    }).filter(Boolean);
    if (!items.length) { recentStrip.style.display = 'none'; return; }
    recentStrip.style.display = '';
    recentChips.innerHTML = items.map(chipHTML).join('');
  }

  function pushRecent(u) {
    recent = [u].concat(recent.filter(function (x) { return x !== u; })).slice(0, 6);
    save(KEYS.recent, recent);
    renderRecent();
  }

  function toggleFav(url, btn) {
    var idx = favs.indexOf(url);
    if (idx === -1) favs.push(url); else favs.splice(idx, 1);
    save(KEYS.favs, favs);
    if (btn) {
      btn.classList.toggle('on', idx === -1);
      btn.setAttribute('aria-pressed', idx === -1 ? 'true' : 'false');
    }
    renderFavs();
  }

  renderFavs();
  renderRecent();

  document.addEventListener('click', function (ev) {
    var star = ev.target.closest('.star');
    if (star) {
      ev.preventDefault();
      ev.stopPropagation();
      var linkEl = star.closest('.link');
      toggleFav(linkEl.getAttribute('data-url'), star);
      return;
    }
    var a = ev.target.closest('a[data-url]');
    if (a) pushRecent(a.getAttribute('data-url'));
  });

  document.querySelectorAll('.link a').forEach(function (el) {
    el.addEventListener('click', function () {
      pushRecent(el.getAttribute('href'));
    });
  });

  var input = document.getElementById('q');
  var webLink = document.getElementById('webLink');
  var empty = document.getElementById('empty');
  var emptyText = document.getElementById('emptyText');
  var emptyBtn = document.getElementById('emptyBtn');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));

  function highlight(name, q) {
    var safe = esc(name);
    if (!q) return safe;
    var needle = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return safe.replace(new RegExp(needle, 'ig'), function (m) { return '<mark>' + m + '</mark>'; });
    } catch (e) { return safe; }
  }

  function visibleLinks() {
    return Array.prototype.slice.call(grid.querySelectorAll('.link:not(.is-hidden)'));
  }

  var selIndex = -1;

  function clearSel() {
    selIndex = -1;
    grid.querySelectorAll('.link.sel').forEach(function (el) { el.classList.remove('sel'); });
  }

  function filter(qRaw) {
    var q = qRaw.trim().toLowerCase();
    clearSel();
    var total = 0;

    cards.forEach(function (card) {
      var shown = 0;
      card.querySelectorAll('.link').forEach(function (linkEl) {
        var name = linkEl.getAttribute('data-name') || '';
        var url = linkEl.getAttribute('data-url') || '';
        var hit = !q || name.toLowerCase().indexOf(q) !== -1 || url.toLowerCase().indexOf(q) !== -1;
        linkEl.classList.toggle('is-hidden', !hit);
        var txt = linkEl.querySelector('.txt');
        txt.innerHTML = hit ? highlight(txt.getAttribute('data-raw') || name, q) : esc(name);
        if (hit) shown++;
      });
      total += shown;
      card.classList.toggle('is-hidden', shown === 0);
      if (q) card.classList.remove('collapsed');
      var badge = card.querySelector('.card-count');
      if (badge) badge.textContent = q ? shown : card.dataset.total;
    });

    grid.classList.toggle('is-filtering', !!q);
    empty.classList.toggle('show', total === 0);
    document.getElementById('resultCount').textContent = total;

    if (q) {
      var eng = currentEngine();
      var kq = qRaw.trim();
      webLink.classList.add('show');
      webLink.innerHTML = svg('search') + '<span class="wtxt">' + esc(eng.name) + '搜索</span>';
      webLink.setAttribute('href', eng.url + encodeURIComponent(kq));
      webLink.setAttribute('title', '在' + eng.name + '中搜索「' + kq + '」');
      webLink.setAttribute('aria-label', '在' + eng.name + '中搜索「' + kq + '」');
      emptyText.textContent = '没有匹配「' + kq + '」的入口，试试换个关键词，或直接在搜索引擎中查找。';
      emptyBtn.textContent = '在' + eng.name + '中搜索';
    } else {
      webLink.classList.remove('show');
    }
    return total;
  }

  function webSearch(q) {
    if (!q) return;
    window.open(currentEngine().url + encodeURIComponent(q), '_blank', 'noopener');
  }

  input.addEventListener('input', function () { filter(input.value); });

  input.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      var q = input.value.trim();
      if (!q) { input.focus(); return; }
      var list = visibleLinks();
      var target = selIndex >= 0 && list[selIndex] ? list[selIndex] : list[0];
      if (target) {
        var href = target.querySelector('a').getAttribute('href');
        pushRecent(href);
        window.open(href, '_blank', 'noopener');
      } else {
        webSearch(q);
      }
    } else if (ev.key === 'Escape') {
      input.value = '';
      filter('');
      input.blur();
    } else if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      moveSel(1);
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      moveSel(-1);
    }
  });

  function moveSel(delta) {
    var list = visibleLinks();
    if (!list.length) return;
    if (selIndex === -1) selIndex = delta > 0 ? 0 : list.length - 1;
    else selIndex = (selIndex + delta + list.length) % list.length;
    list.forEach(function (el, i) { el.classList.toggle('sel', i === selIndex); });
    list[selIndex].scrollIntoView({ block: 'nearest' });
    if (document.activeElement !== input) input.focus();
  }

  document.getElementById('searchForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var q = input.value.trim();
    var list = visibleLinks();
    if (q && list.length) {
      var target = selIndex >= 0 && list[selIndex] ? list[selIndex] : list[0];
      var href = target.querySelector('a').getAttribute('href');
      pushRecent(href);
      window.open(href, '_blank', 'noopener');
    } else {
      webSearch(q);
    }
  });

  emptyBtn.addEventListener('click', function () {
    if (input.value.trim()) webSearch(input.value.trim());
    else input.focus();
  });

  engineSelect.addEventListener('change', function () {
    localStorage.setItem(KEYS.engine, engineSelect.value);
    filter(input.value);
  });

  document.addEventListener('keydown', function (ev) {
    var tag = (ev.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (ev.key === '/' && !typing) {
      ev.preventDefault();
      input.focus();
      input.select();
    }
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      input.focus();
      input.select();
    }
    if (ev.key === 'Escape' && document.activeElement === input) {
      input.value = '';
      filter('');
      input.blur();
    }
  });

  filter('');
})();
