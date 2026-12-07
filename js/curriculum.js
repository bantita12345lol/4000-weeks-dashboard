/* Subject curriculum weeks (#cur-<subjectId>), PROMPT2 T2.12 "Subject-based Weekly Checklist & Self-Paced" + T2.14.
   Plan (what each week contains) lives on the subject record: subject.curriculum = [{ n, objectives, topics, checklist[], exercises,
   deliverables, test, passing, estH, resources }]. Progress lives in cweeks[subjectId][n] as documented in DATABASE_SCHEMA.md §3.3.
   Rules from the PDF: subjects independent; week 1 available; Complete Week needs every checklist item + deliverable + test passed,
   then week N+1 unlocks immediately (no calendar wait); activities done but test not passed = Needs Review; actual hours come from
   real Time Tracker entries (started from this week), never from unlocking. Week content is written by the user: the PDF's 52-week
   tables are not loaded because the main roadmap / weekly hours are still open (C-04 / Q-04). */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes;
  const { esc, uid } = A;
  const CW = (A.CW = {});
  const ST = { locked: ['Locked', ''], available: ['Available', 'accent'], doing: ['In Progress', 'accent'], review: ['Needs Review', 'warn'], done: ['Completed', 'good'] };
  const FIELDS = [['objectives', 'Objectives (เป้าหมายของสัปดาห์)', 2], ['topics', 'Topics (หัวข้อ)', 2], ['exercises', 'Exercises (แบบฝึก)', 2], ['deliverables', 'Deliverable (ชิ้นงานที่ต้องส่ง)', 2], ['test', 'Test (แบบทดสอบ)', 0], ['passing', 'Passing criteria (เกณฑ์ผ่าน เช่น ≥ 80%)', 0], ['resources', 'Resources / Notes', 2]];

  const subj = (sid) => (A.S ? A.S.get(sid) : null);
  CW.plan = (sid) => ((subj(sid) || {}).curriculum || []).slice().sort((a, b) => a.n - b.n);
  const prog = (sid) => (D().cweeks[sid] = D().cweeks[sid] || {});
  CW.rec = (sid, n) => { const p = prog(sid); return (p[n] = p[n] || { status: n === 1 ? 'available' : 'locked', checklist: [], history: [] }); };
  CW.status = (sid, n) => {
    const p = (D().cweeks[sid] || {})[n]; if (p && p.status) return p.status;
    if (n === 1) return 'available';
    const prev = (D().cweeks[sid] || {})[n - 1]; return prev && prev.status === 'done' ? 'available' : 'locked';
  };
  CW.hours = (sid, n) => L.entries().filter((e) => e.subjectId === sid && Number(e.cweek) === Number(n)).reduce((a, e) => a + (e.e - e.s), 0) / L.HOUR;
  /* current curriculum week = first week not done */
  CW.current = (sid) => { const pl = CW.plan(sid); const w = pl.find((x) => CW.status(sid, x.n) !== 'done'); return w ? w.n : pl.length ? pl[pl.length - 1].n : null; };
  CW.doneCount = (sid) => CW.plan(sid).filter((x) => CW.status(sid, x.n) === 'done').length;

  const setStatus = (sid, n, to) => { const r = CW.rec(sid, n); if (r.status === to) return; r.history = (r.history || []).concat([{ at: new Date().toISOString(), from: r.status, to }]).slice(-30); r.status = to; if (to === 'done') r.completedAt = new Date().toISOString(); };
  /* sync checklist ticks with plan items (by index text) */
  const items = (sid, w) => { const r = CW.rec(sid, w.n); return (w.checklist || []).map((t, i) => { const c = (r.checklist || []).find((x) => x.i === i && x.text === t); return { i, text: t, done: !!(c && c.done) }; }); };
  const evaluate = (sid, w) => {
    const r = CW.rec(sid, w.n); const its = items(sid, w);
    const acts = its.every((x) => x.done) && (!w.deliverables || r.delDone);
    const testOk = !w.test || r.testPass;
    const started = its.some((x) => x.done) || r.delDone || r.testScore != null && r.testScore !== '';
    if (acts && testOk) return 'complete-ready';
    if (acts && !testOk) return 'review';
    return started ? 'doing' : null;
  };

  R.cur = (arg) => {
    const s = subj(arg);
    if (!s) return '<header class="ph"><h1>ไม่พบวิชา</h1></header><p><a href="#subjects">กลับไปหน้าวิชา</a></p>';
    if (s.route) return '<header class="ph"><p class="eyebrow">Curriculum</p><h1>' + esc(s.name) + '</h1></header><section class="card"><p>วิชานี้มีหลักสูตรในแอปอยู่แล้ว ความคืบหน้าอ่านจากหน้าหลักสูตรเดิม ไม่คัดลอกซ้ำ</p><button class="btn primary" data-go="' + esc(s.route) + '">เปิดหลักสูตร</button></section>';
    const pl = CW.plan(s.id); const cur = CW.current(s.id); const TR = A.TR;
    let h = '<header class="ph"><p class="eyebrow">Curriculum · Self-paced</p><h1>' + esc(s.name) + '</h1><p class="small muted">Curriculum Week (ความคืบหน้าของวิชานี้) แยกจาก Calendar Week (สัปดาห์จริงในแผน 56 สัปดาห์)' + (TR && TR.ready() && TR.started() ? ' · ตอนนี้ Calendar ' + TR.wk(TR.curWeek()) : '') + '</p></header>';
    h += '<section class="card"><div class="stats"><div><b>' + (cur ? 'W' + cur : '—') + '</b><span>Curriculum Week ปัจจุบัน</span></div><div><b>' + CW.doneCount(s.id) + '<small>/' + pl.length + '</small></b><span>สัปดาห์ที่ผ่าน</span></div><div><b>' + TR.h(pl.reduce((a, w) => a + CW.hours(s.id, w.n), 0)) + '</b><span>ชั่วโมงจริง (จับเวลาจากหน้านี้)</span></div><div><b>' + TR.h(A.S.hours(s.id)) + '</b><span>ชั่วโมงทั้งหมดของวิชา</span></div></div>' + (pl.length ? L.pbar(CW.doneCount(s.id) / pl.length) : '') + '</section>';
    h += '<div class="row end wrap"><button class="btn" data-act="cwBulk" data-sid="' + esc(s.id) + '">+ สร้างหลายสัปดาห์</button><button class="btn primary" data-act="cwAdd" data-sid="' + esc(s.id) + '">+ เพิ่มสัปดาห์</button></div>';
    if (!pl.length) h += '<section class="card"><p class="small muted">ยังไม่มีเนื้อหารายสัปดาห์ เพิ่มเองตามหลักสูตรที่เลือก แต่ละสัปดาห์ควรมี Checklist ที่ตรวจได้ (ไม่ใช่ข้อความกว้าง ๆ) ชิ้นงาน และแบบทดสอบ</p></section>';
    h += '<div class="list">' + pl.map((w) => {
      const st = CW.status(s.id, w.n); const its = items(s.id, w); const r = (D().cweeks[s.id] || {})[w.n] || {}; const open = w.n === cur;
      const sl = ST[st] || ST.locked;
      return '<details class="card cw' + (st === 'locked' ? ' off' : '') + '"' + (open ? ' open' : '') + '><summary class="row between"><b>W' + w.n + (w.topics ? ' · ' + esc(A.trunc(w.topics.split('\n')[0], 40)) : '') + '</b><span class="pill ' + sl[1] + '">' + sl[0] + '</span></summary>'
        + FIELDS.filter((f) => w[f[0]]).map((f) => '<p class="small"><b>' + esc(f[1].split(' (')[0]) + ':</b> ' + esc(w[f[0]]).replace(/\n/g, '<br>') + '</p>').join('')
        + '<p class="small muted">ประมาณ ' + (w.estH ? esc(w.estH) + ' ชม.' : '—') + ' · จริง ' + TR.h(CW.hours(s.id, w.n)) + '</p>'
        + (st === 'locked' ? '<p class="small muted">ปลดล็อกเมื่อผ่าน W' + (w.n - 1) + '</p>'
          : (its.length ? '<fieldset class="opts"><legend>Learning checklist ' + its.filter((x) => x.done).length + '/' + its.length + '</legend>' + its.map((x) => '<label class="chk"><input type="checkbox" data-act="cwTick" data-sid="' + esc(s.id) + '" data-n="' + w.n + '" data-i="' + x.i + '"' + (x.done ? ' checked' : '') + '> ' + esc(x.text) + '</label>').join('') + '</fieldset>' : '')
            + (w.deliverables ? '<label class="chk"><input type="checkbox" data-act="cwDel" data-sid="' + esc(s.id) + '" data-n="' + w.n + '"' + (r.delDone ? ' checked' : '') + '> ส่ง Deliverable แล้ว</label>' : '')
            + (w.test ? '<p class="small">แบบทดสอบ: ' + (r.testScore != null && r.testScore !== '' ? esc(String(r.testScore)) + ' · ' + (r.testPass ? '<b class="good-t">ผ่าน</b>' : '<b class="bad-t">ยังไม่ผ่าน</b>') : 'ยังไม่บันทึก') + ' <button class="btn sm ghost" data-act="cwTest" data-sid="' + esc(s.id) + '" data-n="' + w.n + '">บันทึกผลสอบ</button></p>' : '')
            + '<div class="row wrap">' + (st !== 'done' ? '<button class="btn sm" data-act="cwStart" data-sid="' + esc(s.id) + '" data-n="' + w.n + '">▶ จับเวลา W' + w.n + '</button><button class="btn sm primary" data-act="cwComplete" data-sid="' + esc(s.id) + '" data-n="' + w.n + '">Complete Week</button>' : '<button class="btn sm ghost" data-act="cwReopen" data-sid="' + esc(s.id) + '" data-n="' + w.n + '">เปิดทบทวนอีกครั้ง</button>') + '<button class="btn sm ghost" data-act="cwEdit" data-sid="' + esc(s.id) + '" data-n="' + w.n + '">แก้ไข</button></div>')
        + '</details>';
    }).join('') + '</div>';
    h += '<p class="small"><a href="#subjects">← วิชาทั้งหมด</a></p>';
    return h;
  };
  A.navOf.cur = 'more';

  const findW = (sid, n) => CW.plan(sid).find((w) => w.n === Number(n));
  A.acts.cwTick = (el) => {
    const sid = el.dataset.sid; const n = Number(el.dataset.n); const w = findW(sid, n); const r = CW.rec(sid, n); const i = Number(el.dataset.i);
    r.checklist = (r.checklist || []).filter((x) => x.i !== i); r.checklist.push({ i, text: w.checklist[i], done: el.checked, at: new Date().toISOString() });
    const ev = evaluate(sid, w); if (r.status !== 'done') setStatus(sid, n, ev === 'review' ? 'review' : ev ? 'doing' : r.status === 'locked' ? 'available' : r.status === 'doing' ? 'doing' : 'available');
    A.save('cweeks'); A.rerender();
  };
  A.acts.cwDel = (el) => { const sid = el.dataset.sid; const n = Number(el.dataset.n); const r = CW.rec(sid, n); r.delDone = el.checked; const ev = evaluate(sid, findW(sid, n)); if (r.status !== 'done') setStatus(sid, n, ev === 'review' ? 'review' : ev ? 'doing' : 'available'); A.save('cweeks'); A.rerender(); };
  A.acts.cwTest = (el) => {
    const sid = el.dataset.sid; const n = Number(el.dataset.n); const w = findW(sid, n); const r = CW.rec(sid, n);
    A.sheet('<form id="cwtForm" class="form"><h2>ผลแบบทดสอบ W' + n + '</h2><p class="small muted">เกณฑ์ผ่าน: ' + esc(w.passing || 'ยังไม่ได้กำหนด') + '</p><label for="cwt-s">คะแนน / ผล</label><input id="cwt-s" value="' + esc(r.testScore != null ? r.testScore : '') + '" placeholder="เช่น 85% หรือ 17/20"><label class="chk"><input type="checkbox" id="cwt-p"' + (r.testPass ? ' checked' : '') + '> ผ่านเกณฑ์แล้ว</label><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('cwtForm').addEventListener('submit', (e) => {
      e.preventDefault(); r.testScore = document.getElementById('cwt-s').value.trim(); r.testPass = document.getElementById('cwt-p').checked; r.testAt = new Date().toISOString();
      const ev = evaluate(sid, w); if (r.status !== 'done') setStatus(sid, n, ev === 'review' ? 'review' : ev ? 'doing' : 'available');
      A.save('cweeks'); A.closeSheet(); A.rerender();
    });
  };
  A.acts.cwComplete = (el) => {
    const sid = el.dataset.sid; const n = Number(el.dataset.n); const w = findW(sid, n); const ev = evaluate(sid, w);
    if (ev !== 'complete-ready') {
      const its = items(sid, w); const miss = [];
      if (its.some((x) => !x.done)) miss.push('checklist ' + its.filter((x) => !x.done).length + ' ข้อ');
      if (w.deliverables && !CW.rec(sid, n).delDone) miss.push('Deliverable');
      if (w.test && !CW.rec(sid, n).testPass) miss.push('แบบทดสอบยังไม่ผ่าน');
      if (ev === 'review') setStatus(sid, n, 'review');
      A.save('cweeks'); A.toast('ยังปิดสัปดาห์ไม่ได้: ' + miss.join(', '), 'warn'); A.rerender(); return;
    }
    setStatus(sid, n, 'done'); const next = CW.plan(sid).find((x) => x.n > n);
    if (next && CW.status(sid, next.n) === 'locked') setStatus(sid, next.n, 'available');
    A.save('cweeks'); A.toast('ผ่าน W' + n + (next ? ' · ปลดล็อก W' + next.n + ' แล้ว' : '')); A.rerender();
  };
  A.acts.cwReopen = (el) => { setStatus(el.dataset.sid, Number(el.dataset.n), 'review'); A.save('cweeks'); A.rerender(); };
  A.acts.cwStart = async (el) => {
    const s = subj(el.dataset.sid); const n = Number(el.dataset.n); if (!s) return;
    const r = CW.rec(s.id, n); if (r.status === 'available') { setStatus(s.id, n, 'doing'); A.save('cweeks'); }
    if (await L.startTimer({ activity: s.name + ' W' + n, cat: s.group === 'Health Learning' ? 'Exercise' : 'Study', goalId: s.goalId || '', subjectId: s.id, cweek: n })) A.toast('เริ่มจับเวลา ' + s.name + ' W' + n);
    A.rerender();
  };
  A.acts.cwAdd = (el) => { const pl = CW.plan(el.dataset.sid); weekForm(el.dataset.sid, { n: pl.length ? pl[pl.length - 1].n + 1 : 1 }, true); };
  A.acts.cwEdit = (el) => weekForm(el.dataset.sid, findW(el.dataset.sid, el.dataset.n), false);
  A.acts.cwBulk = (el) => {
    const sid = el.dataset.sid;
    A.sheet('<form id="cwbForm" class="form"><h2>สร้างสัปดาห์เปล่า</h2><p class="small muted">สร้างโครง W ต่อจากที่มีอยู่ แล้วค่อยเติมเนื้อหาแต่ละสัปดาห์</p><div class="grid2"><div><label for="cwb-n">จำนวนสัปดาห์</label><input type="number" id="cwb-n" min="1" max="60" value="4" inputmode="numeric"></div><div><label for="cwb-h">ชั่วโมงประมาณ / สัปดาห์</label><input type="number" id="cwb-h" min="0" step="0.5" inputmode="decimal"></div></div><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">สร้าง</button></div></form>');
    document.getElementById('cwbForm').addEventListener('submit', (e) => {
      e.preventDefault(); const k = Math.min(60, Math.max(1, Number(document.getElementById('cwb-n').value) || 0)); const est = document.getElementById('cwb-h').value.trim();
      const s = subj(sid); s.curriculum = s.curriculum || []; let n = s.curriculum.reduce((a, w) => Math.max(a, w.n), 0);
      for (let i = 0; i < k; i++) s.curriculum.push({ n: ++n, estH: est, checklist: [] });
      s.updatedAt = new Date().toISOString(); A.save('subjects'); A.closeSheet(); A.toast('สร้าง ' + k + ' สัปดาห์แล้ว'); A.rerender();
    });
  };
  function weekForm(sid, w, isNew) {
    A.sheet('<form id="cwForm" class="form"><h2>' + (isNew ? 'เพิ่ม' : 'แก้ไข') + ' Curriculum Week</h2><div class="grid2"><div><label for="cw-n">สัปดาห์ที่ (W)</label><input type="number" id="cw-n" min="1" max="200" value="' + esc(w.n) + '"' + (isNew ? '' : ' disabled') + '></div><div><label for="cw-h">ชั่วโมงประมาณ</label><input type="number" id="cw-h" min="0" step="0.5" value="' + esc(w.estH || '') + '"></div></div>'
      + FIELDS.map((f) => A.field('cw-' + f[0], f[1], w[f[0]], f[2])).join('')
      + A.field('cw-ck', 'Learning checklist (1 บรรทัด = 1 ข้อ ตรวจได้จริง)', (w.checklist || []).join('\n'), 5)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="cwDelW" data-sid="' + esc(sid) + '" data-n="' + w.n + '">ลบสัปดาห์</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('cwForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const s = subj(sid); s.curriculum = s.curriculum || [];
      const n = isNew ? Number(v('cw-n')) : w.n;
      if (!(n >= 1)) { A.toast('ใส่เลขสัปดาห์', 'warn'); return; }
      if (isNew && s.curriculum.some((x) => x.n === n)) { A.toast('มี W' + n + ' อยู่แล้ว', 'warn'); return; }
      const rec = isNew ? { n } : s.curriculum.find((x) => x.n === n);
      FIELDS.forEach((f) => { rec[f[0]] = v('cw-' + f[0]); }); rec.estH = v('cw-h'); rec.checklist = v('cw-ck').split('\n').map((x) => x.trim()).filter(Boolean);
      if (isNew) s.curriculum.push(rec); s.updatedAt = new Date().toISOString(); A.save('subjects'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.cwDelW = async (el) => {
    A.closeSheet(); const sid = el.dataset.sid; const n = Number(el.dataset.n);
    if (!(await A.ask('ลบ W' + n + ' ออกจากหลักสูตร? ชั่วโมงที่จับเวลาไว้ยังอยู่ใน Time Tracker', 'ลบ', true))) return;
    const s = subj(sid); s.curriculum = (s.curriculum || []).filter((x) => x.n !== n); s.updatedAt = new Date().toISOString(); A.save('subjects'); A.rerender();
  };
})();
