/* Exam center (#exams-toeic | #exams-kp | #exams-egat), PROMPT1 T1.04/T1.05/T1.17 + PROMPT2 T2.14.
   Scores are stored in the existing goals hub (goalLogs of g07 TOEIC, g03 ก.พ.) so goal pages and charts keep working.
   No sample scores. Exam dates / pass marks / EGAT details must come from the official announcement and are entered by the user. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR;
  const { esc, uid, today, thDate, diffDays, trunc } = A;
  const TABS = [['toeic', 'TOEIC'], ['kp', 'ก.พ.'], ['egat', 'กฟผ. (EGAT)'], ['errors', 'Error log']];
  const tabs = (on) => '<nav class="subnav" aria-label="ศูนย์สอบ">' + TABS.map((t) => '<button class="' + (t[0] === on ? 'on' : '') + '" data-go="exams-' + t[0] + '"' + (t[0] === on ? ' aria-current="page"' : '') + '>' + t[1] + '</button>').join('') + '</nav>';
  const num = (v) => (v == null || v === '' ? '—' : Number(v).toLocaleString('en-US', { maximumFractionDigits: 1 }));
  const EX = { toeic: 'TOEIC', kp: 'ก.พ.', egat: 'กฟผ.', other: 'อื่น ๆ' };

  R.exams = (arg) => {
    const t = TABS.some((x) => x[0] === arg) ? arg : 'toeic';
    const head = '<header class="ph"><p class="eyebrow">Exam Center</p><h1>ศูนย์สอบ</h1></header>' + tabs(t);
    return head + ({ toeic, kp, egat, errors })[t]();
  };
  A.navOf.exams = 'more';

  /* ================= TOEIC ================= */
  const toeicRows = () => {
    const by = {};
    D().goalLogs.filter((x) => x.goalId === 'g07' && x.grp && ['score', 'listening', 'reading'].includes(x.key)).forEach((x) => { const r = (by[x.grp] = by[x.grp] || { grp: x.grp, date: x.date, kind: x.kind, weak: x.weak, plan: x.plan }); r[x.key] = x.val; });
    return Object.values(by).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  };
  function toeic() {
    const rows = toeicRows(); const last = rows[rows.length - 1]; const k = TR.curWeek(); const pc = TR.weekPace('toeic', k);
    let h = '<section class="card"><div class="card-h"><h2>คะแนน TOEIC</h2><button class="btn sm primary" data-act="toeicAdd">+ บันทึกคะแนน</button></div>';
    if (!rows.length) h += '<p class="small muted">ยังไม่มีคะแนน บันทึกผลสอบจริงหรือ Mock test ครั้งแรกเพื่อใช้เป็น Baseline</p>';
    else {
      h += '<div class="stats"><div><b>' + num(last.score) + '</b><span>ล่าสุด (' + esc(thDate(last.date)) + ')</span></div><div><b>' + num(last.listening) + '</b><span>Listening</span></div><div><b>' + num(last.reading) + '</b><span>Reading</span></div><div><b>' + (last.score != null ? num(Math.max(0, 850 - last.score)) : '—') + '</b><span>ขาดอีกถึง 850</span></div></div>';
      h += A.lineChart([{ name: 'คะแนนรวม', values: rows.map((r) => r.score) }], { refs: [{ v: 750, label: 'เป้า 750' }, { v: 850, label: 'เป้า 850' }], labels: rows.map((r) => thDate(r.date, { day: 'numeric', month: 'short' })), ymin: 0, ymax: 990, ticks: [0, 250, 500, 750, 990], legend: true, title: 'คะแนน TOEIC' });
      h += '<div class="tbl"><table><thead><tr><th>วันที่</th><th>ประเภท</th><th class="n">L</th><th class="n">R</th><th class="n">รวม</th><th>Part ที่อ่อน</th></tr></thead><tbody>' + rows.slice().reverse().map((r) => '<tr><td>' + esc(thDate(r.date)) + '</td><td>' + esc(r.kind || '') + '</td><td class="n">' + num(r.listening) + '</td><td class="n">' + num(r.reading) + '</td><td class="n"><b>' + num(r.score) + '</b></td><td>' + esc(r.weak || '') + ' <button class="btn sm ghost" data-act="toeicDel" data-grp="' + esc(r.grp) + '" aria-label="ลบผลวันที่ ' + esc(r.date) + '">ลบ</button></td></tr>').join('') + '</tbody></table></div>';
      if (last.plan) h += '<p class="small"><b>แผนปรับปรุงล่าสุด:</b> ' + esc(last.plan) + '</p>';
      const wk = {}; rows.forEach((r) => { if (r.weak) wk[r.weak] = (wk[r.weak] || 0) + 1; });
      const wl = Object.entries(wk).sort((a, b) => b[1] - a[1]);
      if (wl.length) h += '<p class="small">Part ที่ถูกบันทึกว่าอ่อนบ่อยที่สุด: ' + wl.slice(0, 3).map((x) => '<b>' + esc(x[0]) + '</b> (' + x[1] + ' ครั้ง)').join(', ') + '</p>';
    }
    h += '<p class="small muted">750 คือ milestone แรก และ 850 คือเป้าหมายหลัก (เป้าหมาย g02 / g07) · คะแนนรวม = Listening + Reading</p></section>';
    h += '<section class="card"><h2>ชั่วโมง TOEIC สัปดาห์นี้</h2><p class="big">' + TR.h(pc.actual) + ' <small>/ ' + (pc.target == null ? 'ไม่มีเป้า' : TR.h(pc.target)) + '</small></p>' + (pc.target ? L.pbar(Math.min(1, pc.actual / pc.target)) : '') + TR.pill(pc.st) + ' <button class="btn sm ghost" data-go="wk-' + k + '">ดูสัปดาห์</button></section>';
    h += errSummary('toeic');
    return h;
  }
  const PARTS = ['Part 1 Photographs', 'Part 2 Question-Response', 'Part 3 Conversations', 'Part 4 Talks', 'Part 5 Incomplete Sentences', 'Part 6 Text Completion', 'Part 7 Reading Comprehension'];
  A.acts.toeicAdd = () => {
    A.sheet('<form id="toForm" class="form"><h2>บันทึกคะแนน TOEIC</h2><div class="grid2"><div><label for="to-d">วันที่สอบ</label><input type="date" id="to-d" value="' + today() + '" required></div><div><label for="to-k">ประเภท</label><select id="to-k"><option>Mock test</option><option>สอบจริง</option><option>Baseline</option></select></div></div>'
      + '<div class="grid2"><div><label for="to-l">Listening (5–495)</label><input type="number" id="to-l" min="5" max="495" step="5" required inputmode="numeric"></div><div><label for="to-r">Reading (5–495)</label><input type="number" id="to-r" min="5" max="495" step="5" required inputmode="numeric"></div></div><p id="to-t" class="small muted" aria-live="polite"></p>'
      + '<label for="to-w">Part ที่อ่อนที่สุด</label><select id="to-w"><option value="">— ไม่ระบุ —</option>' + PARTS.map((p) => '<option>' + p + '</option>').join('') + '</select>' + A.field('to-p', 'แผนปรับปรุง', '', 2)
      + '<p class="small muted">บันทึกเฉพาะคะแนนที่ได้จริง</p><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    const upd = () => { const l = Number(document.getElementById('to-l').value), r = Number(document.getElementById('to-r').value); document.getElementById('to-t').textContent = l && r ? 'คะแนนรวม ' + (l + r) : ''; };
    ['to-l', 'to-r'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
    document.getElementById('toForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const l = Number(v('to-l')), r = Number(v('to-r'));
      if (!(l >= 5 && l <= 495 && r >= 5 && r <= 495)) { A.toast('คะแนนแต่ละส่วนต้องอยู่ระหว่าง 5–495', 'warn'); return; }
      const ex = { grp: uid(), kind: v('to-k'), weak: v('to-w'), plan: v('to-p'), src: 'exams' };
      L.addLog('g07', 'listening', l, v('to-d'), ex); L.addLog('g07', 'reading', r, v('to-d'), ex); L.addLog('g07', 'score', l + r, v('to-d'), ex);
      A.save('goalLogs'); A.closeSheet(); A.toast('บันทึกคะแนน ' + (l + r) + ' แล้ว'); A.rerender();
    });
  };
  A.acts.toeicDel = async (el) => { if (!(await A.ask('ลบผลสอบครั้งนี้?', 'ลบ', true))) return; D().goalLogs = D().goalLogs.filter((x) => x.grp !== el.dataset.grp); A.save('goalLogs'); A.rerender(); };

  /* ================= ก.พ. ================= */
  const KP_SECTIONS = [['analytic', 'ความสามารถในการคิดวิเคราะห์ (รวมภาษาไทย)'], ['english', 'ภาษาอังกฤษ'], ['law', 'ความรู้และลักษณะการเป็นข้าราชการที่ดี']];
  function kp() {
    const g = L.goal('g03'); const logs = (k) => D().goalLogs.filter((x) => x.goalId === 'g03' && x.key === k).sort((a, b) => (a.date < b.date ? -1 : 1));
    let h = '<section class="card"><h2>สอบ ก.พ. ภาค ก</h2>';
    if (g && g.deadline) { const dl = diffDays(g.deadline, today()); h += '<p class="big">' + (dl >= 0 ? dl + ' <small>วันก่อนสอบ</small>' : '<small>เลยวันที่บันทึกไว้แล้ว</small>') + '</p><p class="small">วันที่ในแอป: ' + esc(thDate(g.deadline)) + ' · <b>ยังต้องตรวจกับประกาศ ก.พ. (OCSC) ฉบับจริง</b> แล้วแก้ที่ <a href="#goal-g03">เป้าหมาย ก.พ.</a></p>'; }
    else h += '<p class="small muted">ยังไม่มีเป้าหมาย ก.พ. ในแอป (g03)</p>';
    h += '</section><section class="card"><div class="card-h"><h2>ผล Mock รายส่วน</h2><button class="btn sm primary" data-act="kpAdd">+ บันทึกผล Mock</button></div><div class="list">';
    KP_SECTIONS.forEach(([k, n]) => {
      const lg = logs(k); const last = lg[lg.length - 1]; const tk = g && g.trackers && g.trackers.find((t) => t.key === k); const pass = tk && tk.target !== '' && tk.target != null ? Number(tk.target) : null;
      h += '<div class="li"><div class="row between"><b>' + esc(n) + '</b>' + (last ? '<span class="pill ' + (pass == null ? '' : last.val >= pass ? 'good' : 'warn') + '">' + num(last.val) + '%</span>' : '<span class="pill">ยังไม่มีผล</span>') + '</div><small>' + (lg.length ? lg.length + ' ครั้ง · ' + lg.slice(-5).map((x) => num(x.val)).join(' → ') : '') + ' · เกณฑ์ผ่าน: ' + (pass == null ? 'ยังไม่ได้ใส่ (ตรวจจากประกาศจริง)' : pass + '%') + '</small>' + (last ? L.pbar(Math.min(1, last.val / 100), 'thin') : '') + '</div>';
    });
    h += '</div></section>';
    const qs = D().goalLogs.filter((x) => x.goalId === 'g03' && x.key === 'questions');
    const done = qs.reduce((a, x) => a + (Number(x.val) || 0), 0); const correct = qs.reduce((a, x) => a + (Number(x.correct) || 0), 0);
    const byT = {}; qs.forEach((x) => { const t = x.topic || 'ไม่ระบุหัวข้อ'; byT[t] = byT[t] || { d: 0, c: 0 }; byT[t].d += Number(x.val) || 0; byT[t].c += Number(x.correct) || 0; });
    const weak = Object.entries(byT).filter(([, v]) => v.d >= 5).map(([t, v]) => [t, v.c / v.d, v.d]).sort((a, b) => a[1] - b[1]);
    h += '<section class="card"><div class="card-h"><h2>ฝึกทำข้อสอบ</h2><button class="btn sm" data-act="kpPractice">+ บันทึกการฝึก</button></div><div class="stats"><div><b>' + done + '</b><span>ข้อที่ทำ</span></div><div><b>' + correct + '</b><span>ข้อที่ถูก</span></div><div><b>' + (done ? Math.round((correct / done) * 100) + '%' : '—') + '</b><span>ความแม่นยำ</span></div><div><b>' + qs.length + '</b><span>ครั้งที่ฝึก</span></div></div>'
      + (weak.length ? '<p class="small">หัวข้อที่แม่นยำน้อยที่สุด (ทำอย่างน้อย 5 ข้อ): ' + weak.slice(0, 3).map((w) => '<b>' + esc(w[0]) + '</b> ' + Math.round(w[1] * 100) + '% (' + w[2] + ' ข้อ)').join(', ') + '</p>' : '<p class="small muted">หัวข้อที่อ่อนจะแสดงเมื่อบันทึกการฝึกอย่างน้อย 5 ข้อต่อหัวข้อ</p>') + '<p class="small muted">ความแม่นยำ = ข้อที่ถูก ÷ ข้อที่ทำ</p></section>';
    h += errSummary('kp');
    return h;
  }
  A.acts.kpAdd = () => {
    A.sheet('<form id="kpForm" class="form"><h2>บันทึกผล Mock ก.พ.</h2><label for="kp-d">วันที่</label><input type="date" id="kp-d" value="' + today() + '"><p class="small muted">ใส่เป็น % ของคะแนนเต็มแต่ละส่วน เว้นว่างส่วนที่ไม่ได้ทำ</p>'
      + KP_SECTIONS.map(([k, n]) => '<label for="kp-' + k + '">' + esc(n) + ' (%)</label><input type="number" id="kp-' + k + '" min="0" max="100" step="0.1" inputmode="decimal">').join('') + A.field('kp-src', 'ที่มาของข้อสอบ', '')
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('kpForm').addEventListener('submit', (e) => {
      e.preventDefault(); const d = document.getElementById('kp-d').value || today(); const src = document.getElementById('kp-src').value.trim(); let n = 0;
      KP_SECTIONS.forEach(([k]) => { const v = document.getElementById('kp-' + k).value; if (v !== '') { const x = Number(v); if (x >= 0 && x <= 100) { L.addLog('g03', k, x, d, { source: src, src: 'exams' }); n++; } } });
      if (!n) { A.toast('ใส่คะแนนอย่างน้อย 1 ส่วน (0–100)', 'warn'); return; }
      A.save('goalLogs'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.kpPractice = () => {
    A.sheet('<form id="kqForm" class="form"><h2>บันทึกการฝึกทำข้อสอบ ก.พ.</h2><div class="grid2"><div><label for="kq-d">วันที่</label><input type="date" id="kq-d" value="' + today() + '"></div><div>' + A.field('kq-t', 'หัวข้อ', '') + '</div></div><div class="grid2"><div><label for="kq-n">ทำกี่ข้อ</label><input type="number" id="kq-n" min="1" step="1" required inputmode="numeric"></div><div><label for="kq-c">ถูกกี่ข้อ</label><input type="number" id="kq-c" min="0" step="1" required inputmode="numeric"></div></div><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('kqForm').addEventListener('submit', (e) => {
      e.preventDefault(); const n = Number(document.getElementById('kq-n').value), c = Number(document.getElementById('kq-c').value);
      if (!(n >= 1) || !(c >= 0) || c > n) { A.toast('จำนวนข้อที่ถูกต้องไม่เกินจำนวนข้อที่ทำ', 'warn'); return; }
      L.addLog('g03', 'questions', n, document.getElementById('kq-d').value || today(), { correct: c, topic: document.getElementById('kq-t').value.trim(), src: 'exams' });
      A.save('goalLogs'); A.closeSheet(); A.toast('บันทึกแล้ว · ความแม่นยำ ' + Math.round((c / n) * 100) + '%'); A.rerender();
    });
  };

  /* ================= EGAT (PROMPT1 T1.17: 12 fields, 12 statuses, interview log) ================= */
  const EG_ST = ['Monitoring Announcement · ติดตามประกาศ', 'Checking Eligibility · ตรวจคุณสมบัติ', 'Preparing Documents · เตรียมเอกสาร', 'Applied · สมัครแล้ว', 'Eligible / Shortlisted · มีสิทธิ์สอบ', 'Written Exam · สอบข้อเขียน', 'Technical Test · สอบเฉพาะ (ถ้ามี)', 'Interview · สัมภาษณ์', 'Passed Interview · ผ่านสัมภาษณ์', 'Final Selection · คัดเลือกขั้นสุดท้าย', 'Job Offer · ได้รับข้อเสนอ', 'Onboarding · เริ่มงาน'];
  const EG_F = [['position', 'ตำแหน่ง'], ['unit', 'หน่วยงาน'], ['majors', 'สาขาที่รับ'], ['degree', 'วุฒิการศึกษา'], ['gpa', 'เกรดขั้นต่ำ'], ['other', 'อายุ / คุณสมบัติอื่น'], ['open', 'วันเปิดรับสมัคร', 'date'], ['close', 'วันปิดรับสมัคร', 'date'], ['docs', 'เอกสารที่ต้องใช้'], ['examDate', 'วันสอบ', 'date'], ['resultDate', 'วันประกาศผล', 'date']];
  function egat() {
    let h = '<section class="card"><p class="small warnbox">กรอกจากประกาศรับสมัครของ กฟผ. ฉบับจริงเท่านั้น แอปไม่เดาวิชาสอบหรือวันที่ และการเตรียมตัวไม่ได้รับประกันว่าจะได้รับคัดเลือก</p><div class="card-h"><h2>Application Tracker</h2><button class="btn sm primary" data-act="egAdd">+ เพิ่มตำแหน่ง</button></div>';
    const list = D().egat.filter((x) => !x.deleted);
    h += list.length ? '<div class="list">' + list.map((x) => { const cl = x.close ? diffDays(x.close, today()) : null; return '<button class="li" data-act="egEdit" data-id="' + esc(x.id) + '"><b>' + esc(x.position || '(ไม่ระบุตำแหน่ง)') + '</b><small>' + esc([x.unit, x.status, x.close ? 'ปิดรับ ' + thDate(x.close) + (cl >= 0 ? ' (อีก ' + cl + ' วัน)' : ' (ปิดแล้ว)') : '', x.examDate ? 'สอบ ' + thDate(x.examDate) : ''].filter(Boolean).join(' · ')) + '</small></button>'; }).join('') + '</div>' : '<p class="small muted">ยังไม่มี เพิ่มเมื่อมีประกาศรับสมัคร</p>';
    h += '</section>';
    const lg = D().egatLog.filter((x) => !x.deleted).sort((a, b) => (a.date < b.date ? 1 : -1));
    h += '<section class="card"><div class="card-h"><h2>Interview Log</h2><button class="btn sm" data-act="egLog">+ บันทึกการฝึก</button></div>' + (lg.length ? '<ul class="rv">' + lg.slice(0, 20).map((x) => '<li><b>' + esc(trunc(x.q, 70)) + '</b><br><small class="muted">' + esc(thDate(x.date)) + (x.sec ? ' · ' + x.sec + ' วินาที' : '') + ' · มั่นใจ ' + (x.conf || '—') + '/5 · อังกฤษ ' + (x.flu || '—') + '/5 · ความถูกต้องเชิงเทคนิค ' + (x.tech || '—') + '/5 (ประเมินตัวเอง)</small>' + (x.improve ? '<br><small>ปรับ: ' + esc(x.improve) + '</small>' : '') + '</li>').join('') + '</ul>' : '<p class="small muted">ยังไม่มีบันทึก</p>') + '</section>';
    return h;
  }
  A.acts.egAdd = () => egForm({ status: EG_ST[0] });
  A.acts.egEdit = (el) => egForm(D().egat.find((x) => x.id === el.dataset.id));
  function egForm(x) {
    const isNew = !x.id;
    A.sheet('<form id="egForm" class="form"><h2>' + (isNew ? 'เพิ่มตำแหน่ง กฟผ.' : 'แก้ไข') + '</h2>' + EG_F.map((f) => f[2] === 'date' ? '<label for="eg-' + f[0] + '">' + f[1] + '</label><input type="date" id="eg-' + f[0] + '" value="' + esc(x[f[0]] || '') + '">' : A.field('eg-' + f[0], f[1], x[f[0]])).join('')
      + '<label for="eg-status">สถานะ</label><select id="eg-status">' + EG_ST.map((s) => '<option' + (s === x.status ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + '</select>' + A.field('eg-notes', 'หมายเหตุ / ลิงก์ประกาศ', x.notes, 2)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="egDel" data-id="' + esc(x.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('egForm').addEventListener('submit', (e) => {
      e.preventDefault(); const now = new Date().toISOString(); const rec = isNew ? { id: uid(), createdAt: now } : D().egat.find((y) => y.id === x.id);
      EG_F.forEach((f) => { rec[f[0]] = document.getElementById('eg-' + f[0]).value.trim(); }); rec.status = document.getElementById('eg-status').value; rec.notes = document.getElementById('eg-notes').value.trim(); rec.updatedAt = now;
      if (isNew) D().egat.push(rec); A.save('egat'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.egDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบตำแหน่งนี้?', 'ลบ', true))) return; const x = D().egat.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('egat'); } A.rerender(); };
  A.acts.egLog = () => {
    const sc = (id, n) => '<div><label for="' + id + '">' + n + ' (1–5)</label><select id="' + id + '"><option value="">—</option>' + [1, 2, 3, 4, 5].map((i) => '<option>' + i + '</option>').join('') + '</select></div>';
    A.sheet('<form id="elForm" class="form"><h2>บันทึกการฝึกสัมภาษณ์</h2>' + A.field('el-q', 'คำถาม', '') + A.field('el-d', 'คำตอบที่ร่างไว้', '', 3) + A.field('el-s', 'คำตอบที่พูดจริง (สรุป)', '', 3) + '<label for="el-sec">ใช้เวลา (วินาที)</label><input type="number" id="el-sec" min="0" inputmode="numeric"><div class="grid2">' + sc('el-c', 'ความมั่นใจ') + sc('el-f', 'ความคล่องภาษาอังกฤษ') + '</div><div class="grid2">' + sc('el-t', 'ความถูกต้องเชิงเทคนิค') + '<div></div></div>' + A.field('el-i', 'จุดที่ต้องปรับ', '', 2) + '<p class="small muted">คะแนนเป็นการประเมินตัวเอง</p><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('elForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('el-q')) { A.toast('ใส่คำถาม', 'warn'); return; }
      D().egatLog.push({ id: uid(), date: today(), q: v('el-q'), draft: v('el-d'), spoken: v('el-s'), sec: v('el-sec'), conf: v('el-c'), flu: v('el-f'), tech: v('el-t'), improve: v('el-i'), createdAt: new Date().toISOString() });
      A.save('egatLog'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };

  /* ================= Error log (wrong-answer log shared by all exams) ================= */
  const errs = (ex) => D().errlog.filter((x) => !x.deleted && (!ex || x.exam === ex));
  function errSummary(ex) {
    const l = errs(ex); const open = l.filter((x) => !x.reviewed);
    const byT = {}; l.forEach((x) => { const t = x.topic || 'ไม่ระบุหัวข้อ'; byT[t] = (byT[t] || 0) + 1; });
    const top = Object.entries(byT).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return '<section class="card"><div class="card-h"><h2>Error log</h2><button class="btn sm" data-act="errAdd" data-ex="' + ex + '">+ บันทึกข้อที่ผิด</button></div><p class="small">ทั้งหมด ' + l.length + ' ข้อ · ยังไม่ได้ทบทวน ' + open.length + ' ข้อ' + (top.length ? ' · หัวข้อที่ผิดบ่อย: ' + top.map((t) => esc(t[0]) + ' (' + t[1] + ')').join(', ') : '') + '</p><button class="btn sm ghost" data-go="exams-errors">ดูทั้งหมด</button></section>';
  }
  function errors() {
    const l = errs().sort((a, b) => (a.reviewed === b.reviewed ? (a.date < b.date ? 1 : -1) : a.reviewed ? 1 : -1));
    return '<section class="card"><div class="card-h"><h2>Error log ทุกการสอบ</h2><button class="btn sm primary" data-act="errAdd">+ บันทึกข้อที่ผิด</button></div>' + (l.length ? '<ul class="todo">' + l.map((x) => '<li class="' + (x.reviewed ? 'ok' : '') + '"><button class="tick" data-act="errTick" data-id="' + esc(x.id) + '" aria-label="' + (x.reviewed ? 'ยกเลิกทบทวน' : 'ทบทวนแล้ว') + '"></button><div><b>' + esc(trunc(x.question || x.topic || '(ไม่ระบุ)', 80)) + '</b><small>' + esc([EX[x.exam] || x.exam, x.topic, thDate(x.date)].filter(Boolean).join(' · ')) + (x.why ? '<br>เหตุผลที่ผิด: ' + esc(x.why) : '') + (x.correct ? '<br>คำตอบที่ถูก: ' + esc(x.correct) : '') + '</small></div><button class="btn sm ghost" data-act="errDel" data-id="' + esc(x.id) + '" aria-label="ลบ">ลบ</button></li>').join('') + '</ul>' : '<p class="small muted">ยังไม่มี</p>') + '</section>';
  }
  A.acts.errAdd = (el) => {
    const ex = (el && el.dataset.ex) || 'toeic';
    A.sheet('<form id="erForm" class="form"><h2>บันทึกข้อที่ผิด</h2><div class="grid2"><div><label for="er-x">การสอบ</label><select id="er-x">' + Object.keys(EX).map((k) => '<option value="' + k + '"' + (k === ex ? ' selected' : '') + '>' + EX[k] + '</option>').join('') + '</select></div><div>' + A.field('er-t', 'หัวข้อ / Part', '') + '</div></div>' + A.field('er-q', 'โจทย์ (ย่อ)', '', 2) + '<div class="grid2"><div>' + A.field('er-m', 'คำตอบที่ตอบ', '') + '</div><div>' + A.field('er-c', 'คำตอบที่ถูก', '') + '</div></div>' + A.field('er-w', 'ทำไมถึงผิด', '', 2) + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('erForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('er-q') && !v('er-t')) { A.toast('ใส่โจทย์หรือหัวข้อ', 'warn'); return; }
      D().errlog.push({ id: uid(), exam: v('er-x'), topic: v('er-t'), question: v('er-q'), mine: v('er-m'), correct: v('er-c'), why: v('er-w'), date: today(), reviewed: false, createdAt: new Date().toISOString() });
      A.save('errlog'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.errTick = (el) => { const x = D().errlog.find((y) => y.id === el.dataset.id); if (!x) return; x.reviewed = !x.reviewed; x.reviewedAt = x.reviewed ? new Date().toISOString() : ''; A.save('errlog'); A.rerender(); };
  A.acts.errDel = async (el) => { if (!(await A.ask('ลบรายการนี้?', 'ลบ', true))) return; const x = D().errlog.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('errlog'); } A.rerender(); };
})();
