/* Lightweight text effects for the CFS sample. No dependencies. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const lowPower = Number(navigator.hardwareConcurrency || 8) <= 4;
  const originals = new WeakMap();
  const activeScrubs = new Set();
  const pendingReveal = new Map();
  const rolledElements = new Set();
  let frame = 0;
  let fontsReady = false;

  if (lowPower) document.documentElement.classList.add('type-low-power');

  const textOf = el => (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
  const reduced = () => reduceMotion.matches;

  function keepOriginal(el) {
    if (!originals.has(el)) originals.set(el, [...el.childNodes].map(node => node.cloneNode(true)));
    return originals.get(el);
  }

  function restoreText(el) {
    const saved = originals.get(el);
    if (!saved) return;
    el.replaceChildren(...saved.map(node => node.cloneNode(true)));
    el.removeAttribute('aria-label');
    el.classList.remove('text-split');
  }

  function piece(text, kind) {
    const span = document.createElement('span');
    span.className = `type-piece type-${kind}`;
    span.textContent = text;
    span.setAttribute('aria-hidden', 'true');
    if (kind === 'word') span.style.whiteSpace = 'nowrap';
    span.style.setProperty('--piece-index', '0');
    return span;
  }

  function splitText(el, { by = 'words' } = {}) {
    if (!el || !['lines', 'words', 'chars'].includes(by)) return el;
    if (el.dataset.splitMode === by && el.classList.contains('text-split')) return el;
    const fullText = textOf(el);
    if (!fullText) return el;
    if (el.classList.contains('text-split')) restoreText(el);
    keepOriginal(el);
    el.setAttribute('aria-label', fullText);
    const semanticHeading = el.closest('h1, h2');
    if (semanticHeading && semanticHeading !== el) semanticHeading.setAttribute('aria-label', textOf(semanticHeading));
    if (by === 'lines') {
      const nodes = [...el.childNodes];
      let line = document.createElement('span');
      line.className = 'type-piece type-line';
      line.setAttribute('aria-hidden', 'true');
      const appendLine = () => {
        if (line.childNodes.length) el.append(line);
        line = document.createElement('span');
        line.className = 'type-piece type-line';
        line.setAttribute('aria-hidden', 'true');
      };
      el.replaceChildren();
      nodes.forEach(node => {
        if (node.nodeName === 'BR') appendLine();
        else line.append(node.cloneNode(true));
      });
      appendLine();
    } else {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      while (walker.nextNode()) textNodes.push(walker.currentNode);
      textNodes.forEach(node => {
        const value = node.nodeValue || '';
        const fragment = document.createDocumentFragment();
        if (by === 'words') {
          (value.match(/\s+|[^\s]+/g) || []).forEach(token => fragment.append(/\s/.test(token) ? document.createTextNode(token) : piece(token, 'word')));
        } else {
          (value.match(/\s+|[^\s]+/g) || []).forEach(token => {
            if (/\s/.test(token)) {
              fragment.append(document.createTextNode(token));
              return;
            }
            const word = document.createElement('span');
            word.className = 'type-word';
            word.setAttribute('aria-hidden', 'true');
            [...token].forEach(char => word.append(piece(char, 'char')));
            fragment.append(word);
          });
        }
        node.replaceWith(fragment);
      });
    }
    el.querySelectorAll('.type-piece').forEach((span, index) => span.style.setProperty('--piece-index', String(index)));
    el.dataset.splitMode = by;
    el.classList.add('text-split');
    return el;
  }

  function formatNumber(value, format) {
    if (typeof format === 'function') return format(value);
    if (format === 'inr') return Math.round(value).toLocaleString('en-IN');
    if (format === 'decimal') return Number(value).toFixed(1);
    return Math.round(value).toLocaleString('en-IN');
  }

  function countTo(el, { from = 0, to, duration = 900, format } = {}) {
    if (!el) return;
    const target = Number(to ?? el.dataset.countTo ?? textOf(el).replace(/[^\d.]/g, ''));
    const start = Number(from);
    const ms = Math.min(1600, Math.max(0, duration));
    const finalText = formatNumber(target, format || el.dataset.format || (el.dataset.countDecimals ? 'decimal' : undefined));
    el.setAttribute('aria-label', el.dataset.ariaFinal || el.getAttribute('aria-label') || finalText);
    el.textContent = finalText;
    if (reduced() || !ms || !fontsReady) return;
    el.classList.add('count-ready');
    el.textContent = formatNumber(start, format || el.dataset.format);
    requestAnimationFrame(() => el.classList.add('counting'));
    const startTime = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = now => {
      if (!el.isConnected || reduced()) { el.textContent = finalText; return; }
      const p = Math.min(1, (now - startTime) / ms);
      el.textContent = formatNumber(start + (target - start) * ease(p), format || el.dataset.format);
      if (p < 1) requestAnimationFrame(tick);
      else { el.textContent = finalText; el.classList.remove('counting'); }
    };
    requestAnimationFrame(tick);
  }

  function rollDigits(el) {
    if (!el || el.dataset.rolled === 'true') return;
    const finalText = textOf(el);
    if (!finalText) return;
    el.setAttribute('aria-label', el.dataset.ariaFinal || finalText);
    if (reduced()) return;
    const frag = document.createDocumentFragment();
    for (const char of finalText) {
      if (/\d/.test(char)) {
        const slot = document.createElement('span');
        slot.className = 'digit-slot';
        slot.setAttribute('aria-hidden', 'true');
        const rail = document.createElement('span');
        rail.className = 'digit-rail';
        for (let n = 0; n <= 9; n++) {
          const digit = document.createElement('span');
          digit.textContent = String(n);
          rail.append(digit);
        }
        slot.append(rail);
        frag.append(slot);
      } else frag.append(document.createTextNode(char));
    }
    el.replaceChildren(frag);
    el.dataset.rolled = 'true';
    rolledElements.add(el);
    requestAnimationFrame(() => {
      el.querySelectorAll('.digit-slot').forEach((slot, index) => {
        const digits = [...finalText].filter(char => /\d/.test(char));
        const value = Number(digits[index]);
        slot.style.setProperty('--digit', value);
        slot.classList.add('digit-ready');
      });
    });
  }

  function scramble(el, { duration = 480 } = {}) {
    if (!el || reduced()) return;
    const finalText = textOf(el);
    const width = Math.ceil(el.getBoundingClientRect().width);
    if (width) el.style.minWidth = `${width}px`;
    el.setAttribute('aria-label', finalText);
    el.setAttribute('aria-live', 'off');
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push({ node: walker.currentNode, value: walker.currentNode.nodeValue || '' });
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const end = performance.now() + Math.min(600, Math.max(80, duration));
    const length = textNodes.reduce((sum, item) => sum + [...item.value].length, 0);
    const reveal = now => {
      if (!el.isConnected || reduced()) {
        textNodes.forEach(item => { item.node.nodeValue = item.value; });
        el.style.removeProperty('min-width');
        return;
      }
      const progress = 1 - Math.max(0, end - now) / Math.min(600, Math.max(80, duration));
      const resolved = Math.floor(length * progress);
      let offset = 0;
      textNodes.forEach(item => {
        item.node.nodeValue = [...item.value].map((char, i) => offset + i < resolved || /\s/.test(char) ? char : chars[Math.floor(Math.random() * chars.length)]).join('');
        offset += [...item.value].length;
      });
      if (now < end) requestAnimationFrame(reveal);
      else { textNodes.forEach(item => { item.node.nodeValue = item.value; }); el.style.removeProperty('min-width'); }
    };
    requestAnimationFrame(reveal);
  }

  function localProgress(el, rect) {
    const height = innerHeight || document.documentElement.clientHeight;
    const start = Number(el.dataset.start ?? .85) * height;
    const end = Number(el.dataset.end ?? .4) * height;
    return Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height / 2)));
  }

  function scheduleScrub() { if (!frame) frame = requestAnimationFrame(updateScrubs); }
  function updateScrubs() {
    frame = 0;
    const reads = [];
    activeScrubs.forEach(el => { if (el.isConnected) reads.push([el, el.getBoundingClientRect()]); });
    reads.forEach(([el, rect]) => {
      const p = localProgress(el, rect);
      el.style.setProperty('--p', p.toFixed(4));
      el.classList.toggle('hook-finished', p >= .75);
      el._scrubCallback?.(p);
    });
  }
  window.addEventListener('scroll', scheduleScrub, { passive: true });
  window.addEventListener('resize', scheduleScrub, { passive: true });
  let scrubObserver;
  if ('IntersectionObserver' in window) scrubObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { activeScrubs.add(entry.target); entry.target.classList.add('scrub-active'); scheduleScrub(); }
    else { activeScrubs.delete(entry.target); entry.target.classList.remove('scrub-active'); }
  }), { rootMargin: '150% 0px' });

  function parseHook(el) {
    const expression = el.dataset.hook || '';
    const tokens = [];
    const re = /\[([^\]]+)\]|\(([^)]+)\)|\{([^}]+)\}/g;
    let cursor = 0, match;
    const addPlain = value => [...value].forEach(char => tokens.push({ char, kind: 'keep' }));
    while ((match = re.exec(expression))) {
      addPlain(expression.slice(cursor, match.index));
      if (match[1] !== undefined) [...match[1]].forEach(char => tokens.push({ char, kind: 'remove', group: match[1] }));
      if (match[2] !== undefined) [...match[2]].forEach(char => tokens.push({ char, kind: 'insert', group: match[2] }));
      if (match[3] !== undefined) {
        const [from, to] = match[3].split('>');
        tokens.push({ char: from, to, kind: 'swap' });
      }
      cursor = re.lastIndex;
    }
    addPlain(expression.slice(cursor));
    return tokens;
  }

  function buildHook(el) {
    if (el.dataset.hookBuilt || reduced()) return;
    el.dataset.finalText ||= textOf(el);
    el.dataset.hookBuilt = 'true';
    const label = el.dataset.label || textOf(el);
    const tokens = parseHook(el);
    el.setAttribute('aria-label', label);
    el.replaceChildren();
    tokens.forEach((token, index) => {
      if (token.kind === 'keep' && /\s/.test(token.char)) { el.append(document.createTextNode(token.char)); return; }
      const span = document.createElement('span');
      span.className = `hook-letter ${token.kind === 'remove' ? 'x' : token.kind === 'insert' ? 'i' : token.kind === 'swap' ? 'swap' : 'keep'}`;
      span.setAttribute('aria-hidden', 'true');
      if (token.kind === 'swap') {
        const from = document.createElement('span'); from.className = 'swap-from'; from.textContent = token.char;
        const to = document.createElement('span'); to.className = 'swap-to'; to.textContent = token.to;
        span.append(from, to);
      } else span.textContent = token.char;
      if (token.kind === 'remove') {
        const group = token.group;
        let start = group === 'QU' ? .1 : .26;
        let duration = group === 'QU' ? .35 : .16;
        if (group !== 'QU') {
          const reverseIndex = [...group].reverse().indexOf(token.char);
          start += Math.max(0, reverseIndex) * .14;
        }
        span.style.setProperty('--s', Math.min(.8, start).toFixed(2));
        span.style.setProperty('--d', duration.toFixed(2));
      } else if (token.kind === 'insert' || token.kind === 'swap') {
        span.style.setProperty('--s', token.kind === 'insert' ? '.12' : '.3');
        span.style.setProperty('--d', token.kind === 'insert' ? '.42' : '.22');
      }
      span.dataset.measure = '';
      el.append(span);
    });
    el.style.setProperty('--p', '0');
    if (scrubObserver) scrubObserver.observe(el);
    else { activeScrubs.add(el); scheduleScrub(); }
  }

  function measureHooks() {
    document.querySelectorAll('.hook[data-hook]').forEach(el => {
      if (!el.dataset.hookBuilt) return;
      el.style.removeProperty('font-size');
      let startWidth = 0, endWidth = 0;
      [...el.childNodes].forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          const range = document.createRange(); range.selectNodeContents(node);
          const width = range.getBoundingClientRect().width;
          startWidth += width; endWidth += width;
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const span = node;
          span.style.width = 'auto';
          let width = span.getBoundingClientRect().width;
          if (span.classList.contains('swap')) {
            const from = span.querySelector('.swap-from'), to = span.querySelector('.swap-to');
            width = Math.max(from?.getBoundingClientRect().width || 0, to?.getBoundingClientRect().width || 0);
          }
          span.style.removeProperty('width');
          span.style.setProperty('--w', `${width}px`);
          if (span.classList.contains('keep') || span.classList.contains('x') || span.classList.contains('swap')) startWidth += width;
          if (span.classList.contains('keep') || span.classList.contains('i') || span.classList.contains('swap')) endWidth += width;
          delete span.dataset.measure;
        }
      });
      const available = Math.max(0, el.parentElement?.getBoundingClientRect().width || innerWidth - 40);
      const naturalWidth = Math.max(startWidth, endWidth);
      if (naturalWidth > available) {
        const current = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.max(40, current * (available / naturalWidth))}px`;
      }
    });
  }

  function runOnReveal(el, callback) {
    if (reduced()) { callback(); return; }
    const gate = el.closest('.reveal');
    if (!gate || gate.classList.contains('shown')) { callback(); return; }
    pendingReveal.set(gate, [...(pendingReveal.get(gate) || []), callback]);
  }
  const revealObserver = new MutationObserver(records => {
    records.forEach(record => {
      if (record.type !== 'attributes' || !record.target.classList.contains('shown')) return;
      const callbacks = pendingReveal.get(record.target);
      if (callbacks) { pendingReveal.delete(record.target); callbacks.forEach(callback => callback()); }
    });
  });
  revealObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });

  function enhance(root = document) {
    if (!fontsReady || !root) return;
    const select = selector => [...(root.matches?.(selector) ? [root] : []), ...(root.querySelectorAll?.(selector) || [])];
    select('[data-type]').forEach(el => splitText(el, { by: el.dataset.type }));
    select('.eyebrow').forEach(el => { if (!el.dataset.scrambled) { el.dataset.scrambled = 'true'; runOnReveal(el, () => scramble(el)); } });
    select('[data-effect="scramble"]').forEach(el => runOnReveal(el, () => scramble(el)));
    select('[data-effect="count"], [data-count-to]').forEach(el => runOnReveal(el, () => countTo(el)));
    select('[data-effect="roll"], #gallery-count, #quote-count').forEach(el => runOnReveal(el, () => rollDigits(el)));
    select('.hook[data-hook]').forEach(el => buildHook(el));
  }

  function onRendered(event) { enhance(event.detail?.root || document); }
  window.addEventListener('cfs:text-rendered', onRendered);
  const HOOK_PRESETS = Object.freeze({
    5: { expression: '[ONE MORE REP](EARN IT)', label: 'One more rep. Earn it.', final: 'EARN IT' },
    6: { expression: '[NO SHORTCUTS](TRAIN WITH PURPOSE)', label: 'No shortcuts. Train with purpose.', final: 'TRAIN WITH PURPOSE' },
    7: { expression: '[PUT IN THE WORK](GET STRONGER)', label: 'Put in the work. Get stronger.', final: 'GET STRONGER' }
  });
  window.CFSTypography = { splitText, scrub: (el, options = {}) => { if (el) { el._scrubCallback = options.onProgress; el.dataset.start = options.start ?? el.dataset.start ?? .85; el.dataset.end = options.end ?? el.dataset.end ?? .4; scrubObserver?.observe(el); } }, scramble, countTo, rollDigits, enhance, HOOK_PRESETS };

  Promise.resolve(document.fonts?.ready).then(() => {
    fontsReady = true;
    enhance(document);
    measureHooks();
  });
  let resizeTimer;
  const remeasure = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (fontsReady) { measureHooks(); scheduleScrub(); } }, 80); };
  window.addEventListener('resize', remeasure, { passive: true });
  window.addEventListener('orientationchange', remeasure, { passive: true });
  reduceMotion.addEventListener?.('change', () => {
    if (reduced()) {
      activeScrubs.clear();
      document.querySelectorAll('.hook[data-hook]').forEach(el => { scrubObserver?.unobserve(el); el.textContent = el.dataset.finalText || el.textContent.trim(); el.setAttribute('aria-label', el.dataset.label || el.textContent); el.classList.remove('scrub-active'); });
      document.querySelectorAll('[data-count-to]').forEach(el => countTo(el));
      rolledElements.forEach(el => { el.textContent = el.getAttribute('aria-label') || ''; delete el.dataset.rolled; });
    }
  });
})();
