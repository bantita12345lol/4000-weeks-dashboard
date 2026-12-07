/* 56-week tracker core: calendar (week/phase of a date), targets, actual hours from the Time Tracker, pace engine.
   Formulas (PROMPT2): pro-rated target = target × elapsed_days / total_days; required average = remaining_hours / remaining_days;
   phase target = weekly target × 4. Colour thresholds are the proposal in DECISIONS_AND_ASSUMPTIONS A-11 (yellow from 80%), editable in tracker.colorRule. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const C = window.IEC;
  const { today, addDays, diffDays, parse, uid, clamp } = A;
  const TR = (A.TR = {});
  const DAY = 86400000;

  TR.cfg = () => D().tracker;
  TR.ready = () => !!(TR.cfg() && TR.cfg().phases && TR.cfg().phases.length);

  /* ---------- calendar ---------- */
  TR.weekStart = (k) => addDays(TR.cfg().start, (k - 1) * 7);
  TR.weekEnd = (k) => addDays(TR.weekStart(k), 6);
  TR.weekOf = (date) => { const n = Math.floor(diffDays(date || today(), TR.cfg().start) / 7) + 1; return n; }; /* <1 before start, >weeks after end */
  TR.curWeek = () => clamp(TR.weekOf(today()), 1, TR.cfg().weeks);
  TR.phaseOfWeek = (k) => Math.ceil(k / TR.cfg().phaseLen);
  TR.phaseWeeks = (n) => { const pl = TR.cfg().phaseLen; const a = (n - 1) * pl + 1; return Array.from({ length: pl }, (_, i) => a + i); };
  TR.phaseStart = (n) => TR.weekStart(TR.phaseWeeks(n)[0]);
  TR.phaseEnd = (n) => TR.weekEnd(TR.phaseWeeks(n).slice(-1)[0]);
  TR.phase = (n) => TR.cfg().phases[n - 1];
  TR.wk = (k) => 'WK' + String(k).padStart(2, '0');
  TR.ph = (n) => 'Phase ' + String(n).padStart(2, '0');
  TR.started = () => today() >= TR.cfg().start;

  /* ---------- hours from the Time Tracker (single source of truth for actual hours) ---------- */
  TR.cat = (key) => TR.cfg().cats.find((c) => c.key === key);
  TR.matches = (cat, e) => {
    const m = cat.match || {};
    if (m.subjectIds && e.subjectId && m.subjectIds.includes(e.subjectId)) return true;
    if (m.goalIds && e.goalId && m.goalIds.includes(e.goalId)) return e.cat !== 'Sleep';
    if (m.cats && m.cats.includes(e.cat)) return true;
    return false;
  };
  const rangeMs = (from, to) => [L.dayStart(from), L.dayStart(addDays(to, 1))];
  TR.hours = (key, from, to) => {
    const [rs, re] = rangeMs(from, to);
    const parts = L.clip(rs, re);
    if (key === 'study') return parts.filter((p) => p.e.cat === 'Study').reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
    if (key === 'sleep') return parts.filter((p) => p.e.cat === 'Sleep').reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
    const cat = TR.cat(key); if (!cat) return 0;
    return parts.filter((p) => TR.matches(cat, p.e)).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
  };
  TR.subjectHours = (sid, from, to) => { const [rs, re] = rangeMs(from, to); return L.clip(rs, re).filter((p) => p.e.subjectId === sid).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR; };
  /* nights with any sleep entry in a range, and average hours over those nights only (no data ≠ zero sleep) */
  TR.sleep = (from, to) => {
    const [rs, re] = rangeMs(from, to); const byDay = {};
    L.clip(rs, re).filter((p) => p.e.cat === 'Sleep').forEach((p) => { const d = L.dateOf(p.e.e); byDay[d] = (byDay[d] || 0) + (p.t - p.s); });
    const n = Object.keys(byDay).length; const tot = Object.values(byDay).reduce((a, b) => a + b, 0) / L.HOUR;
    return { nights: n, avg: n ? tot / n : null };
  };

  /* ---------- targets (weekly target = phase target / phaseLen unless a week override exists) ---------- */
  TR.note = (k, create) => { const w = TR.cfg().weekNotes; const id = TR.wk(k); if (!w[id] && create) w[id] = { checklist: TR.cfg().checklist.map((t) => ({ id: uid(), text: t, done: false, at: '' })), reflection: '', targets: {}, decisions: [] }; return w[id] || null; };
  TR.weekTarget = (key, k) => {
    const n = TR.note(k); if (n && n.targets && n.targets[key] !== undefined && n.targets[key] !== '') return Number(n.targets[key]);
    const t = TR.phase(TR.phaseOfWeek(k)).targets[key]; return t === '' || t == null ? null : Number(t) / TR.cfg().phaseLen;
  };
  TR.phaseTarget = (key, n) => { const ws = TR.phaseWeeks(n).map((k) => TR.weekTarget(key, k)); return ws.every((x) => x == null) ? null : ws.reduce((a, b) => a + (b || 0), 0); };
  TR.log = (path, from, to) => { TR.cfg().history.push({ at: new Date().toISOString(), path, from, to }); };

  /* ---------- pace engine ---------- */
  /* days: elapsed = whole days before today inside the range; remaining = today .. end (PROMPT2 example: 4 elapsed, 3 left) */
  TR.days = (from, to, ref) => {
    ref = ref || today(); const total = diffDays(to, from) + 1;
    if (ref < from) return { total, elapsed: 0, remaining: total, state: 'future' };
    if (ref > to) return { total, elapsed: total, remaining: 0, state: 'past' };
    const elapsed = diffDays(ref, from); return { total, elapsed, remaining: total - elapsed, state: 'current' };
  };
  TR.proRated = (target, elapsed, total) => target * elapsed / total;
  TR.required = (remainingH, remainingDays) => (remainingDays > 0 ? Math.max(0, remainingH) / remainingDays : null);
  /* status object: key good | warn | bad | accent | none */
  TR.status = (actual, target, dd) => {
    const y = (TR.cfg().colorRule && TR.cfg().colorRule.yellowFrom) || 0.8;
    if (target == null || target === 0) return { k: 'none', t: 'ยังไม่ตั้งเป้า' };
    if (dd.state === 'future') return { k: 'none', t: 'ยังไม่ถึง' };
    if (actual >= target) return { k: 'good', t: 'ถึงเป้าแล้ว' };
    if (dd.state === 'past') return actual / target >= y ? { k: 'warn', t: 'ได้ ' + Math.round(actual / target * 100) + '% ของเป้า' } : { k: 'bad', t: 'ได้ ' + Math.round(actual / target * 100) + '% ของเป้า' };
    const pr = TR.proRated(target, dd.elapsed, dd.total);
    if (pr <= 0) return { k: 'accent', t: 'เริ่มสัปดาห์' };
    const r = actual / pr;
    return r >= 1 ? { k: 'good', t: 'ตามเป้า' } : r >= y ? { k: 'warn', t: 'ต้องจับตา' } : { k: 'bad', t: 'ต้องจัดการ' };
  };
  TR.pace = (key, from, to, target) => {
    const actual = TR.hours(key, from, to); const dd = TR.days(from, to);
    const pr = target == null ? null : TR.proRated(target, dd.elapsed, dd.total);
    const remaining = target == null ? null : Math.max(0, target - actual);
    return { key, actual, target, dd, pr, remaining, req: target == null ? null : TR.required(remaining, dd.remaining), st: TR.status(actual, target, dd) };
  };
  TR.weekPace = (key, k) => TR.pace(key, TR.weekStart(k), TR.weekEnd(k), TR.weekTarget(key, k));
  TR.phasePace = (key, n) => TR.pace(key, TR.phaseStart(n), TR.phaseEnd(n), TR.phaseTarget(key, n));

  /* ---------- phase status (In Progress / Needs Attention / Completed per PROMPT2; past phases need a written review) ---------- */
  TR.phaseStatus = (n) => {
    const t = today(); const p = TR.phase(n);
    if (t < TR.phaseStart(n)) return { k: 'none', t: 'ยังไม่ถึง' };
    if (t > TR.phaseEnd(n)) return p.review && p.review.at ? { k: 'good', t: 'จบแล้ว' } : { k: 'warn', t: 'รอเขียน Phase Review' };
    const bad = TR.cfg().cats.some((c) => TR.weekPace(c.key, TR.curWeek()).st.k === 'bad');
    return bad ? { k: 'bad', t: 'ต้องจัดการ' } : { k: 'accent', t: 'กำลังทำ' };
  };

  /* ---------- deliverables ---------- */
  TR.dels = (filter) => D().deliverables.filter((x) => !x.deleted && (!filter || filter(x)));
  TR.delDone = (x) => x.status === 'done';

  /* ---------- formatting ---------- */
  TR.h = (v) => (v == null ? '—' : (Math.round(v * 10) / 10).toLocaleString('en-US') + ' ชม.');
  TR.pill = (st) => '<span class="pill ' + (st.k === 'none' ? '' : st.k) + '">' + A.esc(st.t) + '</span>';
  TR.range = (from, to) => A.thDate(from, { day: 'numeric', month: 'short' }) + ' – ' + A.thDate(to, { day: 'numeric', month: 'short', year: '2-digit' });

  /* ---------- seed once (never overwrites user data) ---------- */
  TR.seed = () => {
    const d = D(); const s = C.trackerSeed; let changed = false;
    if (!TR.ready()) {
      d.tracker = { start: s.start, weeks: s.weeks, phaseLen: s.phaseLen, cats: JSON.parse(JSON.stringify(s.cats)), warnTemplate: JSON.parse(JSON.stringify(s.warnTemplate)), colorRule: Object.assign({}, s.colorRule), checklist: s.checklist.slice(),
        phases: s.phases.map((p, i) => ({ n: i + 1, name: p.name, goals: p.goals.slice(), targets: Object.assign({}, p.targets), review: null })), weekNotes: {}, order: {}, skip: {}, free: {}, history: [], seededAt: new Date().toISOString() };
      changed = true;
      if (!d.deliverables.some((x) => x.seed)) {
        s.phases.forEach((p, i) => {
          const n = i + 1; const weeks = TR.phaseWeeks(n);
          p.outputs.forEach((o) => {
            const reps = o[2] || 1;
            for (let r = 0; r < reps; r++) {
              const wk = reps > 1 ? weeks[r] : weeks[weeks.length - 1];
              d.deliverables.push({ id: uid(), phase: n, week: wk, type: o[0], name: o[1] + (reps > 1 ? ' ' + TR.wk(wk) : ''), desc: '', deadline: TR.weekEnd(wk), priority: 'กลาง', status: 'not-started', completedAt: '', evidence: '', notes: '', seed: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
            }
          });
        });
      }
      A.save('tracker', 'deliverables');
    }
    ['weekNotes', 'order', 'skip', 'free'].forEach((k) => { if (!d.tracker[k]) { d.tracker[k] = {}; changed = true; } });
    if (!d.tracker.history) { d.tracker.history = []; changed = true; }
    if (changed) A.save('tracker');
  };
  A.bootHooks = A.bootHooks || [];
  A.bootHooks.push(() => TR.seed());
})();
