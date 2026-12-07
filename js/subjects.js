/* Subject registry (PROMPT1 T1.14, PROMPT2 T2.14–T2.15): one list of subjects that time entries, tasks and curricula point to via subjectId.
   Seeds only subjects the app already has; the 64-subject list from PROMPT2 is not added automatically. Deactivate instead of delete. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const C = window.IEC;
  const { esc, uid, today, addDays } = A;
  const S = (A.S = {});
  const PRI = ['สูง', 'กลาง', 'ต่ำ'];

  S.all = () => D().subjects.filter((x) => !x.deleted);
  S.active = () => S.all().filter((x) => x.active !== false);
  S.get = (id) => D().subjects.find((x) => x.id === id) || null;
  S.opts = (sel, blank) => '<option value="">' + esc(blank || '— ไม่ระบุวิชา —') + '</option>' + S.active().map((s) => '<option value="' + esc(s.id) + '"' + (s.id === sel ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') + (sel && S.get(sel) && S.get(sel).active === false ? '<option value="' + esc(sel) + '" selected>' + esc(S.get(sel).name) + ' (ปิดใช้งาน)</option>' : '');
  /* subject of a time entry: explicit subjectId, else a subject linked to the entry's goal */
  S.ofEntry = (e) => (e.subjectId ? S.get(e.subjectId) : e.goalId ? S.active().find((s) => s.goalId === e.goalId) : null);
  S.hours = (sid, from, to) => {
    const s = S.get(sid); const rs = from ? L.dayStart(from) : 0; const re = to ? L.dayStart(addDays(to, 1)) : Date.now() + 1;
    return L.clip(rs, re).filter((p) => p.e.subjectId === sid || (!p.e.subjectId && s && s.goalId && p.e.goalId === s.goalId && p.e.cat !== 'Sleep')).reduce((a, p) => a + (p.t - p.s), 0) / L.HOUR;
  };
  S.lastTouch = (sid) => { const s = S.get(sid); let last = 0; L.entries().forEach((e) => { if (e.subjectId === sid || (!e.subjectId && s && s.goalId && e.goalId === s.goalId)) last = Math.max(last, e.e); }); return last || null; };

  S.seed = () => {
    const d = D(); if (d.meta.subjectsSeeded) return;
    (C.subjectSeed || []).forEach((x) => { if (!d.subjects.some((s) => s.id === x.id)) d.subjects.push(Object.assign({ category: '', objectives: '', curLevel: '', targetLevel: '', plannedH: '', active: true, seed: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, x)); });
    d.meta.subjectsSeeded = new Date().toISOString(); A.save('subjects', 'meta');
  };
  A.bootHooks = A.bootHooks || []; A.bootHooks.push(() => S.seed());

  /* ================= #subjects ================= */
  R.subjects = () => {
    const TR = A.TR; const k = TR.ready() ? TR.curWeek() : null;
    const from = k ? TR.weekStart(k) : A.weekStart(today()); const to = k ? TR.weekEnd(k) : addDays(from, 6);
    let h = '<header class="ph"><p class="eyebrow">My Subjects</p><h1>วิชาของฉัน</h1><p class="muted small">ชั่วโมงนับจาก Time Tracker ที่เลือกวิชาไว้ หรือที่ผูกกับเป้าหมายของวิชานั้น</p></header>';
    h += '<div class="row end"><button class="btn primary" data-act="subAdd">+ เพิ่มวิชา</button></div>';
    C.subjectGroups.concat(['อื่น ๆ']).forEach((g) => {
      const list = S.all().filter((s) => (C.subjectGroups.includes(s.group) ? s.group === g : g === 'อื่น ๆ'));
      if (!list.length) return;
      h += '<h2 class="sec">' + esc(g) + '</h2><div class="list">' + list.map((s) => {
        const wk = S.hours(s.id, from, to); const tot = S.hours(s.id); const goal = s.goalId ? L.goal(s.goalId) : null;
        return '<div class="li subj' + (s.active === false ? ' off' : '') + '"><div class="row between"><b>' + esc(s.name) + '</b><span class="pill">' + esc(s.priority || 'กลาง') + '</span></div><small>สัปดาห์นี้ ' + TR.h(wk) + ' · รวม ' + TR.h(tot) + (s.plannedH ? ' · เป้า ' + esc(s.plannedH) + ' ชม.' : '') + (goal ? ' · เป้าหมาย: ' + esc(goal.name) : '') + (s.active === false ? ' · ปิดใช้งาน' : '') + '</small>'
          + '<div class="row wrap"><button class="btn sm" data-act="subStart" data-id="' + esc(s.id) + '">▶ เริ่มจับเวลา</button>' + (s.route ? '<button class="btn sm ghost" data-go="' + esc(s.route) + '">เปิดหลักสูตร</button>' : '<button class="btn sm ghost" data-go="cur-' + esc(s.id) + '">หลักสูตรรายสัปดาห์' + (A.CW && A.CW.plan(s.id).length ? ' (W' + A.CW.current(s.id) + ')' : '') + '</button>') + '<button class="btn sm ghost" data-act="subEdit" data-id="' + esc(s.id) + '">แก้ไข</button></div></div>';
      }).join('') + '</div>';
    });
    if (!S.all().length) h += '<section class="card"><p class="muted">ยังไม่มีวิชา</p></section>';
    return h;
  };
  A.acts.subAdd = () => subForm({ group: 'Exams', priority: 'กลาง', active: true });
  A.acts.subEdit = (el) => subForm(S.get(el.dataset.id));
  A.acts.subStart = async (el) => {
    const s = S.get(el.dataset.id); if (!s) return;
    const cat = s.group === 'Health Learning' ? 'Exercise' : 'Study';
    if (await L.startTimer({ activity: s.name, cat, goalId: s.goalId || '', subjectId: s.id })) A.go('time');
  };
  function subForm(s) {
    const isNew = !s.id;
    A.sheet('<form id="sbForm" class="form"><h2>' + (isNew ? 'เพิ่มวิชา' : 'แก้ไขวิชา') + '</h2>' + A.field('sb-n', 'ชื่อวิชา', s.name)
      + '<div class="grid2"><div><label for="sb-g">กลุ่ม</label><select id="sb-g">' + C.subjectGroups.map((g) => '<option' + (g === s.group ? ' selected' : '') + '>' + esc(g) + '</option>').join('') + '</select></div><div><label for="sb-p">Priority</label><select id="sb-p">' + PRI.map((x) => '<option' + (x === s.priority ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div></div>'
      + '<label for="sb-goal">ผูกกับเป้าหมาย (ไม่บังคับ)</label><select id="sb-goal">' + L.goalOpts(s.goalId || '') + '</select>'
      + '<div class="grid2"><div><label for="sb-cl">ระดับตอนนี้</label><input id="sb-cl" value="' + esc(s.curLevel || '') + '"></div><div><label for="sb-tl">ระดับเป้าหมาย</label><input id="sb-tl" value="' + esc(s.targetLevel || '') + '"></div></div>'
      + '<label for="sb-h">ชั่วโมงที่วางแผน (ไม่บังคับ)</label><input type="number" id="sb-h" min="0" step="0.5" value="' + esc(s.plannedH || '') + '">'
      + '<label for="sb-o">เป้าหมายการเรียน</label><textarea id="sb-o" rows="2">' + esc(s.objectives || '') + '</textarea>'
      + (isNew ? '' : '<label class="chk"><input type="checkbox" id="sb-a"' + (s.active !== false ? ' checked' : '') + '> ใช้งานอยู่ (ปิดแทนการลบ ชั่วโมงเดิมไม่หาย)</label>')
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>', {});
    document.getElementById('sbForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('sb-n')) { A.toast('ใส่ชื่อวิชา', 'warn'); return; }
      const rec = isNew ? { id: 's-' + uid(), createdAt: new Date().toISOString(), active: true } : S.get(s.id);
      Object.assign(rec, { name: v('sb-n'), group: v('sb-g'), priority: v('sb-p'), goalId: v('sb-goal'), curLevel: v('sb-cl'), targetLevel: v('sb-tl'), plannedH: v('sb-h'), objectives: v('sb-o'), updatedAt: new Date().toISOString() });
      if (!isNew) rec.active = document.getElementById('sb-a').checked;
      if (isNew) D().subjects.push(rec); A.save('subjects'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
})();
