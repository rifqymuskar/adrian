// Exercise date boundaries, guest input, cover accessibility, and clipboard failures.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const script = ['guests.js', 'app.js'].map(file =>
  fs.readFileSync(path.join(__dirname, '../assets', file), 'utf8')).join('\n');

function makeElement() {
  return {
    hidden: false, textContent: '', inert: false, attrs: {}, handlers: {}, style: {},
    classList: { values: new Set(), add(v) { this.values.add(v); }, remove(v) { this.values.delete(v); } },
    addEventListener(name, fn) { this.handlers[name] = fn; },
    setAttribute(name, value) { this.attrs[name] = value; },
    removeAttribute(name) { delete this.attrs[name]; },
    getAttribute(name) { return this.attrs[name]; },
    querySelector() { return this.label ||= makeElement(); },
    getBoundingClientRect() { return { top: 999 }; },
    focus() { this.focused = true; }, select() {}, setSelectionRange() {}, remove() {},
  };
}

function setup({ time, query = '', clipboard = 'ok', fallback = false } = {}) {
  const nodes = new Map();
  const get = selector => {
    if (!nodes.has(selector)) nodes.set(selector, makeElement());
    return nodes.get(selector);
  };
  const guest = makeElement();
  const anchors = ['#undangan', '#acara', '#lokasi', '#tanda-kasih'].map(href => {
    const a = makeElement(); a.attrs.href = href; return a;
  });
  get('.bottom-nav').querySelectorAll = () => anchors;
  let current = Date.parse(time || '2026-12-15T11:00:00+08:00');
  const timeouts = [];
  let interval;
  let clipboardValue;
  const body = makeElement(); body.append = () => {};
  const document = {
    body, hidden: false, querySelector: get,
    querySelectorAll: () => [guest], createElement: makeElement,
    addEventListener() {}, execCommand: () => fallback,
  };
  const window = {
    location: { search: query }, innerHeight: 800, isSecureContext: true,
    matchMedia: () => ({ matches: true }), scrollTo() {}, addEventListener() {},
    setInterval(fn) { interval = fn; },
  };
  const navigator = { clipboard: { async writeText(value) {
    if (clipboard === 'blocked') throw new Error('NotAllowedError');
    clipboardValue = value;
  } } };
  class ControlledDate extends Date { static now() { return current; } }
  vm.runInNewContext(script, {
    document, window, navigator, Date: ControlledDate, URLSearchParams,
    setTimeout: fn => { timeouts.push(fn); return timeouts.length; },
    clearTimeout() {}, requestAnimationFrame: fn => fn(),
  });
  return { get, guest, body, timeouts, setTime(value) { current = Date.parse(value); interval(); }, clipboardValue: () => clipboardValue };
}

(async () => {
  const app = setup();
  const group = setup({ query: '?to=finance-accounting-tax-lt8' });
  assert.equal(group.guest.textContent, 'Dept. Finance Accounting & Tax');
  assert.equal(group.get('#guest-location').textContent, 'Lt. 8 Galesong Building');
  assert.equal(setup({ query: '?to=kak-alif-finance-lt.9' }).guest.textContent, 'Kak Alif');
  assert.equal(setup({ query: '?to=pak-andi-dan-keluarga' }).guest.textContent, 'Pak Andi dan Keluarga');
  assert.equal(setup({ query: '?to=pak-andi-finance-accounting-tax-lt8' }).guest.textContent, 'Pak Andi');
  assert.equal(setup({ query: '?to=Ibu+Nurul+%26+Keluarga' }).guest.textContent, 'Ibu Nurul & Keluarga');
  assert.equal(app.get('#count-days').textContent, '01');
  assert.equal(app.get('#count-hours').textContent, '00');
  assert.equal(app.get('#countdown-wrap').hidden, false);
  assert.equal(app.get('#undangan').inert, true);
  app.get('#open-invitation').handlers.click({ preventDefault() {} });
  app.timeouts.shift()();
  assert.equal(app.get('#sampul').hidden, true);
  assert.equal(app.get('#undangan').inert, false);
  assert.equal(app.get('#undangan').attrs['aria-hidden'], undefined);
  assert.equal(app.get('#undangan').focused, true);
  assert.equal(app.get('.bottom-nav').hidden, false);
  app.setTime('2026-12-16T11:00:00+08:00');
  assert.equal(app.get('.countdown').hidden, true);
  assert.match(app.get('#event-phase').textContent, /Hari bahagia/);
  app.setTime('2026-12-16T14:00:00+08:00');
  assert.match(app.get('#event-phase').textContent, /Terima kasih/);

  const input = '<img src=x onerror=alert(1)> & Keluarga';
  const personal = setup({ query: '?to=' + encodeURIComponent(input) });
  assert.equal(personal.guest.textContent, input);
  assert.equal(personal.guest.innerHTML, undefined);
  assert.equal(setup({ query: '?to=' + 'A'.repeat(150) }).guest.textContent.length, 100);
  assert.equal(setup({ query: '?to=%E2%80%AEAndi%0A' }).guest.textContent, 'Andi');

  await app.get('#copy-account').handlers.click();
  assert.equal(app.clipboardValue(), '7890979348');
  assert.match(app.get('#copy-feedback').textContent, /berhasil disalin/);
  const fallback = setup({ clipboard: 'blocked', fallback: true });
  await fallback.get('#copy-account').handlers.click();
  assert.match(fallback.get('#copy-feedback').textContent, /berhasil disalin/);
  const denied = setup({ clipboard: 'blocked', fallback: false });
  await denied.get('#copy-account').handlers.click();
  assert.match(denied.get('#copy-feedback').textContent, /Belum bisa menyalin/);
  assert.doesNotMatch(denied.get('#copy-feedback').textContent, /berhasil/);
  console.log('Passed: countdown before/during/after event, cover accessibility, safe guest names, clipboard success/fallback/denied.');
  console.log('These are isolated logic checks, not browser or layout tests.');
})().catch(error => { console.error(error); process.exitCode = 1; });
