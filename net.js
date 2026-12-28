// Dwa sposoby gry o tym samym interfejsie: pokój w Firebase i trening z botami na jednym urządzeniu.
import config from './firebase-config.js';
import { reduce, alive, pickable, newGame } from './engine.js';

const EMU = location.hostname === 'localhost' && new URLSearchParams(location.search).has('emu');
export const online = !!config || EMU;
const LETTERS = 'ABCDEFGHJKLMNPRSTUWZ', OLD = 12 * 3600e3;
let fb = null;

async function connect() {
  if (fb) return fb;
  const f = await import('./firebase-sdk.js');
  const app = f.initializeApp(EMU ? { apiKey: 'demo', projectId: 'demo-1z10', databaseURL: 'http://127.0.0.1:9000?ns=demo-1z10-default-rtdb' } : config);
  const auth = f.getAuth(app), db = f.getDatabase(app);
  if (EMU) { f.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); f.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  await auth.authStateReady();
  const uid = (auth.currentUser || (await f.signInAnonymously(auth)).user).uid;
  let offset = 0;
  f.onValue(f.ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  return fb = { ...f, db, uid, now: () => Date.now() + offset };
}

export async function createRoom(name, cfg, deck, makeCtx, on) {
  const f = await connect();
  cleanup(f);
  for (let i = 0; i < 6; i++) {
    const code = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => LETTERS[n % LETTERS.length]).join('');
    const mine = JSON.stringify(newGame(f.uid, name, cfg, deck));
    const r = await f.runTransaction(f.ref(f.db, `rooms/${code}/state`), cur => (cur === null ? mine : undefined), { applyLocally: false });
    if (!r.committed) continue;
    saveRooms([...myRooms(), [code, Date.now()]]);
    return openRoom(code, makeCtx, on);
  }
  throw new Error('Nie udało się utworzyć pokoju. Spróbuj jeszcze raz.');
}

export async function openRoom(code, makeCtx, on) {
  const f = await connect(), path = `rooms/${code}`, stateRef = f.ref(f.db, path + '/state'), hereRef = f.ref(f.db, `${path}/here/${f.uid}`);
  const first = await f.get(stateRef);
  if (!first.exists()) throw new Error('Nie ma pokoju ' + code + '. Sprawdź kod.');
  let here = [];
  on.state(JSON.parse(first.val()));
  const off = [
    f.onValue(stateRef, s => on.state(s.exists() ? JSON.parse(s.val()) : null)),
    f.onValue(f.ref(f.db, path + '/here'), s => { here = Object.keys(s.val() || {}); on.here(here); }),
    f.onValue(f.ref(f.db, '.info/connected'), s => {
      on.connected(!!s.val());
      if (s.val()) f.onDisconnect(hereRef).remove().then(() => f.set(hereRef, true)).catch(() => {});
    }),
  ];
  return {
    code, id: f.uid, now: f.now,
    async act(action) {
      const r = await f.runTransaction(stateRef, cur => {
        if (cur === null) return null;
        const next = reduce(JSON.parse(cur), { id: f.uid, ...action }, makeCtx(f.now()));
        return next ? JSON.stringify(next) : undefined;
      }, { applyLocally: false });
      return r.committed && r.snapshot.exists();
    },
    report: (q, given) => f.set(f.push(f.ref(f.db, 'reports')), { q: q.slice(0, 290), given, at: f.serverTimestamp() }),
    async close() {
      off.forEach(x => x());
      await f.onDisconnect(hereRef).cancel();
      await f.remove(hereRef);
      // Ostatnia osoba gasi światło: pusty pokój znika od razu.
      if (!here.some(i => i !== f.uid)) await f.remove(f.ref(f.db, path));
    },
  };
}

// Pusty pokój znika sam. Gdy wszyscy tylko zamkną kartę, stary pokój usuwa przy następnej grze telefon, który go założył.
function myRooms() { try { return JSON.parse(localStorage.getItem('1z10.rooms')) || []; } catch { return []; } }
function saveRooms(list) { try { localStorage.setItem('1z10.rooms', JSON.stringify(list)); } catch { /* tryb prywatny */ } }
async function cleanup(f) {
  const old = myRooms().filter(r => Date.now() - r[1] > OLD);
  try {
    for (const [code] of old) await f.remove(f.ref(f.db, 'rooms/' + code));
    saveRooms(myRooms().filter(r => !old.some(o => o[0] === r[0])));
  } catch (e) { console.warn('Sprzątanie pokoi', e); }
}

const BOTS = ['Zosia', 'Kuba', 'Hania', 'Bartek', 'Ola', 'Maciek', 'Iga', 'Tomek', 'Ewa'];
export function trainingRoom(name, bots, cfg, deck, makeCtx, on) {
  let state = newGame('me', name, cfg, deck), timer = 0;
  BOTS.slice(0, bots).forEach((n, i) => { state = reduce(state, { type: 'join', id: 'bot' + i, name: n }, makeCtx(Date.now())); });
  const act = async action => {
    const next = reduce(state, { id: 'me', ...action }, makeCtx(Date.now()));
    if (!next) return false;
    state = next; on.state(state); play();
    return true;
  };
  function play() {
    clearTimeout(timer);
    const s = state, bot = s.turn?.startsWith('bot'), wait = (a, b) => a + Math.random() * (b - a), later = (a, ms) => { timer = setTimeout(() => act({ v: s.v, ...a }), ms); };
    if (s.phase === 'ask' && bot) later({ type: 'answer', id: s.turn, given: Math.random() < .62 ? s.q.a[0].replace('~', '') : Math.random() < .5 ? '' : 'nie wiem' }, wait(1800, 4500));
    if (s.phase === 'pick' && bot) { const c = pickable(s); later({ type: 'pick', id: s.turn, who: c[Math.floor(Math.random() * c.length)] }, wait(1200, 2500)); }
    if (s.phase === 'buzz') { const c = alive(s).filter(i => i !== 'me'); if (c.length) later({ type: 'buzz', id: c[Math.floor(Math.random() * c.length)] }, wait(4000, 9000)); }
  }
  queueMicrotask(() => { on.connected(true); on.here(state.order); on.state(state); });
  return { code: null, id: 'me', now: Date.now, act, close: async () => clearTimeout(timer) };
}
