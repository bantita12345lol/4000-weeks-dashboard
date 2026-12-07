/* Today command center (#home), PROMPT2 T2.09 / T2.19: what to do now, today's and this week's targets, priorities, near deadlines.
   The former Vision Board home is kept unchanged at #vision. All numbers come from stored records; no sample data. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR; const P = A.P; const S = A.S;
  const { esc, today, addDays, diffDays, thDate, thDay, trunc, uid } = A;

  /* keep the Vision Board page */
  R.vision = R.home; A.after.vision = A.after.home; A.navOf.vision = 'home';

  /* ---------- small SVG ring (only for values with a real target) ---------- */
  A.ring = (actual, target, label, sub) => {
    if (target == null || !(target > 0)) return '<div class="ring none"><b>' + esc(TR.h(actual)) + '</b><small>' + esc(label) + '</small><small class="muted">ยังไม่ตั้งเป้า</small></div>';
    const p = Math.max(0, Math.min(1, actual / target)); const r = 34, c = 2 * Math.PI * r;
    return '<div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="' + r + '" class="ring-bg"/><circle cx="40" cy="40" r="' + r + '" class="ring-fg" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - p)).toFixed(1) + '"/></svg><span class="ring-v">' + Math.round(p * 100) + '%</span><b>' + esc(label) + '</b><small>' + esc(TR.h(actual).replace(' ชม.', '') + ' / ' + TR.h(target)) + '</small>' + (sub ? '<small class="muted">' + esc(sub) + '</small>' : '') + '</div>';
  };

  const worst = (sts) => { const o = ['bad', 'warn', 'accent', 'good', 'none']; for (const k of o) { const s = sts.find((x) => x.k === k); if (s) return s; } return { k: 'none', t: 'ยังไม่มีข้อมูล' }; };

  R.home = () => {
    if (!TR.ready()) return '<section class="card"><h2>กำลังเตรียมข้อมูล…</h2></section>';
    const d = today(); const cfg = TR.cfg(); const k = TR.curWeek(); const n = TR.phaseOfWeek(k); const ph = TR.phase(n);
    const before = d < cfg.start; const after = TR.weekOf(d) > cfg.weeks;
    const paces = cfg.cats.map((c) => TR.weekPace(c.key, k));
    let h = '';
    /* data safety banners */
    if (window.Store.backupFailed) h += '<div class="warnbox"><b>สำรองข้อมูลอัตโนมัติก่อนอัปเดตไม่สำเร็จ</b> ข้อมูลเดิมยังอยู่ แต่แนะนำให้ดาวน์โหลด Backup JSON ไว้ก่อน <button class="btn sm" data-go="data">ไปที่ข้อมูลและสำรอง</button></div>';
    else if (window.Store.migratedFrom && !D().meta.migrateNoticeSeen) h += '<div class="okbox">อัปเดตเป็นเวอร์ชัน 3 แล้ว ข้อมูลเดิมถูกสำรองอัตโนมัติไว้ในเครื่องก่อนอัปเดต (กู้คืนได้ที่ ข้อมูลและสำรอง) <button class="btn sm ghost" data-act="seenMigrate">รับทราบ</button></div>';

    h += '<header class="ph today-h"><p class="eyebrow">' + esc(thDay(d)) + '</p><h1>' + (D().meta.name ? 'สวัสดี ' + esc(D().meta.name) : 'วันนี้') + '</h1>'
      + '<p class="row wrap"><button class="pill link" data-go="phase-' + n + '">' + esc(TR.ph(n) + ' ' + ph.name) + '</button><button class="pill link" data-go="wk-' + k + '">' + esc(TR.wk(k) + ' (' + k + '/' + cfg.weeks + ')') + '</button>' + (before ? '<span class="pill">เริ่ม ' + esc(thDate(cfg.start)) + '</span>' : after ? '<span class="pill">ครบ 56 สัปดาห์แล้ว</span>' : TR.pill(worst(paces.map((p) => p.st)))) + '</p></header>';

    /* L1: Next Best Action */
    const rk = P.rank(d); const nba = rk.items[0];
    h += '<section class="card nba"><p class="eyebrow">Next Best Action</p>';
    if (nba) {
      h += '<h2>' + esc(nba.title) + (nba.est ? ' <span class="muted small">· ' + nba.est + ' นาที</span>' : '') + '</h2><p class="small">' + esc(nba.why || 'อันดับสูงสุดตามคะแนน') + ' <span class="muted">· คะแนน ' + nba.score + '</span></p>'
        + '<div class="row wrap"><button class="btn primary" data-act="pStart" data-id="' + esc(nba.id) + '">▶ เริ่มเลย</button><button class="btn" data-act="pSkip" data-id="' + esc(nba.id) + '">เลือกงานอื่น</button>' + (nba.kind === 'task' ? '<button class="btn ghost" data-act="pResched" data-id="' + esc(nba.id) + '">เลื่อน</button>' : '') + '</div>';
    } else {
      h += '<h2>ยังไม่มีงานสำหรับวันนี้</h2><p class="small muted">เพิ่มงานที่ต้องทำ แล้วระบบจะจัดลำดับและบอกเหตุผลให้</p><div class="row wrap"><button class="btn primary" data-act="pAdd">+ เพิ่มงาน</button><button class="btn" data-go="time">⏱ จับเวลา</button></div>';
    }
    h += '</section>';

    /* live timer */
    if (L.timer()) { const t = L.timer(); h += '<button class="card live" data-go="time"><span class="pill" style="background:' + L.color(t.cat) + ';color:#fff">' + esc(t.cat) + '</span> <b>' + esc(t.activity) + '</b> <span class="mono" id="homeclock">' + L.clock(L.elapsed(t)) + '</span></button>'; }

    /* L2: today / week targets */
    if (!before && !after) {
      h += '<section class="card"><div class="card-h"><h2>เป้าวันนี้และสัปดาห์นี้</h2><button class="btn sm ghost" data-go="wk-' + k + '">รายละเอียด</button></div><div class="rings">';
      paces.forEach((pc) => {
        const c = TR.cat(pc.key); const todayH = TR.hours(pc.key, d, d);
        const req = pc.target == null ? null : TR.required(pc.target - (pc.actual - todayH), pc.dd.remaining); /* average needed per day, measured at the start of today */
        h += A.ring(todayH, req, c.label + ' วันนี้', req != null ? 'ถึงเป้าถ้าเฉลี่ย ' + TR.h(req) + '/วัน' : '') + A.ring(pc.actual, pc.target, c.label + ' สัปดาห์', pc.st.t);
      });
      h += '</div>';
      const wt = cfg.warnTemplate && cfg.warnTemplate.toeic;
      if (wt && !wt.resolved) h += '<div class="warnbox small">ตาราง TOEIC ในแผนรวมได้ ' + wt.scheduled + ' ชม./สัปดาห์ แต่เป้าเขียนไว้ ' + wt.target + ' ชม. (PDF ระบุว่าต้องให้คุณตัดสินเอง) <button class="btn sm" data-act="fixToeic">แก้</button></div>';
      const free = P.free(d);
      h += '<form id="freeForm" class="row wrap free"><label for="freeMin" class="small">เวลาว่างวันนี้ (นาที) ใช้ช่วยจัดลำดับ</label><input id="freeMin" type="number" min="0" step="15" inputmode="numeric" value="' + (free || '') + '" placeholder="เช่น 120"><button class="btn sm">บันทึก</button></form>';
      h += '</section>';
    }

    /* priority list */
    h += '<section class="card"><div class="card-h"><h2>ลำดับงานวันนี้</h2><button class="btn sm" data-act="pAdd">+ เพิ่มงาน</button></div>';
    if (!rk.items.length) h += '<p class="small muted">ยังไม่มีงานที่ต้องทำวันนี้</p>';
    ['must', 'should', 'could'].forEach((g) => {
      const list = rk.items.map((x, i) => [x, i]).filter(([x]) => P.groupOf(x.score) === g || (g === 'must' && x.pin)).filter(([x]) => g === 'must' || !x.pin);
      if (!list.length) return;
      const body = '<ol class="prio">' + list.map(([x, i]) => prioRow(x, i, rk.items.length)).join('') + '</ol>';
      h += g === 'could' ? '<details><summary class="small">' + P.GROUP[g] + ' (' + list.length + ')</summary>' + body + '</details>' : '<h3 class="small eyebrow">' + P.GROUP[g] + '</h3>' + body;
    });
    if (rk.locked.length) h += '<details><summary class="small">ล็อกไว้รองานก่อนหน้า (' + rk.locked.length + ')</summary><ul class="small">' + rk.locked.map((x) => '<li>' + esc(x.title) + ' <span class="muted">· ' + esc(x.lockWhy) + '</span></li>').join('') + '</ul></details>';
    if (rk.skipped) h += '<p class="small muted">ข้ามไว้วันนี้ ' + rk.skipped + ' รายการ <button class="btn sm ghost" data-act="pUnskip">แสดงอีกครั้ง</button></p>';
    if (D().tracker.order && D().tracker.order[d]) h += '<p class="small muted">ใช้ลำดับที่คุณจัดเอง <button class="btn sm ghost" data-act="pResetOrder">กลับไปเรียงตามคะแนน</button></p>';
    h += '<p class="small muted">น้ำหนักสูตร 0.30D + 0.25I + 0.15W + 0.10C + 0.10N + 0.10F มาจาก PDF · วิธีให้คะแนนย่อยเป็นข้อเสนอ <button class="btn sm ghost" data-act="pExplain">ดูวิธีคิด</button></p></section>';

    /* L3: deadlines in the next 7 days */
    const lim = addDays(d, 7);
    const dl = TR.dels((x) => !TR.delDone(x) && x.status !== 'cancelled' && x.deadline && x.deadline <= lim).map((x) => ({ name: x.name, date: x.deadline, go: 'phase-' + x.phase }))
      .concat(D().tasks.filter((t) => !t.done && !t.deleted && t.deadline && t.deadline <= lim).map((t) => ({ name: t.title, date: t.deadline, go: '' })))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
    h += '<section class="card"><h2>Deadline ใน 7 วัน</h2>' + (dl.length ? '<ul class="dl">' + dl.slice(0, 8).map((x) => { const nd = diffDays(x.date, d); return '<li><span class="pill ' + (nd < 0 ? 'bad' : nd <= 2 ? 'warn' : '') + '">' + (nd < 0 ? 'เลย ' + -nd + ' วัน' : nd === 0 ? 'วันนี้' : 'อีก ' + nd + ' วัน') + '</span> ' + (x.go ? '<a href="#' + x.go + '">' + esc(x.name) + '</a>' : esc(x.name)) + '</li>'; }).join('') + '</ul>' : '<p class="small muted">ไม่มี deadline ใน 7 วันข้างหน้า</p>') + '</section>';

    /* continue learning: last study entry */
    const last = L.entries().filter((e) => e.cat === 'Study').sort((a, b) => b.e - a.e)[0];
    if (last) { const sub = S.ofEntry(last); h += '<section class="card"><h2>เรียนต่อ</h2><p><b>' + esc(last.activity || '(ไม่ระบุ)') + '</b>' + (sub ? ' · ' + esc(sub.name) : '') + '<br><small class="muted">ล่าสุด ' + esc(thDate(L.dateOf(last.e))) + ' ' + L.hm(last.e) + '</small></p><button class="btn" data-act="pContinue" data-id="' + esc(last.id) + '">▶ ทำต่อ</button>' + (sub && sub.route ? ' <button class="btn ghost" data-go="' + esc(sub.route) + '">เปิดหลักสูตร</button>' : '') + '</section>'; }

    h += '<section class="card"><h2>ทางลัด</h2><div class="row wrap"><button class="btn" data-go="time">⏱ จับเวลา</button><button class="btn" data-act="tAdd">+ บันทึกเวลาเรียน</button><button class="btn" data-act="pAdd">+ เพิ่มงาน</button><button class="btn" data-go="wk-' + k + '">เปิดสัปดาห์นี้</button><button class="btn" data-go="subjects">วิชาของฉัน</button><button class="btn" data-act="fitAdd">+ ออกกำลังกาย</button><button class="btn" data-act="wtAdd">+ น้ำหนัก</button><button class="btn" data-go="exams-toeic">ศูนย์สอบ</button><button class="btn" data-go="stats">วิเคราะห์</button></div></section>';
    h += '<section class="cards"><button class="tile" data-go="vision"><b>Vision Board</b><small>ภาพชีวิต งานและนิสัยวันนี้ Countdown</small></button><button class="tile" data-go="phase"><b>14 Phase</b><small>' + esc(TR.range(cfg.start, TR.phaseEnd(cfg.phases.length))) + '</small></button></section>';
    return h;
  };
  A.after.home = () => {
    const t = setInterval(() => { const el = document.getElementById('homeclock'); if (!el) { clearInterval(t); return; } el.textContent = L.clock(L.elapsed(L.timer())); }, 1000);
    const f = document.getElementById('freeForm');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const v = document.getElementById('freeMin').value; const fr = D().tracker.free; if (v) fr[today()] = Number(v); else delete fr[today()]; A.save('tracker'); A.toast('บันทึกเวลาว่างแล้ว'); A.rerender(); });
  };

  function prioRow(x, i, total) {
    const t = x.t; const sub = x.sub;
    return '<li class="' + (x.pin ? 'pin' : '') + '"><span class="pr-n">' + (i + 1) + '</span><div class="pr-b"><b>' + esc(x.title) + '</b><small>' + [sub ? esc(sub.name) : '', x.est ? x.est + ' นาที' : '', t && t.deadline ? 'ส่ง ' + esc(thDate(t.deadline)) : '', esc(x.why), 'คะแนน ' + x.score].filter(Boolean).join(' · ') + '</small></div>'
      + '<div class="pr-a"><button class="btn sm primary" data-act="pStart" data-id="' + esc(x.id) + '" aria-label="เริ่ม ' + esc(x.title) + '">▶</button>'
      + (x.kind === 'task' ? '<button class="btn sm good" data-act="pDone" data-id="' + esc(x.id) + '" aria-label="ทำเสร็จ">✓</button>' : '')
      + '<button class="btn sm ghost" data-act="pMove" data-dir="-1" data-id="' + esc(x.id) + '" aria-label="เลื่อนขึ้น"' + (i === 0 ? ' disabled' : '') + '>↑</button><button class="btn sm ghost" data-act="pMove" data-dir="1" data-id="' + esc(x.id) + '" aria-label="เลื่อนลง"' + (i === total - 1 ? ' disabled' : '') + '>↓</button>'
      + '<button class="btn sm ghost" data-act="pMenu" data-id="' + esc(x.id) + '" aria-label="ตัวเลือกเพิ่มเติม">⋯</button></div></li>';
  }
  const find = (id) => P.rank(today()).items.concat(P.rank(today()).locked).find((x) => x.id === id);

  /* ---------- actions ---------- */
  A.acts.seenMigrate = () => { D().meta.migrateNoticeSeen = new Date().toISOString(); A.save('meta'); A.rerender(); };
  A.acts.pStart = async (el) => {
    const x = find(el.dataset.id); if (!x) return;
    if (x.kind === 'task') {
      const t = x.t; const cat = x.sub && x.sub.group === 'Health Learning' ? 'Exercise' : 'Study';
      if (await L.startTimer({ activity: t.title, cat, goalId: x.goalId || '', subjectId: t.subjectId || '', taskId: t.id })) { t.status = 'doing'; t.updatedAt = new Date().toISOString(); A.save('tasks'); P.log('accept', { taskId: t.id }); A.go('time'); }
    } else {
      const c = x.cat; const cat = (c.match.cats || [])[0] || 'Study';
      if (await L.startTimer({ activity: c.label, cat, goalId: x.goalId || '', subjectId: x.sid || '' })) { P.log('accept', { taskId: x.id }); A.go('time'); }
    }
  };
  A.acts.pDone = (el) => {
    const t = D().tasks.find((y) => y.id === el.dataset.id); if (!t) return;
    A.acts.taskTick(el); /* existing toggle: done flag + optional goal metric log */
    t.status = t.done ? 'done' : 'todo'; t.updatedAt = new Date().toISOString(); A.save('tasks');
    if (t.done) A.toast('เสร็จแล้ว: ' + trunc(t.title, 30)); A.rerender();
  };
  A.acts.pSkip = (el) => {
    const id = el.dataset.id; const sk = D().tracker.skip; const d = today();
    sk[d] = (sk[d] || []).concat([id]); Object.keys(sk).forEach((k) => { if (k < addDays(d, -14)) delete sk[k]; });
    A.save('tracker'); P.log('choose-another', { taskId: id }); A.rerender();
  };
  A.acts.pUnskip = () => { delete D().tracker.skip[today()]; A.save('tracker'); A.rerender(); };
  A.acts.pResetOrder = () => { delete D().tracker.order[today()]; A.save('tracker'); P.log('reorder', { from: 'manual', to: 'score' }); A.rerender(); };
  A.acts.pMove = (el) => {
    const d = today(); const ids = P.rank(d).items.map((x) => x.id); const i = ids.indexOf(el.dataset.id); const j = i + Number(el.dataset.dir);
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]]; D().tracker.order[d] = ids; A.save('tracker'); P.log('reorder', { taskId: el.dataset.id, from: i + 1, to: j + 1 }); A.rerender();
  };
  A.acts.pMenu = (el) => {
    const x = find(el.dataset.id); if (!x) return;
    A.sheet('<h2>' + esc(x.title) + '</h2>' + factorTable(x) + '<div class="row wrap">' + (x.kind === 'task' ? '<button class="btn" data-act="pEdit" data-id="' + esc(x.id) + '">แก้ไขงาน</button><button class="btn" data-act="pResched" data-id="' + esc(x.id) + '">เลื่อนวัน</button>' : '') + '<button class="btn" data-act="pSkipWhy" data-id="' + esc(x.id) + '">ข้ามวันนี้</button><button class="btn ghost" data-act="closeSheet">ปิด</button></div>');
  };
  A.acts.pSkipWhy = (el) => {
    const id = el.dataset.id; const t = D().tasks.find((y) => y.id === id);
    A.sheet('<form id="skForm" class="form"><h2>ข้ามวันนี้</h2><label for="sk-r">เหตุผล (ไม่บังคับ)</label><input id="sk-r" placeholder="เช่น ไม่มีเวลา, รอข้อมูล"><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">ข้าม</button></div></form>');
    document.getElementById('skForm').addEventListener('submit', (e) => {
      e.preventDefault(); const r = document.getElementById('sk-r').value.trim();
      const sk = D().tracker.skip; sk[today()] = (sk[today()] || []).concat([id]); if (t) { t.skipReason = r; t.updatedAt = new Date().toISOString(); A.save('tasks'); }
      A.save('tracker'); P.log('skip', { taskId: id, reason: r }); A.closeSheet(); A.rerender();
    });
  };
  A.acts.pResched = (el) => {
    const t = D().tasks.find((y) => y.id === el.dataset.id); if (!t) return;
    A.sheet('<form id="rsForm" class="form"><h2>เลื่อน: ' + esc(t.title) + '</h2><label for="rs-d">ทำวันที่</label><input type="date" id="rs-d" value="' + esc(addDays(today(), 1)) + '" min="' + esc(today()) + '"><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">เลื่อน</button></div></form>');
    document.getElementById('rsForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = document.getElementById('rs-d').value; if (!v) return;
      const from = t.date; t.date = v; t.status = 'postponed'; t.updatedAt = new Date().toISOString(); A.save('tasks'); P.log('reschedule', { taskId: t.id, from, to: v }); A.closeSheet(); A.toast('เลื่อนไป ' + thDate(v)); A.rerender();
    });
  };
  A.acts.pContinue = async (el) => {
    const e = D().time.find((y) => y.id === el.dataset.id); if (!e) return;
    if (await L.startTimer({ activity: e.activity, cat: e.cat, goalId: e.goalId || '', subjectId: e.subjectId || '', taskId: e.taskId || '' })) A.go('time');
  };
  A.acts.pExplain = () => {
    const x = P.rank(today()).items[0];
    A.sheet('<h2>วิธีจัดลำดับ</h2><p class="small">คะแนน = 0.30×D + 0.25×I + 0.15×W + 0.10×C + 0.10×N + 0.10×F (น้ำหนักจาก PDF) แต่ละตัว 0–100 ไม่มีข้อมูลใช้ค่ากลาง 50</p>'
      + '<div class="tbl"><table><thead><tr><th>ตัวแปร</th><th>วิธีให้คะแนน (ข้อเสนอ รออนุมัติ)</th></tr></thead><tbody>'
      + '<tr><td>D Deadline</td><td>เลยกำหนด 100 · วันนี้ 95 · ≤3 วัน 80 · ≤7 วัน 60 · ≤14 วัน 40 · ไกลกว่า 20</td></tr>'
      + '<tr><td>I Importance</td><td>สูง 90 · กลาง 60 · ต่ำ 30 (จากงาน วิชา หรือเป้าหมายที่ผูก)</td></tr>'
      + '<tr><td>W Weakness</td><td>100 − ผลล่าสุดเทียบเป้า (%) ของเป้าหมายที่ผูก</td></tr>'
      + '<tr><td>C Continuity</td><td>ทำใน 2 วันล่าสุด 90 · ไม่ได้แตะเกิน 7 วันหรือยังไม่เริ่ม 70 · อื่น ๆ 40</td></tr>'
      + '<tr><td>N Prerequisite</td><td>ผ่านแล้ว 100 · ยังไม่ผ่าน = ล็อกไว้ ไม่จัดอันดับ</td></tr>'
      + '<tr><td>F Fit</td><td>ใช้เวลา ≤ เวลาว่างวันนี้ 100 · ≤1.5 เท่า 60 · มากกว่า 20</td></tr></tbody></table></div>'
      + '<p class="small">ข้อยกเว้นตาม PDF: งานที่ deadline ถึงวันนี้ และงานที่ทำค้างไว้ ขึ้นก่อนเสมอ · ระบบไม่ย้ายหรือลบงานเอง</p>' + (x ? '<h3>อันดับ 1 ตอนนี้</h3>' + factorTable(x) : '') + '<div class="row end"><button class="btn" data-act="closeSheet">ปิด</button></div>');
  };
  function factorTable(x) {
    const f = x.f; const row = (k, nm) => '<tr><td>' + nm + '</td><td class="n">' + f[k].v + '</td><td class="n">' + Math.round(P.W[k] * f[k].v * 10) / 10 + '</td><td class="small">' + esc(f[k].why || '') + '</td></tr>';
    return '<div class="tbl"><table><thead><tr><th>ตัวแปร</th><th>คะแนน</th><th>× น้ำหนัก</th><th>เหตุผล</th></tr></thead><tbody>' + row('D', 'D Deadline') + row('I', 'I Importance') + row('W', 'W Weakness') + row('C', 'C Continuity') + row('N', 'N Prerequisite') + row('F', 'F Fit') + '<tr><td><b>รวม</b></td><td class="n" colspan="2"><b>' + x.score + '</b></td><td></td></tr></tbody></table></div>';
  }
  A.acts.fixToeic = () => {
    const wt = TR.cfg().warnTemplate.toeic;
    A.sheet('<h2>เป้า TOEIC ต่อสัปดาห์</h2><p>ตารางในแผน (วันธรรมดา 2 ชม. × 5 วัน + เสาร์อาทิตย์ 11 ชม. × 2 วัน) รวมได้ <b>' + wt.scheduled + ' ชม.</b> แต่เป้าที่เขียนไว้คือ <b>' + wt.target + ' ชม.</b> ต่อสัปดาห์</p><p class="small muted">เลือกแล้วจะใช้กับ Phase 1–8 ที่ยังใช้ค่าเดิม และบันทึกประวัติการเปลี่ยน แก้ทีหลังได้ในหน้า Phase</p><div class="row wrap"><button class="btn primary" data-act="toeicSet" data-v="36">คงเป้า 36 ชม. (144 ต่อ Phase)</button><button class="btn" data-act="toeicSet" data-v="32">ใช้ 32 ชม. ตามตาราง (128 ต่อ Phase)</button><button class="btn ghost" data-act="closeSheet">ยังไม่ตัดสินใจ</button></div>');
  };
  A.acts.toeicSet = (el) => {
    const v = Number(el.dataset.v); const cfg = TR.cfg(); const wt = cfg.warnTemplate.toeic;
    cfg.phases.forEach((p, i) => { if (Number(p.targets.toeic) === wt.target * cfg.phaseLen && v !== wt.target) { TR.log('phases.' + (i + 1) + '.targets.toeic', p.targets.toeic, v * cfg.phaseLen); p.targets.toeic = v * cfg.phaseLen; } });
    wt.resolved = true; wt.choice = v; wt.at = new Date().toISOString(); TR.log('warnTemplate.toeic', 'unresolved', v);
    A.save('tracker'); A.closeSheet(); A.toast('ตั้งเป้า TOEIC ' + v + ' ชม./สัปดาห์แล้ว'); A.rerender();
  };

  /* ---------- task form with priority fields (stored in the existing tasks collection) ---------- */
  A.acts.pAdd = () => pForm({ date: today(), importance: 'กลาง' });
  A.acts.pEdit = (el) => pForm(D().tasks.find((t) => t.id === el.dataset.id));
  function pForm(t) {
    const isNew = !t.id; const others = D().tasks.filter((y) => !y.done && !y.deleted && y.id !== t.id);
    A.sheet('<form id="pForm" class="form"><h2>' + (isNew ? 'เพิ่มงาน' : 'แก้ไขงาน') + '</h2>' + A.field('pf-t', 'งาน', t.title)
      + '<div class="grid2"><div><label for="pf-s">วิชา</label><select id="pf-s">' + S.opts(t.subjectId || '') + '</select></div><div><label for="pf-i">ความสำคัญ</label><select id="pf-i">' + ['สูง', 'กลาง', 'ต่ำ'].map((x) => '<option' + (x === (t.importance || t.pri) ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div></div>'
      + '<div class="grid2"><div><label for="pf-d">วันที่จะทำ</label><input type="date" id="pf-d" value="' + esc(t.date || '') + '"></div><div><label for="pf-dl">Deadline จริง (ถ้ามี)</label><input type="date" id="pf-dl" value="' + esc(t.deadline || '') + '"></div></div>'
      + '<div class="grid2"><div><label for="pf-du">ใช้เวลาประมาณ (นาที)</label><input type="number" id="pf-du" min="0" step="5" value="' + esc(t.dur || '') + '"></div><div><label for="pf-g">เป้าหมาย</label><select id="pf-g">' + L.goalOpts(t.goalId || '') + '</select></div></div>'
      + '<label for="pf-o">ผลลัพธ์ที่ต้องได้ (Deliverable)</label><input id="pf-o" value="' + esc(t.deliverable || '') + '">'
      + (others.length ? '<label for="pf-pr">ต้องทำหลังจากงาน (ไม่บังคับ)</label><select id="pf-pr"><option value="">— ไม่มี —</option>' + others.map((y) => '<option value="' + esc(y.id) + '"' + ((t.prereq || [])[0] === y.id ? ' selected' : '') + '>' + esc(trunc(y.title, 50)) + '</option>').join('') + '</select>' : '')
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="taskDel" data-id="' + esc(t.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('pForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => { const x = document.getElementById(id); return x ? x.value.trim() : ''; };
      if (!v('pf-t')) { A.toast('ใส่ชื่องาน', 'warn'); return; }
      const now = new Date().toISOString(); const rec = isNew ? { id: uid(), done: false, status: 'todo', createdAt: now } : D().tasks.find((y) => y.id === t.id);
      const sub = S.get(v('pf-s'));
      Object.assign(rec, { title: v('pf-t'), subjectId: v('pf-s'), importance: v('pf-i'), pri: v('pf-i'), date: v('pf-d'), deadline: v('pf-dl'), dur: v('pf-du'), goalId: v('pf-g') || (sub && sub.goalId) || '', deliverable: v('pf-o'), prereq: v('pf-pr') ? [v('pf-pr')] : [], updatedAt: now });
      if (isNew) D().tasks.push(rec); A.save('tasks'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
})();
