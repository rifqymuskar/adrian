(() => {
  'use strict';

  const START = Date.parse('2026-12-16T10:00:00+08:00');
  const END = Date.parse('2026-12-16T14:00:00+08:00');
  const ACCOUNT = '7890979348';
  const cover = document.querySelector('#sampul');
  const main = document.querySelector('#undangan');
  const navigation = document.querySelector('.bottom-nav');
  const openButton = document.querySelector('#open-invitation');
  const copyButton = document.querySelector('#copy-account');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Guest names remain plain text, including when a link contains HTML characters.
  const token = new URLSearchParams(window.location.search).get('to');
  const guest = globalThis.AdrianGuests?.resolve(token);
  if (guest?.name) {
    document.querySelector('#guest-intro').textContent = guest.group ? 'Kepada Yth. Rekan-rekan' : 'Kepada Yth.';
    document.querySelectorAll('[data-guest]').forEach(el => { el.textContent = guest.name; });
    if (guest.group) {
      const location = document.querySelector('#guest-location');
      location.textContent = guest.group.location;
      location.hidden = false;
    }
  }

  let opened = false;
  openButton.addEventListener('click', event => {
    event.preventDefault();
    if (opened) return;
    opened = true;
    cover.classList.add('is-leaving');
    setTimeout(() => {
      cover.hidden = true;
      document.body.classList.remove('cover-open');
      main.inert = false;
      main.removeAttribute('aria-hidden');
      navigation.hidden = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.focus({ preventScroll: true });
    }, reduceMotion.matches ? 0 : 480);
  });
  // Activate the cover only after its listener exists; HTML works without JavaScript too.
  document.body.classList.add('cover-open');
  main.inert = true;
  main.setAttribute('aria-hidden', 'true');

  const countdownWrap = document.querySelector('#countdown-wrap');
  const countdown = document.querySelector('.countdown');
  const caption = document.querySelector('#countdown-caption');
  const phase = document.querySelector('#event-phase');
  const units = ['days', 'hours', 'minutes', 'seconds'].map(unit => document.querySelector(`#count-${unit}`));
  let previousPhase = '';
  function updateCountdown() {
    const now = Date.now();
    const state = now < START ? 'before' : now < END ? 'during' : 'after';
    countdownWrap.hidden = false;
    if (state !== previousPhase) {
      previousPhase = state;
      countdown.hidden = state !== 'before';
      caption.hidden = state !== 'before';
      phase.hidden = state === 'before';
      phase.textContent = state === 'during'
        ? 'Hari bahagia telah tiba. Sampai bertemu!'
        : state === 'after' ? 'Terima kasih atas doa dan kasih sayang Anda.' : '';
    }
    if (state !== 'before') return;
    const remaining = Math.max(0, Math.ceil((START - now) / 1000));
    const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
    values.forEach((value, index) => { units[index].textContent = String(value).padStart(2, '0'); });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateCountdown(); });

  const feedback = document.querySelector('#copy-feedback');
  const copyLabel = copyButton.querySelector('span');
  let copyReset;
  function legacyCopy() {
    const input = document.createElement('textarea');
    input.value = ACCOUNT;
    input.setAttribute('readonly', '');
    input.setAttribute('aria-label', 'Nomor rekening BCA');
    input.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px';
    document.body.append(input);
    try {
      input.select();
      input.setSelectionRange(0, input.value.length);
      return document.execCommand('copy');
    } finally {
      input.remove();
      copyButton.focus({ preventScroll: true });
    }
  }
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(copyReset);
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(ACCOUNT);
        copied = true;
      }
    } catch { /* A blocked clipboard falls back to selectable plain text. */ }
    if (!copied) {
      try { copied = legacyCopy(); } catch { copied = false; }
    }
    copyLabel.textContent = copied ? 'Nomor Rekening Tersalin' : 'Salin Nomor Rekening';
    feedback.textContent = copied ? '7890979348 berhasil disalin.' : 'Belum bisa menyalin otomatis. Tekan lama atau pilih nomor rekening di atas untuk menyalinnya.';
    copyReset = setTimeout(() => { copyLabel.textContent = 'Salin Nomor Rekening'; }, 3500);
  });

  // Track the last section passed so navigation stays stable between sections.
  const anchors = Array.from(navigation.querySelectorAll('a'));
  const sections = anchors.map(anchor => document.querySelector(anchor.getAttribute('href')));
  let queued = false;
  function updateNavigation() {
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.45) active = index;
    });
    anchors.forEach((anchor, index) => {
      if (index === active) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    });
    queued = false;
  }
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  updateNavigation();
})();
