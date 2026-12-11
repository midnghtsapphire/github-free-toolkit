'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('Playwright QA pack is pinned to @playwright/test 1.66.0', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8'));
  assert.equal(manifest.devDependencies['@playwright/test'], '1.66.0');
  assert.equal(manifest.devDependencies['@axe-core/playwright'], '4.14.1');
  assert.equal(lock.packages['node_modules/@playwright/test'].version, '1.66.0');
  assert.equal(lock.packages['node_modules/playwright'].version, '1.66.0');
  assert.equal(lock.packages['node_modules/playwright-core'].version, '1.66.0');
});
