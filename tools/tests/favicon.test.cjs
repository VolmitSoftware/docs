const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const root = path.join(__dirname, '../..');
const source = fs.readFileSync(path.join(root, 'theme/minimal-brutalism.js'), 'utf8');

test('the theme replaces the Wiki.js favicons with the Volmit icons', async t => {
  const dom = new JSDOM(`<!doctype html><html><head>
    <link rel="apple-touch-icon" sizes="180x180" href="/_assets/favicons/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/_assets/favicons/favicon-32x32.png">
    <link rel="mask-icon" href="/_assets/favicons/safari-pinned-tab.svg" color="#1976d2">
    <link rel="manifest" href="/_assets/manifest.json">
  </head><body><div id="root"><div class="v-application"></div></div></body></html>`,
  { url: 'https://docs.test/login', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const { document } = window;
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.requestAnimationFrame = callback => window.setTimeout(callback, 0);
  window.cancelAnimationFrame = id => window.clearTimeout(id);
  window.fetch = async () => ({ ok: false, status: 404 });
  window.eval(source);

  const icons = [...document.head.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"]')]
    .map(link => [link.rel, link.getAttribute('sizes'), new URL(link.href).pathname]);
  assert.deepEqual(icons, [
    ['icon', '16x16', '/home-assets/favicon-16.png'],
    ['icon', '32x32', '/home-assets/favicon-32.png'],
    ['icon', '192x192', '/home-assets/favicon-192.png'],
    ['apple-touch-icon', '180x180', '/home-assets/favicon-180.png']
  ]);
  assert.ok(document.head.querySelector('link[rel="manifest"]'));
  for (const [, , file] of icons) {
    assert.ok(fs.existsSync(path.join(root, file)), file + ' exists');
  }
});
