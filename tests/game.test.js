import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK, CONFUSABLE } from '../questions.js';
import { norm, isCorrect, variants } from '../match.js';
import { newGame, reduce, alive, pickable, pickFrom } from '../engine.js';

const known = new Set([...BANK.map(q => norm(q.a[0].replace('~', ''))), ...CONFUSABLE.map(norm)]);
const ok = (g, ...a) => isCorrect(g, a, known);

test('sprawdzanie odpowiedzi', () => {
  assert(ok('warszwa', 'Warszawa')); assert(ok('lodz', 'Łódź')); assert(ok('mickiewicz', '~Adam Mickiewicz')); assert(ok('Mickiewicz Adam', '~Adam Mickiewicz'));
  assert(ok('siedem', '7')); assert(ok('tysiąc czterysta dziesięć', '1410')); assert(ok('w 1410 roku', '1410')); assert(ok('1 000', '1000')); assert(ok('dwadzieścia cztery', '24'));
  assert(!ok('1411', '1410')); assert(!ok('Litwa', 'Łotwa')); assert(!ok('Irak', 'Iran')); assert(!ok('Austria', 'Australia')); assert(!ok('', 'Oslo')); assert(!ok('Adam', '~Adam Mickiewicz')); assert(!ok('constructor', 'Oslo'));
});

test('baza pytań', () => {
  assert(BANK.length > 1900);
  assert.equal(new Set(BANK.map(q => q.t)).size, BANK.length, 'powtórzone pytanie');
  for (const q of BANK) {
    assert(q.k && q.t && q.a.length && q.a.every(a => a.trim() && !a.includes('  ')), q.t);
    assert(/[?”.…]$/.test(q.t), q.t);
    for (const a of q.a) assert(isCorrect(a.replace('~', ''), q.a, known), q.t + ' ' + a);
    for (const v of variants(q.a)) assert(v, q.t);
  }
});

test('pytania nie powtarzają się, dopóki baza się nie skończy', () => {
  assert.equal(new Set(BANK.map((_, i) => pickFrom(BANK, 123, i).t)).size, BANK.length);
});

function setup(n, final = 20) {
  const ctx = { now: 0, rnd: Math.random, pick: () => ({ t: '?', a: ['tak'], k: 'x' }), check: g => g === 'tak' };
  let s = newGame('p0', 'P0', { time: 20, final }, { seed: 1, cur: 0 });
  for (let i = 1; i < n; i++) s = reduce(s, { type: 'join', id: 'p' + i, name: 'P' + i }, ctx);
  return { ctx, s: reduce(s, { type: 'start', id: 'p0' }, ctx) };
}
const step = (s, ctx, skill, quit = 0) => {
  const go = a => { const n = reduce(s, { v: s.v, ...a }, ctx); assert(n, JSON.stringify([a, s.phase, s.stage])); return n; };
  const c = s.order.filter(i => !s.players[i].left);
  if (c.length && Math.random() < quit) { return go({ type: 'leave', id: c[Math.floor(Math.random() * c.length)] }); }
  ctx.now = Math.max(ctx.now, s.dl);
  if (s.phase === 'ask' && Math.random() < .9) return go({ type: 'answer', id: s.turn, given: Math.random() < skill ? 'tak' : 'nie' });
  if (s.phase === 'buzz' && alive(s).length && Math.random() < .9) return go({ type: 'buzz', id: alive(s)[0] });
  if (s.phase === 'pick' && !s.players[s.turn].out && Math.random() < .9) return go({ type: 'pick', id: s.turn, who: pickable(s)[0] });
  if (s.phase === 'reveal' && !s.dl) return go({ type: 'next' });
  return go({ type: 'timeout' });
};

test('pełne partie dla 2–10 graczy zawsze się kończą', () => {
  for (let n = 2; n <= 10; n++) for (const skill of [0, .3, .6, .95, 1]) for (const quit of [0, .02]) for (let r = 0; r < 25; r++) {
    let { s, ctx } = setup(n), i = 0; const seen = new Set();
    // Przy samych błędach etap 1 powtarza się bez końca, więc po chwili ktoś zaczyna wiedzieć.
    while (s.phase !== 'end' && i++ < 3000) {
      seen.add(s.stage);
      if (s.stage === 1 && n < 7) assert(Object.values(s.players).every(p => p.left || !p.out));
      if (!quit && s.stage === 3 && s.phase === 'intro') assert(alive(s).length >= 2 && alive(s).length <= 3);
      s = step(s, ctx, i > 500 ? .5 : skill, quit);
      assert(JSON.stringify(s).length < 6000);
    }
    assert.equal(s.phase, 'end');
    if (!quit) { assert(s.winners.length >= 1); if (n <= 3) assert(!seen.has(2)); if (n >= 4 && n <= 6) assert(seen.has(2) && seen.has(3)); }
    if (s.order.some(x => !s.players[x].left)) assert.equal(reduce(s, { type: 'again' }, ctx).phase, 'lobby');
  }
});

test('niedozwolone ruchy są odrzucane', () => {
  let { s, ctx } = setup(4);
  s = reduce(s, { type: 'next' }, ctx);
  const other = s.order.find(i => i !== s.turn);
  assert.equal(reduce(s, { type: 'answer', id: other, given: 'tak', v: s.v }, ctx), null);
  assert.equal(reduce(s, { type: 'answer', id: s.turn, given: 'tak', v: s.v - 1 }, ctx), null);
  assert.equal(reduce(s, { type: 'timeout', v: s.v }, ctx), null);
  assert.equal(reduce(s, { type: 'join', id: 'x', name: 'X' }, ctx), null);
});

test('uznana odpowiedź nie zabiera szansy', () => {
  let { s, ctx } = setup(2);
  s = reduce(s, { type: 'next' }, ctx); const who = s.turn;
  s = reduce(s, { type: 'answer', id: who, given: 'taak' }, ctx); assert(!s.last.ok);
  assert.equal(s.dl, null, 'zegar stoi przy odrzuconej odpowiedzi');
  assert.equal(reduce(s, { type: 'timeout', v: s.v }, { ...ctx, now: 1e9 }), null);
  s = reduce(s, { type: 'accept', id: 'p0' }, ctx); s = reduce(s, { type: 'next' }, ctx);
  assert.equal(s.players[who].c, 3);
});

test('przerwa zatrzymuje grę i oddaje pozostały czas', () => {
  let { s, ctx } = setup(3);
  s = reduce(s, { type: 'next' }, ctx);
  const left = s.dl - 5000, who = s.turn;
  s = reduce(s, { type: 'pause' }, { ...ctx, now: 5000 });
  assert.equal(s.dl, null);
  for (const a of [{ type: 'answer', id: who, given: 'tak' }, { type: 'timeout' }, { type: 'next' }, { type: 'pause' }]) assert.equal(reduce(s, a, { ...ctx, now: 1e9 }), null);
  const back = reduce(s, { type: 'resume' }, { ...ctx, now: 1e6 });
  assert.equal(back.dl, 1e6 + left); assert.equal(back.paused, undefined); assert.equal(back.q.t, s.q.t);
  const gone = reduce(reduce(s, { type: 'leave', id: who }, ctx), { type: 'resume' }, { ...ctx, now: 1e6 });
  assert.equal(gone.dl, 1e6 + 3000);
  // Przerwa podczas narady nad odpowiedzią nie uruchamia zegara.
  let d = reduce(back, { type: 'answer', id: who, given: 'nie' }, ctx);
  d = reduce(reduce(d, { type: 'pause' }, ctx), { type: 'resume' }, ctx);
  assert.equal(d.dl, null); assert(reduce(d, { type: 'accept' }, ctx));
});

test('grę zaczyna tylko host', () => {
  const ctx = { now: 1e9, rnd: Math.random };
  const s = reduce(newGame('h', 'Host', { time: 20, final: 20 }, { seed: 1, cur: 0 }), { type: 'join', id: 'g', name: 'Gość' }, ctx);
  for (const type of ['start', 'timeout', 'next']) assert.equal(reduce(s, { type, id: 'g' }, ctx), null);
  assert.equal(reduce(s, { type: 'timeout', id: 'h' }, ctx), null);
  assert.equal(reduce(s, { type: 'start', id: 'h' }, ctx).phase, 'intro');
  assert.equal(reduce(s, { type: 'leave', id: 'h' }, ctx).host, 'g');
});
