import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { CASES, SIDE, SKILLS, CERTS } from '../../src/site/data.js';
import { wrap } from '../og.mjs';

const root = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const pages = new Set(['/', '/work/', '/skills/', '/lab/', ...CASES.map((c) => `/work/${c.slug}/`)]);
const anchors = new Set(SIDE.map((p) => `/work/#${p.id}`));

test('every skill links to at least one page or project that exists', () => {
  for (const [group, rows] of SKILLS) {
    assert.ok(rows.length, group);
    for (const [skill, what, proof] of rows) {
      assert.ok(what, skill);
      assert.ok(proof.length, `${skill} has no proof`);
      for (const href of proof) assert.ok(pages.has(href) || anchors.has(href), `${skill}: ${href}`);
    }
  }
});

test('every case study has the five parts and outcome numbers', () => {
  for (const c of CASES) {
    for (const key of ['problem', 'constraints', 'did', 'outcome', 'next']) {
      assert.ok(c.shape[key]?.length, `${c.slug} ${key}`);
    }
    assert.ok(c.shape.numbers.length >= 2, `${c.slug} numbers`);
    for (const [n] of c.shape.numbers) assert.match(n, /\d/, `${c.slug} number ${n}`);
    assert.ok(c.evidence.length || c.evidenceNote, `${c.slug} evidence`);
  }
});

test('the case page renders the five labels in order', () => {
  const src = read('src/pages/Case.jsx');
  const order = ['Problem', 'Constraints', 'What I did', 'Outcome', "What I'd do next"].map((l) => src.indexOf(`'${l}'`) >= 0 ? src.indexOf(`'${l}'`) : src.indexOf(`"${l}"`));
  assert.ok(order.every((i) => i > 0), 'all labels present');
  assert.deepEqual([...order].sort((a, b) => a - b), order);
});

test('no certification is claimed as earned', () => {
  assert.deepEqual(CERTS.map((c) => c.word), ['studying now', 'next', 'after that']);
  for (const c of CERTS) assert.ok(c.status !== 'running', c.name);
});

test('no colour literal outside the token blocks', () => {
  const css = read('src/site/site.css').replace(/:root\{[^}]*\}/g, '');
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i, 'site.css');
  assert.doesNotMatch(read('src/site/portfolio.css'), /#[0-9a-f]{3,8}\b/i, 'portfolio.css');
  const dirs = ['src/site', 'src/pages'];
  for (const d of dirs) {
    for (const f of readdirSync(new URL(d, root)).filter((f) => f.endsWith('.jsx'))) {
      assert.doesNotMatch(read(`${d}/${f}`), /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?!-)/i, `${d}/${f}`);
    }
  }
});

test('no em or en dashes in site content', () => {
  for (const f of ['src/site/data.js', 'src/entry-server.jsx', ...readdirSync(new URL('src/pages', root)).map((f) => `src/pages/${f}`)]) {
    assert.doesNotMatch(read(f), /[–—]/, f);
  }
});

test('social card titles wrap and truncate', () => {
  assert.deepEqual(wrap('one two three', 7, 3), ['one two', 'three']);
  assert.deepEqual(wrap('aaa bbb ccc ddd', 3, 2), ['aaa', '…']);
});
