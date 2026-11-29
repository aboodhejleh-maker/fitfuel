/* FitFuel – נתב, כותרת, ניווט תחתון והודעות. */
var App = (function () {
  var root = document.getElementById('app');
  var hdr = document.getElementById('hdr');
  var nav = document.getElementById('nav');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  var lastRoute = null;

  function parse() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    return { name: parts[0] || 'dashboard', arg: parts[1] ? decodeURIComponent(parts[1]) : null };
  }

  function header(view) {
    var inner;
    if (view.back) {
      inner = '<div class="flex items-center gap-2">' +
        '<button type="button" id="back-btn" aria-label="חזרה" class="w-11 h-11 -mr-2 rounded-full flex items-center justify-center text-on-surface active:bg-white/10">' +
        UI.icon('arrow_forward', 'text-2xl') + '</button>' +
        '<span class="font-headline-sm text-headline-sm text-on-surface">' + UI.esc(view.title || '') + '</span></div>';
    } else {
      inner = '<div class="flex items-center gap-2.5">' +
        '<div class="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary">' + UI.icon('bolt', 'text-2xl', true) + '</div>' +
        '<div class="flex flex-col"><span class="font-headline-sm text-headline-sm text-primary tracking-tight leading-tight" dir="ltr">FitFuel</span>' +
        '<span class="font-label-macro text-label-macro text-on-surface-variant font-normal">תזונת סטודנט חכמה</span></div></div>';
    }
    var streak = Store.profile ? Store.streak.current : 0;
    var pill = streak > 0
      ? '<div class="flex items-center gap-1 bg-surface-container-high/80 px-2.5 py-1 rounded-full" title="רצף כניסות יומי">' +
        '<span class="font-label-macro text-label-macro text-secondary"><span class="sr-only">רצף כניסות: </span>' + streak + (streak === 1 ? ' יום' : ' ימים') + '</span><span class="text-xs" aria-hidden="true">🔥</span></div>'
      : '';
    hdr.innerHTML = '<div class="h-16 px-margin max-w-md mx-auto flex items-center justify-between">' + inner + pill + '</div>';
    var back = document.getElementById('back-btn');
    if (back) back.addEventListener('click', function () {
      if (navCount > 0) history.back(); else go('#/dashboard');
    });
  }
  var first = true; // ברינדור הראשון לא מזיזים את המיקוד
  var navCount = 0; // כמה מעברים נעשו בתוך האפליקציה (כדי ש"חזרה" לא תצא ממנה)

  function render() {
    var r = parse();
    if (r.name === 'accessibility') { /* הצהרת הנגישות פתוחה לכולם */ }
    else if (!Store.user) r = { name: 'auth', arg: null };
    else if (!Store.profile || !Store.goals) r = { name: 'onboarding', arg: null };
    else if (r.name === 'onboarding' || r.name === 'auth' || !Views[r.name]) r = { name: 'dashboard', arg: null };

    var view = Views[r.name];
    var key = r.name + '/' + (r.arg || '');
    var isNew = key !== lastRoute;
    lastRoute = key;

    header(view);
    var box = document.createElement('div');
    box.className = 'flex flex-col gap-space-md';
    box.innerHTML = view.render(r.arg, isNew);
    root.innerHTML = '';
    root.appendChild(box);
    if (view.mount) view.mount(box, r.arg);
    if (!view.back) {
      var foot = document.createElement('footer');
      foot.className = 'mt-6 text-center';
      foot.innerHTML = '<a href="#/accessibility" class="inline-flex items-center min-h-[44px] px-3 underline text-on-surface-variant font-label-badge text-label-badge">הצהרת נגישות</a>';
      root.appendChild(foot);
    }

    // נגישות: כותרת הדף מתעדכנת, ובמעבר מסך המיקוד עובר לתוכן החדש כדי שקורא מסך יקריא אותו
    var h1 = box.querySelector('h1');
    document.title = ((h1 && h1.textContent) || view.title || '') + ' – FitFuel';
    if (isNew && !first) root.focus({ preventScroll: true });
    first = false;

    nav.hidden = !view.nav;
    nav.querySelectorAll('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === r.name);
      if (a.dataset.nav === r.name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (isNew) window.scrollTo(0, 0);
  }

  function go(hash) {
    if (location.hash === hash) render(); else location.hash = hash;
  }

  function toast(msg, isError) {
    toastEl.textContent = msg;
    toastEl.classList.toggle('error', !!isError);
    toastEl.setAttribute('role', isError ? 'alert' : 'status');
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  document.getElementById('skip-link').addEventListener('click', function () { root.focus(); });

  window.addEventListener('hashchange', function () { navCount++; if (ready) render(); });

  // המסך הראשון מוצג רק אחרי שמצב המשתמש נטען מהשרת
  var ready = false;
  root.innerHTML = '<p class="text-center text-on-surface-variant mt-16">טוען…</p>';
  function streakToast(grew) {
    if (grew && Store.profile) toast('רצף כניסות: ' + Store.streak.current + ' ימים ברצף 🔥');
  }
  // האפליקציה נשארה פתוחה מעבר לחצות: רושמים את היום החדש כשחוזרים אליה
  document.addEventListener('visibilitychange', function () {
    if (!ready || document.hidden || !Store.user || Store.checkedDate === Nutrition.dateKey()) return;
    Store.checkin().then(function (grew) { render(); streakToast(grew); });
  });
  Store.init().then(function (grew) { ready = true; render(); streakToast(grew); }, function () {
    root.innerHTML = '<div class="text-center mt-16 flex flex-col gap-3"><p class="text-on-surface">לא הצלחנו להתחבר לשרת.</p>' +
      '<button type="button" onclick="location.reload()" class="' + UI.BTN_GHOST + '">ניסיון נוסף</button></div>';
  });

  return { render: render, go: go, toast: toast, streakToast: streakToast };
})();
