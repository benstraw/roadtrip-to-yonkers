// Registers the offline worker and shows whether the guide is saved on this device.
(function () {
  var status = document.getElementById('offline-status');
  if (!('serviceWorker' in navigator) || !window.caches) return;
  var CACHE = 'guide-__VERSION__';
  var COUNT = __COUNT__;

  function show() {
    caches.open(CACHE).then(function (c) { return c.keys(); }).then(function (keys) {
      if (!status) return;
      if (keys.length >= COUNT) {
        status.textContent = '✓ Saved on this device. Works without signal.';
      } else {
        status.textContent = 'Saving for offline use… ' + keys.length + ' of ' + COUNT;
        setTimeout(show, 1500);
      }
    });
  }

  navigator.serviceWorker.register('/sw.js').then(show, function () {});
})();
