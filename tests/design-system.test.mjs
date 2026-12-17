import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = new URL('../experiments/design-system/', import.meta.url);
test('Galeria offline atualizada com os três temas, cartões e ícones', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('build.mjs', dir)), '--check']);
  const html = readFileSync(new URL('index.html', dir), 'utf8');
  assert.doesNotMatch(html, /(?:src=|url\()["']?https?:|<path d="undefined"/);
  assert.match(html, /data:font\/woff2;base64,/);
  for (const theme of ['Cream', 'Silver', 'Petrol']) {
    assert.ok(html.includes('data-palette="' + theme + '"'));
    const selector = theme === 'Cream' ? '.pb' : '.pb[data-theme="' + theme + '"]';
    assert.ok(html.includes(selector + '{\n  --bg:'), theme);
  }
  assert.match(html, /\.pb\[data-theme="Petrol"\]\{[^}]*--bg:#394446;[^}]*--ink:#dee2e3;/);
  assert.match(html, /\.pb\{[^}]*--ink:#121212;--text:var\(--ink\);[^}]*--accent:#394446;/);
  assert.equal(html.match(/<article id=/g).length, 11);
  assert.equal(html.match(/<button data-icon=/g).length, 37);
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes('id="' + id + '"'), id);
});
