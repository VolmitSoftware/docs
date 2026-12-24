const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const catalog = JSON.parse(readFileSync(path.join(__dirname, '../../theme/projects.json'), 'utf8'));

test('the Iris Studio guide is a section of Iris with its own groups', () => {
  assert.equal(catalog.some((project) => project.path.includes('studio')), false);
  const iris = catalog.find((project) => project.path === 'iris');
  const studio = iris.sections.find((section) => section.title === 'Iris Studio');
  assert.deepEqual(studio.groups[0], { title: '', links: [{ title: 'Iris Studio', href: '/iris/studio' }] });
  assert.ok(studio.groups.some((group) => group.title === 'The design steps'));
  const pages = studio.groups.flatMap((group) => group.links.map((link) => link.href));
  assert.ok(pages.every((href) => href === '/iris/studio' || href.startsWith('/iris/studio/')));
  assert.equal(new Set(pages).size, pages.length);
});
