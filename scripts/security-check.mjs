import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const config = JSON.parse(read('vercel.json'));
const globalRule = config.headers.find(rule => rule.source === '/(.*)');
const headers = Object.fromEntries(globalRule.headers.map(({ key, value }) => [key.toLowerCase(), value]));
const csp = Object.fromEntries(headers['content-security-policy'].split(';').map(directive => {
  const [name, ...values] = directive.trim().split(/\s+/);
  return [name, values];
}));

test('global response headers enforce the browser security policy', () => {
  assert.deepEqual(csp['default-src'], ["'self'"]);
  assert.deepEqual(csp['script-src'], ["'self'"]);
  assert.deepEqual(csp['script-src-attr'], ["'none'"]);
  assert.deepEqual(csp['frame-src'], ["https://aba-companion.vercel.app", "https://orbit-neon-tau.vercel.app"]);
  assert.deepEqual(csp['frame-ancestors'], ["'none'"]);
  assert.deepEqual(csp['object-src'], ["'none'"]);
  assert.deepEqual(csp['form-action'], ["'none'"]);
  assert.deepEqual(csp['base-uri'], ["'self'"]);
  assert.equal(headers['x-content-type-options'], 'nosniff');
  assert.equal(headers['x-frame-options'], 'DENY');
  assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'usb']) {
    assert.ok(headers['permissions-policy'].includes(feature + '=()'));
  }
});

test('HTML pages use only same-origin executable scripts and no inline handlers', () => {
  for (const file of ['public/starlight.html', 'index.html']) {
    const html = read(file);
    assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i);
    for (const [, attrs, content] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/type="application\/ld\+json"/.test(attrs)) {
        assert.doesNotThrow(() => JSON.parse(content));
      } else {
        assert.match(attrs, /\bsrc="\/(?!\/)/);
        assert.equal(content.trim(), '');
      }
    }
  }
});

test('homepage scripts remain valid and do not use HTML-injection sinks', () => {
  const source = read('public/starlight.js');
  assert.doesNotThrow(() => new vm.Script(source));
  assert.doesNotMatch(source, /\.(?:innerHTML|outerHTML)\s*=|\binsertAdjacentHTML\s*\(|\beval\s*\(|\bdocument\.write\s*\(/);
  assert.match(read('public/starlight.html'), /<script src="\/starlight\.js" defer><\/script>/);
  assert.match(source, /image\.alt=company;image\.src=marks\[i\];roleLabel\.textContent=role/);
  assert.match(source, /label\.replaceChildren\(/);
});

test('environment files and private key formats are excluded from Git', () => {
  for (const filename of ['.env', '.env.production', 'dev.pem', 'private.key', 'client.p12', 'cert.pfx']) {
    assert.equal(execFileSync('git', ['check-ignore', filename], { encoding: 'utf8' }).trim(), filename);
  }
});

test('production build retains the homepage script and all project routes', () => {
  assert.ok(existsSync(new URL('../dist', import.meta.url)), 'Run npm run build first');
  assert.equal(read('dist/starlight.js'), read('public/starlight.js'));
  assert.equal(read('dist/starlight.html'), read('public/starlight.html'));
  for (const file of ['index.html', 'orbit.html', 'growthmind.html', 'aba-companion.html']) {
    assert.ok(existsSync(new URL('../dist/' + file, import.meta.url)), file + ' missing');
  }
  for (const file of readdirSync(new URL('../dist', import.meta.url), { recursive: true })) {
    assert.doesNotMatch(file, /(^|[\\/])\.env(?:\.|$)|\.(?:pem|key|p12|pfx)$/i);
  }
});
