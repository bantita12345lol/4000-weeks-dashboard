/* Views: Today, Tomorrow plan, 15-min reader, Knowledge log, Internship log, Review, Quiz, Learn */
(function () {
  const C = window.IEC; const A = window.A; const D = A.D;
  const { esc, nl, uid, today, addDays, diffDays, thDate, thDay, trunc, pct } = A;
  const R = A.routes;
  const STATUS = { unclear: ['ยังไม่เข้าใจ', 'bad'], studying: ['กำลังศึกษา', 'warn'], understood: ['เข้าใจแล้ว', 'good'], applied: ['นำไปใช้จริงแล้ว', 'accent'] };
  const SOURCES = ['งานจริง', 'พี่เลี้ยง', 'การสังเกต', 'การอบรม', 'AI', 'หนังสือ'];
  A.STATUS = STATUS;

  /* ================= TODAY ================= */
  R.today = () => {
    const d = D(); const t = today();
    const plan = A.planFor(t, true);
    const ex = A.dailyExtras(plan);
    const items = A.srItems();
    const overdue = items.filter((i) => i.srs.due < t).length;
    const dueToday = items.filter((i) => i.srs.due === t).length;
    const reviewedToday = d.reviews.filter((r) => r.date === t).length;
    const notesToday = d.notes.filter((n) => !n.deleted && n.date === t).length;
    const ch = A.challengeFor(t); const chs = (d.challenges[t] || {}).status || 'not';
    const yd = addDays(t, -1); const ychs = (d.challenges[yd] || {}).status;
    const unclear = d.notes.filter((n) => !n.deleted && n.status === 'unclear').length;
    const doneSteps = Object.values(plan.done || {}).filter(Boolean).length;
    const dayN = diffDays(t, d.meta.startDate) + 1;
    const acc7 = A.accuracy(null, 7);
    const lastConf = d.interviews.filter((x) => x.confAfter).slice(-1)[0];
    const streak = A.streak(A.activeDays());
    const todo = [
      { ok: doneSteps >= 4, t: 'อ่านแผน 15 นาทีของวันนี้', s: doneSteps + '/4 ช่วง', go: 'plan' },
      { ok: overdue + dueToday === 0, t: 'ทบทวนความรู้ที่ถึงกำหนด', s: overdue + dueToday ? (overdue + dueToday) + ' เรื่องรอทบทวน' : (reviewedToday ? 'ทบทวนแล้ว ' + reviewedToday + ' ครั้ง' : 'ไม่มีเรื่องถึงกำหนด'), go: 'review' },
      { ok: notesToday > 0, t: 'บันทึกสิ่งที่เรียนรู้วันนี้', s: notesToday ? notesToday + ' รายการ' : 'ยังไม่ได้บันทึก', act: 'newNote' },
      { ok: chs === 'done', t: 'Daily Interview: ' + ch.title, s: A.CH_STATUS[chs], go: ch.mock ? 'mock' : 'practice' }
    ];
    let h = '<section class="hello"><p class="eyebrow">Day ' + String(dayN).padStart(2, '0') + ' · ' + esc(thDay(t)) + '</p><h1>' + (d.meta.name ? 'สวัสดี ' + esc(d.meta.name) : 'วันนี้ควรทำอะไร') + '</h1>';
    h += '<div class="stats"><div><b>' + streak + '</b><span>วันต่อเนื่อง</span></div><div><b>' + d.notes.filter((n) => !n.deleted && diffDays(t, n.date) < 7).length + '</b><span>ความรู้ 7 วัน</span></div><div><b>' + pct(acc7) + '</b><span>ตอบถูก 7 วัน</span></div><div><b>' + (lastConf ? A.avg(lastConf.confAfter).toFixed(1) : '—') + '</b><span>ความมั่นใจล่าสุด</span></div></div></section>';
    h += '<section class="card"><div class="card-h"><h2>สิ่งที่ควรทำวันนี้</h2><button class="btn sm primary" data-act="newNote">+ เพิ่มความรู้</button></div><ul class="todo">' + todo.map((x) => '<li class="' + (x.ok ? 'ok' : '') + '"><span class="tick" aria-hidden="true"></span><div><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></div><button class="btn sm ghost" ' + (x.go ? 'data-go="' + x.go + '"' : 'data-act="' + x.act + '"') + '>' + (x.ok ? 'ดู' : 'เริ่ม') + '</button></li>').join('') + '</ul>';
    const carry = [];
    if (overdue) carry.push(overdue + ' เรื่องค้างทบทวน');
    if (ychs && ychs !== 'done') carry.push('Daily Challenge เมื่อวานยังไม่เสร็จ');
    if (unclear) carry.push(unclear + ' เรื่องที่ยังไม่เข้าใจ');
    if (carry.length) h += '<p class="carry"><b>ค้างจากก่อนหน้า:</b> ' + carry.map(esc).join(' · ') + '</p>';
    h += '</section>';

    h += '<section class="card"><div class="card-h"><h2>Daily Knowledge · ' + esc(ex.lesson.title) + '</h2></div>';
    h += '<p class="muted small">' + esc(A.trackById(ex.lesson.track).name) + ' · ' + esc(ex.lesson.cat) + '</p>';
    if (plan.review.length) h += '<h3>ทบทวน</h3><ul class="dots">' + plan.review.map((r) => '<li>' + esc(A.itemTitle(r)) + '</li>').join('') + '</ul>';
    h += '<div class="grid2"><div><h3>คำศัพท์อังกฤษ</h3><dl class="vocab">' + ex.en.map((v) => '<dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd>').join('') + '</dl></div>';
    h += '<div><h3>ภาษาญี่ปุ่นในโรงงาน</h3><dl class="vocab">' + ex.jp.map((v) => '<dt>' + esc(v[0]) + ' <span class="jp">' + esc(v[1]) + '</span></dt><dd>' + esc(v[2]) + '</dd>').join('') + '</dl></div></div>';
    if (ex.formula) h += '<h3>สูตรที่ควรรู้</h3><pre class="formula">' + esc(ex.formula) + '</pre>';
    if (ex.analysis) h += '<h3>คำถามเชิงวิเคราะห์</h3><p>' + esc(ex.analysis) + '</p>';
    if (ex.observe.length) h += '<h3>สิ่งที่ควรสังเกตในโรงงาน</h3><ul class="dots">' + ex.observe.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ul>';
    h += '<div class="row"><button class="btn primary" data-go="plan">เปิดแผน 15 นาที</button><button class="btn ghost" data-go="tomorrow">ดูแผนพรุ่งนี้</button></div></section>';
    return h;
  };
  A.itemTitle = (r) => { if (r.type === 'lesson') { const l = A.lessonById(r.id); return l ? l.title : r.id; } const n = D().notes.find((x) => x.id === r.id); return n ? n.title : '(ถูกลบ)'; };
  A.avg = (o) => { const v = Object.values(o || {}).map(Number).filter((x) => !isNaN(x)); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };

  /* ================= TOMORROW ================= */
  R.tomorrow = () => {
    const t = addDays(today(), 1); const locked = !!D().plans[t];
    const plan = A.planFor(t, false); const l = A.lessonById(plan.lesson);
    let h = '<header class="ph"><p class="eyebrow">' + esc(thDay(t)) + '</p><h1>พรุ่งนี้จะเรียนรู้อะไร?</h1><p class="muted">แผนอ่าน 15 นาทีระหว่างนั่งรถตู้ จัดลำดับจากเรื่องที่ถึงกำหนดทบทวน เรื่องที่ยังตอบไม่ได้ งานที่บันทึกล่าสุด KPI ที่ยังต่ำ และเป้าหมายงาน (' + esc(A.FOCUS_LABEL[D().meta.focus || 'production']) + ')</p></header>';
    h += A.planTimeline(plan, l);
    h += '<div class="card"><p class="small muted">' + (locked ? 'ล็อกแผนนี้แล้ว จะไม่เปลี่ยนแม้บันทึกความรู้เพิ่มคืนนี้' : 'แผนนี้ยังปรับตามข้อมูลที่บันทึกเพิ่มคืนนี้ กดล็อกเมื่อพอใจ') + '</p><div class="row wrap"><button class="btn primary" data-act="lockPlan">' + (locked ? 'สร้างแผนใหม่' : 'ล็อกแผนพรุ่งนี้') + '</button><button class="btn ghost" data-act="pickNext">เลือกหัวข้อเอง</button></div></div>';
    return h;
  };
  A.planTimeline = (plan, l) => {
    const rv = plan.review.length ? plan.review.map((r) => esc(A.itemTitle(r))).join(', ') : 'ยังไม่มีเรื่องที่เคยเรียน จะเริ่มทบทวนหลังเรียนบทแรก';
    const steps = [['0–3', 'Quick Review', 'ทบทวนความรู้เดิม', rv], ['3–8', 'New Knowledge', 'ความรู้ใหม่ 1 เรื่อง', esc(l.title) + ' <span class="muted">(' + l.min + ' นาที)</span>'], ['8–12', 'Active Recall', 'ตอบคำถาม', plan.recall.length + ' ข้อ จากบทใหม่และเรื่องที่ทบทวน'], ['12–15', 'Apply', 'คิดว่าจะนำไปใช้อย่างไร', esc(plan.apply)]];
    return '<ol class="timeline">' + steps.map((s, i) => '<li class="' + ((plan.done || {})[i] ? 'ok' : '') + '"><span class="min">นาที ' + s[0] + '</span><b>' + s[1] + '</b><small>' + s[2] + '</small><p>' + s[3] + '</p></li>').join('') + '</ol>';
  };
  A.acts.lockPlan = async () => {
    const t = addDays(today(), 1);
    if (D().plans[t]) { if (!(await A.ask('สร้างแผนพรุ่งนี้ใหม่จากข้อมูลล่าสุด?', 'สร้างใหม่'))) return; delete D().plans[t]; }
    A.planFor(t, true); A.toast('ล็อกแผนพรุ่งนี้แล้ว'); A.rerender();
  };
  A.acts.pickNext = () => {
    const d = D();
    const list = C.lessons.filter((l) => !(d.lessons[l.id] && d.lessons[l.id].status === 'learned'));
    A.sheet('<h2>เลือกหัวข้อใหม่สำหรับพรุ่งนี้</h2><p class="muted small">ระบบจะให้ความสำคัญกับหัวข้อนี้เป็นอันดับแรก</p><div class="list">' + list.map((l) => '<button class="li" data-act="setNext" data-id="' + l.id + '"><b>' + esc(l.title) + '</b><small>' + esc(A.trackById(l.track).name) + '</small></button>').join('') + '</div>');
  };
  A.acts.setNext = (el) => { const d = D(); d.meta.nextLesson = el.dataset.id; delete d.plans[addDays(today(), 1)]; A.save('meta', 'plans'); A.closeSheet(); A.toast('ตั้งหัวข้อพรุ่งนี้แล้ว'); A.rerender(); };

  /* ================= 15-MIN READER ================= */
  R.plan = () => {
    const t = today(); const plan = A.planFor(t, true); const l = A.lessonById(plan.lesson);
    const done = plan.done || {};
    let h = '<header class="ph"><p class="eyebrow">แผน 15 นาที · ' + esc(thDay(t)) + '</p><h1>' + esc(l.title) + '</h1><div class="timer"><span id="tm">15:00</span><button class="btn sm ghost" data-act="timer">เริ่มจับเวลา</button></div></header>';
    // 1 review
    h += '<section class="card step' + (done[0] ? ' ok' : '') + '"><div class="card-h"><h2><span class="num">0–3</span> Quick Review</h2></div>';
    if (!plan.review.length) h += '<p class="muted">ยังไม่มีความรู้เดิมให้ทบทวน หลังเรียนบทแรกหรือบันทึกความรู้ ระบบจะนัดทบทวนให้อัตโนมัติ</p>';
    plan.review.forEach((r, i) => { h += A.reviewCardHTML(r, 'p' + i); });
    h += A.stepDone(0, done) + '</section>';
    // 2 new knowledge
    h += '<section class="card step' + (done[1] ? ' ok' : '') + '"><div class="card-h"><h2><span class="num">3–8</span> New Knowledge</h2></div>' + A.lessonBody(l, true) + A.stepDone(1, done) + '</section>';
    // 3 recall
    h += '<section class="card step' + (done[2] ? ' ok' : '') + '"><div class="card-h"><h2><span class="num">8–12</span> Active Recall</h2></div>';
    plan.recall.forEach((rc, i) => {
      const q = A.questionsFor(rc.src, rc.ref).find((x) => x.qi === rc.qi); if (!q) return;
      const key = 'plan' + i; A.qReg[key] = q; h += A.qHTML(q, key);
    });
    h += A.stepDone(2, done) + '</section>';
    // 4 apply
    h += '<section class="card step' + (done[3] ? ' ok' : '') + '"><div class="card-h"><h2><span class="num">12–15</span> Apply</h2></div><p>' + esc(plan.apply) + '</p><label class="sr" for="applyText">คำตอบ Apply</label><textarea id="applyText" rows="4" placeholder="เขียนสั้น ๆ ว่าจะใช้กับงานจริงอย่างไร">' + esc(plan.applyText || '') + '</textarea><div class="row wrap"><button class="btn" data-act="saveApply">บันทึก</button><button class="btn ghost" data-act="applyToNote">บันทึกเป็นความรู้ใหม่</button></div>' + A.stepDone(3, done) + '</section>';
    return h;
  };
  A.stepDone = (i, done) => '<div class="row end"><button class="btn sm ' + (done[i] ? 'good' : 'ghost') + '" data-act="stepDone" data-i="' + i + '">' + (done[i] ? '✓ เสร็จแล้ว' : 'ทำช่วงนี้เสร็จ') + '</button></div>';
  A.acts.stepDone = (el) => {
    const p = A.planFor(today(), true); p.done = p.done || {}; const i = el.dataset.i; p.done[i] = !p.done[i];
    if (i === '1' && p.done[i]) A.markLearned(p.lesson);
    A.save('plans'); A.rerender();
  };
  A.acts.saveApply = () => { const p = A.planFor(today(), true); p.applyText = document.getElementById('applyText').value; A.save('plans'); A.toast('บันทึกแล้ว'); };
  A.acts.applyToNote = () => {
    const p = A.planFor(today(), true); const l = A.lessonById(p.lesson); p.applyText = document.getElementById('applyText').value; A.save('plans');
    A.noteForm({ title: l.title, category: l.cat, learned: l.points.slice(0, 2).join('\n'), application: p.applyText, source: 'การอบรม', formula: l.formula || '' });
  };
  A.acts.timer = (el) => {
    if (A._timer) { clearInterval(A._timer); A._timer = null; el.textContent = 'เริ่มจับเวลา'; return; }
    let s = 15 * 60; el.textContent = 'หยุด';
    A._timer = setInterval(() => { const tm = document.getElementById('tm'); if (!tm) { clearInterval(A._timer); A._timer = null; return; } s--; tm.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (s <= 0) { clearInterval(A._timer); A._timer = null; tm.textContent = 'ครบ 15 นาที'; } }, 1000);
  };

  /* ================= LESSON BODY ================= */
  A.lessonBody = (l, compact) => {
    let h = '<ul class="points">' + l.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>';
    if (l.formula) h += '<h3>สูตร</h3><pre class="formula">' + esc(l.formula) + '</pre>';
    if (l.example) h += '<h3>ตัวอย่าง</h3><pre class="example">' + esc(l.example) + '</pre>';
    if (!compact || l.en) h += '<details' + (compact ? '' : ' open') + '><summary>คำศัพท์</summary><dl class="vocab">' + (l.en || []).map((v) => '<dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd>').join('') + (l.jp || []).map((v) => '<dt>' + esc(v[0]) + ' <span class="jp">' + esc(v[1]) + '</span></dt><dd>' + esc(v[2]) + '</dd>').join('') + '</dl></details>';
    if (l.observe && !compact) h += '<h3>สิ่งที่ควรสังเกตในโรงงาน</h3><ul class="dots">' + l.observe.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ul>';
    return h;
  };
  A.markLearned = (id) => {
    const d = D(); const p = d.lessons[id] || (d.lessons[id] = {});
    if (p.status !== 'learned') { p.status = 'learned'; p.learnedAt = today(); p.srs = A.srsNew(today()); A.save('lessons'); A.toast('ตั้งนัดทบทวนครั้งแรกพรุ่งนี้'); }
  };

  /* ================= KNOWLEDGE LOG ================= */
  A.state.log = A.state.log || { q: '', cat: '', st: '', star: false, from: '', to: '', view: 'list' };
  R.log = () => {
    const f = A.state.log; const d = D();
    let notes = d.notes.filter((n) => !n.deleted);
    const q = f.q.trim().toLowerCase();
    if (q) notes = notes.filter((n) => [n.title, n.learned, n.ownWords, n.application, n.example, n.vocabEn, n.vocabJp, n.unclear, n.questions, n.formula].join(' ').toLowerCase().includes(q));
    if (f.cat) notes = notes.filter((n) => n.category === f.cat);
    if (f.st) notes = notes.filter((n) => n.status === f.st);
    if (f.star) notes = notes.filter((n) => n.star);
    if (f.from) notes = notes.filter((n) => n.date >= f.from);
    if (f.to) notes = notes.filter((n) => n.date <= f.to);
    notes.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || '').localeCompare(a.createdAt || '')));
    let h = '<header class="ph row between"><div><p class="eyebrow">Daily Learning Log</p><h1>บันทึกความรู้</h1></div><button class="btn primary" data-act="newNote">+ เพิ่มความรู้</button></header>';
    h += '<div class="seg"><button class="on">ความรู้</button><button data-go="intern">บันทึกฝึกงาน</button><button data-go="ideas">Kaizen / โปรเจกต์</button></div>';
    h += '<div class="filters"><label class="sr" for="f-q">ค้นหา</label><input id="f-q" type="search" placeholder="ค้นหาความรู้ย้อนหลัง" value="' + esc(f.q) + '">';
    h += '<div class="row wrap"><label class="sr" for="f-cat">หมวด</label><select id="f-cat"><option value="">ทุกหมวด</option>' + C.categories.map((c) => '<option' + (c === f.cat ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select>';
    h += '<label class="sr" for="f-st">สถานะ</label><select id="f-st"><option value="">ทุกสถานะ</option>' + Object.keys(STATUS).map((k) => '<option value="' + k + '"' + (k === f.st ? ' selected' : '') + '>' + STATUS[k][0] + '</option>').join('') + '</select>';
    h += '<label class="chk"><input id="f-star" type="checkbox"' + (f.star ? ' checked' : '') + '> ★ สำคัญ</label></div>';
    h += '<div class="row wrap"><label class="small">ตั้งแต่ <input id="f-from" type="date" value="' + esc(f.from) + '"></label><label class="small">ถึง <input id="f-to" type="date" value="' + esc(f.to) + '"></label>' + (f.q || f.cat || f.st || f.star || f.from || f.to ? '<button class="btn sm ghost" data-act="clearFilter">ล้างตัวกรอง</button>' : '') + '</div></div>';
    if (!d.notes.filter((n) => !n.deleted).length) {
      h += '<div class="empty"><h2>ยังไม่มีบันทึก</h2><p>เริ่มจากเรื่องเล็ก ๆ ที่เห็นวันนี้ เช่น "Cycle Time ของเครื่อง A ไม่เท่ากันทุกรอบ" ระบบจะนัดทบทวนและสร้างคำถามจากสิ่งที่คุณบันทึกให้อัตโนมัติ</p><button class="btn primary" data-act="newNote">+ เพิ่มความรู้แรก</button></div>';
      return h;
    }
    h += '<p class="muted small">' + notes.length + ' รายการ · แสดงแบบ Timeline</p><div class="tl">';
    let last = '';
    notes.forEach((n) => {
      if (n.date !== last) { h += '<div class="tl-date">' + esc(thDay(n.date)) + '</div>'; last = n.date; }
      const st = STATUS[n.status] || STATUS.studying;
      h += '<article class="note" data-go="note-' + n.id + '"><div class="row between"><b>' + (n.star ? '<span class="star" aria-label="สำคัญ">★</span> ' : '') + esc(n.title) + '</b><span class="pill ' + st[1] + '">' + st[0] + '</span></div><p class="small muted">' + esc(n.category) + (n.srs ? ' · ทบทวนครั้งถัดไป ' + esc(thDate(n.srs.due)) : '') + '</p><p>' + esc(trunc(n.learned, 140)) + '</p></article>';
    });
    return h + '</div>';
  };
  A.after.log = () => {
    const f = A.state.log;
    const bind = (id, k, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev || 'change', () => { f[k] = fn ? fn(el) : el.value; if (id === 'f-q') { clearTimeout(A._qt); A._qt = setTimeout(() => { A.rerender(); const e = document.getElementById('f-q'); if (e) { e.focus(); e.setSelectionRange(e.value.length, e.value.length); } }, 300); } else A.rerender(); }); };
    bind('f-q', 'q', 'input'); bind('f-cat', 'cat'); bind('f-st', 'st'); bind('f-star', 'star', 'change', (el) => el.checked); bind('f-from', 'from'); bind('f-to', 'to');
  };
  A.acts.clearFilter = () => { A.state.log = { q: '', cat: '', st: '', star: false, from: '', to: '' }; A.rerender(); };
  A.acts.newNote = () => A.noteForm({});

  const field = (id, label, val, rows, ph) => '<label for="' + id + '">' + label + '</label>' + (rows ? '<textarea id="' + id + '" name="' + id + '" rows="' + rows + '" placeholder="' + esc(ph || '') + '">' + esc(val || '') + '</textarea>' : '<input id="' + id + '" name="' + id + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '">');
  A.field = field;
  A.noteForm = (n) => {
    const isNew = !n.id;
    const others = D().notes.filter((x) => !x.deleted && x.id !== n.id);
    let h = '<form id="noteForm" class="form"><h2>' + (isNew ? '+ เพิ่มความรู้' : 'แก้ไขความรู้') + '</h2>';
    h += '<div class="grid2"><div><label for="date">วันที่เรียนรู้</label><input type="date" id="date" name="date" required value="' + esc(n.date || today()) + '"></div><div><label for="category">หมวดหมู่ความรู้</label><select id="category" name="category">' + C.categories.map((c) => '<option' + (c === (n.category || C.categories[0]) ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></div></div>';
    h += field('title', 'หัวข้อความรู้ *', n.title, 0, 'เช่น Cycle Time ของเครื่องประกอบไม่เท่ากัน');
    h += field('learned', 'สิ่งที่ได้เรียนรู้ *', n.learned, 3);
    h += field('ownWords', 'อธิบายด้วยภาษาของตัวเอง', n.ownWords, 3, 'ถ้าต้องอธิบายให้เพื่อนฟัง จะพูดว่าอะไร');
    h += '<label for="source">เรียนรู้จากอะไร</label><select id="source" name="source">' + SOURCES.map((s) => '<option' + (s === n.source ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>';
    h += field('application', 'นำไปใช้กับงานจริงอย่างไร', n.application, 2);
    h += field('example', 'ตัวอย่างจากโรงงาน', n.example, 2, 'ไม่ใส่ข้อมูลลับของบริษัท ชื่อลูกค้า หรือแบบผลิตภัณฑ์');
    h += field('formula', 'สูตรหรือวิธีคำนวณ (ถ้ามี)', n.formula, 2);
    h += '<div class="grid2"><div>' + field('vocabEn', 'คำศัพท์อังกฤษ (คั่นด้วย ,)', n.vocabEn) + '</div><div>' + field('vocabJp', 'คำศัพท์ญี่ปุ่น (ถ้ามี)', n.vocabJp) + '</div></div>';
    h += field('unclear', 'สิ่งที่ยังไม่เข้าใจ', n.unclear, 2);
    h += field('questions', 'คำถามที่ต้องหาคำตอบเพิ่ม', n.questions, 2);
    h += '<label for="status">สถานะความเข้าใจ</label><select id="status" name="status">' + Object.keys(STATUS).map((k) => '<option value="' + k + '"' + (k === (n.status || 'studying') ? ' selected' : '') + '>' + STATUS[k][0] + '</option>').join('') + '</select>';
    h += '<label class="chk"><input type="checkbox" name="star"' + (n.star ? ' checked' : '') + '> ★ ติดดาวเป็นความรู้สำคัญ</label>';
    if (others.length) h += '<label for="links">เชื่อมโยงกับความรู้อื่น</label><select id="links" name="links" multiple size="4">' + others.slice(-60).reverse().map((o) => '<option value="' + o.id + '"' + ((n.links || []).includes(o.id) ? ' selected' : '') + '>' + esc(trunc(o.title, 60)) + '</option>').join('') + '</select><p class="small muted">กด Ctrl/Cmd หรือแตะค้างเพื่อเลือกหลายรายการ</p>';
    h += '<label for="attach">แนบรูป (เก็บในเครื่อง ไม่เกิน 1.5 MB ต่อรูป)</label><input type="file" id="attach" accept="image/*" multiple>';
    if ((n.images || []).length) h += '<div class="thumbs">' + n.images.map((src, i) => '<figure><img src="' + src + '" alt="รูปแนบ ' + (i + 1) + '"><button type="button" class="btn sm ghost" data-act="rmImg" data-i="' + i + '">ลบรูป</button></figure>').join('') + '</div>';
    h += '<p id="dupWarn" class="warnbox" hidden></p><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary" type="submit">บันทึก</button></div></form>';
    A.state.editing = JSON.parse(JSON.stringify(n));
    A.sheet(h);
    const form = document.getElementById('noteForm');
    form.addEventListener('submit', (e) => { e.preventDefault(); A.saveNote(form); });
    document.getElementById('attach').addEventListener('change', A.readImages);
  };
  A.acts.rmImg = (el) => { const n = A.state.editing; n.images.splice(Number(el.dataset.i), 1); el.closest('figure').remove(); };
  A.readImages = (ev) => {
    const n = A.state.editing; n.images = n.images || [];
    [...ev.target.files].forEach((f) => {
      if (f.size > 1.5 * 1024 * 1024) { A.toast('รูป ' + f.name + ' ใหญ่เกิน 1.5 MB', 'warn'); return; }
      const r = new FileReader(); r.onload = () => { n.images.push(r.result); A.toast('แนบรูปแล้ว ' + n.images.length + ' รูป'); }; r.readAsDataURL(f);
    });
  };
  A.saveNote = (form) => {
    const fd = new FormData(form); const n = A.state.editing; const d = D();
    const val = (k) => String(fd.get(k) || '').trim();
    const title = val('title'), learned = val('learned');
    if (!title || !learned) { A.toast('กรอกหัวข้อและสิ่งที่ได้เรียนรู้ก่อนบันทึก', 'warn'); return; }
    const date = val('date') || today();
    const dup = d.notes.find((x) => !x.deleted && x.id !== n.id && x.date === date && x.title.trim().toLowerCase() === title.toLowerCase());
    const w = document.getElementById('dupWarn');
    if (dup && !form.dataset.dupOk) { w.hidden = false; w.textContent = 'มีหัวข้อ "' + dup.title + '" ในวันเดียวกันแล้ว กดบันทึกอีกครั้งเพื่อยืนยันว่าเป็นคนละรายการ'; form.dataset.dupOk = '1'; return; }
    const now = new Date().toISOString();
    const rec = Object.assign(n, {
      date, title, learned, category: val('category'), ownWords: val('ownWords'), source: val('source'), application: val('application'), example: val('example'), formula: val('formula'),
      vocabEn: val('vocabEn'), vocabJp: val('vocabJp'), unclear: val('unclear'), questions: val('questions'), status: val('status') || 'studying', star: !!fd.get('star'),
      links: fd.getAll('links').map(String), updatedAt: now
    });
    if (!rec.id) { rec.id = uid(); rec.createdAt = now; rec.srs = A.srsNew(date); d.notes.push(rec); }
    else {
      const i = d.notes.findIndex((x) => x.id === rec.id);
      const prev = d.notes[i];
      rec.versions = (prev.versions || []).concat([{ at: prev.updatedAt || prev.createdAt, title: prev.title, learned: prev.learned, ownWords: prev.ownWords, application: prev.application }]).slice(-10);
      d.notes[i] = rec;
    }
    if (rec.status === 'unclear' && rec.srs) A.srsPull(rec.srs);
    A.save('notes'); A.closeSheet(); A.toast('บันทึกความรู้แล้ว · นัดทบทวน ' + thDate(rec.srs.due));
    if (location.hash.slice(1) === 'note-' + rec.id) A.rerender(); else A.go('note-' + rec.id);
  };

  R.note = (id) => {
    const n = D().notes.find((x) => x.id === id);
    if (!n || n.deleted) return '<div class="empty"><h2>ไม่พบบันทึกนี้</h2><button class="btn" data-go="log">กลับไปบันทึกความรู้</button></div>';
    const st = STATUS[n.status] || STATUS.studying;
    const row = (k, v, cls) => (v ? '<h3>' + k + '</h3><div class="' + (cls || 'txt') + '">' + nl(v) + '</div>' : '');
    let h = '<header class="ph"><button class="back" data-go="log">‹ บันทึกความรู้</button><p class="eyebrow">' + esc(thDay(n.date)) + ' · ' + esc(n.category) + '</p><h1>' + (n.star ? '<span class="star">★</span> ' : '') + esc(n.title) + '</h1><div class="row wrap"><span class="pill ' + st[1] + '">' + st[0] + '</span><span class="pill">' + esc(n.source || '') + '</span></div></header>';
    h += '<section class="card">' + row('สิ่งที่ได้เรียนรู้', n.learned) + row('อธิบายด้วยภาษาของตัวเอง', n.ownWords) + row('นำไปใช้กับงานจริง', n.application) + row('ตัวอย่างจากโรงงาน', n.example) + (n.formula ? '<h3>สูตร</h3><pre class="formula">' + esc(n.formula) + '</pre>' : '') + row('คำศัพท์อังกฤษ', n.vocabEn) + row('คำศัพท์ญี่ปุ่น', n.vocabJp) + row('ยังไม่เข้าใจ', n.unclear) + row('คำถามที่ต้องหาคำตอบ', n.questions);
    if ((n.images || []).length) h += '<div class="thumbs">' + n.images.map((s, i) => '<img src="' + s + '" alt="รูปแนบ ' + (i + 1) + '">').join('') + '</div>';
    const links = (n.links || []).map((lid) => D().notes.find((x) => x.id === lid && !x.deleted)).filter(Boolean);
    const back = D().notes.filter((x) => !x.deleted && (x.links || []).includes(n.id));
    if (links.length || back.length) h += '<h3>ความรู้ที่เชื่อมโยง</h3><div class="row wrap">' + links.concat(back).map((x) => '<button class="pill link" data-go="note-' + x.id + '">' + esc(trunc(x.title, 40)) + '</button>').join('') + '</div>';
    h += '</section>';
    if (n.srs) h += '<section class="card"><h2>การทบทวน</h2><p>รอบที่ ' + n.srs.stage + ' · ครั้งถัดไป <b>' + esc(thDate(n.srs.due)) + '</b>' + (n.srs.lastRating ? ' · ครั้งล่าสุด: ' + esc(A.RATINGS[n.srs.lastRating - 1]) : '') + '</p><div class="row wrap"><button class="btn" data-go="quiz-note-' + n.id + '">ทำแบบทดสอบจากบันทึกนี้</button></div></section>';
    h += '<div class="row wrap"><button class="btn primary" data-act="editNote" data-id="' + n.id + '">แก้ไข</button><button class="btn ghost" data-act="starNote" data-id="' + n.id + '">' + (n.star ? 'เอาดาวออก' : '★ ติดดาว') + '</button><button class="btn ghost danger-t" data-act="delNote" data-id="' + n.id + '">ย้ายไปถังขยะ</button></div>';
    if ((n.versions || []).length) h += '<details class="card"><summary>ประวัติการแก้ไข (' + n.versions.length + ')</summary>' + n.versions.slice().reverse().map((v) => '<div class="ver"><p class="small muted">' + esc((v.at || '').slice(0, 16).replace('T', ' ')) + '</p><b>' + esc(v.title) + '</b><p>' + nl(v.learned) + '</p></div>').join('') + '</details>';
    return h;
  };
  A.acts.editNote = (el) => { const n = D().notes.find((x) => x.id === el.dataset.id); A.noteForm(n); };
  A.acts.starNote = (el) => { const n = D().notes.find((x) => x.id === el.dataset.id); n.star = !n.star; n.updatedAt = new Date().toISOString(); A.save('notes'); A.rerender(); };
  A.acts.delNote = async (el) => {
    if (!(await A.ask('ย้ายบันทึกนี้ไปถังขยะ? กู้คืนได้ที่ ข้อมูลและสำรอง → ถังขยะ', 'ย้ายไปถังขยะ', true))) return;
    const n = D().notes.find((x) => x.id === el.dataset.id); n.deleted = new Date().toISOString(); A.save('notes'); A.toast('ย้ายไปถังขยะแล้ว'); A.go('log');
  };

  /* ================= INTERNSHIP LOG ================= */
  const IFIELDS = [['work', 'วันนี้ทำงานอะไร', 2], ['process', 'ได้พบเห็นกระบวนการอะไร', 2], ['machine', 'เครื่องจักร/อุปกรณ์ที่ได้ใช้หรือเห็น', 2], ['mentor', 'เรียนรู้อะไรจากพี่เลี้ยงหรือวิศวกร', 2], ['problems', 'พบปัญหาอะไร', 2], ['data', 'ข้อมูลที่เก็บรวบรวมได้ (ระบุว่าจริง/ประมาณ)', 2], ['ieTopic', 'เกี่ยวข้องกับหลักการ IE เรื่องใด', 1], ['unclear', 'ยังไม่เข้าใจเรื่องอะไร', 2], ['followUp', 'ต้องกลับไปศึกษาอะไรเพิ่ม', 2], ['projectIdea', 'มีโอกาสพัฒนาเป็นโปรเจกต์อะไร', 2]];
  R.intern = () => {
    const list = D().intern.filter((x) => !x.deleted).sort((a, b) => (a.date < b.date ? 1 : -1));
    let h = '<header class="ph row between"><div><p class="eyebrow">Internship Daily Log</p><h1>บันทึกฝึกงาน</h1></div><button class="btn primary" data-act="newIntern">+ บันทึกวันนี้</button></header>';
    h += '<div class="seg"><button data-go="log">ความรู้</button><button class="on">บันทึกฝึกงาน</button><button data-go="ideas">Kaizen / โปรเจกต์</button></div>';
    if (!list.length) return h + '<div class="empty"><h2>ยังไม่มีบันทึกฝึกงาน</h2><p>บันทึกสั้น ๆ ทุกวันว่าทำอะไร เห็นอะไร พบปัญหาอะไร แล้วใช้ "คัดลอกให้ AI วิเคราะห์" เพื่อให้ AI ช่วยเชื่อมกับหลัก IE (ไม่บังคับ)</p></div>';
    return h + '<div class="tl">' + list.map((x) => '<article class="note"><div class="row between"><b>' + esc(thDay(x.date)) + '</b><span class="pill">' + esc(x.ieTopic || 'ยังไม่ระบุหลัก IE') + '</span></div><p>' + esc(trunc(x.work, 160)) + '</p>' + (x.problems ? '<p class="small"><b>ปัญหา:</b> ' + esc(trunc(x.problems, 120)) + '</p>' : '') + '<div class="row wrap"><button class="btn sm" data-act="editIntern" data-id="' + x.id + '">เปิด/แก้ไข</button><button class="btn sm ghost" data-act="aiIntern" data-id="' + x.id + '">คัดลอกให้ AI วิเคราะห์</button><button class="btn sm ghost" data-act="internToNote" data-id="' + x.id + '">สร้างบันทึกความรู้</button></div></article>').join('') + '</div>';
  };
  A.internForm = (x) => {
    let h = '<form id="internForm" class="form"><h2>' + (x.id ? 'แก้ไขบันทึกฝึกงาน' : 'บันทึกฝึกงานวันนี้') + '</h2><label for="i-date">วันที่</label><input type="date" id="i-date" name="date" value="' + esc(x.date || today()) + '">';
    IFIELDS.forEach((f) => { h += field('i-' + f[0], f[1], x[f[0]], f[2]); });
    h += '<p class="small muted">ห้ามบันทึกข้อมูลลับของบริษัท เช่น ชื่อลูกค้า แบบผลิตภัณฑ์ที่เป็นความลับ หรือตัวเลขที่ไม่ได้รับอนุญาต</p><div class="row end sticky-actions">' + (x.id ? '<button type="button" class="btn ghost danger-t" data-act="delIntern" data-id="' + x.id + '">ลบ</button>' : '') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>';
    A.sheet(h);
    document.getElementById('internForm').addEventListener('submit', (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const d = D();
      const rec = x.id ? d.intern.find((y) => y.id === x.id) : { id: uid(), createdAt: new Date().toISOString() };
      rec.date = String(fd.get('date') || today());
      IFIELDS.forEach((f) => { rec[f[0]] = String(fd.get('i-' + f[0]) || '').trim(); });
      if (!rec.work) { A.toast('กรอกอย่างน้อย "วันนี้ทำงานอะไร"', 'warn'); return; }
      rec.updatedAt = new Date().toISOString();
      if (!x.id) d.intern.push(rec);
      A.save('intern'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.newIntern = () => A.internForm({});
  A.acts.editIntern = (el) => A.internForm(D().intern.find((x) => x.id === el.dataset.id));
  A.acts.delIntern = async (el) => { A.closeSheet(); if (!(await A.ask('ลบบันทึกฝึกงานนี้? (ย้ายไปถังขยะ)', 'ลบ', true))) return; const x = D().intern.find((y) => y.id === el.dataset.id); x.deleted = new Date().toISOString(); A.save('intern'); A.rerender(); };
  A.acts.internToNote = (el) => { const x = D().intern.find((y) => y.id === el.dataset.id); A.noteForm({ date: x.date, title: x.ieTopic || trunc(x.work, 50), learned: [x.mentor, x.process].filter(Boolean).join('\n') || x.work, example: x.problems, unclear: x.unclear, questions: x.followUp, source: 'งานจริง' }); };
  A.acts.aiIntern = (el) => {
    const x = D().intern.find((y) => y.id === el.dataset.id);
    A.copy('คุณคืออาจารย์ Industrial Engineering และพี่เลี้ยงฝึกงาน ช่วยวิเคราะห์บันทึกฝึกงานของฉัน\n' + IFIELDS.map((f) => f[1] + ': ' + (x[f[0]] || '-')).join('\n') + '\n\nให้บอกว่า: เกี่ยวข้องกับหลัก IE เรื่องใด, ควรเก็บข้อมูลเพิ่มอะไร, ควรจับเวลาหรือวิเคราะห์อย่างไร, พัฒนาเป็นโปรเจกต์ได้หรือไม่ ห้ามแต่งข้อมูลที่ฉันไม่ได้ให้ ถ้าข้อมูลไม่พอให้ถามกลับ');
  };

  /* ================= REVIEW (Spaced Repetition) ================= */
  R.review = () => {
    const t = today(); const tm = addDays(t, 1); const items = A.srItems();
    const g = {
      overdue: items.filter((i) => i.srs.due < t), today: items.filter((i) => i.srs.due === t), tomorrow: items.filter((i) => i.srs.due === tm),
      soon: items.filter((i) => i.srs.due > tm && diffDays(i.srs.due, t) <= 7), strong: items.filter(A.isStrong), weak: items.filter(A.isWeak)
    };
    let h = '<header class="ph"><p class="eyebrow">Spaced Repetition</p><h1>ทบทวนความรู้</h1><p class="muted">รอบทบทวน: 1 → 3 → 7 → 14 → 30 วันหลังเรียน แล้วขยายตามผลจริง ถ้าตอบผิดหรือไม่มั่นใจ ระบบจะดึงกลับมาเร็วขึ้น</p></header>';
    const now = g.overdue.concat(g.today);
    h += '<div class="seg"><button class="on">ทบทวน</button><button data-go="quiz">แบบทดสอบ</button><button data-go="week">สรุปสัปดาห์</button></div>';
    h += '<section class="card"><div class="card-h"><h2>ต้องทบทวนตอนนี้ (' + now.length + ')</h2></div>';
    if (!now.length) h += '<p class="muted">ไม่มีเรื่องถึงกำหนดวันนี้ ' + (items.length ? 'ทำแบบทดสอบเพิ่มเติมได้' : 'เริ่มจากเรียนบทแรกหรือบันทึกความรู้') + '</p>';
    now.slice(0, 12).forEach((it, i) => { h += A.reviewCardHTML({ type: it.type, id: it.id }, 'r' + i); });
    h += '</section>';
    const sec = (title, arr, cls) => '<details class="card"' + (arr.length && cls ? ' open' : '') + '><summary>' + title + ' (' + arr.length + ')</summary>' + (arr.length ? '<ul class="rv">' + arr.map((it) => '<li><button class="li" data-go="' + (it.type === 'lesson' ? 'lesson-' : 'note-') + it.id + '"><b>' + esc(it.title) + '</b><small>' + esc(it.type === 'lesson' ? 'บทเรียน' : 'บันทึกของฉัน') + ' · ครบกำหนด ' + esc(thDate(it.srs.due)) + ' · รอบ ' + it.srs.stage + '</small></button></li>').join('') + '</ul>' : '<p class="muted small">ไม่มี</p>') + '</details>';
    h += sec('ค้างทบทวน', g.overdue, 1) + sec('ต้องทบทวนพรุ่งนี้', g.tomorrow) + sec('ใกล้ถึงกำหนด (7 วัน)', g.soon) + sec('ยังอ่อน', g.weak, 1) + sec('จำได้ดีแล้ว', g.strong);
    return h;
  };
  A.reviewCardHTML = (r, key) => {
    let title, body, src;
    if (r.type === 'lesson') { const l = A.lessonById(r.id); if (!l) return ''; title = l.title; src = 'บทเรียน · ' + l.cat; body = '<ul class="points">' + l.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>' + (l.formula ? '<pre class="formula">' + esc(l.formula) + '</pre>' : ''); }
    else { const n = D().notes.find((x) => x.id === r.id); if (!n) return ''; title = n.title; src = 'บันทึกของฉัน · ' + n.category; body = '<p>' + nl(n.learned) + '</p>' + (n.ownWords ? '<p class="small"><b>ภาษาของฉัน:</b> ' + nl(n.ownWords) + '</p>' : '') + (n.formula ? '<pre class="formula">' + esc(n.formula) + '</pre>' : ''); }
    return '<div class="rcard" id="rc-' + key + '"><p class="small muted">' + esc(src) + '</p><b class="rtitle">' + esc(title) + '</b><p class="small">ลองนึกในใจก่อน: เรื่องนี้คืออะไร ใช้ทำอะไร มีสูตรอะไร</p><details><summary>ดูเนื้อหา</summary>' + body + '</details><p class="small"><b>ระดับความเข้าใจตอนนี้</b></p><div class="rates">' + A.RATINGS.map((lb, i) => '<button class="rate r' + (i + 1) + '" data-act="rate" data-type="' + r.type + '" data-id="' + esc(r.id) + '" data-r="' + (i + 1) + '" data-key="' + key + '">' + (i + 1) + ' · ' + lb + '</button>').join('') + '</div></div>';
  };
  A.acts.rate = (el) => {
    const d = D(); const rating = Number(el.dataset.r); const type = el.dataset.type; const id = el.dataset.id;
    let s;
    if (type === 'lesson') { const p = d.lessons[id] || (d.lessons[id] = { status: 'learned', learnedAt: today() }); if (!p.srs) p.srs = A.srsNew(today()); p.status = 'learned'; s = p.srs; }
    else { const n = d.notes.find((x) => x.id === id); if (!n.srs) n.srs = A.srsNew(n.date); s = n.srs; }
    A.srsRate(s, rating, today());
    d.reviews.push({ id: uid(), date: today(), type, ref: id, rating, next: s.due });
    A.save('reviews', 'lessons', 'notes');
    const card = document.getElementById('rc-' + el.dataset.key);
    if (card) card.innerHTML = '<p class="verdict ' + (rating >= 4 ? 'good' : rating === 3 ? 'warn' : 'bad') + '">บันทึกแล้ว: ' + esc(A.RATINGS[rating - 1]) + ' · ทบทวนครั้งถัดไป ' + esc(thDate(s.due)) + '</p>';
  };

  /* ================= QUIZ ================= */
  A.state.quiz = A.state.quiz || null;
  R.quiz = (arg) => {
    if (arg && arg.startsWith('note-')) A.startQuiz({ mode: 'note', ref: arg.slice(5) }, true);
    else if (arg && arg.startsWith('lesson-')) A.startQuiz({ mode: 'lesson', ref: arg.slice(7) }, true);
    const s = A.state.quiz;
    if (!s) {
      const d = D(); const learned = Object.keys(d.lessons).filter((k) => d.lessons[k].status === 'learned').length;
      let h = '<header class="ph"><p class="eyebrow">Active Recall</p><h1>แบบทดสอบ</h1><p class="muted">ตอบเองก่อนดูเฉลยทุกข้อ มีทั้งแบบเลือกตอบ ก ข ค ง และแบบพิมพ์คำตอบ</p></header>';
      h += '<div class="seg"><button data-go="review">ทบทวน</button><button class="on">แบบทดสอบ</button><button data-go="week">สรุปสัปดาห์</button></div>';
      h += '<div class="cards">';
      h += '<button class="tile" data-act="quizStart" data-mode="due"><b>หัวข้อที่ถึงกำหนดและยังอ่อน</b><small>จากบทเรียนที่เรียนแล้ว ' + learned + ' บท และบันทึกของคุณ</small></button>';
      h += '<button class="tile" data-act="quizStart" data-mode="mine"><b>จากความรู้ที่ฉันบันทึก</b><small>' + d.notes.filter((n) => !n.deleted).length + ' บันทึก</small></button>';
      h += '<button class="tile" data-act="quizStart" data-mode="mixed"><b>ผสมทุกหมวด เน้นจุดอ่อน</b><small>10 ข้อ ครอบคลุม 6 ระดับ</small></button>';
      h += '<button class="tile" data-act="quizStart" data-mode="calc"><b>ฝึกคำนวณ</b><small>OEE, Takt, Line Efficiency, Cp/Cpk, Payback...</small></button>';
      h += '<button class="tile" data-act="quizStart" data-mode="interview"><b>คำถามสัมภาษณ์เชิงเทคนิค</b><small>ระดับ Application ขึ้นไป</small></button></div>';
      h += '<h2 class="sub">เลือกตามบท</h2><div class="list">' + C.tracks.map((t) => '<details><summary>' + esc(t.name) + '</summary>' + C.lessons.filter((l) => l.track === t.id).map((l) => '<button class="li" data-go="quiz-lesson-' + l.id + '"><b>' + esc(l.title) + '</b><small>' + l.q.length + ' ข้อ</small></button>').join('') + '</details>').join('') + '</div>';
      return h;
    }
    const q = s.qs[s.i];
    let h = '<header class="ph"><p class="eyebrow">' + esc(s.title) + '</p><h1>ข้อ ' + (s.i + 1) + ' / ' + s.qs.length + '</h1>' + A.bar(s.i, s.qs.length) + '</header>';
    if (!q) {
      const sc = s.scores.reduce((a, b) => a + b, 0);
      h = '<header class="ph"><p class="eyebrow">' + esc(s.title) + '</p><h1>ได้ ' + (Math.round(sc * 10) / 10) + ' / ' + s.qs.length + ' คะแนน</h1></header><section class="card"><p>ระบบบันทึกผลแล้ว หัวข้อที่ตอบผิดหรือได้บางส่วนจะถูกดึงกลับมาทบทวนเร็วขึ้น</p><div class="row wrap"><button class="btn primary" data-act="quizAgain">ทำชุดใหม่</button><button class="btn ghost" data-go="review">ไปหน้าทบทวน</button></div></section>';
      return h;
    }
    const key = 'qz' + s.i; A.qReg[key] = q;
    h += '<section class="card">' + A.qHTML(q, key) + '<div class="row between"><button class="btn ghost" data-act="quizExit">ออก</button><button class="btn" id="qNext" data-act="quizNext" ' + (s.answered ? '' : 'disabled') + '>ข้อต่อไป ›</button></div></section>';
    return h;
  };
  A.startQuiz = (opt, silent) => {
    const d = D(); let pool = []; let title = 'แบบทดสอบ';
    const learnedIds = Object.keys(d.lessons).filter((k) => d.lessons[k].status === 'learned');
    const all = () => C.lessons.flatMap((l) => A.questionsFor('lesson', l.id));
    if (opt.mode === 'lesson') { pool = A.questionsFor('lesson', opt.ref); title = A.lessonById(opt.ref).title; }
    else if (opt.mode === 'note') { pool = A.questionsFor('note', opt.ref); title = 'จากบันทึกของฉัน'; }
    else if (opt.mode === 'mine') { pool = d.notes.filter((n) => !n.deleted).flatMap((n) => A.questionsFor('note', n.id)); title = 'จากความรู้ที่ฉันบันทึก'; }
    else if (opt.mode === 'due') {
      const its = A.srItems().filter((it) => it.srs.due <= addDays(today(), 1) || A.isWeak(it));
      pool = its.flatMap((it) => A.questionsFor(it.type, it.id)); title = 'หัวข้อที่ถึงกำหนดและยังอ่อน';
      if (!pool.length) pool = learnedIds.flatMap((id) => A.questionsFor('lesson', id));
    }
    else if (opt.mode === 'calc') { pool = all().filter((q) => q.lv === 3); title = 'ฝึกคำนวณ'; }
    else if (opt.mode === 'interview') { pool = all().filter((q) => q.lv >= 4); title = 'คำถามเชิงเทคนิคสำหรับสัมภาษณ์'; }
    else { pool = all(); title = 'ผสมทุกหมวด เน้นจุดอ่อน'; }
    if (!pool.length) { if (!silent) A.toast('ยังไม่มีคำถามในชุดนี้ ลองเรียนบทเรียนหรือบันทึกความรู้ก่อน', 'warn'); A.state.quiz = null; return; }
    const accOf = (q) => { const at = d.attempts.filter((a) => a.src === q.src && a.ref === q.ref && a.qi === q.qi); return at.length ? at.reduce((s, a) => s + a.score, 0) / at.length : 0.4; };
    const seed = today() + ':' + Date.now();
    let qs = A.seeded(pool, seed).sort((a, b) => accOf(a) - accOf(b));
    qs = qs.slice(0, opt.mode === 'lesson' || opt.mode === 'note' ? qs.length : 10);
    if (opt.mode === 'mixed') qs.sort((a, b) => a.lv - b.lv);
    A.state.quiz = { title, qs, i: 0, scores: [], answered: false };
    A.onAnswer = (key, sc) => { const s = A.state.quiz; if (!s || key !== 'qz' + s.i) return; s.answered = true; s.scores[s.i] = sc; const b = document.getElementById('qNext'); if (b) b.disabled = false; };
  };
  A.acts.quizStart = (el) => { A.startQuiz({ mode: el.dataset.mode }); A.rerender(); };
  A.acts.quizNext = () => { const s = A.state.quiz; s.i++; s.answered = false; A.render(); };
  A.acts.quizExit = () => { A.state.quiz = null; A.go('quiz'); };
  A.acts.quizAgain = () => { A.state.quiz = null; A.go('quiz'); };
  A.after.quiz = (arg) => { if (arg) { history.replaceState(null, '', '#quiz'); } };

  /* ================= LEARN ================= */
  R.learn = () => {
    const d = D();
    let h = '<header class="ph"><p class="eyebrow">หลักสูตร</p><h1>เรียนรู้</h1><p class="muted">เป้าหมายงาน: <b>' + esc(A.FOCUS_LABEL[d.meta.focus || 'production']) + '</b> · <button class="link" data-go="prefs">เปลี่ยน</button></p></header>';
    h += '<div class="cards">' + C.tracks.map((t) => {
      const ls = C.lessons.filter((l) => l.track === t.id); const done = ls.filter((l) => d.lessons[l.id] && d.lessons[l.id].status === 'learned').length;
      return '<button class="tile" data-go="track-' + t.id + '"><b>' + esc(t.name) + '</b><small>' + esc(t.desc) + '</small>' + A.bar(done, ls.length) + '<small>' + done + '/' + ls.length + ' บท</small></button>';
    }).join('') + '<button class="tile alt" data-go="plclab"><b>PLC Lab</b><small>จำลอง Ladder: Self-holding, Interlock, Timer, Counter กดปุ่มแล้วดูผลทันที</small></button><button class="tile alt" data-go="kpi"><b>Personal KPI & Radar</b><small>ประเมิน 12 ทักษะพร้อมหลักฐาน</small></button></div>';
    return h;
  };
  R.track = (id) => {
    const t = A.trackById(id); if (!t) return R.learn(); const d = D();
    let h = '<header class="ph"><button class="back" data-go="learn">‹ เรียนรู้</button><p class="eyebrow">' + esc(t.en) + '</p><h1>' + esc(t.name) + '</h1></header><ol class="lessons">';
    C.lessons.filter((l) => l.track === id).forEach((l) => {
      const p = d.lessons[l.id]; const st = p && p.status === 'learned' ? 'learned' : p && p.status === 'started' ? 'started' : '';
      const acc = A.accuracy((x) => x.src === 'lesson' && x.ref === l.id);
      h += '<li class="' + st + '"><button class="li" data-go="lesson-' + l.id + '"><b>' + esc(l.title) + '</b><small>' + l.min + ' นาที · ' + l.q.length + ' คำถาม' + (st === 'learned' ? ' · เรียนแล้ว' : st === 'started' ? ' · กำลังเรียน' : '') + (acc != null ? ' · ตอบถูก ' + pct(acc) : '') + (A.loopCount ? ' · Learning Loop ' + A.loopCount(l.id) + '/6' : '') + '</small></button></li>';
    });
    return h + '</ol>';
  };
  R.lesson = (id) => {
    const l = A.lessonById(id); if (!l) return R.learn(); const d = D();
    let p = d.lessons[id];
    if (!p) { p = d.lessons[id] = { status: 'started', startedAt: today() }; A.save('lessons'); }
    let h = '<header class="ph"><button class="back" data-go="track-' + l.track + '">‹ ' + esc(A.trackById(l.track).name) + '</button><p class="eyebrow">' + esc(l.cat) + ' · ' + l.min + ' นาที</p><h1>' + esc(l.title) + '</h1></header>';
    h += '<section class="card">' + A.lessonBody(l, false) + '<h3>Apply</h3><p>' + esc(l.apply) + '</p></section>';
    h += '<section class="card"><h2>ทดสอบความเข้าใจ</h2>';
    l.q.forEach((q, i) => { const qq = Object.assign({ src: 'lesson', ref: l.id, qi: i, topic: l.title, cat: l.cat }, q); const key = 'ls' + i; A.qReg[key] = qq; h += A.qHTML(qq, key); });
    h += '</section><div class="row wrap">' + (p.status === 'learned' ? '<span class="pill good">เรียนแล้ว · ทบทวน ' + esc(thDate(p.srs.due)) + '</span>' : '<button class="btn primary" data-act="learned" data-id="' + id + '">เรียนจบบทนี้ → นัดทบทวน</button>') + '<button class="btn ghost" data-act="lessonNote" data-id="' + id + '">บันทึกเป็นความรู้ของฉัน</button></div>';
    A.onAnswer = null;
    return h;
  };
  A.acts.learned = (el) => { A.markLearned(el.dataset.id); A.rerender(); };
  A.acts.lessonNote = (el) => { const l = A.lessonById(el.dataset.id); A.noteForm({ title: l.title, category: l.cat, learned: l.points.slice(0, 3).join('\n'), formula: l.formula || '', vocabEn: (l.en || []).map((v) => v[0]).join(', '), vocabJp: (l.jp || []).map((v) => v[0]).join(', '), source: 'หนังสือ' }); };
})();
