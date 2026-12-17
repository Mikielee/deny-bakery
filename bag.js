// Shared basket logic so all three directions behave the same. Pages own the look.
// Bag.add(id, size) size: 's' | 'l' | 'each' (cookies start at 6). Bag.setQty(key, n). Bag.on(fn) -> fn(state)
// state: {lines:[{key,id,size,qty,name,label,cents}], cents, count, grams, pieces, toMRT, mrt, empty}
window.Bag = (() => {
  const MIN = 6, MRT = 5000, subs = []; let lines = [];
  const item = id => MENU.find(m => m.id === id);
  const cookies = () => lines.filter(l => l.size === 'each').reduce((n, l) => n + l.qty, 0);
  const state = () => {
    const out = lines.map(l => { const m = item(l.id); const unit = l.size === 'each' ? m.each : m[l.size];
      return {...l, name: m.short || m.name, label: l.size === 's' ? '60g bag' : l.size === 'l' ? '120g bag' : 'cookie', cents: unit * l.qty}; });
    const cents = out.reduce((n, l) => n + l.cents, 0);
    return {lines: out, cents, count: out.reduce((n, l) => n + (l.size === 'each' ? 0 : l.qty), 0), pieces: cookies(),
      grams: out.reduce((n, l) => n + (l.size === 's' ? 60 : l.size === 'l' ? 120 : 0) * l.qty, 0),
      toMRT: Math.max(0, MRT - cents), mrt: Math.min(1, cents / MRT), cookiesShort: cookies() ? Math.max(0, MIN - cookies()) : 0, empty: !out.length};
  };
  const emit = (why) => { const s = state(); subs.forEach(f => f(s, why)); };
  return {
    add(id, size) { const key = id + ':' + size, hit = lines.find(l => l.key === key);
      const step = size === 'each' && cookies() === 0 ? MIN : 1;
      if (hit) hit.qty += step; else lines.push({key, id, size, qty: step}); emit({type: 'add', id, size}); },
    setQty(key, n) { lines = lines.map(l => l.key === key ? {...l, qty: n} : l).filter(l => l.qty > 0); emit({type: 'qty', key}); },
    on(f) { subs.push(f); f(state(), {type: 'init'}); }, state,
    money: c => 'S$' + (c % 100 ? (c / 100).toFixed(2) : c / 100),
    ORDER_URL: 'https://forms.gle/KfybPPjwgjnYeJKD8',
    shareURL: 'https://wa.me/?text=' + encodeURIComponent("You need to try Deny's biscotti. She bakes every bag herself. https://denysbakes.com/")
  };
})();
