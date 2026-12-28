import { BANK, CONFUSABLE } from './questions.js';
import { norm, isCorrect, label } from './match.js';
import { alive, answerTime, pickable, pickFrom, CHANCES, MAX } from './engine.js';
import { online, createRoom, openRoom, trainingRoom } from './net.js';

const $ = s => document.querySelector(s), app = $('#app');
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('1z10.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('1z10.' + k, JSON.stringify(v)); } catch { /* tryb prywatny */ } },
};
const known = new Set([...BANK.map(q => norm(q.a[0].replace('~', ''))), ...CONFUSABLE.map(norm)]);
const makeCtx = now => ({ now, rnd: Math.random, pick: (seed, cur) => pickFrom(BANK, seed, cur), check: (g, a) => isCorrect(g, a, known) });

let room = null, state = null, here = [], linked = true, draft = '', drawn = '', busy = false, tried = { v: 0, at: 0 }, reported = 0;
const saved = store.get('cfg', { time: 20, final: 40 });
const linkCode = () => (location.hash.slice(1).toUpperCase().match(/^[A-Z]{4}$/) || [''])[0];

function toast(text) { const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3500); }
const name = id => esc(state.players[id]?.n ?? '?');
// W poczekalni rządzi tylko host, nawet gdy na chwilę zniknie (np. wysyła link). W trakcie gry zastępuje go następny obecny.
const bossId = () => (state.phase === 'lobby' || here.includes(state.host) ? state.host : state.order.find(i => here.includes(i)));
const boss = () => bossId() === room.id;

const RULES = `<details><summary>Zasady</summary><ol>
<li><b>Etap 1.</b> Każdy dostaje dwa pytania i ma trzy szanse. Błąd zabiera jedną. Od 7 graczy dwa błędy oznaczają odpadnięcie.</li>
<li><b>Etap 2.</b> Kto odpowie dobrze, wyznacza następną osobę. Gracie, aż zostaną trzy. Przy 2 lub 3 graczach ten etap się pomija.</li>
<li><b>Finał.</b> Znowu trzy szanse. Do pytania zgłasza się, kto pierwszy, a po dobrej odpowiedzi wyznacza innych albo bierze pytanie na siebie. Zwykła odpowiedź daje 10 punktów, wzięta na siebie 20, a każda zachowana szansa 1.</li></ol>
<p class="soft small">Literówki i brak polskich znaków nie przeszkadzają. Gdy aplikacja odrzuci odpowiedź, zegar staje, a zakładający pokój może ją uznać. Przy osobach wystarczy nazwisko.</p></details>`;

function home() {
  const code = linkCode();
  app.innerHTML = `<div class="stack"><h1>1 <i>z</i> 10</h1>
  <p>Teleturniej dla 2–10 osób. Każdy gra na swoim telefonie.</p>
  <label>Twoje imię<input id="name" maxlength="14" autocomplete="nickname" value="${esc(store.get('name', ''))}"></label>
  ${online ? `<form id="join"><label>Kod pokoju<span class="row"><input id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="np. KRTB" value="${code}"><button class="fit ${code ? 'go' : ''}">Dołącz</button></span></label></form>
  <button id="create" class="${code ? '' : 'go'}">Załóż pokój</button>`
    : '<p class="note">Gra przez internet ruszy po podłączeniu Firebase. Na razie możesz zagrać z botami.</p>'}
  <hr><div class="row"><label>Trening z botami<select id="bots">${[1, 2, 3, 5, 7, 9].map(n => `<option value="${n}" ${n === 5 ? 'selected' : ''}>${n + 1} graczy${n < 4 ? ' (' + n + (n === 1 ? ' bot' : ' boty') + ')' : ' (' + n + ' botów)'}</option>`).join('')}</select></label>
  <button id="train" class="fit ${online ? '' : 'go'}" style="align-self:end">Zagraj</button></div>${RULES}</div>`;
  $('#train').onclick = () => enter(n => trainingRoom(n, +$('#bots').value, { ...saved }, deck(), makeCtx, on));
  if (!online) return;
  $('#create').onclick = () => enter(n => createRoom(n, { ...saved }, deck(), makeCtx, on));
  $('#join').onsubmit = e => {
    e.preventDefault();
    const c = $('#code').value.trim().toUpperCase();
    if (!/^[A-Z]{4}$/.test(c)) return toast('Kod ma cztery litery.');
    enter(async n => { const r = await openRoom(c, makeCtx, on); r.joinAs = n; return r; });
  };
}

function deck() {
  const d = store.get('deck', null) || { seed: Math.floor(Math.random() * 2 ** 31), cur: 0 };
  store.set('deck', d);
  return d;
}

async function enter(open) {
  const n = $('#name').value.trim();
  if (!n) { $('#name').focus(); return toast('Najpierw wpisz imię.'); }
  if (busy) return;
  store.set('name', n); busy = true; app.inert = true;
  try {
    state = null; drawn = ''; draft = ''; tried = { v: 0, at: 0 };
    room = await open(n);
    if (room.code) history.replaceState(null, '', '#' + room.code);
    navigator.wakeLock?.request('screen').catch(() => {});
    if (room.joinAs) await tryJoin();
    render();
  } catch (e) { console.error(e); room = null; toast(/pokoj/.test(e.message) ? e.message : 'Brak połączenia z bazą. Spróbuj ponownie.'); } finally { busy = false; app.inert = false; }
}

async function tryJoin() {
  if (!state || state.players[room.id]) return;
  if (state.phase !== 'lobby') return toast('Gra już trwa. Na razie oglądasz.');
  const n = store.get('name', '');
  if (await send({ type: 'join', name: n }) || state.players[room.id]) return;
  toast(state.order.length >= MAX ? 'Pokój jest pełny.' : 'Ktoś ma już takie imię. Wyjdź i wpisz inne.');
}

const on = {
  state(s) {
    if (!s) { if (state) { toast('Pokój został zamknięty.'); room = null; state = null; home(); } return; }
    const mine = s.turn === room?.id && state && state.v !== s.v && !s.paused && (s.phase === 'ask' || s.phase === 'pick');
    state = s;
    if (mine) navigator.vibrate?.(120);
    if (room && s.host === room.id) store.set('deck', { seed: s.seed, cur: s.cur });
    render();
  },
  here(h) { here = h; render(); },
  connected(c) { linked = c; render(); },
};

async function send(action) {
  try { return await room.act(action); } catch (e) { console.error(e); toast('Nie udało się wysłać. Sprawdź internet.'); return false; }
}

async function leave() {
  if (['intro', 'ask', 'buzz', 'pick', 'reveal'].includes(state.phase) && state.players[room.id] && !state.players[room.id].out && !confirm('Wyjść? Odpadniesz z tej gry.')) return;
  const r = room;
  if (state.players[r.id]) await send({ type: 'leave' });
  room = null; state = null;
  history.replaceState(null, '', location.pathname + location.search);
  home();
  r.close().catch(e => console.warn(e));
}

const STAGE = ['', 'Etap 1', 'Etap 2', 'Finał'];
const INTRO = {
  1: s => ['Etap pierwszy', s.size >= 7 ? 'Po dwa pytania dla każdego. Dwa błędy i odpadasz.' : 'Po dwa pytania dla każdego. Błąd zabiera szansę, ale jeszcze nikt nie odpada.'],
  2: () => ['Etap drugi', 'Dobra odpowiedź daje prawo wyznaczenia następnej osoby. Gracie, aż zostaną trzy.'],
  3: s => [alive(s).length === 2 ? 'Pojedynek finałowy' : 'Finał', `${s.cfg.final} pytań i znowu trzy szanse. Zgłoś się pierwszy, a potem wyznaczaj innych albo bierz pytania na siebie.`],
};

function pods(pick = []) {
  const s = state, ids = s.stage === 3 && s.phase !== 'end' ? s.order.filter(i => s.players[i].fin) : s.order;
  return `<ul class="pods ${ids.length <= 3 ? 'few' : ''}">${ids.map(id => {
    const p = s.players[id], can = pick.includes(id), tag = can ? 'button' : 'div', off = !here.includes(id) && !p.left;
    return `<li><${tag} class="pod ${id === room.id ? 'me' : ''} ${s.turn === id && !pick.length ? 'turn' : ''} ${p.out ? 'out' : ''}" ${can ? `data-pick="${esc(id)}"` : ''}>
    <b>${s.stage === 3 ? p.p : s.order.indexOf(id) + 1}</b>
    <span class="lamps" role="img" aria-label="Szanse: ${p.c}">${Array.from({ length: CHANCES }, (_, i) => `<i class="${i < p.c && !p.out ? 'on' : ''}"></i>`).join('')}</span>
    <span class="n">${name(id)}</span>${p.left ? '<small>wyszedł/a</small>' : p.out ? '<small>odpada</small>' : off ? '<small>offline</small>' : ''}</${tag}></li>`;
  }).join('')}</ul>`;
}

function lobby() {
  const s = state, me = s.players[room.id], b = boss(), opt = (k, list) => list.map(([v, t]) => `<option value="${v}" ${s.cfg[k] === v ? 'selected' : ''}>${t}</option>`).join('');
  return `${room.code ? `<div><p class="soft">Kod pokoju</p><p class="code">${room.code}</p></div><button id="share">Wyślij link kolegom</button>` : '<h2>Trening z botami</h2>'}
  <h2>Gracze: ${s.order.length} z ${MAX}</h2>${pods()}
  ${!me ? '<button id="joinNow" class="go">Dołącz do gry</button>' : ''}
  <div class="row"><label>Czas na odpowiedź<select id="time" ${b ? '' : 'disabled'}>${opt('time', [[15, '15 s'], [20, '20 s'], [30, '30 s']])}</select></label>
  <label>Pytania w finale<select id="final" ${b ? '' : 'disabled'}>${opt('final', [[20, '20, krócej'], [40, '40, jak w TV']])}</select></label></div>
  ${b ? `<button id="start" class="go" ${s.order.length < 2 ? 'disabled' : ''}>${s.order.length < 2 ? 'Czekamy na drugą osobę' : 'Zaczynamy'}</button>` : `<p class="note">Grę zacznie ${name(bossId())}.</p>`}${RULES}`;
}

function card() {
  const s = state, my = s.turn === room.id, me = s.players[room.id], q = s.q && `<p class="soft small">${esc(s.q.k)}</p><p class="q">${esc(s.q.t)}</p>`;
  if (s.paused) return `<h2>Przerwa</h2><p>Czas stoi, a pytanie jest zakryte. ${boss() ? 'Wznów grę, gdy wszyscy wrócą.' : 'Grę wznowi ' + name(bossId()) + '.'}</p>${boss() ? '<button class="go" data-act="resume">Wracamy do gry</button>' : ''}`;
  if (s.phase === 'intro') {
    const [h, t] = INTRO[s.stage](s);
    return `<h2>${h}</h2><p>${t}</p>${boss() ? '<button data-act="next">Zaczynajmy</button>' : ''}`;
  }
  if (s.phase === 'ask') return `<p><b>${my ? 'Twoje pytanie' : 'Odpowiada ' + name(s.turn)}</b>${s.mode === 'self' ? ', na siebie, za 20 punktów' : ''}</p>${q}${my
    ? `<form id="answer" class="row"><input id="given" aria-label="Twoja odpowiedź" placeholder="Odpowiedź" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" value="${esc(draft)}"><button class="fit go">Wyślij</button></form>` : ''}`;
  if (s.phase === 'buzz') return `<p><b>Kto pierwszy?</b></p>${q}${me && !me.out ? '<button class="buzz go" data-act="buzz">Zgłaszam się</button>' : ''}`;
  if (s.phase === 'pick') return `<h2>${my ? 'Kto teraz odpowiada?' : 'Wyznacza ' + name(s.turn)}</h2><p>${my ? (s.stage === 3 ? 'Dotknij stanowiska poniżej. Możesz też wskazać siebie i zagrać za 20 punktów.' : 'Dotknij stanowiska poniżej.') : 'Zaraz okaże się, kto dostanie pytanie.'}</p>`;
  const l = s.last, who = l.who && name(l.who);
  return `${q}<p class="verdict ${l.ok ? 'ok' : ''}">${!l.who ? 'Nikt się nie zgłosił' : l.forced ? 'Uznane' : l.ok ? 'Dobrze' : l.given ? 'Źle' : 'Brak odpowiedzi'}</p>
  ${l.who ? `<p>${who}: ${l.given ? '„' + esc(l.given) + '”' : 'bez odpowiedzi'}${l.ok ? (s.stage === 3 ? `, +${s.mode === 'self' ? 20 : 10} punktów` : '') : ', traci szansę'}</p>` : ''}
  <p class="ans">${esc(label(s.q.a))}</p>
  ${s.dl ? '' : `<p class="soft">Czas stoi, możecie to przegadać. ${boss() ? 'Ty decydujesz.' : 'Decyduje ' + name(bossId()) + '.'}</p>`}
  <div class="row">${l.who && !l.ok && l.given && boss() ? '<button data-act="accept">Uznaj odpowiedź</button>' : ''}${boss() ? '<button data-act="next">Dalej</button>' : ''}</div>
  ${room.report ? `<button class="link small" id="report" ${reported === s.v ? 'disabled' : ''}>${reported === s.v ? 'Zgłoszone' : 'Zgłoś błąd w pytaniu'}</button>` : ''}`;
}

function finish() {
  const s = state, w = s.winners.map(name), total = i => s.players[i].p + (s.players[i].fin ? s.players[i].c : 0);
  const list = [...s.order].sort((a, b) => s.winners.includes(b) - s.winners.includes(a) || !!s.players[b].fin - !!s.players[a].fin || total(b) - total(a));
  return `<h2>${w.length > 1 ? 'Remis: ' + w.join(', ') : w.length ? 'Wygrywa ' + w[0] : 'Koniec gry'}</h2>
  <ol class="rank">${list.map((i, n) => `<li><b>${s.winners.includes(i) ? 1 : n + 1}.</b><span>${name(i)}</span><b>${s.players[i].fin ? total(i) + ' pkt' : 'poza finałem'}</b></li>`).join('')}</ol>
  ${boss() || !state.order.some(i => here.includes(i)) ? '<button class="go" data-act="again">Jeszcze raz</button>' : `<p class="note">Następną grę zacznie ${name(bossId())}.</p>`}`;
}

function render() {
  if (!room || !state) return;
  const s = state, top = `<div class="top"><b>${s.phase === 'lobby' ? '1 z 10' : s.phase === 'end' ? 'Koniec' : STAGE[s.stage] + (s.stage === 3 && s.no ? `, pytanie ${s.no} z ${s.cfg.final}` : '')}</b>${room.code && s.phase !== 'lobby' ? `<span class="soft">${room.code}</span>` : ''}<button class="link" id="quit">Wyjdź</button></div>`;
  let html;
  if (s.phase === 'lobby') html = lobby();
  else if (s.phase === 'end') html = finish();
  else html = `<div class="card"><div class="bar">${s.dl ? '<i></i>' : ''}</div><div>${card()}</div></div>${pods(!s.paused && s.phase === 'pick' && s.turn === room.id ? pickable(s) : [])}${boss() && !s.paused ? '<button id="pause">Zrób przerwę</button>' : ''}${!s.players[room.id] ? '<p class="note">Oglądasz tę grę. Do następnej możesz dołączyć.</p>' : ''}`;
  html = `<div class="stack">${top}${linked ? '' : '<p class="note">Brak połączenia. Łączę ponownie…</p>'}${html}</div>`;
  if (html === drawn && $('#quit')) return;
  // Zmiana u innych graczy nie może skasować tego, co właśnie wpisujesz.
  const typing = document.activeElement?.id === 'given', caret = typing && document.activeElement.selectionStart, open = $('details')?.open;
  app.innerHTML = drawn = html;
  if (open && $('details')) $('details').open = true;
  wire();
  const input = $('#given');
  if (input) { input.focus({ preventScroll: true }); if (typing) input.setSelectionRange(caret, caret); }
  tick();
}

function wire() {
  $('#quit').onclick = leave;
  document.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => { b.disabled = true; send({ type: b.dataset.act, v: state.v }).then(ok => { if (!ok) b.disabled = false; }); }; });
  document.querySelectorAll('[data-pick]').forEach(b => { b.onclick = () => send({ type: 'pick', v: state.v, who: b.dataset.pick }); });
  const el = id => $('#' + id) || {};
  el('joinNow').onclick = tryJoin;
  el('start').onclick = () => send({ type: 'start', v: state.v });
  for (const k of ['time', 'final']) el(k).onchange = e => { saved[k] = +e.target.value; store.set('cfg', saved); send({ type: 'config', cfg: { [k]: +e.target.value } }); };
  el('pause').onclick = () => send({ type: 'pause' }); // bez v: przerwa ma zadziałać także wtedy, gdy stan właśnie się zmienił
  el('share').onclick = async () => {
    const url = location.href;
    try { if (navigator.share) await navigator.share({ title: '1 z 10', text: 'Gramy w 1 z 10! Kod: ' + room.code, url }); else { await navigator.clipboard.writeText(url); toast('Link skopiowany.'); } } catch (e) { if (e.name !== 'AbortError') toast('Podaj kolegom kod ' + room.code + '.'); }
  };
  el('report').onclick = () => { const v = state.v; room.report(state.q.t, state.last.given).then(() => { reported = v; toast('Dzięki, zgłoszone.'); render(); }, () => toast('Nie udało się zgłosić.')); };
  el('given').oninput = e => { draft = e.target.value; };
  el('answer').onsubmit = e => { e.preventDefault(); if (draft.trim()) answer(); };
}

async function answer() {
  const v = state.v, given = draft;
  const b = $('#answer button'); if (b) b.disabled = true;
  if (await send({ type: 'answer', v, given })) draft = ''; else if (b) b.disabled = false;
}

// Zegar: pasek czasu oraz przejście dalej, gdy czas minie. Robi to pierwszy obecny gracz,
// a kolejni czekają po pół sekundy dłużej na wypadek, gdyby zniknął.
function tick() {
  if (!room || !state?.dl) return;
  const s = state, left = s.dl - room.now(), bar = $('.bar i');
  if (s.phase !== 'ask' || s.turn !== room.id) draft = '';
  if (bar) {
    const full = s.phase === 'ask' ? answerTime(s) : s.phase === 'reveal' ? (s.last.ok || !s.last.who ? 3500 : 6500) : s.phase === 'buzz' ? 15e3 : 12e3;
    bar.style.transform = `scaleX(${Math.max(0, Math.min(1, left / full))})`;
    bar.parentNode.classList.toggle('late', s.phase === 'ask' && left < 5000);
  }
  if (left > 0 || (tried.v === s.v && Date.now() - tried.at < 3000)) return;
  const mine = s.phase === 'ask' && s.turn === room.id, rank = Math.max(0, here.indexOf(room.id));
  if (!mine && -left < (s.phase === 'ask' ? 1500 : 150) + rank * 500) return;
  tried = { v: s.v, at: Date.now() };
  if (mine && draft.trim()) answer(); else room.act({ type: 'timeout', v: s.v }).catch(e => console.warn(e));
}
setInterval(tick, 200);
document.addEventListener('visibilitychange', () => { if (room && !document.hidden) navigator.wakeLock?.request('screen').catch(() => {}); });
home();
