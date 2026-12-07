/* Visual analytics (#stats), PROMPT2 T2.16–T2.17: KPI cards, rings (only where a real target exists), charts and filters.
   Every number is computed from stored records. KPIs whose definition the PDF does not give (streak, consistency) show their definition. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR; const S = A.S; const C = window.IEC;
  const { esc, today, addDays, diffDays, thDate, parse } = A;
  const num = (v, dp) => (v == null || isNaN(v) ? '—' : (Math.round(v * Math.pow(10, dp == null ? 1 : dp)) / Math.pow(10, dp == null ? 1 : dp)).toLocaleString('en-US'));
  const st = () => (A.state.stats = A.state.stats || { r: 'week', g: '', from: '', to: '' });
  const PRESETS = [['today', 'วันนี้'], ['week', 'สัปดาห์นี้'], ['month', 'เดือนนี้'], ['30d', '30 วัน'], ['phase', 'Phase นี้'], ['custom', 'กำหนดเอง']];
  const range = () => {
    const s = st(); const t = today();
    if (s.r === 'today') return [t, t];
    if (s.r === 'week') { const k = TR.curWeek(); return [TR.weekStart(k), TR.weekEnd(k)]; }
    if (s.r === 'month') { const d = parse(t); const a = A.ymd(new Date(d.getFullYear(), d.getMonth(), 1)); const b = A.ymd(new Date(d.getFullYear(), d.getMonth() + 1, 0)); return [a, b]; }
    if (s.r === '30d') return [addDays(t, -29), t];
    if (s.r === 'phase') { const n = TR.phaseOfWeek(TR.curWeek()); return [TR.phaseStart(n), TR.phaseEnd(n)]; }
    return [s.from || addDays(t, -6), s.to || t];
  };
  const studyParts = (from, to) => { const rs = L.dayStart(from), re = L.dayStart(addDays(to, 1)); return L.clip(rs, re).filter((p) => p.e.cat === 'Study'); };
  const groupOf = (e) => { const s = S.ofEntry(e); return s ? s.group || 'อื่น ๆ' : 'ไม่ระบุวิชา'; };

  /* ---------- SVG helpers ---------- */
  const donut = (items) => {
    const tot = items.reduce((a, x) => a + x.v, 0); if (!tot) return '';
    const r = 52, c = 2 * Math.PI * r; let off = 0;
    const segs = items.map((x, i) => { const len = (x.v / tot) * c; const s = '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="var(--' + PAL[i % PAL.length] + ')" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"><title>' + esc(x.n + ': ' + num(x.v) + ' ชม.') + '</title></circle>'; off += len; return s; }).join('');
    return '<div class="donut2"><svg viewBox="0 0 140 140" role="img" aria-label="สัดส่วนชั่วโมงตามกลุ่มวิชา"><g transform="rotate(-90 70 70)">' + segs + '</g><text x="70" y="68" text-anchor="middle" class="dn-v">' + num(tot) + '</text><text x="70" y="86" text-anchor="middle" class="dn-s">ชม.</text></svg><ul>' + items.map((x, i) => '<li><i style="background:var(--' + PAL[i % PAL.length] + ')"></i>' + esc(x.n) + ' <b>' + num(x.v) + '</b> <small class="muted">' + Math.round((x.v / tot) * 100) + '%</small></li>').join('') + '</ul></div>';
  };
  const PAL = ['s0', 's1', 's2', 's3', 'sage', 'beige', 'c8', 'c6'];
  const heat = (from, to) => {
    const n = diffDays(to, from) + 1; const days = Array.from({ length: n }, (_, i) => addDays(from, i));
    const v = days.map((d) => studyParts(d, d).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR); const mx = Math.max(1, ...v);
    const lead = (parse(from).getDay() + 6) % 7;
    return '<div class="heat" role="img" aria-label="ชั่วโมงเรียนรายวัน">' + Array.from({ length: lead }, () => '<i class="pad"></i>').join('') + days.map((d, i) => '<i class="' + (v[i] ? 'l' + Math.min(4, Math.ceil((v[i] / mx) * 4)) : '') + '" title="' + esc(thDate(d) + ': ' + (v[i] ? num(v[i]) + ' ชม.' : 'ไม่มีบันทึก')) + '"></i>').join('') + '</div><p class="small muted">เข้ม = ชั่วโมงเรียนมาก · เทา = ไม่มีบันทึก (ไม่ได้แปลว่าล้มเหลว)</p>';
  };

  R.stats = () => {
    if (!TR.ready()) return '<section class="card"><p>กำลังเตรียมข้อมูล…</p></section>';
    const s = st(); const [from, to] = range(); const t = today(); const k = TR.curWeek(); const cfg = TR.cfg();
    let parts = studyParts(from, to); if (s.g) parts = parts.filter((p) => groupOf(p.e) === s.g);
    let h = '<header class="ph"><p class="eyebrow">Analytics</p><h1>วิเคราะห์การเรียน</h1></header>';
    h += '<nav class="subnav" aria-label="เมนูย่อย"><button class="on" data-go="stats" aria-current="page">การเรียน</button><button data-go="analytics">เวลาทั้งหมด</button><button data-go="health">สุขภาพ</button><button data-go="exams-toeic">สอบ</button></nav>';
    /* filters */
    h += '<section class="card filt"><div class="row wrap">' + PRESETS.map((p) => '<button class="btn sm' + (s.r === p[0] ? ' primary' : '') + '" data-act="stR" data-r="' + p[0] + '">' + p[1] + '</button>').join('') + '</div>'
      + (s.r === 'custom' ? '<form id="stCustom" class="row wrap"><label for="st-f" class="sr">ตั้งแต่</label><input type="date" id="st-f" value="' + esc(from) + '"><label for="st-t" class="sr">ถึง</label><input type="date" id="st-t" value="' + esc(to) + '"><button class="btn sm">ใช้</button></form>' : '')
      + '<div class="row wrap"><label for="st-g" class="small">กลุ่มวิชา</label><select id="st-g"><option value="">ทุกกลุ่ม</option>' + C.subjectGroups.concat(['ไม่ระบุวิชา']).map((g) => '<option' + (g === s.g ? ' selected' : '') + '>' + esc(g) + '</option>').join('') + '</select></div><p class="small muted">ช่วง: ' + esc(TR.range(from, to)) + ' · ตัวกรองมีผลกับการ์ดที่มีป้าย "ตามตัวกรอง"</p></section>';

    /* KPI cards */
    const todayH = studyParts(t, t).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
    const wkStudy = studyParts(TR.weekStart(k), TR.weekEnd(k)).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
    const paces = cfg.cats.map((c) => TR.weekPace(c.key, k)).filter((p) => p.target != null);
    const wkT = paces.reduce((a, p) => a + p.target, 0), wkA = paces.reduce((a, p) => a + Math.min(p.actual, p.target), 0);
    const reqs = paces.map((p) => { const th = TR.hours(p.key, t, t); return { th, req: TR.required(p.target - (p.actual - th), p.dd.remaining) }; }).filter((x) => x.req);
    const dT = reqs.reduce((a, x) => a + x.req, 0), dA = reqs.reduce((a, x) => a + Math.min(x.th, x.req), 0);
    const tasks = D().tasks.filter((x) => !x.deleted);
    const doneIn = tasks.filter((x) => x.done && x.doneAt && x.doneAt.slice(0, 10) >= from && x.doneAt.slice(0, 10) <= to).length;
    const pending = tasks.filter((x) => !x.done && x.status !== 'cancelled' && (!x.date || x.date <= t)).length;
    const overdue = tasks.filter((x) => !x.done && x.deadline && x.deadline < t).length + TR.dels((x) => !TR.delDone(x) && x.status !== 'cancelled' && x.deadline && x.deadline < t).length;
    const sdays = new Set(L.entries().filter((e) => e.cat === 'Study').map((e) => L.dateOf(e.s))); const streak = A.streak(sdays);
    const kpi = (v, u, lbl, sub) => '<div class="kpi"><b>' + v + (u ? '<small> ' + u + '</small>' : '') + '</b><span>' + esc(lbl) + '</span>' + (sub ? '<small class="muted">' + sub + '</small>' : '') + '</div>';
    h += '<section class="kpis">' + kpi(num(todayH), 'ชม.', 'เรียนวันนี้', 'หมวด Study') + kpi(dT ? Math.round((dA / dT) * 100) + '%' : '—', '', 'เป้าวันนี้', dT ? num(dA) + ' / ' + num(dT) + ' ชม. (หมวดที่มีเป้า)' : 'ยังไม่มีเป้ารายวัน') + kpi(num(wkStudy), 'ชม.', 'เรียนสัปดาห์นี้', TR.wk(k)) + kpi(wkT ? Math.round((wkA / wkT) * 100) + '%' : '—', '', 'เป้าสัปดาห์', wkT ? num(wkA) + ' / ' + num(wkT) + ' ชม.' : 'ไม่มีเป้า')
      + kpi(doneIn, '', 'งานที่เสร็จ', 'ตามตัวกรอง (ช่วงเวลา)') + kpi(pending, '', 'งานค้าง', 'ถึงกำหนดทำแล้ว') + kpi(streak, 'วัน', 'Streak การเรียน', 'นิยาม: วันที่มีบันทึกหมวด Study ติดต่อกัน') + kpi(overdue, '', 'เลย deadline', 'งาน + deliverables') + '</section>';

    /* rings */
    const n = TR.phaseOfWeek(k); const dels = TR.dels((x) => x.phase === n);
    h += '<section class="card"><h2>ความคืบหน้า</h2><div class="rings">' + paces.map((p) => A.ring(p.actual, p.target, TR.cat(p.key).label + ' สัปดาห์', p.st.t)).join('')
      + (dels.length ? '<div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="ring-bg"/><circle cx="40" cy="40" r="34" class="ring-fg" stroke-dasharray="213.6" stroke-dashoffset="' + (213.6 * (1 - dels.filter(TR.delDone).length / dels.length)).toFixed(1) + '"/></svg><span class="ring-v">' + Math.round((dels.filter(TR.delDone).length / dels.length) * 100) + '%</span><b>Deliverables ' + esc(TR.ph(n)) + '</b><small>' + dels.filter(TR.delDone).length + ' / ' + dels.length + '</small></div>' : '')
      + '</div></section>';

    /* weekly bars: per day planned (required avg) vs actual per tracked category */
    const days = Array.from({ length: 7 }, (_, i) => addDays(TR.weekStart(k), i));
    const rows = days.map((d) => cfg.cats.map((c) => TR.hours(c.key, d, d)).concat([TR.hours('study', d, d)]));
    const mx = Math.max(1, ...rows.flat());
    h += '<section class="card"><h2>ชั่วโมงรายวัน ' + esc(TR.wk(k)) + '</h2><div class="wkbars">' + rows.map((r, i) => '<div class="wkday' + (days[i] === t ? ' on' : '') + '"><div class="wkb">' + r.map((v, j) => '<i class="b' + j + '" style="height:' + Math.round((v / mx) * 100) + '%" title="' + esc((cfg.cats[j] ? cfg.cats[j].label : 'Study ทั้งหมด') + ' ' + num(v) + ' ชม.') + '"></i>').join('') + '</div><small>' + ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'][i] + '</small></div>').join('') + '</div><p class="small">' + cfg.cats.map((c, j) => '<span class="lg"><i class="sw b' + j + '"></i>' + esc(c.label) + '</span>').join(' ') + ' <span class="lg"><i class="sw b' + cfg.cats.length + '"></i>Study ทั้งหมด</span></p></section>';

    /* donut by subject group (filter) */
    const byG = {}; parts.forEach((p) => { const g = groupOf(p.e); byG[g] = (byG[g] || 0) + (p.t - p.s) / L.HOUR; });
    const gi = Object.entries(byG).map(([n2, v]) => ({ n: n2, v })).sort((a, b) => b.v - a.v);
    h += '<section class="card"><div class="card-h"><h2>เวลาเรียนตามกลุ่มวิชา</h2><span class="pill">ตามตัวกรอง</span></div>' + (gi.length ? donut(gi) + '<p class="small muted">ชั่วโมงที่ไม่ได้เลือกวิชาและไม่ได้ผูกเป้าหมายของวิชาใดจะอยู่ใน "ไม่ระบุวิชา"</p>' : '<p class="small muted">ยังไม่มีชั่วโมงเรียนในช่วงนี้ · <a href="#time">เริ่มจับเวลา</a></p>') + '</section>';

    /* trend: tracked hours actual vs target per week so far */
    const last = Math.max(1, Math.min(cfg.weeks, TR.weekOf(t)));
    const wks = Array.from({ length: Math.min(12, last) }, (_, i) => last - Math.min(12, last) + 1 + i);
    h += '<section class="card"><h2>แนวโน้มรายสัปดาห์ (ชม.)</h2>' + (TR.started() ? A.lineChart(cfg.cats.flatMap((c) => [{ name: c.label + ' จริง', values: wks.map((w) => TR.weekPace(c.key, w).actual) }, { name: c.label + ' เป้า', values: wks.map((w) => TR.weekTarget(c.key, w)) }]), { labels: wks.map((w) => TR.wk(w)), ymin: 0, ymax: Math.max(10, ...wks.flatMap((w) => cfg.cats.map((c) => Math.max(TR.weekTarget(c.key, w) || 0, TR.weekPace(c.key, w).actual)))) , legend: true, title: 'แนวโน้มรายสัปดาห์' }) : '<p class="small muted">แผน 56 สัปดาห์ยังไม่เริ่ม</p>') + '</section>';

    /* subject bars (filter) */
    const subs = S.active().filter((x) => !s.g || x.group === s.g).map((x) => ({ x, h: S.hours(x.id, from, to) })).filter((y) => y.h > 0 || y.x.plannedH).sort((a, b) => b.h - a.h);
    const smx = Math.max(1, ...subs.map((y) => Math.max(y.h, Number(y.x.plannedH) || 0)));
    h += '<section class="card"><div class="card-h"><h2>ชั่วโมงรายวิชา</h2><span class="pill">ตามตัวกรอง</span></div>' + (subs.length ? '<ul class="hbars">' + subs.map((y) => '<li><span>' + esc(y.x.name) + '</span><div class="hb"><i style="width:' + Math.round((y.h / smx) * 100) + '%"></i></div><b>' + num(y.h) + (y.x.plannedH ? ' / ' + esc(y.x.plannedH) : '') + '</b></li>').join('') + '</ul><p class="small muted">ตัวเลขหลัง / คือชั่วโมงที่วางแผนไว้ของวิชา (ถ้าตั้งไว้)</p>' : '<p class="small muted">ยังไม่มีชั่วโมงที่ผูกกับวิชาในช่วงนี้</p>') + '</section>';

    /* exam performance */
    const tl = L.logs('g07', 'score'); const kpl = ['analytic', 'english', 'law'].map((kk) => { const l = L.logs('g03', kk); return l.length ? l[l.length - 1].val : null; });
    h += '<section class="card"><div class="card-h"><h2>ผลสอบ</h2><button class="btn sm ghost" data-go="exams-toeic">ศูนย์สอบ</button></div>' + (tl.length ? A.lineChart([{ name: 'TOEIC', values: tl.map((x) => x.val) }], { labels: tl.map((x) => thDate(x.date, { day: 'numeric', month: 'short' })), ymin: 0, ymax: 990, ticks: [0, 500, 990], refs: [{ v: 750, label: 'เป้า 750' }, { v: 850, label: 'เป้า 850' }], legend: true, title: 'TOEIC' }) : '<p class="small muted">ยังไม่มีคะแนน TOEIC</p>')
      + (kpl.some((x) => x != null) ? '<p class="small">ก.พ. Mock ล่าสุด: วิเคราะห์ ' + num(kpl[0]) + '% · อังกฤษ ' + num(kpl[1]) + '% · ข้าราชการที่ดี ' + num(kpl[2]) + '%</p>' : '<p class="small muted">ยังไม่มีผล Mock ก.พ.</p>') + '</section>';

    /* consistency heatmap (filter range, max 12 weeks) */
    const hf = diffDays(to, from) > 83 ? addDays(to, -83) : from;
    h += '<section class="card"><div class="card-h"><h2>ความสม่ำเสมอ</h2><span class="pill">ตามตัวกรอง</span></div>' + heat(hf, to) + '</section>';

    /* deadline monitor */
    const dl = TR.dels((x) => !TR.delDone(x) && x.status !== 'cancelled' && x.deadline && x.deadline <= addDays(t, 14)).map((x) => ({ n: x.name, d: x.deadline, go: 'phase-' + x.phase })).concat(tasks.filter((x) => !x.done && x.deadline && x.deadline <= addDays(t, 14)).map((x) => ({ n: x.title, d: x.deadline, go: 'home' }))).sort((a, b) => (a.d < b.d ? -1 : 1));
    h += '<section class="card"><h2>Deadline Monitor (14 วัน)</h2>' + (dl.length ? '<ul class="dl">' + dl.map((x) => { const nd = diffDays(x.d, t); return '<li><span class="pill ' + (nd < 0 ? 'bad' : nd <= 2 ? 'warn' : '') + '">' + (nd < 0 ? 'เลย ' + -nd + ' วัน' : nd === 0 ? 'วันนี้' : 'อีก ' + nd + ' วัน') + '</span> <a href="#' + x.go + '">' + esc(x.n) + '</a></li>'; }).join('') + '</ul>' : '<p class="small muted">ไม่มี deadline ใน 14 วัน</p>') + '</section>';
    return h;
  };
  A.navOf.stats = 'time';
  A.after.stats = () => {
    const g = document.getElementById('st-g'); if (g) g.addEventListener('change', () => { st().g = g.value; A.rerender(); });
    const f = document.getElementById('stCustom'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const a = document.getElementById('st-f').value, b = document.getElementById('st-t').value; if (!a || !b || a > b) { A.toast('ช่วงวันที่ไม่ถูกต้อง', 'warn'); return; } st().from = a; st().to = b; A.rerender(); });
  };
  A.acts.stR = (el) => { st().r = el.dataset.r; A.rerender(); };
})();
