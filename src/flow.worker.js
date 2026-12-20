import { runFlowJob, transferList } from './core/flowjob.js';
self.onmessage = e => { const r = runFlowJob(e.data); self.postMessage(r, transferList(r)); };
