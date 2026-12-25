// The helper of life.js: works out what the bots have done since the world was last written down, writes it down again for the next time, and hands it over
self.onmessage = (e) => {
  const { src, b, to, kv, rules, base } = e.data; try {
    importScripts(src); const W = self.V.LifeWorld, w = W.read(b), from = w.t; w.go(to);
    if (w.t - from > 1200 && self.indexedDB) { const c = w.save(), t = w.t, r = indexedDB.open(kv, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { try { r.result.transaction('kv', 'readwrite').objectStore('kv').put({ rules, base, t, b: c }, 'now').onsuccess = done; } catch (x) { done(); } }; r.onerror = r.onblocked = done; setTimeout(done, 4000); } else done();
    let over = false; function done() { if (over) return; over = true; const [o, L] = w.pack(); self.postMessage({ o }, L); }
  } catch (x) { self.postMessage({ no: String((x && x.message) || x) }); }
};
