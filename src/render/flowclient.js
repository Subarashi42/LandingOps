// Runs flow jobs off the main thread. Falls back to the main thread if workers are unavailable or blocked.
// Each channel keeps only its latest request, so dragging a slider never queues stale work.
import FlowWorker from '../flow.worker.js?worker&inline';
import { runFlowJob } from '../core/flowjob.js';

export function flowClient() {
  let worker = null, id = 0;
  const latest = {}, cbs = {}, pending = {};
  const local = (channel, m) => setTimeout(() => { if (latest[channel] === m.id) cbs[channel](runFlowJob(m)); }, 0);
  try {
    worker = new FlowWorker();
    worker.onmessage = e => { const r = e.data; delete pending[r.channel]; if (latest[r.channel] === r.id) cbs[r.channel]?.(r); };
    worker.onerror = () => { worker = null; for (const [ch, m] of Object.entries(pending)) local(ch, m); };
  } catch { worker = null; }
  return {
    get threaded() { return !!worker; },
    request(channel, msg, cb) {
      const m = { ...msg, id: ++id, channel }; latest[channel] = m.id; cbs[channel] = cb;
      if (worker) {
        try { pending[channel] = { ...m, surface: m.surface && { pos: m.surface.pos.slice(), nrm: m.surface.nrm.slice() } }; worker.postMessage(m, m.surface ? [m.surface.pos.buffer, m.surface.nrm.buffer] : []); return; }
        catch { worker = null; }
      }
      local(channel, m);
    },
  };
}
