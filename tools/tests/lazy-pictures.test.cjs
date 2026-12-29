const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const source = fs.readFileSync(path.join(__dirname, '../../theme/minimal-brutalism.js'), 'utf8');

test('pictures with a set size load on demand', t => {
  const dom = new JSDOM(`<div id="root"><page><template slot="contents"><div v-pre="true">
    <img src="/sized.webp" alt="Sized" width="640" height="360"><img src="/plain.webp" alt="Plain">
  </div></template></page></div>`, { url: 'https://docs.test/iris/biomes/gallery', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.requestAnimationFrame = callback => window.setTimeout(callback, 0);
  window.cancelAnimationFrame = id => window.clearTimeout(id);
  window.fetch = async () => ({ ok: false, status: 404 });
  window.eval(source);
  window.document.dispatchEvent(new window.Event('readystatechange'));

  const [sized, plain] = window.document.querySelector('template').content.querySelectorAll('img');
  assert.equal(sized.getAttribute('loading'), 'lazy');
  assert.equal(sized.getAttribute('src'), '/sized.webp');
  assert.equal(plain.hasAttribute('loading'), false);
});
