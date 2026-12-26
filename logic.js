export const START = 1000, EDGE = 0.97;
// The moment is picked before the round starts. Any target you choose gives back 97 of every 100 chips on average.
export const flight = (rand = Math.random) => Math.max(1, Math.min(1000, Math.floor((EDGE / (1 - rand())) * 100) / 100));
export const at = (t) => Math.floor(Math.exp(t * 0.13) * 100) / 100;
export const CROWD = [['Bua', 1.25, 0.15], ['Pinku', 6, 5], ['Colonel', 2, 0.2], ['Neha', 1.6, 0.7]];
export const newRound = (bet, auto = 0, rand = Math.random) => ({ bet, auto, end: flight(rand), t: 0, x: 1, out: 0, gone: false, crowd: CROWD.map(([name, a, b]) => ({ name, bet: 10 * (1 + Math.floor(rand() * 20)), aim: Math.round((a + rand() * b) * 100) / 100, out: 0 })) });
export function step(r, dt) { if (r.gone) return r; r.t += dt; const x = at(r.t), top = Math.min(x, r.end); for (const c of r.crowd) if (!c.out && c.aim < r.end && c.aim <= top) c.out = c.aim; if (r.auto > 1 && !r.out && r.auto < r.end && r.auto <= top) r.out = r.auto; r.x = top; if (x >= r.end) r.gone = true; return r; }
export function cash(r) { if (r.gone || r.out || !r.bet) return false; r.out = r.x; return true; }
export const back = (r) => Math.floor(r.bet * r.out);
