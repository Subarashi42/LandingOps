// Cockpit head-up display drawn over the 3D cockpit (full screen and picture-in-picture). Symbology follows
// the aircraft: waterline, flight-path marker, pitch ladder, speed/altitude boxes, heading tape, and the AoA
// bracket centred on that aircraft's own approach AoA (8.1° F/A-18E, 13° F-16C, ...). Everything conformal
// (ladder, horizon, flight-path marker) is at true scale against the outside world; the whole display spans
// about 21°, so it sits on the combiner glass. The F-35A has no HUD: its helmet symbology is drawn thinner.
const FT = 3.28084;

export function drawHUD(cv, d) {
  const dpr = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
  if (!d || d.behind) return;
  const t = d.type, col = t.model.cockpit.hud, hmd = t.id === 'f35', ppd = d.ppd, cx = d.cx, cy = d.cy, R = Math.max(ppd * 10.5, h * (d.compact ? .2 : .17)), k = Math.max(d.compact ? .68 : .6, Math.min(1.7, R / 127)), c0 = cy + ppd * 3.5;   // c0: centre of the glass
  x.strokeStyle = col; x.fillStyle = col; x.lineWidth = (hmd ? 1.2 : 1.6) * Math.max(.75, k); x.font = `${hmd ? 500 : 600} ${(13 * k).toFixed(1)}px "IBM Plex Mono", monospace`; x.textBaseline = 'middle';
  x.shadowColor = col; x.shadowBlur = hmd ? 2 : 4;
  // pitch ladder (rotates with bank)
  x.save(); x.beginPath(); x.rect(cx - R * .98, c0 - R * .9, R * 1.96, R * 1.68); x.clip();
  x.translate(cx, cy); x.rotate(-d.bank * Math.PI / 180);
  for (let p = -20; p <= 20; p += 5) {
    const y = (d.pitch - p) * ppd; if (Math.abs(y) > R * 2) continue;
    const half = p === 0 ? R * .56 : R * .3, gap = p === 0 ? R * .14 : R * .12;
    x.setLineDash(p < 0 ? [7 * k, 5 * k] : []);
    x.beginPath(); x.moveTo(-half, y); x.lineTo(-gap, y); x.moveTo(gap, y); x.lineTo(half, y);
    if (p) { x.moveTo(-half, y); x.lineTo(-half, y + (p > 0 ? 6 : -6) * k); x.moveTo(half, y); x.lineTo(half, y + (p > 0 ? 6 : -6) * k); }
    x.stroke(); x.setLineDash([]);
    if (p && !d.compact) { x.textAlign = 'right'; x.fillText(Math.abs(p), -half - 5 * k, y); x.textAlign = 'left'; x.fillText(Math.abs(p), half + 5 * k, y); }
  }
  // glide-slope reference line at the aircraft's own approach angle
  const gy = (d.pitch + d.glide) * ppd; x.setLineDash([2, 5]); x.beginPath(); x.moveTo(-R * .5, gy); x.lineTo(R * .5, gy); x.stroke(); x.setLineDash([]);
  x.restore();
  // waterline (boresight)
  x.beginPath(); [[-24, 0], [-11, 0], [-5.5, 6.5], [0, 0], [5.5, 6.5], [11, 0], [24, 0]].forEach(([a, b], i) => (i ? x.lineTo(cx + a * k, cy + b * k) : x.moveTo(cx + a * k, cy + b * k))); x.stroke();
  // flight-path marker: where the aircraft is actually going (AoA below, drift sideways)
  const fx = cx + d.drift * ppd, fy = cy + d.aoa * ppd, f = 7.5 * k;
  x.beginPath(); x.arc(fx, fy, f, 0, Math.PI * 2); x.moveTo(fx - f, fy); x.lineTo(fx - f * 2.6, fy); x.moveTo(fx + f, fy); x.lineTo(fx + f * 2.6, fy); x.moveTo(fx, fy - f); x.lineTo(fx, fy - f * 2); x.stroke();
  // AoA bracket: FPM centred in the bracket = on-speed for this aircraft
  if (!d.vertical && d.ias > 30) {
    const by = fy - (d.aoa - t.approach.aoa) * ppd * 2.2, bx = fx - 33 * k, e = 5 * k, q = 18 * k;
    x.beginPath(); x.moveTo(bx + e, by - q); x.lineTo(bx, by - q); x.lineTo(bx, by + q); x.lineTo(bx + e, by + q); x.moveTo(bx, by); x.lineTo(bx + e * .8, by); x.stroke();
  }
  // airspeed and altitude boxes, vertical velocity
  const bw = 27 * k, bh = 10.5 * k, xl = cx - R * .84, xr = cx + R * .84, yb = c0 - R * .24, ln = 15.5 * k;
  const box = (bx, txt) => { x.strokeRect(bx - bw, yb - bh, bw * 2, bh * 2); x.textAlign = 'right'; x.fillText(txt, bx + bw - 4 * k, yb + .5); };
  box(xl, `${Math.round(d.ias)}`); box(xr, `${Math.round(d.alt * FT)}`);
  if (d.compact) { x.shadowBlur = 0; return; }                              // picture-in-picture: the essentials, legible at size
  x.textAlign = 'right'; x.fillText(`${Math.round(d.vs * FT * 6) * 10}`, xr + bw - 4 * k, yb + bh + ln * .8); x.fillText(d.alt < 600 / FT ? 'R' : 'B', xr - bw - 4 * k, yb);
  x.textAlign = 'left'; x.fillText(`α ${d.aoa.toFixed(1)}`, xl - bw, yb + bh + ln * .8); x.fillText('G 1.0', xl - bw, yb + bh + ln * 1.8);
  x.fillText(`M ${(d.ias * .5144 / 340).toFixed(2)}`, xl - bw, yb + bh + ln * 2.8);
  // heading tape
  const hy = c0 - R * .98, hd = ((d.heading % 360) + 360) % 360, hk = R / 34;
  x.save(); x.beginPath(); x.rect(cx - R * .62, hy - 20 * k, R * 1.24, 26 * k); x.clip();
  for (let q = -30; q <= 30; q += 5) { const a = Math.round(hd / 5) * 5 + q, px = cx + (a - hd) * hk; x.beginPath(); x.moveTo(px, hy); x.lineTo(px, hy - (a % 10 ? 3.5 : 7) * k); x.stroke(); if (a % 10 === 0) { x.textAlign = 'center'; x.fillText(String(((a % 360) + 360) % 360 / 10 | 0).padStart(2, '0'), px, hy - 13.5 * k); } }
  x.restore(); x.beginPath(); x.moveTo(cx, hy + 2); x.lineTo(cx - 4.5 * k, hy + 8 * k); x.lineTo(cx + 4.5 * k, hy + 8 * k); x.closePath(); x.stroke();
  // mode annunciators
  x.textAlign = 'left'; x.fillText(d.phase === 'APPROACH' ? (d.runway ? 'ILS  LDG' : 'BAY  LDG') : d.phase, cx - R * .96, c0 + R * .9);
  x.textAlign = 'right'; x.fillText(`${t.short}${hmd ? ' HMDS' : ''}`, cx + R * .96, c0 + R * .9);
  if (d.papi) x.fillText(d.papi, xr + bw - 4 * k, yb + bh + ln * 1.8);
  x.shadowBlur = 0;
}
