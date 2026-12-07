/* MSc Prep Center (#msc-plan | uni | ready | eng | docs), PROMPT1 T1.24 §7 + T1.25 PART2 / PART10, PROMPT2 T2.14 (IELTS/TOEFL).
   No university facts are invented (M-03): the 4 targets named in the PDF can be added as names only, status "Needs Verification";
   every other field is typed by the user from the official website, with a verification date.
   Readiness lists are the PDF's own: core 0/7 (§7, with reset), Math 9 and Stats list (PART10 says 11 but names 10 → shown as 10,
   user can add more). MSc is not added as a goal: goals change only with the user's permission. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes;
  const { esc, uid, today, thDate } = A;
  const TABS = [['plan', 'ภาพรวม'], ['uni', 'มหาวิทยาลัย'], ['ready', 'Math & Stats'], ['eng', 'English test'], ['docs', 'เอกสาร']];
  const tabs = (on) => '<nav class="subnav" aria-label="MSc Prep">' + TABS.map((t) => '<button class="' + (t[0] === on ? 'on' : '') + '" data-go="msc-' + t[0] + '"' + (t[0] === on ? ' aria-current="page"' : '') + '>' + t[1] + '</button>').join('') + '</nav>';
  const M = () => { const m = D().msc; m.unis = m.unis || []; m.ready = m.ready || {}; m.custom = m.custom || []; m.eng = m.eng || []; m.docs = m.docs || {}; return m; };

  const CORE = ['Probability Theory', 'Statistical Inference', 'Linear Algebra', 'Calculus', 'Regression', 'Statistical Learning', 'Python / R'];
  const MATH = ['Algebra', 'Functions', 'Logarithms', 'Calculus', 'Linear Algebra', 'Vectors', 'Matrices', 'Derivatives', 'Integrals'];
  const STATS = ['Descriptive Statistics', 'Probability', 'Random Variables', 'Distributions', 'Sampling', 'Confidence Interval', 'Hypothesis Testing', 'Correlation', 'Regression', 'Statistical Inference'];
  const ENG = ['TOEIC', 'IELTS (ถ้าหลักสูตรกำหนด)', 'Academic Reading', 'Academic Writing'];
  const DOCS = ['Transcript', 'ใบรับรองการสำเร็จการศึกษา', 'Resume / CV', 'Statement of Purpose (SOP)', 'Recommendation Letters', 'ผลสอบภาษาอังกฤษ', 'อื่น ๆ ตามที่หลักสูตรกำหนด'];
  const DST = ['ยังไม่เริ่ม', 'กำลังเตรียม', 'พร้อมแล้ว'];
  const VST = ['Verified', 'Needs Verification', 'Outdated', 'Not Available'];
  const UF = [['program', 'Program'], ['curriculum', 'Curriculum'], ['admission', 'Admission requirements'], ['gpa', 'GPA'], ['mathPre', 'Math prerequisite'], ['statPre', 'Stats prerequisite'], ['english', 'English requirement'], ['tuition', 'Tuition'], ['mode', 'Full-time / Part-time'], ['workExp', 'Work experience requirement'], ['period', 'Application period'], ['admStatus', 'Admission status'], ['website', 'Official website'], ['verifiedAt', 'Source verification date']];
  const PDF_UNIS = [['จุฬาลงกรณ์มหาวิทยาลัย', 'MSc Statistics & Data Science'], ['KMUTNB', 'MSc Applied Statistics & Data Analytics'], ['KMUTT', 'MSc Data Science & AI (DIAI)'], ['มหาวิทยาลัยมหิดล', 'CS / DS (ตรวจว่ารับผู้จบ IE หรือไม่)']];
  const TL = [['ม.ค.–มี.ค. 2571', 'เปรียบเทียบหลักสูตร ตรวจคุณสมบัติ'], ['เม.ย.–มิ.ย. 2571', 'เตรียมเอกสาร ผลสอบภาษาอังกฤษ และสมัคร'], ['ก.ค.–ก.ย. 2571', 'สัมภาษณ์ / ยืนยันสิทธิ์ เตรียมตัวก่อนเรียน'], ['ต.ค.–ธ.ค. 2571', 'เริ่มเรียน']];

  const done = (k) => !!(M().ready[k] || {}).done;
  const cnt = (pre, list) => list.filter((_, i) => done(pre + i)).length;

  R.msc = (arg) => {
    const t = TABS.some((x) => x[0] === arg) ? arg : 'plan';
    return '<header class="ph"><p class="eyebrow">MSc Prep Center · 2571</p><h1>เตรียมเรียนต่อ ป.โท</h1></header>' + tabs(t) + ({ plan, uni, ready, eng, docs })[t]();
  };
  A.navOf.msc = 'more';

  function plan() {
    const m = M(); const dReady = DOCS.filter((_, i) => (m.docs[i] || {}).st === 2).length;
    let h = '<section class="card"><div class="stats"><div><b>' + cnt('core', CORE) + '<small>/7</small></b><span>Math & Stats Readiness</span></div><div><b>' + m.unis.filter((u) => !u.deleted).length + '</b><span>หลักสูตรที่เปรียบเทียบ</span></div><div><b>' + dReady + '<small>/' + DOCS.length + '</small></b><span>เอกสารพร้อม</span></div><div><b>' + (m.eng.length ? esc(String(m.eng[m.eng.length - 1].overall || '—')) : '—') + '</b><span>IELTS / TOEFL ล่าสุด</span></div></div>' + L.pbar(cnt('core', CORE) / 7) + '</section>';
    h += '<section class="card"><h2>Timeline 2571</h2><ol class="tl">' + TL.map((x) => '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') + '</ol><p class="small muted">กรอบวางแผนจาก PDF ไม่ใช่ปฏิทินรับสมัครจริง ต้องตรวจกำหนดการจากเว็บไซต์ของแต่ละหลักสูตร</p></section>';
    h += '<section class="card"><h2>สิ่งที่ควรทำก่อน</h2><ul class="small"><li>ขอ Transcript แล้วนับหน่วยกิตคณิต/สถิติ (ข้อมูลรอบ 2570 ใน PDF: จุฬาฯ ต้องมีวิชาเชิงปริมาณอย่างน้อย 12 หน่วยกิต ต้องตรวจใหม่สำหรับ 2571)</li><li>Part-time บางหลักสูตรต้องมีประสบการณ์ทำงาน (ไม่นับฝึกงาน) ตรวจเงื่อนไขจริงก่อนวางแผน</li></ul></section>';
    return h;
  }

  function uni() {
    const list = M().unis.filter((u) => !u.deleted);
    let h = '<div class="row end wrap">' + (M().seededUni ? '' : '<button class="btn" data-act="mscSeedUni">เพิ่ม 4 หลักสูตรจาก PDF (ชื่อเท่านั้น)</button>') + '<button class="btn primary" data-act="mscUniAdd">+ เพิ่มหลักสูตร</button></div>';
    h += '<p class="small muted">ห้ามใส่ข้อมูลที่ยังไม่ได้ตรวจ ถ้ายังไม่รู้ให้เว้นว่าง และตั้งสถานะข้อมูลให้ตรงความจริง</p>';
    if (!list.length) return h + '<section class="card"><p class="small muted">ยังไม่มีหลักสูตรที่เปรียบเทียบ</p></section>';
    h += '<div class="list">' + list.map((u) => '<button class="li" data-act="mscUniEdit" data-id="' + esc(u.id) + '"><span class="row between"><b>' + esc(u.name) + '</b><span class="pill ' + (u.vst === 'Verified' ? 'good' : u.vst === 'Outdated' ? 'bad' : 'warn') + '">' + esc(u.vst || 'Needs Verification') + '</span></span><small>' + esc([u.program, u.mode, u.english ? 'English: ' + u.english : '', u.verifiedAt ? 'ตรวจ ' + thDate(u.verifiedAt) : 'ยังไม่ได้ตรวจกับเว็บไซต์'].filter(Boolean).join(' · ')) + '</small></button>').join('') + '</div>';
    /* compare table */
    h += '<section class="card"><h2>ตารางเปรียบเทียบ</h2><div class="tbl"><table><thead><tr><th>หัวข้อ</th>' + list.map((u) => '<th>' + esc(u.name) + '</th>').join('') + '</tr></thead><tbody>' + UF.map((f) => '<tr><td>' + f[1] + '</td>' + list.map((u) => '<td>' + (f[0] === 'website' && /^https?:/.test(u.website || '') ? '<a href="' + esc(u.website) + '" target="_blank" rel="noopener">เปิด</a>' : esc(f[0] === 'verifiedAt' && u.verifiedAt ? thDate(u.verifiedAt) : u[f[0]] || '—')) + '</td>').join('') + '</tr>').join('') + '<tr><td>สถานะข้อมูล</td>' + list.map((u) => '<td>' + esc(u.vst || 'Needs Verification') + '</td>').join('') + '</tr></tbody></table></div></section>';
    return h;
  }
  A.acts.mscSeedUni = () => {
    const m = M(); const now = new Date().toISOString();
    PDF_UNIS.forEach(([n, p]) => { if (!m.unis.some((u) => !u.deleted && u.name === n && u.program === p)) m.unis.push({ id: uid(), name: n, program: p, vst: 'Needs Verification', note: 'ชื่อจาก PDF (ข้อมูลรอบ 2570) ต้องตรวจกับเว็บไซต์ทางการสำหรับปี 2571', createdAt: now }); });
    m.seededUni = now; A.save('msc'); A.toast('เพิ่มชื่อหลักสูตรแล้ว ยังต้องตรวจข้อมูล'); A.rerender();
  };
  A.acts.mscUniAdd = () => uniForm({ vst: 'Needs Verification' });
  A.acts.mscUniEdit = (el) => uniForm(M().unis.find((u) => u.id === el.dataset.id));
  function uniForm(u) {
    const isNew = !u.id;
    A.sheet('<form id="unForm" class="form"><h2>' + (isNew ? 'เพิ่มหลักสูตร' : 'แก้ไขหลักสูตร') + '</h2>' + A.field('un-name', 'University', u.name)
      + UF.map((f) => f[0] === 'verifiedAt' ? '<label for="un-verifiedAt">' + f[1] + '</label><input type="date" id="un-verifiedAt" value="' + esc(u.verifiedAt || '') + '">' : A.field('un-' + f[0], f[1], u[f[0]], ['curriculum', 'admission'].includes(f[0]) ? 2 : 0)).join('')
      + '<label for="un-vst">สถานะข้อมูล</label><select id="un-vst">' + VST.map((s) => '<option' + (s === (u.vst || 'Needs Verification') ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>' + A.field('un-note', 'หมายเหตุ', u.note, 2)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="mscUniDel" data-id="' + esc(u.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('unForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('un-name')) { A.toast('ใส่ชื่อมหาวิทยาลัย', 'warn'); return; }
      if (v('un-vst') === 'Verified' && !v('un-verifiedAt')) { A.toast('Verified ต้องมีวันที่ตรวจกับแหล่งข้อมูล', 'warn'); return; }
      const rec = isNew ? { id: uid(), createdAt: new Date().toISOString() } : M().unis.find((x) => x.id === u.id);
      rec.name = v('un-name'); UF.forEach((f) => { rec[f[0]] = v('un-' + f[0]); }); rec.vst = v('un-vst'); rec.note = v('un-note'); rec.updatedAt = new Date().toISOString();
      if (isNew) M().unis.push(rec); A.save('msc'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.mscUniDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบหลักสูตรนี้ออกจากการเปรียบเทียบ?', 'ลบ', true))) return; const u = M().unis.find((x) => x.id === el.dataset.id); if (u) { u.deleted = new Date().toISOString(); A.save('msc'); } A.rerender(); };

  const ckList = (pre, list) => '<ul class="ck">' + list.map((t, i) => '<li><label class="chk"><input type="checkbox" data-act="mscTick" data-k="' + pre + i + '"' + (done(pre + i) ? ' checked' : '') + '> ' + esc(t) + '</label></li>').join('') + '</ul>';
  function ready() {
    const m = M(); const cus = m.custom.filter((c) => !c.deleted);
    let h = '<section class="card"><div class="card-h"><h2>Math & Stats Readiness ' + cnt('core', CORE) + '/7</h2><button class="btn sm ghost" data-act="mscReset">รีเซ็ต</button></div>' + L.pbar(cnt('core', CORE) / 7) + ckList('core', CORE) + '</section>';
    h += '<section class="card"><h2>Math ' + cnt('math', MATH) + '/9</h2>' + ckList('math', MATH) + '</section>';
    h += '<section class="card"><h2>Statistics ' + cnt('stat', STATS) + '/' + STATS.length + '</h2>' + ckList('stat', STATS) + '<p class="small muted">PDF เขียนว่า 11 ข้อ แต่ระบุชื่อไว้ 10 ข้อ จึงแสดง 10 ข้อ เพิ่มเองได้ด้านล่าง</p></section>';
    h += '<section class="card"><div class="card-h"><h2>หัวข้อที่เพิ่มเอง</h2><button class="btn sm" data-act="mscCusAdd">+ เพิ่ม</button></div>' + (cus.length ? '<ul class="ck">' + cus.map((c) => '<li class="row between"><label class="chk"><input type="checkbox" data-act="mscTick" data-k="cus' + esc(c.id) + '"' + (done('cus' + c.id) ? ' checked' : '') + '> ' + esc(c.text) + '</label><button class="btn sm ghost" data-act="mscCusDel" data-id="' + esc(c.id) + '" aria-label="ลบ ' + esc(c.text) + '">ลบ</button></li>').join('') + '</ul>' : '<p class="small muted">ยังไม่มี</p>') + '</section>';
    h += '<p class="small muted">ติ๊กเมื่อทบทวนแล้วและทำโจทย์ได้เอง · บทเรียนสถิติในแอป: <a href="#iemap">IE Map</a> (stats-basic, stats-hypo)</p>';
    return h;
  }
  A.acts.mscTick = (el) => { M().ready[el.dataset.k] = { done: el.checked, at: new Date().toISOString() }; A.save('msc'); A.rerender(); };
  A.acts.mscReset = async () => { if (!(await A.ask('รีเซ็ต Math & Stats Readiness 7 ข้อกลับเป็น 0/7? (รายการ Math 9 / Stats ไม่ถูกรีเซ็ต)', 'รีเซ็ต', true))) return; const m = M(); m.resetLog = (m.resetLog || []).concat([{ at: new Date().toISOString(), had: cnt('core', CORE) }]); CORE.forEach((_, i) => { delete m.ready['core' + i]; }); A.save('msc'); A.rerender(); };
  A.acts.mscCusAdd = () => {
    A.sheet('<form id="mcForm" class="form"><h2>เพิ่มหัวข้อ</h2>' + A.field('mc-t', 'หัวข้อ', '') + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">เพิ่ม</button></div></form>');
    document.getElementById('mcForm').addEventListener('submit', (e) => { e.preventDefault(); const t = document.getElementById('mc-t').value.trim(); if (!t) return; M().custom.push({ id: uid(), text: t }); A.save('msc'); A.closeSheet(); A.rerender(); });
  };
  A.acts.mscCusDel = (el) => { const c = M().custom.find((x) => x.id === el.dataset.id); if (c) { c.deleted = new Date().toISOString(); A.save('msc'); } A.rerender(); };

  function eng() {
    const rows = M().eng.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
    let h = '<section class="card"><h2>English test checklist ' + cnt('eng', ENG) + '/4</h2>' + ckList('eng', ENG) + '<p class="small muted">คะแนน TOEIC อยู่ที่ <a href="#exams-toeic">ศูนย์สอบ</a> · ยังไม่ต้องเลือกว่าจะสอบ IELTS หรือ TOEFL จนกว่าจะรู้ข้อกำหนดของหลักสูตร</p></section>';
    h += '<section class="card"><div class="card-h"><h2>IELTS / TOEFL</h2><button class="btn sm primary" data-act="mscEngAdd">+ บันทึกคะแนน</button></div>';
    h += rows.length ? '<div class="tbl"><table><thead><tr><th>วันที่</th><th>สอบ</th><th>ประเภท</th><th class="n">L</th><th class="n">R</th><th class="n">W</th><th class="n">S</th><th class="n">Overall</th><th></th></tr></thead><tbody>' + rows.map((r) => '<tr><td>' + esc(thDate(r.date)) + '</td><td>' + esc(r.test) + '</td><td>' + esc(r.kind) + '</td>' + ['l', 'r', 'w', 's'].map((k) => '<td class="n">' + esc(r[k] === '' || r[k] == null ? '—' : String(r[k])) + '</td>').join('') + '<td class="n"><b>' + esc(r.overall === '' || r.overall == null ? '—' : String(r.overall)) + '</b></td><td><button class="btn sm ghost" data-act="mscEngDel" data-id="' + esc(r.id) + '">ลบ</button></td></tr>').join('') + '</tbody></table></div>' : '<p class="small muted">ยังไม่มีคะแนน</p>';
    return h + '<p class="small muted">Overall ให้กรอกตามใบรายงานผล (แอปไม่คำนวณแทน)</p></section>';
  }
  A.acts.mscEngAdd = () => {
    A.sheet('<form id="meForm" class="form"><h2>บันทึกคะแนน IELTS / TOEFL</h2><div class="grid2"><div><label for="me-t">การสอบ</label><select id="me-t"><option>IELTS</option><option>TOEFL iBT</option></select></div><div><label for="me-k">ประเภท</label><select id="me-k"><option>Mock</option><option>Official</option></select></div></div><label for="me-d">วันที่</label><input type="date" id="me-d" value="' + today() + '">'
      + '<div class="grid2">' + [['l', 'Listening'], ['r', 'Reading'], ['w', 'Writing'], ['s', 'Speaking']].map((x) => '<div><label for="me-' + x[0] + '">' + x[1] + '</label><input type="number" id="me-' + x[0] + '" min="0" max="30" step="0.5" inputmode="decimal"></div>').join('') + '</div>'
      + '<label for="me-o">Overall (ตามใบรายงานผล)</label><input type="number" id="me-o" min="0" max="120" step="0.5" inputmode="decimal"><p class="small muted">IELTS 0–9 (ขั้นละ 0.5) · TOEFL iBT แต่ละส่วน 0–30</p>' + A.field('me-n', 'หมายเหตุ / จุดที่ต้องปรับ', '', 2)
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('meForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const test = v('me-t'); const max = test === 'IELTS' ? 9 : 30;
      const sc = {}; for (const k of ['l', 'r', 'w', 's']) { const x = v('me-' + k); if (x !== '' && (Number(x) < 0 || Number(x) > max)) { A.toast(test + ' แต่ละส่วนต้องอยู่ระหว่าง 0–' + max, 'warn'); return; } sc[k] = x === '' ? '' : Number(x); }
      const o = v('me-o'); if (o !== '' && (Number(o) < 0 || Number(o) > (test === 'IELTS' ? 9 : 120))) { A.toast('Overall เกินช่วงของ ' + test, 'warn'); return; }
      if (!Object.values(sc).some((x) => x !== '') && o === '') { A.toast('ใส่คะแนนอย่างน้อย 1 ช่อง', 'warn'); return; }
      M().eng.push(Object.assign({ id: uid(), test, kind: v('me-k'), date: v('me-d') || today(), overall: o === '' ? '' : Number(o), note: v('me-n'), createdAt: new Date().toISOString() }, sc));
      A.save('msc'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.mscEngDel = async (el) => { if (!(await A.ask('ลบคะแนนนี้?', 'ลบ', true))) return; const m = M(); m.eng = m.eng.filter((x) => x.id !== el.dataset.id); A.save('msc'); A.rerender(); };

  function docs() {
    const m = M();
    return '<section class="card"><h2>เอกสารสมัคร ' + DOCS.filter((_, i) => (m.docs[i] || {}).st === 2).length + '/' + DOCS.length + '</h2><ul class="rdy">' + DOCS.map((t, i) => { const r = m.docs[i] || { st: 0 }; return '<li><div><b>' + esc(t) + '</b>' + (r.note ? '<small>' + esc(r.note) + '</small>' : '') + '</div><button class="btn sm ' + (r.st === 2 ? 'good' : r.st === 1 ? 'accent' : '') + '" data-act="mscDoc" data-i="' + i + '">' + DST[r.st || 0] + '</button></li>'; }).join('') + '</ul><p class="small muted">แตะเพื่อเปลี่ยนสถานะและจดหมายเหตุ เช่น ขอจดหมายแนะนำจากใคร ส่งเมื่อไร</p></section>';
  }
  A.acts.mscDoc = (el) => {
    const i = Number(el.dataset.i); const r = M().docs[i] || { st: 0 };
    A.sheet('<form id="mdForm" class="form"><h2>' + esc(DOCS[i]) + '</h2><fieldset class="opts"><legend>สถานะ</legend>' + DST.map((s, k) => '<label class="chk"><input type="radio" name="md-s" value="' + k + '"' + ((r.st || 0) === k ? ' checked' : '') + '> ' + s + '</label>').join('') + '</fieldset>' + A.field('md-n', 'หมายเหตุ', r.note, 2) + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('mdForm').addEventListener('submit', (e) => { e.preventDefault(); M().docs[i] = { st: Number((document.querySelector('input[name=md-s]:checked') || {}).value || 0), note: document.getElementById('md-n').value.trim(), at: new Date().toISOString() }; A.save('msc'); A.closeSheet(); A.rerender(); });
  };
})();
