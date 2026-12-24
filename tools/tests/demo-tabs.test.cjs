const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const source = fs.readFileSync(path.join(__dirname, '../../theme/minimal-brutalism.js'), 'utf8');

function demonstration(id, views = ['pov', 'observer'], rendererLabels = false, clients = ['standard', 'clientview']) {
  const labels = rendererLabels ? ' data-standard-label="No client mod" data-clientview-label="Crisp client mod" data-tab-label="Renderer for this demonstration"' : '';
  return `<div class="wormholes-demo" data-demo="${id}"${labels}>${clients.map(client =>
    `<div class="wormholes-demo-variant" data-client="${client}"><p>${client}</p>` + views.map(view =>
      `<video src="/wormholes-assets/demos/${id}-${client}-${view}.webm" controls></video>`).join('') + '</div>').join('')}</div>`;
}

async function page(t, perspective, single = false, reducedMotion = false, rendererLabels = false, nativeOnly = false) {
  const dom = new JSDOM('<div id="root"><div class="v-application"><main class="v-main"><div class="contents">'
    + ['wand-creation', 'rune-creation', 'portal-linking'].map(id => demonstration(id, single && id !== 'portal-linking' ? ['pov'] : ['pov', 'observer'], rendererLabels)).join('')
    + (nativeOnly ? demonstration('gravity', ['pov', 'observer'], false, ['clientview']) : '')
    + '<div class="adapt-demo"><video src="/adapt-assets/demo-pov.webm"></video><video src="/adapt-assets/demo-observer.webm"></video></div>'
    + '<div class="gloss-demo"><p>Inventory menus. Minecraft client. Silent capture.</p><video src="/gloss-assets/demos/inventory-menus-pov.webm" aria-label="Inventory menus in Minecraft"></video></div>'
    + '<div class="gloss-demo"><p>Menu authoring. Browser editor. Silent capture.</p><video src="/gloss-assets/demos/menu-editor.webm" aria-label="Menu authoring in the browser editor"></video></div>'
    + '<div class="animus-demo"><p>Wand selection. Minecraft client.</p><video src="/animus-assets/tutorial/03-wand-selection-ingame.webm" aria-label="Selecting NPCs with the wand"></video></div>'
    + '<div class="animus-demo"><p>Pairing. Browser editor.</p><video src="/animus-assets/tutorial/01-pair-server-editor.webm" aria-label="Pairing the web editor"></video></div>'
    + '<p><img src="https://media.volmitsoftware.com/iris-assets/studio/first/start.webp" alt="The start page"></p>'
    + '<div class="studio-demo"><p>Create a dimension.</p><video src="/iris-assets/studio/course/create-editor.webm" aria-label="Creating a dimension in Iris Studio"></video></div>'
    + '</div></main></div></div>', { url: 'https://example.test/wormholes/03-building-portals', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  window.matchMedia = (query) => ({ matches: reducedMotion && query === '(prefers-reduced-motion: reduce)', media: query });
  if (perspective) window.localStorage.setItem('adapt-demo-perspective', perspective);
  const observers = [];
  window.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; observers.push(this); }
    observe() {}
    unobserve() {}
  };
  window.MutationObserver = class { observe() {} disconnect() {} };
  window.requestAnimationFrame = callback => window.setTimeout(callback, 0);
  window.cancelAnimationFrame = id => window.clearTimeout(id);
  window.fetch = () => new Promise(() => {});
  Object.defineProperty(window.document, 'readyState', { value: 'complete' });
  Object.defineProperty(window.document, 'hidden', { value: false, configurable: true });
  for (const video of window.document.querySelectorAll('video')) {
    let paused = true;
    Object.defineProperty(video, 'paused', { get: () => paused });
    video.play = () => { paused = false; video.dispatchEvent(new window.Event('play')); return Promise.resolve(); };
    video.pause = () => { paused = true; video.dispatchEvent(new window.Event('pause')); };
  }
  window.eval(source);
  await new Promise(resolve => setTimeout(resolve, 20));
  return {
    window,
    demos: [...window.document.querySelectorAll('.wormholes-demo')],
    visible(container, value) {
      for (const observer of observers) observer.callback([{ target: container, isIntersecting: value, intersectionRatio: value ? 1 : 0 }]);
    }
  };
}

test('each demonstration mounts independent client tabs and paired perspectives', async t => {
  const { window, demos } = await page(t);
  for (const demo of demos) {
    const clients = [...demo.querySelectorAll(':scope > .demo-header [role="tab"]')];
    assert.deepEqual(clients.map(tab => tab.textContent), ['No client mod', 'Client mod']);
    assert.equal(demo.querySelectorAll('[role="tablist"]').length, 1);
    assert.equal(demo.querySelectorAll('[role="tab"]').length, 2);
    assert.equal(clients[0].getAttribute('aria-selected'), 'true');
    assert.equal(clients[1].getAttribute('aria-selected'), 'false');
    for (const tab of demo.querySelectorAll('[role="tab"]')) {
      const panel = window.document.getElementById(tab.getAttribute('aria-controls'));
      assert.equal(panel.getAttribute('aria-labelledby'), tab.id);
    }
    assert.equal(demo.querySelectorAll('video').length, 4);
    for (const video of demo.querySelectorAll('video')) {
      assert.equal(video.muted, true);
      assert.equal(video.defaultMuted, true);
      assert.equal(video.loop, true);
      assert.equal(video.playsInline, true);
      assert.equal(video.autoplay, false);
      assert.equal(video.preload, 'none');
    }
  }
  demos[0].querySelectorAll(':scope > .demo-header button')[1].click();
  assert.equal(demos[0].querySelector('[data-client="clientview"]').hidden, false);
  assert.equal(demos[1].querySelector('[data-client="clientview"]').hidden, true);
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(demos[0].querySelectorAll(':scope > .demo-header').length, 1);
  assert.equal(window.document.querySelectorAll('.adapt-demo .demo-tab').length, 2);
});

test('renderer comparisons keep their labels and first-person-only view', async t => {
  const { demos, visible } = await page(t, 'third-person', true, false, true);
  const demo = demos[0];
  const tabs = [...demo.querySelectorAll('[role="tab"]')];
  assert.deepEqual(tabs.map(tab => tab.textContent), ['No client mod', 'Crisp client mod']);
  assert.equal(demo.querySelector('[role="tablist"]').getAttribute('aria-label'), 'Renderer for this demonstration');
  assert.equal(demo.querySelector('select'), null);
  visible(demo, true);
  assert.equal(demo.querySelector('[data-client="standard"] video').paused, false);
  tabs[1].click();
  assert.equal(demo.querySelector('[data-client="standard"] video').paused, true);
  assert.equal(demo.querySelector('[data-client="clientview"] video').paused, false);
  assert.equal(demo.querySelector('[data-client="clientview"] video').getAttribute('aria-label'), 'Crisp client mod, first person demonstration');
});

test('single-view Gloss clips preserve labels and play independently of saved perspective', async t => {
  const { window, visible } = await page(t, 'third-person');
  const demos = [...window.document.querySelectorAll('.gloss-demo')];
  for (const demo of demos) {
    const video = demo.querySelector('video');
    const label = video.getAttribute('aria-label');
    assert.equal(demo.classList.contains('demo-ready'), true);
    assert.equal(demo.querySelector('.demo-header'), null);
    assert.equal(demo.querySelector('[role="tablist"]'), null);
    visible(demo, true);
    assert.equal(video.parentElement.hidden, false);
    assert.equal(video.paused, false);
    assert.equal(video.getAttribute('aria-label'), label);
    visible(demo, false);
    assert.equal(video.paused, true);
    visible(demo, true);
    assert.equal(video.paused, false);
  }
});

test('single-view Animus clips mount in-game and editor footage without tabs', async t => {
  const { window, visible } = await page(t, 'third-person');
  const demos = [...window.document.querySelectorAll('.animus-demo')];
  assert.equal(demos.length, 2);
  for (const demo of demos) {
    const video = demo.querySelector('video');
    const label = video.getAttribute('aria-label');
    assert.equal(demo.classList.contains('demo-ready'), true);
    assert.equal(demo.querySelector('[role="tablist"]'), null);
    assert.equal(video.paused, true);
    visible(demo, true);
    assert.equal(video.paused, false);
    assert.equal(video.muted, true);
    assert.equal(video.loop, true);
    assert.equal(video.getAttribute('aria-label'), label);
    visible(demo, false);
    assert.equal(video.paused, true);
  }
});

test('Studio clips mount without tabs and play while visible', async t => {
  const { window, visible } = await page(t, 'third-person');
  const demo = window.document.querySelector('.studio-demo');
  const video = demo.querySelector('video');
  assert.equal(demo.classList.contains('demo-ready'), true);
  assert.equal(demo.querySelector('[role="tablist"]'), null);
  visible(demo, true);
  assert.equal(video.paused, false);
  visible(demo, false);
  assert.equal(video.paused, true);
});

test('Studio pictures open at full size', async t => {
  const { window } = await page(t);
  const link = window.document.querySelector('img[src$="start.webp"]').parentElement;
  assert.equal(link.tagName, 'A');
  assert.equal(link.href, 'https://media.volmitsoftware.com/iris-assets/studio/first/start.webp');
  assert.equal(link.target, '_blank');
});

test('keyboard navigation selects client tabs and the camera uses a separate selector', async t => {
  const { window, demos } = await page(t);
  const clientTabs = demos[0].querySelector(':scope > .demo-header [role="tablist"]');
  assert.ok(clientTabs, 'Client controls must expose a tablist');
  clientTabs.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
  assert.equal(window.document.activeElement.textContent, 'Client mod');
  assert.equal(window.document.activeElement.tabIndex, 0);
  const variant = demos[0].querySelector('[data-client="clientview"]');
  const camera = demos[0].querySelector('select');
  assert.ok(camera, 'Camera control must exist independently of the client tabs');
  camera.value = 'third-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(variant.querySelector('video[src$="-pov.webm"]').parentElement.hidden, true);
  assert.equal(variant.querySelector('video[src$="-observer.webm"]').parentElement.hidden, false);
});

test('inactive client, inactive perspective, offscreen, and background clips pause', async t => {
  const { window, demos, visible } = await page(t);
  const demo = demos[0];
  const first = demo.querySelector('video[src$="standard-pov.webm"]');
  const third = demo.querySelector('video[src$="standard-observer.webm"]');
  visible(demo, true);
  assert.equal(first.paused, false);
  assert.equal(first.autoplay, true);
  assert.equal(first.preload, 'metadata');
  assert.equal(third.paused, true);
  assert.equal(third.autoplay, false);
  assert.equal(third.preload, 'none');
  const camera = demo.querySelector('select');
  camera.value = 'third-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(first.paused, true);
  assert.equal(third.paused, false);
  demo.querySelectorAll(':scope > .demo-header button')[1].click();
  assert.equal(third.paused, true);
  const modded = demo.querySelector('video[src$="clientview-observer.webm"]');
  assert.equal(modded.paused, false);
  visible(demo, false);
  assert.equal(modded.paused, true);
  assert.equal(modded.autoplay, false);
  visible(demo, true);
  assert.equal(modded.paused, false);
  Object.defineProperty(window.document, 'hidden', { value: true, configurable: true });
  window.document.dispatchEvent(new window.Event('visibilitychange'));
  assert.equal(modded.paused, true);
});

test('an Adapt clip recovers a pending seek after buffering without resuming a paused video', async t => {
  const { window, visible } = await page(t);
  const container = window.document.querySelector('.adapt-demo');
  visible(container, true);
  const video = container.querySelector('video');
  video.pause();
  video.currentTime = 8.316;
  Object.defineProperties(video, {
    seeking: { value: true },
    readyState: { value: video.HAVE_ENOUGH_DATA },
    duration: { value: 15.4 }
  });
  const timers = [];
  window.setTimeout = callback => timers.push(callback);
  video.dispatchEvent(new window.Event('suspend'));
  assert.equal(video.currentTime, 8.316);
  assert.equal(timers.length, 1);
  timers[0]();
  assert.ok(video.currentTime > 8.316 && video.currentTime < 8.318);
  assert.equal(video.paused, true);
});

test('Adapt leaves completed, superseded, unbuffered and offscreen seeks alone', async t => {
  const { window, visible } = await page(t);
  const container = window.document.querySelector('.adapt-demo');
  const video = container.querySelector('video');
  Object.defineProperties(video, {
    seeking: { value: true, writable: true },
    readyState: { value: video.HAVE_ENOUGH_DATA, writable: true },
    duration: { value: 12.7 }
  });
  const timers = [];
  window.setTimeout = callback => timers.push(callback);
  for (const change of [
    () => { video.seeking = false; },
    () => { video.currentTime = 2; },
    () => { video.readyState = video.HAVE_METADATA; },
    () => { visible(container, false); },
    () => { container.remove(); }
  ]) {
    visible(container, true);
    video.seeking = true;
    video.readyState = video.HAVE_ENOUGH_DATA;
    video.currentTime = 6.858;
    video.dispatchEvent(new window.Event('suspend'));
    change();
    const target = video.currentTime;
    for (const callback of timers.splice(0)) callback();
    assert.equal(video.currentTime, target);
  }
});

test('Wormholes shares Adapt perspective selection and remembers it across pages', async t => {
  const { window, demos, visible } = await page(t);
  for (const demo of demos) visible(demo, true);
  const adapt = window.document.querySelector('.adapt-demo');
  visible(adapt, true);
  const camera = demos[0].querySelector('select');
  camera.value = 'third-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(window.localStorage.getItem('adapt-demo-perspective'), 'third-person');
  for (const demo of demos) {
    assert.equal(demo.querySelector('video[src$="standard-pov.webm"]').paused, true);
    assert.equal(demo.querySelector('video[src$="standard-observer.webm"]').paused, false);
    assert.equal(demo.querySelector('select').value, 'third-person');
  }
  assert.equal(adapt.querySelectorAll('.demo-tab')[1].getAttribute('aria-selected'), 'true');
  demos[0].querySelectorAll(':scope > .demo-header button')[1].click();
  assert.equal(demos[0].querySelector('video[src$="clientview-observer.webm"]').paused, false);
  adapt.querySelectorAll('.demo-tab')[0].click();
  assert.equal(demos[0].querySelector('select').value, 'first-person');
  assert.equal(demos[0].querySelector('video[src$="clientview-pov.webm"]').paused, false);
  const restored = await page(t, 'third-person');
  assert.equal(restored.demos[0].querySelector('select').value, 'third-person');
});


test('first-person-only demonstrations play with a saved observer preference and omit camera controls', async t => {
  const { window, demos, visible } = await page(t, 'third-person', true);
  for (const demo of demos.slice(0, 2)) {
    assert.equal(demo.classList.contains('demo-ready'), true);
    assert.equal(demo.querySelectorAll('video').length, 2);
    assert.equal(demo.querySelector('select'), null);
    visible(demo, true);
    const first = demo.querySelector('video[src$="standard-pov.webm"]');
    assert.equal(first.parentElement.hidden, false);
    assert.equal(first.paused, false);
    demo.querySelectorAll(':scope > .demo-header button')[1].click();
    assert.equal(first.paused, true);
    assert.equal(demo.querySelector('video[src$="clientview-pov.webm"]').paused, false);
  }
  const camera = demos[2].querySelector('select');
  camera.value = 'first-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  camera.value = 'third-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(demos[0].querySelector('video[src$="clientview-pov.webm"]').parentElement.hidden, false);
});

test('visible demonstrations autoplay muted and loop even with reduced motion enabled', async t => {
  const { window, demos, visible } = await page(t, 'third-person', false, true);
  const clips = [...window.document.querySelectorAll('.adapt-demo, .gloss-demo')];
  for (const container of [...demos, ...clips]) visible(container, true);
  for (const container of [...demos, ...clips]) {
    const playing = [...container.querySelectorAll('video')].filter(video => !video.paused);
    assert.equal(playing.length, 1);
    assert.equal(playing[0].autoplay, true);
    assert.equal(playing[0].muted, true);
    assert.equal(playing[0].defaultMuted, true);
    assert.equal(playing[0].loop, true);
    assert.equal(playing[0].playsInline, true);
  }
  demos[0].querySelectorAll(':scope > .demo-header button')[1].click();
  const camera = demos[0].querySelector('select');
  camera.value = 'first-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  clips[0].querySelectorAll('.demo-tab')[1].click();
  for (const container of [...demos, ...clips]) {
    visible(container, false);
    visible(container, true);
  }
  for (const container of [...demos, ...clips]) {
    assert.equal([...container.querySelectorAll('video')].filter(video => !video.paused).length, 1);
  }
});

test('autoplay preserves a manual pause across visibility changes', async t => {
  const { window, demos, visible } = await page(t, undefined, false, true);
  const containers = [demos[0], window.document.querySelector('.adapt-demo'), ...window.document.querySelectorAll('.gloss-demo')];
  for (const container of containers) {
    visible(container, true);
    const video = container.querySelector('video');
    assert.equal(video.paused, false);
    visible(container, false);
    assert.equal(video.paused, true);
    visible(container, true);
    assert.equal(video.paused, false);
    video.pause();
    visible(container, false);
    visible(container, true);
    assert.equal(video.paused, true);
    assert.equal(video.autoplay, false);
    assert.equal(video.preload, 'metadata');
    assert.ok([...container.querySelectorAll('video')].every(clip => clip.paused));
    await video.play();
    assert.equal(video.paused, false);
  }
});


test('native-only demonstrations expose the client heading and camera without fabricated client tabs', async t => {
  const { window, demos, visible } = await page(t, 'third-person', false, false, false, true);
  const demo = demos.find(container => container.dataset.demo === 'gravity');
  assert.equal(demo.classList.contains('demo-ready'), true);
  assert.equal(demo.querySelectorAll('[role="tablist"]').length, 0);
  assert.equal(demo.querySelectorAll('[role="tab"]').length, 0);
  assert.equal(demo.querySelector('[data-client="standard"]'), null);
  assert.equal(demo.querySelector('.demo-header > span').textContent, 'Client mod');
  const camera = demo.querySelector('select');
  assert.equal(camera.value, 'third-person');
  visible(demo, true);
  const first = demo.querySelector('video[src$="-pov.webm"]');
  const third = demo.querySelector('video[src$="-observer.webm"]');
  assert.equal(first.paused, true);
  assert.equal(third.paused, false);
  camera.value = 'first-person';
  camera.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(first.paused, false);
  assert.equal(third.paused, true);
  assert.equal(window.localStorage.getItem('adapt-demo-perspective'), 'first-person');
  for (const paired of demos.filter(container => container !== demo)) {
    assert.equal(paired.querySelectorAll('[role="tab"]').length, 2);
    assert.equal(paired.querySelector('select').value, 'first-person');
  }
});
