// Data yang sama dipakai sampul, generator lokal, dan daftar pengiriman.
globalThis.AdrianGuests = (() => {
  'use strict';
  const base = 'https://rifqymuskar.github.io/adrian/?to=';
  const departments = [
    ['Finance', 9], ['Accounting & Tax', 9], ['Procurement', 9],
    ['Internal Audit', 9], ['IT', 9], ['Finance', 8], ['Accounting & Tax', 8],
    ['Finance Accounting & Tax', 8], ['CCDS', 3], ['Service', 3],
    ['Sales', 3], ['HR', 2], ['Training', 2]
  ].map(([name, floor]) => {
    const key = name.toLowerCase().replace(/ & /g, ' ').replace(/ /g, '-') + '-lt' + floor;
    const title = 'Dept. ' + name;
    const location = 'Lt. ' + floor + ' Galesong Building';
    return { key, name, floor, title, location, full: title + ' ' + location };
  });
  // Match the longest suffix first: Finance Accounting & Tax also ends in Accounting & Tax.
  const suffixes = [...departments].sort((a, b) => b.key.length - a.key.length);
  function clean(value) {
    return Array.from((value || '').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '')
      .trim().replace(/\s+/g, ' ')).slice(0, 100).join('');
  }
  function resolve(value) {
    const raw = clean(value);
    const key = raw.toLowerCase().replace(/-lt\.(\d+)$/, '-lt$1');
    const group = departments.find(d => d.key === key || d.full.toLowerCase() === key);
    if (group) return { name: group.title, group };
    const suffix = suffixes.find(d => key.endsWith('-' + d.key));
    const person = suffix ? key.slice(0, -suffix.key.length - 1) : raw;
    // Keep conventional spelling, punctuation, and capitalization in previously shared links.
    if (!suffix && (!raw.includes('-') || raw !== key || /\s/.test(raw))) return { name: raw };
    const name = person.split('-').filter(Boolean).map((word, i) =>
      i && word === 'dan' ? word : word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    return { name };
  }
  function compose(input, department, short) {
    const person = clean(input);
    if (!person && !department) return null;
    const full = person || department.full;
    let token = full;
    if (short) {
      const compact = person ? person.toLowerCase().replace(/ /g, '-') +
        (department ? '-' + department.key : '') : department.key;
      if (!person || (resolve(compact).name === person && !resolve(compact).group)) token = compact;
    }
    const url = base + encodeURIComponent(token).replace(/%20/g, '+');
    const greeting = person || 'rekan-rekan ' + department.full;
    const message = 'Halo ' + greeting + ',\n\n' +
      'Dengan penuh syukur, kami mengundang ' + (person ? 'Anda' : 'rekan-rekan') +
      ' untuk hadir dalam tasyakuran aqiqah putra pertama kami, *Andi Adrian Alkahfi Muskar*.\n\n' +
      '*Rabu, 16 Desember 2026*\n10.00–14.00 WITA\nRoyal Spring, Cluster Crystal Spring Blok D6 No. 26\n\n' +
      'Undangan dan petunjuk arah\n' + url + '\n\n' +
      'Kami berharap bisa berbagi kebahagiaan ini bersama ' + (person ? 'Anda' : 'rekan-rekan') +
      '.\n\nSalam hangat,\nRifqy Muskar & Nurul Latifah';
    return { url, message, whatsapp: 'https://wa.me/?text=' + encodeURIComponent(message) };
  }
  return { departments, resolve, compose };
})();
