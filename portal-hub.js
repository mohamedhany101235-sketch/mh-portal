/* portal-hub.js */
(function () {
  var PAGES = {
    payroll:   { t: 'البصمة', s: 'ارفع ملف البصمة وطلع مرتب كل موظف', ic: '👆', url: 'payroll-shell.html' },
    dashboard: { t: 'الداش بورد', s: 'نظرة سريعة على الأرقام', ic: '📊', url: 'dashboard-shell.html' },
    expenses:  { t: 'المصروفات', s: 'بنودك وشهورك وأرباحك من ملف المصروفات', ic: '🧾', url: 'expenses-shell.html' },
    cyber:     { t: 'السايبر', s: 'نفس الأرقام بتصميم سايبر', ic: '⚡', url: 'cyber-shell.html' },
    users:     { t: 'المستخدمين', s: 'تضيف حساب، تختار صفحاته، وتشيله', ic: '👥', url: 'portal-users-12.html', owner: true }
  };
  function render(allowed) {
    var me = PortalGate.me();
    document.getElementById('who').textContent = me.owner ? 'mo7amed' : (me.name || '');
    var keys = Object.keys(PAGES).filter(function (k) {
      if (PAGES[k].owner) return me.owner;
      return me.owner || !!(allowed && allowed[k]);
    });
    var grid = document.getElementById('grid');
    if (!keys.length) {
      grid.innerHTML = '<div class="none">مفيش صفحات مسموحة لحسابك. اطلب من صاحب الحساب يضيفها لك.</div>';
      return;
    }
    grid.innerHTML = keys.map(function (k) {
      var p = PAGES[k];
      if (p.soon) return '<div class="card" style="opacity:.65"><div class="ic">' + p.ic + '</div><div class="t">' + p.t + '</div><div class="s">\u0642\u0631\u064a\u0628</div></div>';
      return '<a class="card" href="' + p.url + '"><div class="ic">' + p.ic + '</div><div class="t">' + p.t + '</div><div class="s">' + p.s + '</div></a>';
    }).join('');
  }
  document.getElementById('out').addEventListener('click', function () { PortalGate.signOut(); });
  var started = false;
  async function start() {
    if (started) return;
    if (document.getElementById('portalGateLayer')) return;
    if (!window.PortalGate || !PortalGate.me().uid) return;
    started = true;
    var allowed = {};
    var me = PortalGate.me();
    if (!me.owner) {
      var keys = Object.keys(PAGES).filter(function (k) { return !PAGES[k].owner; });
      for (var i = 0; i < keys.length; i++) {
        try { allowed[keys[i]] = await PortalGate.allowed(keys[i]); } catch (e) { allowed[keys[i]] = false; }
      }
    }
    render(allowed);
  }
  PortalGate.require('hub').then(start);
  (function tick(n) { if (started || n > 40) return; setTimeout(function () { start(); tick(n + 1); }, 700); })(0);
})();
