// Forwards the old address (said26998.github.io/qadam-sat/...) to the same page at qadam-sat.github.io, and takes this
// browser's saved Qadam progress along. Saved progress is kept per website, so the new address cannot see what was saved
// here. It travels after the # of the new link (#qadam-carry=...), which browsers never send to any server; the new site
// (boot.js) unpacks it and keeps it if it has more progress than the account's online copy. Nothing here is deleted.
(function () {
  var p = location.pathname;
  if (!/^\/qadam-sat(\/|$)/.test(p)) { document.documentElement.className = 'other'; return; }
  var base = 'https://qadam-sat.github.io/' + p.replace(/^\/qadam-sat\/?/, '') + location.search, hash = location.hash, sent = false;
  function go(packed) {
    if (sent) return; sent = true;
    if (packed && packed.length > 1500000) packed = '';
    location.replace(base + (packed ? '#qadam-carry=' + packed + (hash ? '&h=' + encodeURIComponent(hash) : '') : hash));
  }
  var data = {}, n = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (/^qadam-(sat|ielts|english)-v1-[\w-]+$|^qadam-ielts-ws-[\w-]+$/.test(k)) { data[k] = localStorage.getItem(k); n++; }
    }
  } catch (e) {}
  if (!n) return go('');
  var json = JSON.stringify(data);
  function b64(bytes) {
    var s = ''; for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function plain() { try { go('j.' + b64(new TextEncoder().encode(json))); } catch (e) { go(''); } }
  setTimeout(plain, 4000);
  try {
    if (!window.CompressionStream) return plain();
    new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()
      .then(function (b) { go('z.' + b64(new Uint8Array(b))); }, plain);
  } catch (e) { plain(); }
})();
