/* Priority Engine (PROMPT2 T2.09): Priority = 0.30D + 0.25I + 0.15W + 0.10C + 0.10N + 0.10F, every factor 0–100.
   The weights come from the PDF. The PDF does not define how each factor is scored: the rules below are the proposal in
   SYSTEM_ARCHITECTURE §5 (marked as a proposal in the UI). Missing data → neutral 50. Unmet prerequisite → task locked, not ranked.
   The engine only suggests: it never moves, deletes or reschedules anything without the user pressing a button, and overrides are logged. */
(function () {
  const A = window.A; const D = A.D; const L = A.L;
  const { today, addDays, diffDays, uid } = A;
  const P = (A.P = {});
  P.W = { D: 0.30, I: 0.25, W: 0.15, C: 0.10, N: 0.10, F: 0.10 };
  P.NEUTRAL = 50;
  P.groupOf = (score) => (score >= 75 ? 'must' : score >= 50 ? 'should' : 'could');
  P.GROUP = { must: 'Must Do', should: 'Should Do', could: 'Could Do' };

  /* ---------- factor rules ---------- */
  P.fD = (deadline, ref) => {
    if (!deadline) return { v: P.NEUTRAL, why: '' };
    const n = diffDays(deadline, ref || today());
    if (n < 0) return { v: 100, why: 'เลย deadline ' + -n + ' วัน' };
    if (n === 0) return { v: 95, why: 'deadline วันนี้' };
    if (n <= 3) return { v: 80, why: 'deadline อีก ' + n + ' วัน' };
    if (n <= 7) return { v: 60, why: 'deadline อีก ' + n + ' วัน' };
    if (n <= 14) return { v: 40, why: '' };
    return { v: 20, why: '' };
  };
  const IMP = { 'สูง': 90, 'กลาง': 60, 'ต่ำ': 30 };
  P.fI = (imp) => (imp && IMP[imp] != null ? { v: IMP[imp], why: imp === 'สูง' ? 'สำคัญสูง' : '' } : { v: P.NEUTRAL, why: '' });
  /* weakness: 100 − latest result (%) of the linked goal's main tracker that has a target; none → neutral */
  P.fW = (goalId) => {
    const g = goalId && L.goal(goalId); if (!g || !g.trackers) return { v: P.NEUTRAL, why: '' };
    const tk = g.trackers.find((t) => t.main && t.target !== '' && t.target != null && t.dir !== 'down');
    if (!tk) return { v: P.NEUTRAL, why: '' };
    const logs = L.logs(g.id, tk.key); if (!logs.length) return { v: P.NEUTRAL, why: '' };
    const pct = Math.max(0, Math.min(1, Number(logs[logs.length - 1].val) / Number(tk.target)));
    return { v: Math.round(100 - pct * 100), why: pct < 0.6 ? 'ยังห่างเป้า ' + tk.label : '' };
  };
  /* continuity: touched in the last 2 days → 90; linked subject/goal untouched > 7 days (or never) → 70; else 40; nothing linked → neutral */
  P.fC = (lastMs, linked, ref) => {
    if (!linked && !lastMs) return { v: P.NEUTRAL, why: '' };
    const now = ref || Date.now();
    if (lastMs && now - lastMs <= 2 * L.DAY) return { v: 90, why: 'ต่อจากที่ทำล่าสุด' };
    if (!lastMs || now - lastMs > 7 * L.DAY) return { v: 70, why: lastMs ? 'ไม่ได้แตะเกิน 7 วัน' : 'ยังไม่เคยเริ่ม' };
    return { v: 40, why: '' };
  };
  P.fN = (prereq) => {
    const open = (prereq || []).map((id) => D().tasks.find((t) => t.id === id) || D().deliverables.find((x) => x.id === id)).filter((x) => x && !(x.done || x.status === 'done') && !x.deleted);
    return open.length ? { v: 0, locked: true, why: 'รอ ' + open.map((x) => x.title || x.name).join(', ') } : { v: 100, why: '' };
  };
  P.fF = (estMin, freeMin) => {
    if (!estMin || !freeMin) return { v: P.NEUTRAL, why: '' };
    if (estMin <= freeMin) return { v: 100, why: 'พอดีเวลาว่าง' };
    if (estMin <= freeMin * 1.5) return { v: 60, why: '' };
    return { v: 20, why: 'ใช้เวลานานกว่าเวลาว่าง' };
  };
  P.combine = (f) => Math.round(P.W.D * f.D.v + P.W.I * f.I.v + P.W.W * f.W.v + P.W.C * f.C.v + P.W.N * f.N.v + P.W.F * f.F.v);

  /* ---------- candidates ---------- */
  const openTask = (t) => !t.done && !t.deleted && t.status !== 'cancelled' && t.status !== 'done';
  P.lastTouchTask = (t) => {
    let last = 0; L.entries().forEach((e) => { if (e.taskId === t.id) last = Math.max(last, e.e); });
    if (!last && t.subjectId && A.S) last = A.S.lastTouch(t.subjectId) || 0;
    return last || null;
  };
  P.free = (date) => { const f = D().tracker.free || {}; return f[date || today()] ? Number(f[date || today()]) : null; };

  P.scoreTask = (t, ref) => {
    ref = ref || today(); const free = P.free(ref);
    const sub = t.subjectId && A.S ? A.S.get(t.subjectId) : null; const goalId = t.goalId || (sub && sub.goalId) || '';
    const goal = goalId ? L.goal(goalId) : null;
    const f = { D: P.fD(t.deadline, ref), I: P.fI(t.importance || t.pri || (sub && sub.priority) || (goal && goal.priority)), W: P.fW(goalId), C: P.fC(P.lastTouchTask(t), !!(sub || goal)), N: P.fN(t.prereq), F: P.fF(Number(t.dur) || 0, free) };
    const score = P.combine(f);
    const pin = (t.deadline && t.deadline <= ref) ? 'deadline' : t.status === 'doing' ? 'doing' : '';
    const why = [f.D.why, t.status === 'doing' ? 'ทำค้างไว้' : '', f.C.why, f.I.why, f.W.why, f.F.why].filter(Boolean);
    return { kind: 'task', id: t.id, t, f, score, pin, locked: !!f.N.locked, lockWhy: f.N.why, why: [...new Set(why)].slice(0, 3).join(' · '), title: t.title, est: Number(t.dur) || null, sub, goalId };
  };
  /* a weekly tracked category that is behind becomes a suggestion (not a stored task) */
  P.scoreCat = (cat, ref) => {
    const TR = A.TR; const k = TR.curWeek(); const pc = TR.weekPace(cat.key, k);
    if (pc.target == null || pc.remaining <= 0 || pc.dd.state !== 'current') return null;
    const goalId = (cat.match.goalIds || [])[0] || '';
    const sid = (cat.match.subjectIds || [])[0] || '';
    let last = 0; L.entries().forEach((e) => { if (TR.matches(cat, e)) last = Math.max(last, e.e); });
    const est = Math.min(60, Math.round(pc.remaining * 60));
    const f = { D: { v: pc.st.k === 'bad' ? 80 : pc.st.k === 'warn' ? 60 : 40, why: pc.st.k === 'bad' || pc.st.k === 'warn' ? 'เป้าสัปดาห์ยังขาด ' + TR.h(pc.remaining) : '' }, I: P.fI(goalId && L.goal(goalId) ? L.goal(goalId).priority : ''), W: P.fW(goalId), C: P.fC(last || null, true), N: { v: 100, why: '' }, F: P.fF(est, P.free(ref)) };
    const score = P.combine(f);
    const why = [f.D.why, f.C.why, f.W.why].filter(Boolean);
    return { kind: 'cat', id: 'cat:' + cat.key, cat, f, score, pin: '', locked: false, why: why.slice(0, 3).join(' · ') || 'ตามเป้าสัปดาห์', title: cat.label + ' (ตามเป้าสัปดาห์)', est, goalId, sid, sub: sid && A.S ? A.S.get(sid) : null };
  };

  /* ---------- ranked list for a day ---------- */
  P.rank = (ref) => {
    ref = ref || today(); const tr = D().tracker; const skip = (tr.skip && tr.skip[ref]) || [];
    const tasks = D().tasks.filter((t) => openTask(t) && (!t.date || t.date <= ref || (t.deadline && diffDays(t.deadline, ref) <= 14)));
    let items = tasks.map((t) => P.scoreTask(t, ref));
    if (A.TR && A.TR.ready() && A.TR.started()) tr.cats.forEach((c) => { const x = P.scoreCat(c, ref); if (x) items.push(x); });
    const locked = items.filter((x) => x.locked); items = items.filter((x) => !x.locked && !skip.includes(x.id));
    items.sort((a, b) => (!!b.pin - !!a.pin) || b.score - a.score);
    const order = (tr.order && tr.order[ref]) || null; /* user's manual order wins (logged in prioLog) */
    if (order) items.sort((a, b) => { const ia = order.indexOf(a.id), ib = order.indexOf(b.id); return (ia < 0 ? 1e9 : ia) - (ib < 0 ? 1e9 : ib); });
    return { items, locked, skipped: skip.length };
  };
  P.log = (action, rec) => { D().prioLog.push(Object.assign({ id: uid(), at: new Date().toISOString(), date: today(), action }, rec)); A.save('prioLog'); };
})();
