import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = new URL('../experiments/design-system-v1/', import.meta.url);
test('Design System v2 mantém a base visual do Rachaí e a biblioteca offline', () => {
  const current = new URL('../experiments/design-system/', import.meta.url);
  execFileSync(process.execPath, [fileURLToPath(new URL('build.mjs', current)), '--check']);
  const html = readFileSync(new URL('index.html', current), 'utf8');
  const source = readFileSync(new URL('../rachai/comanda.css', current), 'utf8');
  assert.doesNotMatch(html, /(?:src=|url\()["']?https?:|<path d="undefined"/);
  assert.match(html, /font-family:"DM Sans";src:url\("data:font\/woff2;base64,/);
  assert.equal(html.match(/<article id=/g).length, 11);
  assert.equal(html.match(/<button data-icon=/g).length, 37);
  assert.equal(html.match(/data-palette="/g).length, 2);
  for (const theme of ['Light', 'Dark']) {
    assert.ok(html.includes('data-palette="' + theme + '"'));
    const dark = theme === 'Dark';
    const reference = source.split(':root[data-layout="comanda"]' + (dark ? '[data-tema="escuro"]' : '') + ' {')[1].split('}')[0];
    const styles = html.split(dark ? '.pb[data-theme="Dark"]{' : '.pb{')[1].split('}')[0];
    const mapping = {bg:'papel', surface:'folha', ink:'tinta', text:'tinta-2', accent:'caneta', good:'receber', bad:'pagar'};
    for (let i=0;i<6;i++) mapping['p'+i]='p'+i;
    for (const [key, original] of Object.entries(mapping)) {
      const hex = reference.split('--'+original+': ')[1].split(';')[0];
      assert.ok(styles.includes('--'+key+':'+hex+';'), theme+' '+key);
    }
  }
});

test('Galeria v1 offline atualizada com os três temas, cartões e ícones', () => {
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
