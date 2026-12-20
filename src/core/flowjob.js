// One flow computation, shared by the Web Worker and the main-thread fallback.
import { AIRCRAFT } from './aircraft.js';
import { makeField, traceStreamlines, sampleCloud, sampleSlice, sampleSurface } from './flow.js';

export function runFlowJob(msg) {
  const t = AIRCRAFT[msg.type], f = makeField(t, { V: msg.V, alphaDeg: msg.alpha, betaDeg: msg.beta || 0 });
  const st = traceStreamlines(f, { n: msg.n || 1200 });
  const total = st.lines.reduce((a, l) => a + l.n, 0), pos = new Float32Array(total * 3), spd = new Float32Array(total), tau = new Float32Array(total);
  const off = new Int32Array(st.lines.length + 1), grp = new Uint8Array(st.lines.length);
  let o = 0;
  st.lines.forEach((l, i) => { off[i] = o; pos.set(l.p, o * 3); spd.set(l.s, o); tau.set(l.tau, o); grp[i] = l.g; o += l.n; });
  off[st.lines.length] = o;
  const res = { id: msg.id, channel: msg.channel, type: msg.type, V: msg.V, alpha: msg.alpha, beta: msg.beta || 0, k: f.k, CL: f.CL, stall: f.stall, lex: f.lexV.length > 0,
    lexBurst: f.lexV[0]?.burst || 0, lines: { pos, spd, tau, off, grp }, vmax: st.vmax, vmin: st.vmin };
  if (msg.env) res.cloud = sampleCloud(f, msg.env);
  if (msg.slice != null) res.slice = sampleSlice(f, msg.slice, 128);
  if (msg.surface) res.surface = sampleSurface(f, msg.surface.pos, msg.surface.nrm);
  return res;
}

export const transferList = r => [r.lines.pos.buffer, r.lines.spd.buffer, r.lines.tau.buffer, r.lines.off.buffer, r.lines.grp.buffer,
  ...(r.cloud ? [r.cloud.points.buffer] : []), ...(r.slice ? [r.slice.data.buffer] : []), ...(r.surface ? [r.surface.buffer] : [])];
