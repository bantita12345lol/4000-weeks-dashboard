/* Life OS core: shared model helpers (goals hub, time entries, timer, habits), legacy 4,000 Weeks migration, SVG charts.
   Time entries store start/end as epoch ms (s, e), so ranges across midnight and seconds from the live timer are exact. */
(function () {
  const A = window.A; const D = A.D; const { esc, uid, today, addDays, parse, ymd, clamp } = A;
  const L = (A.L = {});

  /* ---------- categories (one list used by tracker, charts and analytics) ---------- */
  L.CATS = [
    ['Sleep', 'นอน'], ['Work', 'ทำงาน'], ['Study', 'เรียน / พัฒนาตัวเอง'], ['Exercise', 'ออกกำลังกาย'], ['Personal', 'เวลาส่วนตัว / ดูแลตัวเอง'],
    ['Food', 'รับประทานอาหาร'], ['Travel', 'เดินทาง'], ['Family & Friends', 'ครอบครัวและเพื่อน'], ['Entertainment', 'บันเทิง / Social Media'], ['Rest', 'พักผ่อน'], ['Other', 'อื่น ๆ']
  ];
  L.CAT_KEYS = L.CATS.map((c) => c[0]);
  L.catIdx = (k) => { const i = L.CAT_KEYS.indexOf(k); return i < 0 ? 10 : i; };
  L.color = (k) => 'var(--c' + L.catIdx(k) + ')';
  L.catTh = (k) => (L.CATS[L.catIdx(k)] || L.CATS[10])[1];
  L.catOpts = (sel) => L.CATS.map((c) => '<option value="' + esc(c[0]) + '"' + (c[0] === sel ? ' selected' : '') + '>' + esc(c[0] + ' — ' + c[1]) + '</option>').join('');
  L.VCATS = [['career', 'Career & Success'], ['edu', 'Education & Language'], ['health', 'Health & Fitness'], ['finance', 'Financial & Independence'], ['love', 'Love & Relationships'], ['growth', 'Personal Growth & Identity']];
  L.vcatName = (k) => (L.VCATS.find((x) => x[0] === k) || ['', 'อื่น ๆ'])[1];

  /* ---------- time math ---------- */
  const HOUR = 3600000, DAY = 86400000;
  L.HOUR = HOUR; L.DAY = DAY;
  L.dayStart = (d) => parse(d).getTime();
  L.isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  L.yearHours = (y) => (L.isLeap(y) ? 366 : 365) * 24;
  L.yearRange = (y) => [new Date(y, 0, 1).getTime(), new Date(y + 1, 0, 1).getTime()];
  L.monthRange = (y, m) => [new Date(y, m, 1).getTime(), new Date(y, m + 1, 1).getTime()];
  L.dayRange = (d) => { const s = L.dayStart(d); return [s, L.dayStart(addDays(d, 1))]; };
  L.h = (ms) => ms / HOUR;
  L.fmtH = (ms, dp) => { const h = ms / HOUR; return h.toLocaleString('en-US', { maximumFractionDigits: dp == null ? 1 : dp, minimumFractionDigits: 0 }); };
  L.fmtDur = (ms) => { const m = Math.round(ms / 60000); const h = Math.floor(m / 60); return (h ? h + ' ชม. ' : '') + (m % 60) + ' นาที'; };
  L.clock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); const p = (n) => String(n).padStart(2, '0'); return p(Math.floor(s / 3600)) + ':' + p(Math.floor((s % 3600) / 60)) + ':' + p(s % 60); };
  L.hm = (ms) => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  L.dateOf = (ms) => ymd(new Date(ms));
  L.at = (date, hm) => { const [h, m] = hm.split(':').map(Number); const d = parse(date); d.setHours(h, m, 0, 0); return d.getTime(); };
  L.entries = () => D().time.filter((e) => !e.deleted && e.e > e.s);
  /* clip entries to [rs, re); returns [{e, s, t}] */
  L.clip = (rs, re, list) => (list || L.entries()).filter((e) => e.e > rs && e.s < re).map((e) => ({ e, s: Math.max(e.s, rs), t: Math.min(e.e, re) }));
  L.union = (parts) => {
    const iv = parts.map((p) => [p.s, p.t]).sort((a, b) => a[0] - b[0]); let tot = 0, cs = null, ce = null;
    iv.forEach(([s, t]) => { if (cs === null) { cs = s; ce = t; } else if (s <= ce) { ce = Math.max(ce, t); } else { tot += ce - cs; cs = s; ce = t; } });
    if (cs !== null) tot += ce - cs; return tot;
  };
  /* summary of a range: per-category ms (each entry counted once), union (no double count), overlap, activities */
  L.summary = (rs, re) => {
    const parts = L.clip(rs, re); const cats = {}; const acts = {}; let sum = 0;
    parts.forEach((p) => { const d = p.t - p.s; sum += d; cats[p.e.cat] = (cats[p.e.cat] || 0) + d; const k = p.e.cat + '|' + (p.e.activity || '(ไม่ระบุ)'); acts[k] = (acts[k] || 0) + d; });
    const union = L.union(parts); const now = Date.now();
    const span = re - rs; const elapsed = clamp(now - rs, 0, span);
    return { parts, cats, acts, sum, union, overlap: sum - union, span, elapsed, untrackedElapsed: Math.max(0, elapsed - L.union(L.clip(rs, Math.min(re, now)))), future: span - elapsed };
  };
  L.daysCount = (ms) => ms / DAY;

  /* ---------- timer (one active at a time, persisted in Store so refresh / page change keep it) ---------- */
  L.timer = () => D().timer.active || null;
  L.elapsed = (t) => (t ? t.segs.reduce((a, g) => a + (g.e - g.s), 0) + (t.run ? Date.now() - t.run : 0) : 0);
  L.startTimer = async (o) => {
    if (L.timer()) {
      const t = L.timer();
      if (!(await A.ask('มีตัวจับเวลา <b>' + esc(t.activity) + '</b> กำลังทำงานอยู่ (' + L.clock(L.elapsed(t)) + ')<br>หยุดและบันทึกอันเดิมก่อนเริ่ม <b>' + esc(o.activity) + '</b>?', 'บันทึกแล้วเริ่มใหม่'))) return false;
      await L.stopTimer(true);
    }
    D().timer.active = { id: uid(), activity: o.activity, cat: o.cat, goalId: o.goalId || '', subjectId: o.subjectId || '', taskId: o.taskId || '', cweek: o.cweek || '', note: o.note || '', segs: [], run: Date.now(), started: Date.now() };
    A.save('timer'); await window.Store.flush(); L.tickChip(); return true;
  };
  L.pause = () => { const t = L.timer(); if (!t || !t.run) return; t.segs.push({ s: t.run, e: Date.now() }); t.run = null; A.save('timer'); window.Store.flush(); };
  L.resume = () => { const t = L.timer(); if (!t || t.run) return; t.run = Date.now(); A.save('timer'); window.Store.flush(); };
  L.stopTimer = async (silent) => {
    const t = L.timer(); if (!t) return;
    const segs = t.segs.slice(); if (t.run) segs.push({ s: t.run, e: Date.now() });
    const total = segs.reduce((a, g) => a + (g.e - g.s), 0);
    if (!silent && total < 60000 && !(await A.ask('จับเวลาไปไม่ถึง 1 นาที (' + L.clock(total) + ') ยังต้องการบันทึกหรือไม่?', 'บันทึก'))) return;
    const now = new Date().toISOString();
    segs.filter((g) => g.e - g.s >= 1000).forEach((g) => D().time.push({ id: uid(), s: g.s, e: g.e, activity: t.activity, cat: t.cat, goalId: t.goalId, subjectId: t.subjectId || '', taskId: t.taskId || '', ...(t.cweek ? { cweek: t.cweek } : {}), note: t.note, src: 'timer', createdAt: now, updatedAt: now }));
    D().timer.active = null; A.save('timer', 'time'); await window.Store.flush(); L.tickChip();
    if (!silent) A.toast('บันทึก ' + L.fmtDur(total) + ' ลง Time Tracker แล้ว' + (segs.length > 1 ? ' (' + segs.length + ' ช่วง ไม่รวมเวลาที่หยุดพัก)' : ''));
  };
  L.resetTimer = async () => { if (!L.timer()) return; if (!(await A.ask('ลบเวลาที่จับอยู่ทิ้งโดยไม่บันทึก?', 'ลบเวลา', true))) return; D().timer.active = null; A.save('timer'); await window.Store.flush(); L.tickChip(); A.rerender(); };
  L.tickChip = () => {
    const c = document.getElementById('timerChip'); if (!c) return; const t = L.timer();
    if (!t) { c.hidden = true; return; }
    c.hidden = false; c.textContent = (t.run ? '● ' : '❚❚ ') + L.clock(L.elapsed(t)); c.classList.toggle('paused', !t.run); c.title = t.activity;
    const big = document.getElementById('tclock'); if (big) big.textContent = L.clock(L.elapsed(t));
    const ring = document.getElementById('tring'); if (ring) { const f = (L.elapsed(t) % HOUR) / HOUR; ring.style.strokeDashoffset = String(2 * Math.PI * 88 * (1 - f)); }
  };
  setInterval(L.tickChip, 1000);

  /* ---------- goals hub ---------- */
  L.goal = (id) => D().goals.find((g) => g.id === id);
  L.liveGoals = () => D().goals.filter((g) => !g.deleted);
  L.goalOpts = (sel, blank) => '<option value="">' + esc(blank || '— ไม่ผูกกับเป้าหมาย —') + '</option>' + L.liveGoals().map((g) => '<option value="' + g.id + '"' + (g.id === sel ? ' selected' : '') + '>' + esc(g.name) + '</option>').join('');
  L.logs = (gid, key) => D().goalLogs.filter((x) => x.goalId === gid && (!key || x.key === key)).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.createdAt || '') < (b.createdAt || '') ? -1 : 1));
  L.goalHours = (gid, rs, re) => L.clip(rs || 0, re || 8.64e15).filter((p) => p.e.goalId === gid).reduce((a, p) => a + (p.t - p.s), 0);
  /* value of a tracker: 'sum' adds logs (+ tracked time for hours), 'latest' takes the newest log */
  L.trackerValue = (g, tr) => {
    const ls = L.logs(g.id, tr.key);
    if (tr.agg === 'sum') { let v = ls.reduce((a, x) => a + Number(x.val || 0), 0); if (tr.key === 'hours') v += L.h(L.goalHours(g.id)); return v; }
    if (tr.key === 'apps') return D().jobs.filter((j) => !['สนใจ'].includes(j.status)).length;
    return ls.length ? Number(ls[ls.length - 1].val) : null;
  };
  L.trackerStart = (g, tr) => { const ls = L.logs(g.id, tr.key); return tr.start != null && tr.start !== '' ? Number(tr.start) : ls.length && tr.agg !== 'sum' ? Number(ls[0].val) : 0; };
  L.trackerPct = (g, tr) => {
    if (tr.target === '' || tr.target == null || isNaN(Number(tr.target))) return null;
    const v = L.trackerValue(g, tr); if (v == null) return 0;
    const t = Number(tr.target); const s = L.trackerStart(g, tr);
    if (tr.dir === 'down') { if (s <= t) return v <= t ? 1 : 0; return clamp((s - v) / (s - t), 0, 1); }
    return clamp(t === s ? (v >= t ? 1 : 0) : (v - s) / (t - s), 0, 1);
  };
  /* progress: null = intentionally not measured (e.g. relationship goal) */
  L.progress = (g) => {
    if (g.mode === 'none') return null;
    if (g.status === 'done') return 1;
    if (g.mode === 'manual') return clamp(Number(g.manual || 0) / 100, 0, 1);
    if (g.mode === 'milestones') { const ms = g.milestones || []; return ms.length ? ms.filter((m) => m.done).length / ms.length : 0; }
    const ps = (g.trackers || []).filter((t) => t.main).map((t) => L.trackerPct(g, t)).filter((x) => x != null);
    return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : 0;
  };
  L.daysLeft = (g) => (g.deadline ? A.diffDays(g.deadline, today()) : null);
  L.gstatus = (g) => {
    if (g.status === 'done') return ['สำเร็จแล้ว', 'good'];
    if (g.status === 'closed') return ['ปิดเป้าหมาย', ''];
    if (g.status === 'paused') return ['พักไว้', ''];
    const dl = L.daysLeft(g);
    if (dl != null && dl < 0) return ['Overdue · รอตัดสินใจ', 'bad'];
    if (dl != null && dl <= 30) return ['ใกล้ Deadline', 'warn'];
    return ['กำลังดำเนินการ', 'accent'];
  };
  L.nextMilestone = (g) => (g.milestones || []).filter((m) => !m.done).sort((a, b) => (a.due || '9') < (b.due || '9') ? -1 : 1)[0];
  L.addLog = (gid, key, val, date, extra) => { const rec = Object.assign({ id: uid(), goalId: gid, key, val: Number(val), date: date || today(), createdAt: new Date().toISOString() }, extra || {}); D().goalLogs.push(rec); A.save('goalLogs'); return rec; };
  L.pbar = (p, cls) => (p == null ? '' : '<div class="pbar ' + (cls || '') + '" role="progressbar" aria-valuenow="' + Math.round(p * 100) + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + Math.round(p * 100) + '%"></i></div>');

  /* ---------- habits ---------- */
  L.habitDay = (h, d) => ((D().habitLog[h.id] || {})[d]) || null;
  L.scheduled = (h, d) => !h.archived && (h.days || [0, 1, 2, 3, 4, 5, 6]).includes(parse(d).getDay()) && (!h.created || d >= h.created.slice(0, 10));
  L.setHabit = (hid, d, rec) => { const lg = D().habitLog; lg[hid] = lg[hid] || {}; if (rec) lg[hid][d] = Object.assign({ at: new Date().toISOString() }, rec); else delete lg[hid][d]; A.save('habitLog'); };
  L.habitStats = (h, from, to) => {
    let sched = 0, done = 0, miss = 0, min = 0; const tdy = today();
    for (let d = from; d <= to; d = addDays(d, 1)) {
      if (!L.scheduled(h, d)) continue; const r = L.habitDay(h, d);
      if (r && r.s === 'skip') continue;
      sched++; if (r && r.s === 'done') { done++; min += Number(r.min || 0); } else if (d < tdy) miss++;
    }
    return { sched, done, miss, min, rate: sched ? done / sched : null };
  };
  L.habitStreak = (h) => {
    let n = 0; let d = today(); const r0 = L.habitDay(h, d); if (!(r0 && r0.s === 'done')) d = addDays(d, -1);
    for (let i = 0; i < 1000; i++, d = addDays(d, -1)) {
      if (h.created && d < h.created.slice(0, 10)) break;
      if (!L.scheduled(h, d)) continue; const r = L.habitDay(h, d);
      if (r && r.s === 'skip') continue; if (r && r.s === 'done') n++; else break;
    }
    return n;
  };

  /* ---------- SVG charts ---------- */
  /* donut: items [{key,label,value,color}] — slices are circles with dash arrays; each has a tooltip and click action */
  L.donut = (items, opt) => {
    opt = opt || {}; const R = 80, C = 2 * Math.PI * R; const tot = items.reduce((a, x) => a + x.value, 0);
    let off = 0, g = '';
    if (!tot) g = '<circle r="' + R + '" cx="100" cy="100" fill="none" stroke="var(--cnone)" stroke-width="30"/>';
    items.forEach((x) => {
      if (x.value <= 0) return; const len = (x.value / tot) * C;
      g += '<circle r="' + R + '" cx="100" cy="100" fill="none" stroke="' + x.color + '" stroke-width="30" stroke-dasharray="' + Math.max(0, len - (items.length > 1 ? 1.2 : 0)).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 100 100)"' + (opt.act && x.key ? ' data-act="' + opt.act + '" data-k="' + esc(x.key) + '" class="slice"' : '') + '><title>' + esc(x.label + ': ' + (x.tip || '')) + '</title></circle>';
      off += len;
    });
    return '<figure class="donut"><svg viewBox="0 0 200 200" role="img" aria-label="' + esc(opt.title || 'Donut chart') + '">' + g + '<text x="100" y="96" text-anchor="middle" class="dn-big">' + esc(opt.center || '') + '</text><text x="100" y="118" text-anchor="middle" class="dn-sub">' + esc(opt.sub || '') + '</text></svg></figure>';
  };
  /* vertical bars: labels[], series [{name,color,values[]}] stacked; tooltips per segment */
  L.bars = (labels, series, opt) => {
    opt = opt || {}; const W = 340, H = opt.h || 180, Lm = 34, Rm = 6, T = 10, B = 26; const n = labels.length || 1;
    const tot = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] || 0), 0));
    const max = opt.max || Math.max(1, ...tot) * 1.1; const bw = ((W - Lm - Rm) / n) * 0.68;
    const X = (i) => Lm + ((i + 0.5) * (W - Lm - Rm)) / n; const Y = (v) => T + (1 - v / max) * (H - T - B);
    let g = ''; [0, max / 2, max].forEach((t) => { g += '<line x1="' + Lm + '" x2="' + (W - Rm) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" class="grid"/><text x="' + (Lm - 5) + '" y="' + (Y(t) + 4) + '" class="axis" text-anchor="end">' + (opt.fmt ? opt.fmt(t) : Math.round(t)) + '</text>'; });
    if (opt.avg != null) g += '<line x1="' + Lm + '" x2="' + (W - Rm) + '" y1="' + Y(opt.avg) + '" y2="' + Y(opt.avg) + '" class="avgln"><title>ค่าเฉลี่ย ' + (opt.fmt ? opt.fmt(opt.avg) : opt.avg) + '</title></line>';
    const every = Math.ceil(n / (opt.maxLabels || 12));
    labels.forEach((lb, i) => {
      let acc = 0;
      series.forEach((s) => { const v = s.values[i] || 0; if (v <= 0) return; const y0 = Y(acc), y1 = Y(acc + v); acc += v; g += '<rect x="' + (X(i) - bw / 2).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(0.5, y0 - y1).toFixed(1) + '" fill="' + s.color + '" rx="2"' + (opt.act ? ' data-act="' + opt.act + '" data-i="' + i + '"' : '') + '><title>' + esc(lb + ' · ' + s.name + ': ' + (opt.fmt ? opt.fmt(v) : v) + (opt.unit || '')) + '</title></rect>'; });
      if (i % every === 0) g += '<text x="' + X(i) + '" y="' + (H - 8) + '" class="axis" text-anchor="middle">' + esc(lb) + '</text>';
    });
    const legend = opt.legend === false ? '' : '<figcaption>' + series.filter((s) => s.values.some((v) => v > 0)).map((s) => '<span class="lg"><i class="sw" style="background:' + s.color + '"></i>' + esc(s.name) + '</span>').join('') + '</figcaption>';
    return '<figure class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.title || 'Bar chart') + '">' + g + '</svg>' + legend + '</figure>';
  };
  /* 12 mini month calendars (mobile friendly heatmap). fn(date) -> {lv:0..4|-1 (none), tip} */
  L.months = (y, fn, opt) => {
    opt = opt || {}; const MN = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']; let h = '<div class="mgrid">';
    for (let m = 0; m < 12; m++) {
      const first = new Date(y, m, 1); const nd = new Date(y, m + 1, 0).getDate(); const pad = (first.getDay() + 6) % 7;
      h += '<div class="mcal"><b>' + MN[m] + '</b><div class="mdays">' + '<i class="pad"></i>'.repeat(pad);
      for (let d = 1; d <= nd; d++) {
        const ds = ymd(new Date(y, m, d)); const r = fn(ds) || { lv: -1 };
        h += '<i class="lv' + r.lv + (ds === today() ? ' now' : '') + '"' + (opt.act ? ' data-act="' + opt.act + '" data-d="' + ds + '"' : '') + ' title="' + esc(A.thDate(ds) + (r.tip ? ' · ' + r.tip : '')) + '">' + d + '</i>';
      }
      h += '</div></div>';
    }
    return h + '</div>' + (opt.legend ? '<p class="small muted hm-legend">' + opt.legend + '</p>' : '');
  };
  L.ring = (p, label, sub) => { const R = 34, C = 2 * Math.PI * R; return '<svg class="ring" viewBox="0 0 84 84" role="img" aria-label="' + esc(label) + '"><circle cx="42" cy="42" r="' + R + '" class="ring-bg"/><circle cx="42" cy="42" r="' + R + '" class="ring-fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - clamp(p, 0, 1))).toFixed(1) + '" transform="rotate(-90 42 42)"/><text x="42" y="46" text-anchor="middle" class="ring-t">' + esc(label) + '</text>' + (sub ? '<text x="42" y="60" text-anchor="middle" class="ring-s">' + esc(sub) + '</text>' : '') + '</svg>'; };

  /* ---------- legacy 4,000 Weeks migration (never deletes the old key) ---------- */
  const LEGACY_KEY = 'four_thousand_weeks_dashboard_v1';
  A.isLegacy4kw = (o) => !!o && (o.app === '4,000 Weeks — My Life Dashboard' || (o.settings && Array.isArray(o.blocks)));
  const legacyCat = (c) => (L.CAT_KEYS.includes(c) ? c : 'Other');
  L.convertLegacy = (x) => {
    const out = { time: [], weekGoals: [], journals: [], yearReviews: {}, settings: x.settings || {}, crossed: 0, skipped: 0 };
    (x.blocks || []).forEach((b) => {
      if (!b || !b.date || !b.start || !b.end) { out.skipped++; return; }
      const s = L.at(b.date, b.start); let e = L.at(b.date, b.end);
      if (e <= s) { e += DAY; out.crossed++; }
      out.time.push({ id: 'w4k-' + (b.id || uid()), s, e, activity: b.activity || '', cat: legacyCat(b.category), note: b.note || '', goalId: '', src: 'legacy', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    });
    (x.goals || []).forEach((g) => { if (g && g.text) out.weekGoals.push({ id: 'w4k-' + (g.id || uid()), week: g.week, text: g.text, done: !!g.done }); });
    (x.journals || []).forEach((j) => { if (j && (j.body || j.title)) out.journals.push({ id: 'w4k-' + (j.id || uid()), date: j.date, title: j.title || '', mood: j.mood || '', body: j.body || '' }); });
    Object.keys(x.reviews || {}).forEach((y) => { out.yearReviews[y] = Object.assign({}, x.reviews[y], { legacy: true }); });
    return out;
  };
  L.mergeLegacy = (cv) => {
    const d = D(); const add = (col, items) => { const ids = new Set(d[col].map((r) => r.id)); let n = 0; items.forEach((r) => { if (!ids.has(r.id)) { d[col].push(r); n++; } }); return n; };
    const r = { time: add('time', cv.time), weekGoals: add('weekGoals', cv.weekGoals), journals: add('journals', cv.journals), reviews: 0 };
    Object.keys(cv.yearReviews).forEach((y) => { if (!d.yearReviews[y]) { d.yearReviews[y] = cv.yearReviews[y]; r.reviews++; } else Object.keys(cv.yearReviews[y]).forEach((k) => { if (d.yearReviews[y][k] == null || d.yearReviews[y][k] === '') d.yearReviews[y][k] = cv.yearReviews[y][k]; }); });
    const s = cv.settings || {}; const life = d.life;
    if (s.birthDate && !life.birthDate) life.birthDate = s.birthDate;
    if (s.lifeWeeks && !life.lifeWeeks) life.lifeWeeks = Number(s.lifeWeeks);
    if (s.displayName && !life.displayName) life.displayName = s.displayName;
    A.save('time', 'weekGoals', 'journals', 'yearReviews', 'life');
    return r;
  };
  A.legacyPreview = (obj, out) => {
    const cv = L.convertLegacy(obj); A.state.legacy = cv;
    out.innerHTML = '<p><b>ไฟล์จากแอป 4,000 Weeks เดิม</b></p><div class="tbl"><table><tbody><tr><td>Time Block</td><td class="n">' + cv.time.length + '</td></tr><tr><td>เป้าหมายรายสัปดาห์</td><td class="n">' + cv.weekGoals.length + '</td></tr><tr><td>Journal</td><td class="n">' + cv.journals.length + '</td></tr><tr><td>Yearly Review</td><td class="n">' + Object.keys(cv.yearReviews).length + '</td></tr></tbody></table></div>' + (cv.crossed ? '<p class="small warnbox">มี ' + cv.crossed + ' รายการที่เวลาสิ้นสุดน้อยกว่าเวลาเริ่ม แอปเดิมนับเป็น 0 ชม. แอปนี้ถือว่าข้ามเที่ยงคืน (สิ้นสุดวันถัดไป) ตรวจได้ในหน้าเวลา</p>' : '') + '<p class="small muted">รวมแบบไม่ซ้ำ (id เดิม) ไม่ลบข้อมูลที่มีอยู่ และไม่แตะข้อมูลในแอปเดิม</p><div class="row"><button class="btn primary" data-act="legacyMerge">รวมเข้าแอปนี้</button></div>';
  };
  A.acts.legacyMerge = async () => {
    const cv = A.state.legacy; if (!cv) return;
    const r = L.mergeLegacy(cv); const ok = await window.Store.flush();
    D().meta.legacyFile = { at: new Date().toISOString(), added: r }; A.save('meta');
    A.toast(ok ? 'รวมแล้ว: เวลา ' + r.time + ' · เป้าหมายสัปดาห์ ' + r.weekGoals + ' · Journal ' + r.journals : 'รวมแล้วแต่บันทึกไม่สำเร็จ', ok ? '' : 'warn'); A.state.legacy = null; A.go('time');
  };
  L.autoLegacy = () => {
    let raw = null; try { raw = localStorage.getItem(LEGACY_KEY); } catch (e) { return; }
    if (!raw) return; const m = D().meta;
    const sig = raw.length + ':' + A.hash(raw);
    if (m.legacySig === sig) return; /* already merged this exact version */
    try {
      const x = JSON.parse(raw); if (!A.isLegacy4kw(x)) return;
      const r = L.mergeLegacy(L.convertLegacy(x));
      m.legacySig = sig; m.legacyAuto = { at: new Date().toISOString(), added: r }; A.save('meta');
      if (r.time + r.weekGoals + r.journals + r.reviews > 0) setTimeout(() => A.toast('พบข้อมูล 4,000 Weeks เดิมในเบราว์เซอร์นี้ รวมเข้ามาแล้ว (ข้อมูลเดิมยังอยู่ครบ)'), 800);
    } catch (e) { console.warn('legacy 4kw', e); }
  };

  /* ---------- seeds: the user's own master goals & vision text (editable, created once) ---------- */
  const T = (key, label, unit, agg, target, main, dir) => ({ key, label, unit: unit || '', agg: agg || 'latest', target: target == null ? '' : target, main: !!main, dir: dir || 'up' });
  const M = (text, due) => ({ id: uid(), text, due: due || '', done: false });
  L.seedGoals = () => [
    { id: 'g01', name: 'จบสหกิจศึกษาและส่งมอบ Project ที่มีคุณภาพ', vcat: 'career', desc: 'ฝึกงานให้สำเร็จและส่งมอบ Project ที่มีคุณภาพ', deadline: '2027-03-01', priority: 'สูง', mode: 'milestones', milestones: [M('กำหนดหัวข้อและขอบเขต Project กับพี่เลี้ยง'), M('เก็บข้อมูลก่อนปรับปรุง (Before)'), M('วิเคราะห์สาเหตุและเสนอแนวทาง'), M('ทดลองปรับปรุงและเก็บข้อมูลหลังปรับปรุง (After)'), M('ส่งรายงานและนำเสนอ', '2027-03-01')], trackers: [T('hours', 'ชั่วโมงทำ Project', 'ชม.', 'sum')] },
    { id: 'g02', name: 'TOEIC 750+', vcat: 'edu', desc: 'Milestone แรกของเส้นทาง TOEIC 850+ (ไม่ใช่เป้าหมายแยกที่แข่งกัน)', parent: 'g07', deadline: '2027-03-31', priority: 'สูง', mode: 'metric', trackers: [T('score', 'คะแนน TOEIC / Mock Test', 'คะแนน', 'latest', 750, true), T('listening', 'Listening', 'คะแนน'), T('reading', 'Reading', 'คะแนน')] },
    { id: 'g03', name: 'สอบ ก.พ. ภาค ก ผ่าน', vcat: 'edu', desc: 'สอบวันที่ 23–25 เมษายน 2027 · ตรวจเกณฑ์ผ่านล่าสุดจากประกาศ ก.พ. แล้วใส่เป็นเป้าหมายของแต่ละวิชา', deadline: '2027-04-23', priority: 'สูง', mode: 'metric', trackers: [T('analytic', 'ความสามารถในการคิดวิเคราะห์', '%', 'latest', '', true), T('english', 'ภาษาอังกฤษ', '%', 'latest', '', true), T('law', 'ความรู้และลักษณะการเป็นข้าราชการที่ดี', '%', 'latest', '', true), T('hours', 'ชั่วโมงเตรียมสอบ', 'ชม.', 'sum'), T('questions', 'จำนวนข้อสอบที่ทำ', 'ข้อ', 'sum')] },
    { id: 'g04', name: 'ได้งาน Process Engineer ในชลบุรี', vcat: 'career', desc: 'ตำแหน่ง Process Engineer (PE) โรงงานในจังหวัดชลบุรี ช่วงมีนาคม–เมษายน 2027 · ใช้ Job Tracker ในหน้าอาชีพ', deadline: '2027-04-30', priority: 'สูง', mode: 'milestones', milestones: [M('Resume ฉบับ ATS-friendly พร้อมใช้'), M('รายชื่อบริษัทเป้าหมายในชลบุรี'), M('ส่งใบสมัคร'), M('ได้นัดสัมภาษณ์'), M('ได้รับข้อเสนองาน')], trackers: [T('apps', 'ใบสมัครที่ส่งแล้ว (จาก Job Tracker)', 'งาน', 'latest')] },
    { id: 'g05', name: 'Body Recomposition', vcat: 'health', desc: 'ลดไขมัน เพิ่มกล้ามเนื้อ รูปร่างกระชับ ออกกำลังกาย 5 วัน/สัปดาห์ · ให้ความสำคัญกับสุขภาพ ไม่ใช้น้ำหนักตัดสินความสำเร็จอย่างเดียว', deadline: '2027-03-31', priority: 'สูง', mode: 'metric', weightTarget: 40, trackers: [T('weight', 'น้ำหนัก', 'kg', 'latest', '', false, 'down'), T('bodyfat', 'Body Fat', '%', 'latest', '', false, 'down'), T('muscle', 'Muscle Mass', 'kg'), T('waist', 'รอบเอว', 'cm', 'latest', '', false, 'down'), T('hip', 'รอบสะโพก', 'cm'), T('workouts', 'จำนวนครั้งที่ออกกำลังกาย', 'ครั้ง', 'sum'), T('strength', 'Strength (เช่น น้ำหนักที่ยก)', 'kg')] },
    { id: 'g06', name: 'Japanese JLPT N2', vcat: 'edu', desc: 'เริ่มจากระดับ 0 · สื่อสารภาษาญี่ปุ่นได้', deadline: '2027-12-31', priority: 'สูง', mode: 'metric', weeklyHours: '', trackers: [T('vocab', 'คำศัพท์ที่จำได้', 'คำ', 'latest', 6000, true), T('kanji', 'Kanji', 'ตัว', 'latest', 1000, true), T('hours', 'ชั่วโมงเรียน', 'ชม.', 'sum', 1000, true), T('grammar', 'ไวยากรณ์ที่เรียนแล้ว', 'ข้อ', 'latest'), T('mock', 'JLPT Mock Test', '%')] },
    { id: 'g07', name: 'TOEIC 850+', vcat: 'edu', desc: 'เริ่มจาก Basic · เรียนคำศัพท์ใหม่ 15 คำ/วัน · Listening Part 1–4, Reading Part 5–7', deadline: '2027-11-30', priority: 'สูง', mode: 'metric', weeklyHours: '', trackers: [T('score', 'คะแนน TOEIC / Mock Test', 'คะแนน', 'latest', 850, true), T('vocab', 'คำศัพท์ที่จำได้', 'คำ', 'latest', 4000, true), T('hours', 'ชั่วโมงเรียน', 'ชม.', 'sum', 1000, true), T('listening', 'Listening', 'คะแนน'), T('reading', 'Reading', 'คะแนน')] },
    { id: 'g08', name: 'สอบ กฟผ. ผ่านและได้ร่วมงานกับ กฟผ.', vcat: 'career', desc: 'ติดตามประกาศรับสมัคร คุณสมบัติ วิชาสอบ การเตรียมตัว และสถานะการสมัคร', deadline: '', priority: 'กลาง', mode: 'milestones', milestones: [M('ติดตามประกาศรับสมัคร'), M('ตรวจคุณสมบัติและวิชาสอบ'), M('เตรียมตัวสอบ'), M('สมัครสอบ'), M('ผ่านการสอบข้อเขียน'), M('ผ่านการสัมภาษณ์'), M('ได้รับการคัดเลือกเข้าทำงาน')], trackers: [T('hours', 'ชั่วโมงเตรียมสอบ', 'ชม.', 'sum')] },
    { id: 'g09', name: 'Driving Independence', vcat: 'finance', desc: 'ฝึกขับรถ มีรถยนต์มือสองของตัวเอง ขับได้อย่างปลอดภัย เดินทางได้เอง', deadline: '', priority: 'กลาง', mode: 'milestones', milestones: [M('เรียนขับรถ'), M('ได้ใบขับขี่'), M('ขับในเมืองได้มั่นใจ'), M('เก็บเงินถึงงบซื้อรถ'), M('ซื้อรถมือสอง')], trackers: [T('hours', 'ชั่วโมงฝึกขับ', 'ชม.', 'sum'), T('savings', 'เงินเก็บสำหรับรถ', 'บาท', 'latest'), T('budget', 'งบประมาณซื้อรถ', 'บาท', 'latest')] },
    { id: 'g10', name: 'Healthy Relationship', vcat: 'love', desc: 'ความสัมพันธ์ที่จริงใจ สบายใจ สื่อสารดี เคารพกัน · ไม่วัดเป็นเปอร์เซ็นต์ ติดตามแค่การดูแลตัวเองและการเปิดโอกาสพบปะผู้คน', deadline: '2027-05-31', priority: 'กลาง', mode: 'none', trackers: [T('social', 'กิจกรรมทางสังคม / พบปะผู้คน', 'ครั้ง', 'sum')] }
  ].map((g) => Object.assign({ status: 'active', startDate: today(), why: '', plan: '', wms: '', mms: '', evidence: '', milestones: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), seed: true }, g));
  L.seedVision = () => {
    const V = (vcat, text, goalId) => ({ id: uid(), vcat, text, goalId: goalId || '', img: '', quote: '', date: '', createdAt: new Date().toISOString() });
    return [V('career', 'จบสหกิจศึกษาและมีผลงาน Project ที่โดดเด่น', 'g01'), V('career', 'ได้งาน Process Engineer ในโรงงานขนาดใหญ่', 'g04'), V('career', 'สอบ กฟผ. ผ่านและได้ร่วมงานกับ กฟผ.', 'g08'),
      V('edu', 'TOEIC 850+', 'g07'), V('edu', 'Japanese JLPT N2', 'g06'), V('edu', 'สอบ ก.พ. ภาค ก ผ่าน', 'g03'),
      V('health', 'หุ่นกระชับ มีกล้ามเนื้อ สุขภาพแข็งแรง ออกกำลังกายสม่ำเสมอ', 'g05'),
      V('finance', 'มีรายได้ที่ดี มีเงินเก็บ ซื้อรถมือสอง ขับรถไปไหนมาไหนได้เอง', 'g09'),
      V('love', 'ความรักที่ดีต่อใจ เข้าใจและดูแลกัน', 'g10'),
      V('growth', 'มีวินัย มั่นใจ กล้าพูด กล้าแสดงออก พัฒนาตัวเองต่อเนื่อง และพึ่งพาตัวเองได้', '')];
  };
  L.DEFAULT_QUICK = [['Sleep', 'Sleep', ''], ['Work', 'Work', ''], ['Study', 'Study', ''], ['Exercise', 'Exercise', 'g05'], ['Reading', 'Study', ''], ['Japanese Learning', 'Study', 'g06'], ['English Learning', 'Study', 'g07'], ['Personal Time', 'Personal', '']].map((q) => ({ id: uid(), activity: q[0], cat: q[1], goalId: q[2] }));

  A.bootHooks = A.bootHooks || [];
  A.bootHooks.push(() => {
    const d = D(); const m = d.meta;
    if (!d.life || typeof d.life !== 'object') d.life = {};
    if (!d.timer || typeof d.timer !== 'object') d.timer = {};
    if (!m.lifeSeeded) {
      if (!d.goals.length) d.goals = L.seedGoals();
      if (!d.vision.length) d.vision = L.seedVision();
      if (!d.life.quick) d.life.quick = L.DEFAULT_QUICK;
      m.lifeSeeded = new Date().toISOString(); A.save('goals', 'vision', 'life', 'meta');
    }
    L.autoLegacy();
    L.tickChip();
  });

  /* CSV of time entries with readable dates */
  A.acts.csvTime = () => {
    const rows = L.entries().slice().sort((a, b) => a.s - b.s); if (!rows.length) { A.toast('ยังไม่มีข้อมูล', 'warn'); return; }
    const q = (v) => { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const csv = '﻿date,start,end_date,end,hours,category,activity,goal,note,source\n' + rows.map((e) => [L.dateOf(e.s), L.hm(e.s), L.dateOf(e.e), L.hm(e.e), (L.h(e.e - e.s)).toFixed(2), e.cat, e.activity, (L.goal(e.goalId) || {}).name || '', e.note, e.src].map(q).join(',')).join('\n');
    if (!A.download('ie-career-lab-time-' + today() + '.csv', csv, 'text/csv;charset=utf-8')) A.copy(csv);
  };
})();
