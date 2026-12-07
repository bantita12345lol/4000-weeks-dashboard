/* Weekly tracker (#wk, #wk-<1..56>), PROMPT2 T2.14 / T2.18 / T2.19 P8: target vs actual vs remaining per category, pace and
   decision options (never applied automatically), hours per day, sleep, 8-item checklist, deliverables, reflection. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR;
  const { esc, today, addDays, thDate, uid } = A;
  const DN = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];
  const num = (v) => (Math.round(v * 10) / 10).toLocaleString('en-US');

  R.wk = (arg) => {
    if (!TR.ready()) return '<section class="card"><p>กำลังเตรียมข้อมูล…</p></section>';
    const cfg = TR.cfg(); const k = Math.min(cfg.weeks, Math.max(1, Number(arg) || TR.curWeek()));
    const from = TR.weekStart(k); const to = TR.weekEnd(k); const n = TR.phaseOfWeek(k); const note = TR.note(k);
    let h = '<header class="ph"><p class="eyebrow"><button class="pill link" data-go="phase-' + n + '">' + esc(TR.ph(n) + ' ' + TR.phase(n).name) + '</button></p>'
      + '<div class="row between wkhead"><button class="btn sm ghost" data-go="wk-' + (k - 1) + '"' + (k <= 1 ? ' disabled' : '') + ' aria-label="สัปดาห์ก่อน">‹</button><h1>' + esc(TR.wk(k)) + '</h1><button class="btn sm ghost" data-go="wk-' + (k + 1) + '"' + (k >= cfg.weeks ? ' disabled' : '') + ' aria-label="สัปดาห์ถัดไป">›</button></div>'
      + '<p class="muted small">' + esc(TR.range(from, to)) + (k === TR.weekOf(today()) ? ' · สัปดาห์นี้' : '') + '</p></header>';

    /* targets vs actual */
    h += '<section class="card"><div class="card-h"><h2>เป้า / จริง / คงเหลือ</h2><button class="btn sm ghost" data-act="wkTargets" data-k="' + k + '">แก้เป้าสัปดาห์นี้</button></div>';
    cfg.cats.forEach((c) => {
      const pc = TR.weekPace(c.key, k);
      h += '<div class="wkcat"><div class="row between"><b>' + esc(c.label) + '</b>' + TR.pill(pc.st) + '</div>'
        + '<p class="big">' + num(pc.actual) + ' <small>/ ' + (pc.target == null ? 'ไม่มีเป้า' : num(pc.target) + ' ชม.') + '</small></p>' + (pc.target ? L.pbar(Math.min(1, pc.actual / pc.target)) : '');
      if (pc.target != null && pc.dd.state === 'current') {
        h += '<p class="small">ควรได้ถึงวันนี้ (pro-rated) ' + TR.h(pc.pr) + ' · เหลือ ' + TR.h(pc.remaining) + ' ใน ' + pc.dd.remaining + ' วัน' + (pc.req != null && pc.remaining > 0 ? ' = เฉลี่ย ' + TR.h(pc.req) + '/วัน' : '') + '</p>';
        if (pc.st.k === 'bad' || pc.st.k === 'warn') {
          h += '<p class="small warnbox">ตอนนี้ช้ากว่าเป้าของสัปดาห์ ลองดูตารางที่เหลือ ไม่จำเป็นต้องเร่งทำให้ครบวันเดียว เลือกได้ว่าจะทำอย่างไร:</p><div class="row wrap"><button class="btn sm" data-go="planner">ปรับตาราง</button><button class="btn sm" data-act="wkTargets" data-k="' + k + '">ลดเป้า</button>'
            + (k < cfg.weeks ? '<button class="btn sm" data-act="wkCarry" data-k="' + k + '" data-c="' + c.key + '">ย้ายส่วนที่ขาดไปสัปดาห์หน้า</button>' : '') + '<button class="btn sm ghost" data-act="wkKeep" data-k="' + k + '" data-c="' + c.key + '">คงไว้</button></div>';
        }
      } else if (pc.target != null && pc.dd.state === 'past' && pc.remaining > 0) h += '<p class="small muted">จบสัปดาห์แล้ว ขาด ' + TR.h(pc.remaining) + ' (ไม่บังคับให้กรอกย้อนหลัง)</p>';
      h += '</div>';
    });
    const st = TR.hours('study', from, to); const sl = TR.sleep(from, to);
    h += '<div class="row between small"><span>เรียนทั้งหมด (หมวด Study)</span><b>' + TR.h(st) + '</b></div>';
    h += '<div class="row between small"><span>นอนเฉลี่ย' + (sl.nights ? ' (จาก ' + sl.nights + ' คืนที่บันทึก)' : '') + '</span><b>' + (sl.avg == null ? 'ยังไม่มีข้อมูล' : TR.h(sl.avg) + '/คืน') + '</b></div>';
    if (sl.avg != null && sl.avg < 7) h += '<p class="small warnbox">นอนเฉลี่ยต่ำกว่า 7 ชม. การพักผ่อนสำคัญเท่ากับการเรียน ลองเผื่อเวลานอนในตารางสัปดาห์หน้า</p>';
    h += '</section>';

    /* hours per day */
    const days = Array.from({ length: 7 }, (_, i) => addDays(from, i));
    const rows = days.map((d) => ({ d, v: cfg.cats.map((c) => TR.hours(c.key, d, d)), s: TR.hours('study', d, d) }));
    const mx = Math.max(1, ...rows.map((r) => Math.max(r.s, ...r.v)));
    h += '<section class="card"><h2>ชั่วโมงรายวัน</h2><div class="wkbars" role="img" aria-label="ชั่วโมงรายวัน">' + rows.map((r, i) => '<div class="wkday' + (r.d === today() ? ' on' : '') + '"><div class="wkb">' + cfg.cats.map((c, j) => '<i class="b' + j + '" style="height:' + Math.round((r.v[j] / mx) * 100) + '%" title="' + esc(c.label + ' ' + num(r.v[j]) + ' ชม.') + '"></i>').join('') + '</div><small>' + DN[i] + '</small><small class="muted">' + (r.v.some((x) => x > 0) ? num(r.v.reduce((a, b) => a + b, 0)) : '·') + '</small></div>').join('') + '</div>'
      + '<p class="small">' + cfg.cats.map((c, j) => '<span class="lg"><i class="sw b' + j + '"></i>' + esc(c.label) + '</span>').join(' ') + ' <button class="btn sm ghost" data-act="tAdd" data-d="' + esc(today() >= from && today() <= to ? today() : from) + '">+ บันทึกเวลา</button></p></section>';

    /* checklist */
    const ck = note ? note.checklist : cfg.checklist.map((t) => ({ id: t, text: t, done: false }));
    const done = ck.filter((x) => x.done).length;
    h += '<section class="card"><div class="card-h"><h2>Checklist สัปดาห์</h2><span class="pill">' + done + '/' + ck.length + '</span></div>' + L.pbar(ck.length ? done / ck.length : 0)
      + '<ul class="todo">' + ck.map((x, i) => '<li class="' + (x.done ? 'ok' : '') + '"><button class="tick" data-act="wkTick" data-k="' + k + '" data-i="' + i + '" aria-label="' + (x.done ? 'ยกเลิกเสร็จ' : 'ทำเสร็จ') + ': ' + esc(x.text) + '"></button><div><b>' + esc(x.text) + '</b>' + (x.at ? '<small>เสร็จ ' + esc(thDate(x.at.slice(0, 10))) + '</small>' : '') + '</div><span></span></li>').join('') + '</ul>'
      + '<form id="ckAdd" class="row"><label for="ck-t" class="sr">เพิ่มรายการ</label><input id="ck-t" placeholder="เพิ่มรายการ"><button class="btn sm">เพิ่ม</button></form></section>';

    /* deliverables of this week */
    const dels = TR.dels((x) => x.week === k || (x.deadline >= from && x.deadline <= to && x.week == null));
    h += '<section class="card"><div class="card-h"><h2>Deliverables สัปดาห์นี้</h2><button class="btn sm" data-act="delAdd" data-k="' + k + '">+ เพิ่ม</button></div>' + (dels.length ? A.delList(dels) : '<p class="small muted">ไม่มี deliverable ที่ครบกำหนดในสัปดาห์นี้ <a href="#phase-' + n + '">ดูทั้ง Phase</a></p>') + '</section>';

    /* reflection */
    h += '<section class="card form"><h2>Weekly Review</h2><label for="wk-ref">สัปดาห์นี้ทำอะไรได้ ยังขาดอะไร สัปดาห์หน้าจะปรับอะไร</label><textarea id="wk-ref" rows="4" data-k="' + k + '">' + esc((note && note.reflection) || '') + '</textarea><p class="small muted">บันทึกอัตโนมัติเมื่อพิมพ์</p></section>';
    if (note && note.decisions && note.decisions.length) h += '<details class="card"><summary>การตัดสินใจเรื่องเป้า (' + note.decisions.length + ')</summary><ul class="small">' + note.decisions.map((x) => '<li>' + esc(thDate(x.at.slice(0, 10))) + ' · ' + esc(x.text) + '</li>').join('') + '</ul></details>';
    return h;
  };
  A.navOf.wk = 'wk'; A.navOf.phase = 'phase'; A.navOf.subjects = 'more';
  A.after.wk = (arg) => {
    const k = Math.min(TR.cfg().weeks, Math.max(1, Number(arg) || TR.curWeek()));
    const f = document.getElementById('ckAdd'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const v = document.getElementById('ck-t').value.trim(); if (!v) return; TR.note(k, true).checklist.push({ id: uid(), text: v, done: false, at: '' }); A.save('tracker'); A.rerender(); });
    const r = document.getElementById('wk-ref'); let t;
    if (r) r.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { TR.note(k, true).reflection = r.value; A.save('tracker'); }, 400); });
  };

  A.acts.wkTick = (el) => { const n = TR.note(Number(el.dataset.k), true); const x = n.checklist[Number(el.dataset.i)]; if (!x) return; x.done = !x.done; x.at = x.done ? new Date().toISOString() : ''; A.save('tracker'); A.rerender(); };
  const decide = (k, text) => { const n = TR.note(k, true); n.decisions = n.decisions || []; n.decisions.push({ at: new Date().toISOString(), text }); };
  A.acts.wkKeep = (el) => { const k = Number(el.dataset.k); decide(k, 'คงเป้า ' + TR.cat(el.dataset.c).label + ' ไว้เท่าเดิม'); A.save('tracker'); A.toast('บันทึกการตัดสินใจแล้ว'); A.rerender(); };
  /* move X hours from this week to next week: this week −X, next week +X (total unchanged, nothing counted twice) */
  A.acts.wkCarry = (el) => {
    const k = Number(el.dataset.k); const c = TR.cat(el.dataset.c); const pc = TR.weekPace(c.key, k); const next = TR.weekTarget(c.key, k + 1);
    if (pc.target == null || next == null) { A.toast('สัปดาห์หน้าไม่มีเป้า ' + c.label, 'warn'); return; }
    const def = Math.round(Math.max(0, (pc.pr || 0) - pc.actual) * 2) / 2 || Math.round(pc.remaining * 2) / 2;
    A.sheet('<form id="cyForm" class="form"><h2>ย้าย ' + esc(c.label) + ' ไป ' + esc(TR.wk(k + 1)) + '</h2><p class="small">ตอนนี้ ' + TR.h(pc.actual) + ' จากเป้า ' + TR.h(pc.target) + ' · ที่ควรได้ถึงวันนี้ ' + TR.h(pc.pr) + '</p><label for="cy-h">ย้ายกี่ชั่วโมง</label><input type="number" id="cy-h" min="0.5" step="0.5" max="' + pc.remaining + '" value="' + def + '"><p class="small muted">เป้า ' + esc(TR.wk(k)) + ' ลดลงเท่ากัน และ ' + esc(TR.wk(k + 1)) + ' เพิ่มขึ้นเท่ากัน รวมทั้งหมดไม่เปลี่ยน · แก้กลับได้ที่ "แก้เป้าสัปดาห์นี้"</p><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">ย้าย</button></div></form>');
    document.getElementById('cyForm').addEventListener('submit', (e) => {
      e.preventDefault(); const x = Math.min(pc.remaining, Number(document.getElementById('cy-h').value) || 0); if (x <= 0) return;
      const n1 = TR.note(k, true); const n2 = TR.note(k + 1, true); const r = (v) => Math.round(v * 10) / 10;
      TR.log('weekNotes.' + TR.wk(k) + '.targets.' + c.key, pc.target, r(pc.target - x)); n1.targets[c.key] = r(pc.target - x);
      TR.log('weekNotes.' + TR.wk(k + 1) + '.targets.' + c.key, next, r(next + x)); n2.targets[c.key] = r(next + x);
      decide(k, 'ย้าย ' + c.label + ' ' + x + ' ชม. ไป ' + TR.wk(k + 1)); A.save('tracker'); A.closeSheet(); A.toast('ย้ายแล้ว'); A.rerender();
    });
  };
  A.acts.wkTargets = (el) => {
    const k = Number(el.dataset.k); const cfg = TR.cfg();
    A.sheet('<form id="wtForm" class="form"><h2>เป้า ' + esc(TR.wk(k)) + '</h2><p class="small muted">ใช้กับสัปดาห์นี้เท่านั้น เว้นว่าง = ใช้ค่าจาก Phase (เป้า Phase ÷ ' + cfg.phaseLen + ') · ประวัติเดิมไม่หาย</p>'
      + cfg.cats.map((c) => { const n = TR.note(k); const ov = n && n.targets && n.targets[c.key] !== undefined ? n.targets[c.key] : ''; const ph = TR.phase(TR.phaseOfWeek(k)).targets[c.key]; return '<label for="wt-' + c.key + '">' + esc(c.label) + ' (ชม./สัปดาห์)</label><input type="number" min="0" step="0.5" id="wt-' + c.key + '" value="' + esc(ov) + '" placeholder="' + (ph === '' || ph == null ? 'ไม่มีเป้า' : num(ph / cfg.phaseLen)) + '">'; }).join('')
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('wtForm').addEventListener('submit', (e) => {
      e.preventDefault(); const n = TR.note(k, true);
      cfg.cats.forEach((c) => { const v = document.getElementById('wt-' + c.key).value; const old = n.targets[c.key]; if (v === '') delete n.targets[c.key]; else n.targets[c.key] = Number(v); if (String(old) !== String(n.targets[c.key])) { TR.log('weekNotes.' + TR.wk(k) + '.targets.' + c.key, old == null ? '' : old, v); decide(k, 'เปลี่ยนเป้า ' + c.label + ' เป็น ' + (v === '' ? 'ค่าจาก Phase' : v + ' ชม.')); } });
      A.save('tracker'); A.closeSheet(); A.toast('บันทึกเป้าแล้ว'); A.rerender();
    });
  };

  /* ---------- deliverables (shared with phase view) ---------- */
  const DST = { 'not-started': ['ยังไม่เริ่ม', ''], doing: ['กำลังทำ', 'accent'], done: ['เสร็จ', 'good'], delayed: ['ล่าช้า', 'warn'], cancelled: ['ยกเลิก', ''] };
  const DTYPE = { learning: 'Learning', fitness: 'Fitness', 'life-career': 'Life & Career' };
  A.delList = (list) => '<ul class="todo">' + list.slice().sort((a, b) => (a.deadline < b.deadline ? -1 : a.deadline > b.deadline ? 1 : 0)).map((x) => {
    const late = !TR.delDone(x) && x.status !== 'cancelled' && x.deadline && x.deadline < today(); const s = late && x.status !== 'delayed' ? ['เลยกำหนด', 'bad'] : DST[x.status] || DST['not-started'];
    return '<li class="' + (TR.delDone(x) ? 'ok' : '') + '"><button class="tick" data-act="delTick" data-id="' + esc(x.id) + '" aria-label="' + (TR.delDone(x) ? 'ยกเลิกเสร็จ' : 'ทำเสร็จ') + ': ' + esc(x.name) + '"></button><div><b>' + esc(x.name) + '</b><small>' + [DTYPE[x.type] || '', x.deadline ? 'ส่ง ' + esc(thDate(x.deadline)) : '', x.evidence ? '<a href="' + esc(/^https?:/.test(x.evidence) ? x.evidence : '#') + '" target="_blank" rel="noopener">หลักฐาน</a>' : ''].filter(Boolean).join(' · ') + ' <span class="pill ' + s[1] + '">' + s[0] + '</span></small></div><button class="btn sm ghost" data-act="delEdit" data-id="' + esc(x.id) + '" aria-label="แก้ไข ' + esc(x.name) + '">แก้</button></li>';
  }).join('') + '</ul>';
  A.acts.delTick = (el) => { const x = D().deliverables.find((y) => y.id === el.dataset.id); if (!x) return; const d = !TR.delDone(x); x.status = d ? 'done' : 'not-started'; x.completedAt = d ? new Date().toISOString() : ''; x.updatedAt = new Date().toISOString(); A.save('deliverables'); A.rerender(); };
  A.acts.delAdd = (el) => { const k = el.dataset.k ? Number(el.dataset.k) : null; const n = el.dataset.n ? Number(el.dataset.n) : TR.phaseOfWeek(k); const wk = k || TR.phaseWeeks(n).slice(-1)[0]; delForm({ phase: n, week: wk, type: 'learning', deadline: TR.weekEnd(wk), priority: 'กลาง', status: 'not-started' }); };
  A.acts.delEdit = (el) => delForm(D().deliverables.find((y) => y.id === el.dataset.id));
  function delForm(x) {
    const isNew = !x.id;
    A.sheet('<form id="dlForm" class="form"><h2>' + (isNew ? 'เพิ่ม Deliverable' : 'แก้ไข Deliverable') + '</h2>' + A.field('dl-n', 'ชื่องาน', x.name)
      + '<div class="grid2"><div><label for="dl-ty">ประเภท</label><select id="dl-ty">' + Object.keys(DTYPE).map((t) => '<option value="' + t + '"' + (t === x.type ? ' selected' : '') + '>' + DTYPE[t] + '</option>').join('') + '</select></div><div><label for="dl-st">สถานะ</label><select id="dl-st">' + Object.keys(DST).map((t) => '<option value="' + t + '"' + (t === x.status ? ' selected' : '') + '>' + DST[t][0] + '</option>').join('') + '</select></div></div>'
      + '<div class="grid2"><div><label for="dl-dl">Deadline</label><input type="date" id="dl-dl" value="' + esc(x.deadline || '') + '"></div><div><label for="dl-p">Priority</label><select id="dl-p">' + ['สูง', 'กลาง', 'ต่ำ'].map((t) => '<option' + (t === x.priority ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></div></div>'
      + '<label for="dl-e">หลักฐาน / ลิงก์</label><input id="dl-e" value="' + esc(x.evidence || '') + '" placeholder="https://…">' + A.field('dl-no', 'หมายเหตุ', x.notes, 2)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="delDel" data-id="' + esc(x.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('dlForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('dl-n')) { A.toast('ใส่ชื่องาน', 'warn'); return; }
      const now = new Date().toISOString(); const rec = isNew ? Object.assign({ id: uid(), createdAt: now }, x) : D().deliverables.find((y) => y.id === x.id);
      const st = v('dl-st'); if (st === 'done' && !rec.completedAt) rec.completedAt = now; if (st !== 'done') rec.completedAt = '';
      Object.assign(rec, { name: v('dl-n'), type: v('dl-ty'), status: st, deadline: v('dl-dl'), priority: v('dl-p'), evidence: v('dl-e'), notes: v('dl-no'), updatedAt: now });
      if (rec.deadline && TR.weekOf(rec.deadline) >= 1 && TR.weekOf(rec.deadline) <= TR.cfg().weeks) { rec.week = TR.weekOf(rec.deadline); rec.phase = TR.phaseOfWeek(rec.week); }
      if (isNew) D().deliverables.push(rec); A.save('deliverables'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.delDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบ deliverable นี้? (ย้ายไปซ่อนไว้ กู้คืนได้จาก Backup)', 'ลบ', true))) return; const x = D().deliverables.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); x.updatedAt = x.deleted; A.save('deliverables'); } A.rerender(); };
})();
