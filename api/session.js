// Vercel Function: estado compartido del cronómetro por sala (Upstash Redis).
// Variables que inyecta la integración de Upstash en Vercel (se aceptan ambos nombres):
//   KV_REST_API_URL / KV_REST_API_TOKEN   o   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

const newState = (n) => ({ v: 0, cur: 0, running: false, runStart: 0, used: new Array(n).fill(0) });

// Misma lógica que usa el navegador (js/timer.js): el servidor es la autoridad del reloj.
function apply(s, op, t) {
  const flush = () => { if (s.running) s.used[s.cur] += Math.max(0, (t - s.runStart) / 1000); s.runStart = t; };
  switch (op.op) {
    case 'play': if (!s.running) { s.running = true; s.runStart = t; } break;
    case 'pause': flush(); s.running = false; break;
    case 'reset': s.used[s.cur] = 0; s.running = false; s.runStart = t; break;
    case 'plus': flush(); s.used[s.cur] = Math.max(0, s.used[s.cur] - 60); break;
    case 'resetall': s.used = s.used.map(() => 0); s.cur = 0; s.running = false; s.runStart = t; break;
    case 'slot':
      flush();
      s.cur = Math.min(Math.max(0, op.slot | 0), s.used.length - 1);
      s.running = !!op.start; s.runStart = t; break;
  }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(200).json({ ok: false, store: false });
  try {
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
    body = body || {};
    const q = req.query || {};
    if (q.check) return res.status(200).json({ ok: true, store: true });
    const room = String((req.method === 'POST' ? body.room : q.room) || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (!room) return res.status(400).json({ ok: false, error: 'room' });
    const key = 'hgroom:' + room, now = Date.now();
    const raw = await redis(['GET', key]);
    let s = raw ? JSON.parse(raw) : null;
    if (req.method === 'POST') {
      const op = body.op || {};
      if (!s) s = newState(Math.min(Math.max(parseInt(op.n) || 9, 1), 30));
      apply(s, op, now);
      s.v = (s.v || 0) + 1;
      await redis(['SET', key, JSON.stringify(s), 'EX', 43200]); // la sala vive 12 h
    }
    return res.status(200).json({ ok: true, store: true, state: s, now });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e.message || e) });
  }
};
