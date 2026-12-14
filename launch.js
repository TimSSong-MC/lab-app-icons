// Quick-access launcher. The app's own address is never stored in this public
// repository: it arrives once in the link (?to=...) and is kept on the phone.
(function () {
  var app = document.documentElement.dataset.app;
  var key = 'launch:' + app;
  var params = new URLSearchParams(location.search);
  var given = params.get('to');
  // Only Google Apps Script web apps, so the page cannot be used to send people elsewhere.
  var allowed = function (url) { return /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(url || ''); };
  if (allowed(given)) localStorage.setItem(key + ':to', given);
  var target = allowed(given) ? given : localStorage.getItem(key + ':to');
  var setup = location.hash === '#setup' || !localStorage.getItem(key + ':added');
  // Keep "#setup" out of the address that gets saved as the shortcut.
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);

  var open = document.getElementById('open');
  if (!target) {
    document.getElementById('missing').hidden = false;
    open.hidden = true;
    return;
  }
  open.href = target;
  if (!setup) {
    location.replace(target);
    return;
  }
  // First visit: show how to add this page, then go straight to the app on later visits.
  localStorage.setItem(key + ':added', '1');
  document.getElementById('setup').hidden = false;
})();
