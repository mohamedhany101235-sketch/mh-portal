/* shell-boot.js - loads the gated page for a shell.
   Use: <script src="shell-boot.js" data-page="payroll"></script> */
(function () {
  'use strict';
  var s = document.currentScript;
  var page = (s && s.getAttribute('data-page')) || window.__portalPage || '';
  if (!page || !window.PortalGate) return;
  var CSP = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://nrimbijzgyfyupgvyjkf.supabase.co; worker-src 'self' blob:; base-uri 'none'; form-action 'none'";
  window.__portalPage = page;
  PortalLang.mount(page);
  (async function () {
    var ok = await PortalGate.require(page);
    if (!ok) return;
    var html = await PortalGate.page(page);
    if (!html) { PortalGate.showRefusal(page); return; }
    html = html.replace(/<head([^>]*)>/i, '<head$1><meta http-equiv="Content-Security-Policy" content="' + CSP + '">');
    document.open(); document.write(html); document.close();
    PortalLang.mount(page);
    PortalLang.dataSelector('td:not([colspan])');
  })();
})();
