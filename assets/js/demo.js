/* Payiano product walkthrough player. No build step, no dependencies; works from GitHub Pages and from a local folder. */
(function () {
  'use strict';

  var FLOWS = window.FLOWS || [];
  var SHOTS = window.SHOTS || {};

  var UI = {
    en: {
      fullscreen: 'Full screen', next: 'Next', start: 'Start the walkthrough', restart: 'Back to the beginning',
      nextFlow: 'Next: ', overview: 'Overview', steps: 'steps',
      keys: '← → or clicker to move · F full screen · Esc exit',
      foot: 'Payiano product walkthrough · screens show demo data',
      go: 'Press <b>→</b> or the clicker to start', again: 'Press <b>→</b> to start again from the beginning', lang: 'العربية'
    },
    ar: {
      fullscreen: 'ملء الشاشة', next: 'التالي', start: 'ابدأ الجولة', restart: 'العودة إلى البداية',
      nextFlow: 'التالي: ', overview: 'نظرة عامة', steps: 'خطوات',
      keys: '← → أو جهاز التحكم للتنقل · F ملء الشاشة · Esc للخروج',
      foot: 'جولة في منتج بايانو · الشاشات تعرض بيانات تجريبية',
      go: 'اضغط <b>→</b> أو جهاز التحكم للبدء', lang: 'English'
    }
  };

  var APPS = {
    website: { en: 'payiano.com', ar: 'payiano.com', device: 'desktop' },
    portal: { en: 'Merchant dashboard', ar: 'لوحة التاجر', device: 'desktop' },
    pay: { en: 'Customer payment page', ar: 'صفحة الدفع للعميل', device: 'mobile' },
    developer: { en: 'Developer portal', ar: 'بوابة المطورين', device: 'desktop' },
    mobile: { en: 'Merchant app', ar: 'تطبيق التاجر', device: 'mobile' }
  };

  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var player = $('player'), stage = $('stage'), frame = $('frame'), screen = $('screen');
  var shots = [$('shotA'), $('shotB')], front = 0, loadToken = 0;
  var hotspot = $('hotspot'), page = $('page');

  var state = {
    flow: 0,
    step: 0,
    lang: 'en', // locked: this edition ships English, light mode only
    theme: 'light'
  };

  function tr(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[state.lang] || v.en || '';
  }
  function ui(k) { return UI[state.lang][k] || UI.en[k]; }
  function flow() { return FLOWS[state.flow]; }
  // Step 0 of every flow is its intro card; steps 1..n are screens.
  function stepCount(f) { return (f || flow()).steps.length + 1; }
  function current() { return state.step === 0 ? null : flow().steps[state.step - 1]; }

  // ---------- image + hotspot resolution ----------
  function variantOrder() {
    var l = state.lang, t = state.theme;
    return [l + '-' + t, l + '-light', 'en-' + t, 'en-light'];
  }
  function resolveShot(step) {
    var m = SHOTS[step.shot] || {};
    var have = m.v || {};
    var order = variantOrder();
    for (var i = 0; i < order.length; i++) {
      if (have[order[i]]) return { src: 'shots/' + step.shot + '.' + order[i] + '.webp?v=' + (window.DEMO_VERSION || ''), meta: m, v: have[order[i]], key: order[i] };
    }
    return { src: 'shots/' + step.shot + '.' + order[order.length - 1] + '.webp?v=' + (window.DEMO_VERSION || ''), meta: m, v: {}, key: 'en-light' };
  }
  function deviceOf(step, meta) {
    return step.device || (meta && meta.device) || (APPS[step.app] || {}).device || 'desktop';
  }

  // ---------- layout: fit the device frame into the stage ----------
  function fit() {
    var step = current();
    if (!step) return;
    var r = resolveShot(step);
    var mobile = deviceOf(step, r.meta) === 'mobile';
    var cs = getComputedStyle(stage);
    var availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    // One fixed window for every step: a 16:10 browser (plus its 36px bar). Phones take the same height, centred,
    // so nothing moves while presenting; taller captures scroll inside the window.
    var chrome = 36, ratio = 1440 / 900;
    var fw = availW, fh = fw / ratio + chrome;
    if (fh > availH) { fh = availH; fw = (fh - chrome) * ratio; }
    fw = Math.max(fw, 160); fh = Math.max(fh, 120);
    if (mobile) { var bezel = 22; fw = (fh - bezel) * 390 / 844 + bezel; }
    frame.style.width = Math.round(fw) + 'px';
    frame.style.height = Math.round(fh) + 'px';
  }

  // ---------- render ----------
  function renderTabs() {
    var nav = $('tabs');
    nav.innerHTML = '';
    FLOWS.forEach(function (f, i) {
      var b = document.createElement('button');
      b.className = 'tab';
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === state.flow ? 'true' : 'false');
      b.innerHTML = '<span class="tab__n">' + (i + 1) + '</span><span></span>';
      b.lastChild.textContent = tr(f.tab || f.name);
      b.addEventListener('click', function () { go(i, 0); });
      if (f.summary) b.hidden = true; // reached with Next after the last flow; keeps the tab bar to the walkthrough flows
      nav.appendChild(b);
    });
    var on = nav.children[state.flow];
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function renderRail() {
    var rail = $('rail');
    rail.innerHTML = '';
    var f = flow();
    var labels = [ui('overview')].concat(f.steps.map(function (s) { return tr(s.chip || s.title); }));
    labels.forEach(function (label, i) {
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'chip' + (i === state.step ? ' is-on' : '') + (i < state.step ? ' is-done' : '');
      c.innerHTML = '<span class="chip__n">' + (i === 0 ? '★' : i) + '</span><span></span>';
      c.lastChild.textContent = label;
      c.addEventListener('click', function () { go(state.flow, i); });
      rail.appendChild(c);
    });
    var on = rail.children[state.step];
    if (on) rail.scrollTo({ left: on.offsetLeft - rail.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  }

  function renderIntro() {
    var f = flow();
    var it = f.intro || {};
    // A summary card lists the flows it recaps; every other intro lists its own steps.
    var items = f.summary
      ? FLOWS.filter(function (x) { return x !== f; }).map(function (x) { return tr(x.name); })
      : f.steps.map(function (s) { return tr(s.chip || s.title); });
    var html = '<div class="intro__kicker">' + esc(tr(it.kicker) || (ui('overview') + ' · ' + f.steps.length + ' ' + ui('steps'))) + '</div>' +
      '<h1 class="intro__title">' + esc(tr(it.title) || tr(f.name)) + '</h1>' +
      '<p class="intro__lead">' + esc(tr(it.lead)) + '</p><ol class="intro__steps' + (items.length > 8 ? ' intro__steps--many' : '') + '">' +
      items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ol><p class="intro__go">' + ui(f.summary ? 'again' : 'go') + '</p>';
    $('intro').innerHTML = html;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function renderStory() {
    var f = flow(), step = current();
    var count = state.step === 0 ? '' : state.step + ' / ' + f.steps.length;
    $('flowName').textContent = tr(f.name);
    $('counter').textContent = count;
    if (!step) {
      $('appTag').innerHTML = '<span>' + esc(ui('overview')) + '</span>';
      $('stepTitle').textContent = tr(f.name);
      $('stepText').textContent = tr((f.intro || {}).lead);
      $('stepPoint').textContent = tr((f.intro || {}).point);
    } else {
      var app = APPS[step.app] || {};
      $('appTag').innerHTML = '<span></span><span class="count"></span>';
      $('appTag').firstChild.textContent = tr(app);
      $('appTag').lastChild.textContent = count;
      $('stepTitle').textContent = tr(step.title);
      $('stepText').textContent = tr(step.text);
      $('stepPoint').textContent = tr(step.point);
    }
    var last = state.step === stepCount() - 1;
    var label = state.step === 0 ? ui('start') : ui('next');
    if (last) label = state.flow < FLOWS.length - 1 ? ui('nextFlow') + tr(FLOWS[state.flow + 1].name) : ui('restart');
    $('nextLabel').textContent = label;
    $('prevBtn').disabled = state.flow === 0 && state.step === 0;
    $('progressBar').style.width = (stepCount() > 1 ? state.step / (stepCount() - 1) * 100 : 100) + '%';
  }

  function renderScreen() {
    var step = current();
    stage.classList.toggle('is-intro', !step);
    if (!step) { renderIntro(); hotspot.classList.remove('is-on'); return; }
    var r = resolveShot(step);
    var mobile = deviceOf(step, r.meta) === 'mobile';
    frame.classList.toggle('frame--mobile', mobile);
    $('url').textContent = step.url || r.meta.url || '';
    fit();

    var token = ++loadToken;
    var back = shots[1 - front];
    var sameImage = shots[front].getAttribute('src') === r.src;
    var swap = function () {
      if (token !== loadToken) return;
      if (!sameImage) {
        back.classList.add('is-on');
        shots[front].classList.remove('is-on');
        front = 1 - front;
        screen.scrollTop = 0;
      }
      placeHotspot(step, r);
      glide(step, r, token, sameImage);
    };
    back.alt = tr(step.title);
    if (sameImage || (back.getAttribute('src') === r.src && back.complete)) { swap(); }
    else {
      back.onload = swap;
      back.onerror = function () { if (token === loadToken) { back.alt = 'Missing screenshot: ' + r.src; swap(); } };
      back.src = r.src;
    }
  }

  function placeHotspot(step, r) {
    var hs = step.hs || (r.v && r.v.hs);
    if (!hs || step.hs === false) { hotspot.classList.remove('is-on'); return; }
    hotspot.style.left = hs[0] + '%';
    hotspot.style.top = hs[1] + '%';
    hotspot.style.width = hs[2] + '%';
    hotspot.style.height = hs[3] + '%';
    hotspot.classList.toggle('no-dim', step.dim === false);
    hotspot.classList.add('is-on');
  }

  // Scroll the page so the step's action sits in view: a short pause on the top of a new page, then a smooth glide.
  function glide(step, r, token, sameImage) {
    var hs = step.hs || (r.v && r.v.hs);
    var pageH = page.offsetHeight, viewH = screen.clientHeight;
    if (pageH <= viewH + 4) return;
    var target = 0;
    if (typeof step.scroll === 'number') target = step.scroll / 100 * pageH;
    else if (hs && step.hs !== false) {
      var top = hs[1] / 100 * pageH, bottom = (hs[1] + hs[3]) / 100 * pageH;
      if (bottom > viewH * 0.92) target = Math.min(top - viewH * 0.38, bottom - viewH * 0.75);
    }
    target = Math.max(0, Math.min(target, pageH - viewH));
    setTimeout(function () {
      if (token !== loadToken) return;
      screen.scrollTo({ top: target, behavior: 'smooth' });
    }, sameImage ? 0 : 650);
  }

  function renderChrome() {
    root.lang = state.lang;
    root.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-theme', state.theme);
    $('langBtn').textContent = ui('lang');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = ui(el.getAttribute('data-i18n')); });
  }

  function render() {
    renderChrome();
    renderTabs();
    renderRail();
    renderStory();
    renderScreen();
    var hash = '#' + flow().id + '/' + state.step;
    if (location.hash !== hash) history.replaceState(null, '', hash);
    preload();
  }

  // ---------- navigation ----------
  function go(f, s) {
    state.flow = Math.max(0, Math.min(FLOWS.length - 1, f));
    state.step = Math.max(0, Math.min(stepCount() - 1, s));
    render();
  }
  function next() {
    if (state.step < stepCount() - 1) return go(state.flow, state.step + 1);
    if (state.flow < FLOWS.length - 1) return go(state.flow + 1, 0);
    go(0, 0);
  }
  function prev() {
    if (state.step > 0) return go(state.flow, state.step - 1);
    if (state.flow > 0) return go(state.flow - 1, stepCount(FLOWS[state.flow - 1]) - 1);
  }

  var preloaded = {};
  function preload() {
    var list = flow().steps.slice();
    var nf = FLOWS[state.flow + 1];
    if (nf) list = list.concat(nf.steps.slice(0, 2));
    list.forEach(function (s) {
      var src = resolveShot(s).src;
      if (!preloaded[src]) { preloaded[src] = new Image(); preloaded[src].src = src; }
    });
  }

  // ---------- full screen ----------
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function enterFs() {
    var fn = player.requestFullscreen || player.webkitRequestFullscreen;
    if (fn) fn.call(player).catch && fn.call(player).catch(function () {});
    else player.classList.add('is-fs'); // fallback: fill the window
  }
  function exitFs() {
    if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    player.classList.remove('is-fs');
  }
  function toggleFs() { isFs() || player.classList.contains('is-fs') ? exitFs() : enterFs(); }
  function onFsChange() {
    player.classList.toggle('is-fs', isFs());
    requestAnimationFrame(fit);
  }
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  // ---------- controls ----------
  $('nextBtn').addEventListener('click', next);
  $('prevBtn').addEventListener('click', prev);
  hotspot.addEventListener('click', next);
  $('fsBtn').addEventListener('click', enterFs);
  $('exitBtn').addEventListener('click', exitFs);
  $('langBtn').addEventListener('click', function () { setLang(state.lang === 'en' ? 'ar' : 'en'); });
  $('themeBtn').addEventListener('click', function () { setTheme(state.theme === 'light' ? 'dark' : 'light'); });

  function setLang() { }
  function setTheme() { }

  // Presentation clickers send PageDown/PageUp (some send arrows), "b" or "." to blank, F5 / Esc to start and stop.
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (player.classList.contains('is-blank') && k !== 'F5') { player.classList.remove('is-blank'); e.preventDefault(); return; }
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': case 'n': case 'N':
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': case 'p': case 'P':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); go(state.flow, 0); break;
      case 'End': e.preventDefault(); go(state.flow, stepCount() - 1); break;
      case 'f': case 'F': case 'F5': e.preventDefault(); toggleFs(); break;
      case 'Escape': if (player.classList.contains('is-fs') && !isFs()) exitFs(); break;
      case 'l': case 'L': setLang(state.lang === 'en' ? 'ar' : 'en'); break;
      case 'd': case 'D': setTheme(state.theme === 'light' ? 'dark' : 'light'); break;
      case 'b': case 'B': case '.': player.classList.toggle('is-blank'); break;
      default:
        if (/^[1-9]$/.test(k) && FLOWS[+k - 1]) go(+k - 1, 0);
    }
  });

  // Swipe on touch screens
  var sx = null;
  stage.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') sx = e.clientX; });
  stage.addEventListener('pointerup', function (e) {
    if (sx == null) return;
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) < 50) return;
    var forward = state.lang === 'ar' ? dx > 0 : dx < 0;
    forward ? next() : prev();
  });

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 60); });

  function fromHash() {
    var m = /^#([\w-]+)\/(\d+)$/.exec(location.hash);
    if (!m) return false;
    var fi = FLOWS.findIndex(function (f) { return f.id === m[1]; });
    if (fi < 0) return false;
    state.flow = fi;
    state.step = Math.min(+m[2], stepCount() - 1);
    return true;
  }
  window.addEventListener('hashchange', function () { if (fromHash()) render(); });

  if (!FLOWS.length) { document.body.insertAdjacentHTML('beforeend', '<p style="padding:2em">No flows defined.</p>'); return; }
  fromHash();
  render();

  // After the first screen is up, fetch every remaining screen one at a time, so the whole walkthrough survives a flaky connection.
  setTimeout(function preloadAll() {
    var all = [];
    FLOWS.forEach(function (f) { f.steps.forEach(function (s) { all.push(resolveShot(s).src); }); });
    var i = 0;
    (function nextImage() {
      while (i < all.length && preloaded[all[i]]) i++;
      if (i >= all.length) return;
      var im = new Image(); preloaded[all[i]] = im;
      im.onload = im.onerror = function () { setTimeout(nextImage, 40); };
      im.src = all[i++];
    })();
  }, 3000);
})();
