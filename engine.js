// Zasady gry. Czyste funkcje: stan + akcja -> nowy stan albo null, gdy ruch jest niedozwolony.
// Każdy telefon wykonuje je w transakcji, więc gra nie zależy od jednego "głównego" urządzenia.
export const MAX = 10, CHANCES = 3;
const INTRO = 12e3, OK_SHOW = 3500, BAD_SHOW = 6500, PICK = 12e3, BUZZ = 15e3;

export const alive = s => s.order.filter(id => !s.players[id].out);
export const answerTime = s => (s.phase === 'ask' && s.stage === 3 && s.mode === 'buzz' ? Math.min(s.cfg.time, 15) : s.cfg.time) * 1000;

export function newGame(id, name, cfg, deck) {
  return { v: 1, phase: 'lobby', stage: 0, host: id, order: [id], players: { [id]: player(name) }, cfg, seed: deck.seed, cur: deck.cur };
}
const player = name => ({ n: name, c: CHANCES, p: 0, out: false });

// ctx: { now, pick(seed, cur) -> { t, a, k }, check(given, answers) -> bool, rnd() }
export function reduce(old, a, ctx) {
  if (!old) return null;
  const s = structuredClone(old), me = s.players[a.id];
  // Akcje związane z konkretnym momentem gry muszą dotyczyć aktualnej wersji stanu.
  if (a.v !== undefined && a.v !== s.v) return null;
  // W czasie przerwy można tylko wznowić grę albo wyjść.
  if (s.paused && a.type !== 'resume' && a.type !== 'leave') return null;
  s.v++;
  switch (a.type) {
    case 'join':
      if (s.phase !== 'lobby' || me || s.order.length >= MAX) return null;
      if (Object.values(s.players).some(p => p.n.toLowerCase() === a.name.toLowerCase())) return null;
      s.order.push(a.id); s.players[a.id] = player(a.name);
      return s;
    case 'leave':
      if (!me) return null;
      if (s.phase === 'lobby' || s.phase === 'end') {
        s.order = s.order.filter(i => i !== a.id); delete s.players[a.id];
        if (s.winners) s.winners = s.winners.filter(i => i !== a.id);
      } else {
        if (me.left) return null;
        me.left = me.out = true;
        if (s.turn === a.id && (s.phase === 'ask' || s.phase === 'pick')) { if (s.paused) s.paused.left = 0; else s.dl = ctx.now; }
      }
      if (s.host === a.id) s.host = s.order.find(i => !s.players[i]?.left) ?? null;
      return s;
    case 'config':
      if (s.phase !== 'lobby') return null;
      Object.assign(s.cfg, a.cfg);
      return s;
    case 'start':
      if (s.phase !== 'lobby' || s.order.length < 2 || a.id !== s.host) return null; // zaczyna wyłącznie host
      s.size = s.order.length;
      for (let i = s.order.length - 1; i > 0; i--) { const j = Math.floor(ctx.rnd() * (i + 1)); [s.order[i], s.order[j]] = [s.order[j], s.order[i]]; }
      return stage(s, 1, ctx);
    case 'answer': {
      if (s.phase !== 'ask' || s.turn !== a.id) return null;
      const given = String(a.given || '').trim().slice(0, 60);
      return reveal(s, given, ctx.check(given, s.q.a), ctx);
    }
    case 'buzz':
      if (s.phase !== 'buzz' || !me || me.out) return null;
      s.turn = a.id; s.phase = 'ask'; s.dl = ctx.now + answerTime(s);
      return s;
    case 'pick':
      if (s.phase !== 'pick' || s.turn !== a.id || !pickable(s).includes(a.who)) return null;
      s.mode = a.who === a.id ? 'self' : 'given';
      return ask(s, a.who, ctx);
    case 'accept': // sprawdzanie zawiodło: ekipa uznaje odpowiedź
      if (s.phase !== 'reveal' || s.last.ok || !s.last.given) return null;
      s.last.ok = true; s.last.forced = true; s.dl = ctx.now + OK_SHOW;
      return s;
    case 'next': // pominięcie zasad albo przejście dalej przed czasem
      return s.phase === 'intro' || s.phase === 'reveal' ? advance(s, ctx) : null;
    case 'pause':
      if (s.phase === 'lobby' || s.phase === 'end') return null;
      s.paused = { left: s.dl ? Math.max(0, s.dl - ctx.now) : null }; s.dl = null;
      return s;
    case 'resume': // wraca pozostały czas, ale nie mniej niż 3 sekundy
      if (!s.paused) return null;
      s.dl = s.paused.left === null ? null : ctx.now + Math.max(3000, s.paused.left);
      delete s.paused;
      return s;
    case 'timeout':
      return s.dl && ctx.now >= s.dl ? advance(s, ctx) : null;
    case 'again': {
      if (s.phase !== 'end') return null;
      const stay = s.order.filter(i => !s.players[i].left);
      const players = Object.fromEntries(stay.map(i => [i, player(s.players[i].n)]));
      return { v: s.v, phase: 'lobby', stage: 0, host: stay.includes(s.host) ? s.host : stay[0] ?? null, order: stay, players, cfg: s.cfg, seed: s.seed, cur: s.cur };
    }
  }
  return null;
}

// Kogo można wyznaczyć: w 2. etapie kogoś innego, w finale także siebie.
export const pickable = s => alive(s).filter(i => s.stage === 3 || i !== s.turn);

function stage(s, n, ctx) {
  s.stage = n; s.phase = 'intro'; s.dl = ctx.now + INTRO; s.turn = null; s.nom = null; s.mode = null; s.q = null; s.last = null;
  if (n === 1) { s.queue = [...alive(s), ...alive(s)]; }
  if (n === 3) { s.no = 0; for (const i of alive(s)) { s.players[i].c = CHANCES; s.players[i].p = 0; s.players[i].fin = true; } }
  return s;
}

function draw(s, ctx) { s.q = ctx.pick(s.seed, s.cur++); s.last = null; }

function ask(s, id, ctx) {
  draw(s, ctx);
  if (s.stage === 3) s.no++;
  s.turn = id; s.phase = 'ask'; s.dl = ctx.now + answerTime(s);
  return s;
}

function reveal(s, given, ok, ctx) {
  s.last = { who: s.turn, given, ok }; s.phase = 'reveal';
  // Odrzuconą odpowiedź ekipa może przegadać, więc zegar stoi, aż ktoś wybierze „Uznaj” albo „Dalej”.
  s.dl = ok ? ctx.now + OK_SHOW : given ? null : ctx.now + BAD_SHOW;
  return s;
}

function end(s, winners) { s.phase = 'end'; s.dl = null; s.turn = null; s.winners = winners; return s; }

function advance(s, ctx) {
  if (s.phase === 'intro') return nextQuestion(s, ctx);
  if (s.phase === 'ask') return reveal(s, '', false, ctx);
  if (s.phase === 'buzz') { s.last = { who: null, given: '', ok: false }; s.phase = 'reveal'; s.dl = ctx.now + OK_SHOW; return s; }
  if (s.phase === 'pick') {
    const c = pickable(s);
    if (!c.length) return nextQuestion(s, ctx);
    const who = c[Math.floor(ctx.rnd() * c.length)];
    s.mode = who === s.turn ? 'self' : 'given';
    return ask(s, who, ctx);
  }
  if (s.phase !== 'reveal') return null;

  // Dopiero teraz odpowiedź wpływa na wynik, żeby można ją było wcześniej uznać.
  const { who, ok } = s.last, p = who && s.players[who];
  if (p && ok && s.stage === 3) p.p += s.mode === 'self' ? 20 : 10;
  if (p && !ok) {
    p.c = Math.max(0, p.c - 1);
    if (!p.c || (s.stage === 1 && s.size >= 7 && p.c <= CHANCES - 2)) p.out = true;
  }
  if (s.stage === 2 && ok && !p.out) s.nom = who;
  return nextQuestion(s, ctx);
}

function nextQuestion(s, ctx) {
  const live = alive(s), present = s.order.filter(i => !s.players[i].left);
  if (present.length < 2) return end(s, present);

  if (s.stage === 1) {
    while (s.queue.length && s.players[s.queue[0]].out) s.queue.shift();
    if (s.queue.length) return ask(s, s.queue.shift(), ctx);
    if (!live.length) { for (const i of present) Object.assign(s.players[i], { out: false, c: CHANCES }); return stage(s, 1, ctx); }
    if (live.length === 1) return end(s, live);
    return stage(s, live.length <= 3 ? 3 : 2, ctx);
  }

  if (s.stage === 2) {
    if (live.length <= 3) return live.length < 2 ? end(s, live) : stage(s, 3, ctx);
    if (s.nom && s.players[s.nom].out) s.nom = null;
    if (!s.nom) return ask(s, live[Math.floor(ctx.rnd() * live.length)], ctx);
    s.turn = s.nom; s.phase = 'pick'; s.dl = ctx.now + PICK; s.q = null;
    return s;
  }

  // Finał: zostaje jedna osoba albo kończą się pytania.
  const total = i => s.players[i].p + s.players[i].c;
  if (live.length < 2) return end(s, live);
  if (s.no >= s.cfg.final) { const top = Math.max(...live.map(total)); return end(s, live.filter(i => total(i) === top)); }
  if (s.last?.ok && !s.players[s.last.who].out) { s.turn = s.last.who; s.phase = 'pick'; s.dl = ctx.now + PICK; s.q = null; return s; }
  draw(s, ctx); s.no++; s.turn = null; s.mode = 'buzz'; s.phase = 'buzz'; s.dl = ctx.now + BUZZ;
  return s;
}

// Kolejność pytań wynika z ziarna, więc w kolejnych partiach pytania się nie powtarzają,
// dopóki nie skończy się cała baza.
export function pickFrom(bank, seed, cur) {
  let x = (seed + Math.floor(cur / bank.length) * 7919) >>> 0;
  const rnd = () => { x = (x + 0x6d2b79f5) >>> 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const idx = bank.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return bank[idx[cur % bank.length]];
}
