/* Career Readiness (#ready) and Projects (#projects).
   Readiness items: PROMPT5 "Career Readiness Tracker 0/23" (Data/BI 8, Process 8, Job Application 7) plus the PROMPT1 T1.11 items
   that are not already covered (Data modeling, Statistics, Manufacturing knowledge). Statuses from PROMPT1: Not Started / Learning /
   Practicing / Completed / Verified; Completed ≠ Verified, Verified needs evidence. PDF gives no weighted score, so the app shows counts only.
   Projects: PROMPT2 T2.14 fields + PROMPT1 PART9 data label + PROMPT3 Portfolio Quality Checklist 0/12. No project is seeded (C-12 open). */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes;
  const { esc, uid, today, thDate, trunc } = A;
  const GROUPS = [
    ['data', 'Data / BI Readiness', ['ใช้ Excel Pivot, XLOOKUP, Power Query ได้', 'เขียน SQL JOIN, GROUP BY, CTE ได้', 'ใช้ Python Pandas ทำ Data Cleaning ได้', 'สร้าง Power BI Dashboard ได้', 'เขียน DAX และสร้าง KPI ได้', 'อธิบาย Insight จาก Dashboard ได้', 'มี Data Portfolio Project บน GitHub', 'อธิบายโปรเจกต์เป็นภาษาอังกฤษพื้นฐานได้']],
    ['process', 'Process Engineer Readiness', ['อธิบาย Cycle Time และ Takt Time ได้', 'ทำ Time Study และ Work Measurement ได้', 'วิเคราะห์ Bottleneck และ Line Balancing ได้', 'อธิบาย Lean / 7 Wastes / Kaizen ได้', 'ใช้ 5 Why และ Fishbone ได้', 'คำนวณ OEE และวิเคราะห์ Downtime ได้', 'เข้าใจ SPC / 7 QC Tools / PFMEA พื้นฐาน', 'มี Process Improvement Case Study']],
    ['apply', 'Job Application Readiness', ['มี Resume Data / BI', 'มี Resume Process Engineer', 'มี GitHub และ Portfolio Website', 'ฝึกแนะนำตัวภาษาอังกฤษแล้ว', 'เตรียมคำถาม Technical Interview ทั้งสองสาย', 'มี Application Tracker', 'เริ่มสมัครงานและติดตามผลอย่างต่อเนื่อง']],
    ['p1', 'เพิ่มเติมจาก PROMPT1 (ไม่ซ้ำกับด้านบน)', ['Data modeling', 'Statistics', 'ความรู้ด้านการผลิต (Manufacturing knowledge)']]
  ];
  const ST = [['not', 'Not Started', ''], ['learning', 'Learning', 'accent'], ['practicing', 'Practicing', 'accent'], ['completed', 'Completed', 'warn'], ['verified', 'Verified', 'good']];
  const key = (g, i) => g + '-' + (i + 1);
  const rec = (k) => D().readiness[k] || { st: 'not' };

  R.ready = () => {
    const all = GROUPS.flatMap(([g, , items]) => items.map((_, i) => key(g, i)));
    const main = GROUPS.slice(0, 3).flatMap(([g, , items]) => items.map((_, i) => key(g, i)));
    const cnt = (list, s) => list.filter((k) => s.includes(rec(k).st)).length;
    let h = '<header class="ph"><p class="eyebrow">Career Readiness</p><h1>ความพร้อมสมัครงาน</h1><p class="small muted">Completed = ทำได้แล้ว · Verified = ทำ/อธิบายได้เองและมีหลักฐาน · PDF ไม่ได้ให้สูตรคะแนนรวม แอปจึงแสดงเป็นจำนวน</p></header>';
    h += '<section class="card"><div class="stats"><div><b>' + cnt(main, ['completed', 'verified']) + '<small>/23</small></b><span>Completed ขึ้นไป (Tracker 23 ข้อ)</span></div><div><b>' + cnt(main, ['verified']) + '<small>/23</small></b><span>Verified</span></div><div><b>' + cnt(all, ['learning', 'practicing']) + '</b><span>กำลังเรียน / ฝึก</span></div><div><b>' + cnt(all, ['not']) + '</b><span>ยังไม่เริ่ม</span></div></div>' + L.pbar(cnt(main, ['completed', 'verified']) / 23) + '</section>';
    GROUPS.forEach(([g, name, items]) => {
      const ks = items.map((_, i) => key(g, i));
      h += '<section class="card"><div class="card-h"><h2>' + esc(name) + '</h2><span class="pill">' + cnt(ks, ['completed', 'verified']) + '/' + ks.length + '</span></div><ul class="rdy">' + items.map((t, i) => {
        const k = key(g, i); const r = rec(k); const s = ST.find((x) => x[0] === r.st) || ST[0];
        return '<li><div><b>' + esc(t) + '</b>' + (r.evidence ? '<small>หลักฐาน: ' + (/^https?:/.test(r.evidence) ? '<a href="' + esc(r.evidence) + '" target="_blank" rel="noopener">' + esc(trunc(r.evidence, 40)) + '</a>' : esc(trunc(r.evidence, 60))) + '</small>' : '') + '</div><button class="btn sm ' + s[2] + '" data-act="rdyEdit" data-k="' + k + '" data-t="' + esc(t) + '">' + s[1] + '</button></li>';
      }).join('') + '</ul></section>';
    });
    const SU = ['นับหน่วยกิตคณิต/สถิติจาก Transcript', 'ทดสอบ SQL (วัดพื้นฐาน)', 'ทดสอบ Python', 'ทดสอบ Excel และ Power BI', 'สร้าง GitHub account / repo', 'Resume สาย Data', 'Resume สาย Engineering', 'ตรวจคุณสมบัติ กฟผ.', 'ตาราง Master Program Comparison', 'วัดระดับภาษาอังกฤษ (Baseline)'];
    const su = D().readiness.setup || {};
    h += '<section class="card"><div class="card-h"><h2>เตรียมก่อนเริ่ม (Pre-week-1)</h2><span class="pill">' + SU.filter((_, i) => su[i]).length + '/10</span></div><ul class="ck">' + SU.map((t, i) => '<li><label class="chk"><input type="checkbox" data-act="rdySetup" data-i="' + i + '"' + (su[i] ? ' checked' : '') + '> ' + esc(t) + '</label></li>').join('') + '</ul><p class="small muted">จาก PROMPT1 §10 · ตาราง Master Program อยู่ที่ <a href="#msc-uni">MSc Prep</a></p></section>';
    h += '<section class="card"><h2>ที่เกี่ยวข้อง</h2><div class="row wrap"><button class="btn" data-go="jobs">Job Tracker</button><button class="btn" data-go="resume">Resume & ATS</button><button class="btn" data-go="projects">Projects</button><button class="btn" data-go="interview">ฝึกสัมภาษณ์</button><button class="btn" data-go="comm">ฝึกสื่อสาร</button><button class="btn" data-go="certs">ใบรับรอง</button><button class="btn" data-go="offers">เทียบข้อเสนองาน</button></div></section>';
    return h;
  };
  A.navOf.ready = 'interview';
  A.acts.rdySetup = (el) => { const r = D().readiness; r.setup = Object.assign({}, r.setup || {}, { [el.dataset.i]: el.checked ? new Date().toISOString() : '' }); A.save('readiness'); A.rerender(); }; A.navOf.projects = 'interview';
  A.acts.rdyEdit = (el) => {
    const k = el.dataset.k; const r = rec(k);
    A.sheet('<form id="rdForm" class="form"><h2>' + esc(el.dataset.t) + '</h2><fieldset class="opts"><legend>สถานะ</legend>' + ST.map((s) => '<label class="chk"><input type="radio" name="rd-s" value="' + s[0] + '"' + (s[0] === r.st ? ' checked' : '') + '> ' + s[1] + '</label>').join('') + '</fieldset>' + A.field('rd-e', 'หลักฐาน (ลิงก์ GitHub, ไฟล์, ผลงาน) ต้องมีถ้าเลือก Verified', r.evidence) + A.field('rd-n', 'หมายเหตุ', r.note, 2)
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('rdForm').addEventListener('submit', (e) => {
      e.preventDefault(); const st = (document.querySelector('input[name=rd-s]:checked') || {}).value || 'not'; const ev = document.getElementById('rd-e').value.trim();
      if (st === 'verified' && !ev) { A.toast('Verified ต้องมีหลักฐาน', 'warn'); return; }
      const old = rec(k); D().readiness[k] = { st, evidence: ev, note: document.getElementById('rd-n').value.trim(), at: new Date().toISOString(), hist: (old.hist || []).concat(old.st !== st ? [{ at: new Date().toISOString(), from: old.st, to: st }] : []).slice(-20) };
      A.save('readiness'); A.closeSheet(); A.rerender();
    });
  };

  /* ================= Projects ================= */
  const PSTAT = ['Idea', 'Planning', 'In Progress', 'Review', 'Completed'];
  const LABELS = ['Public data', 'Synthetic data', 'Personal data'];
  const QC = ['มี Business problem ชัดเจน', 'มี Dataset และ Data dictionary', 'อธิบายขั้นตอน Data cleaning', 'SQL รันได้จริง', 'มี Data model diagram', 'DAX มีคำอธิบาย', 'Dashboard อย่างน้อย 2–3 หน้า', 'มี Screenshots', 'Business insights อย่างน้อย 5 ข้อ', 'มี Recommendations', 'README ภาษาอังกฤษ', 'ตรวจความถูกต้องของ KPI แล้ว'];
  const FIELDS = [['problem', 'ปัญหา (Problem)', 2], ['objective', 'วัตถุประสงค์', 2], ['tools', 'เครื่องมือ', 0], ['dataset', 'Dataset', 0], ['method', 'Methodology', 2], ['steps', 'ขั้นตอน', 3], ['result', 'ผลลัพธ์', 2], ['deliv', 'Deliverables', 2], ['github', 'GitHub URL', 0]];
  R.projects = () => {
    const list = D().projects.filter((x) => !x.deleted);
    let h = '<header class="ph"><p class="eyebrow">Projects</p><h1>Projects & Portfolio</h1><p class="small muted">ยังไม่ได้เลือกชุดโปรเจกต์ที่จะทำจริง (มีหลายชุดใน PDF) จึงไม่ได้ใส่ตัวอย่างให้ เพิ่มเองได้ · เครื่องมือ Line Balancing / OEE เดิมอยู่ที่ <a href="#portfolio">Portfolio</a></p></header>';
    h += '<div class="row end"><button class="btn primary" data-act="prjAdd">+ เพิ่มโปรเจกต์</button></div>';
    h += list.length ? '<div class="list">' + list.map((p) => { const q = (p.qc || []).filter(Boolean).length; const sub = p.subjectId && A.S ? A.S.get(p.subjectId) : null; return '<button class="li" data-act="prjEdit" data-id="' + esc(p.id) + '"><span class="row between"><b>' + esc(p.name) + '</b><span class="pill">' + esc(p.status || 'Idea') + '</span></span><small>' + esc([p.label, sub ? sub.name : '', p.week ? 'WK' + String(p.week).padStart(2, '0') : '', 'Quality ' + q + '/12'].filter(Boolean).join(' · ')) + '</small>' + L.pbar(q / 12, 'thin') + '</button>'; }).join('') + '</div>' : '<section class="card"><p class="small muted">ยังไม่มีโปรเจกต์</p></section>';
    return h;
  };
  A.acts.prjAdd = () => prjForm({ status: 'Idea', label: 'Public data', qc: [] });
  A.acts.prjEdit = (el) => prjForm(D().projects.find((x) => x.id === el.dataset.id));
  function prjForm(p) {
    const isNew = !p.id;
    A.sheet('<form id="prForm" class="form"><h2>' + (isNew ? 'เพิ่มโปรเจกต์' : 'แก้ไขโปรเจกต์') + '</h2>' + A.field('pr-name', 'ชื่อโปรเจกต์', p.name)
      + '<div class="grid2"><div><label for="pr-st">สถานะ</label><select id="pr-st">' + PSTAT.map((s) => '<option' + (s === p.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div><div><label for="pr-lb">ประเภทข้อมูล</label><select id="pr-lb">' + LABELS.map((s) => '<option' + (s === p.label ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div></div>'
      + FIELDS.map((f) => A.field('pr-' + f[0], f[1], p[f[0]], f[2] || 0)).join('')
      + '<div class="grid2"><div><label for="pr-sub">วิชาที่เกี่ยวข้อง</label><select id="pr-sub">' + (A.S ? A.S.opts(p.subjectId || '') : '<option value=""></option>') + '</select></div><div><label for="pr-wk">สัปดาห์ (1–56)</label><input type="number" id="pr-wk" min="1" max="56" value="' + esc(p.week || '') + '"></div></div>'
      + '<fieldset class="opts"><legend>Portfolio Quality Checklist (' + (p.qc || []).filter(Boolean).length + '/12)</legend>' + QC.map((q, i) => '<label class="chk"><input type="checkbox" class="pr-qc" value="' + i + '"' + ((p.qc || [])[i] ? ' checked' : '') + '> ' + esc(q) + '</label>').join('') + '</fieldset>'
      + (p.label === 'Personal data' ? '' : '<p class="small muted">ห้ามใช้ข้อมูลลับของบริษัทที่ฝึกงาน ถ้าใช้ข้อมูลจริงให้ทำให้ไม่ระบุตัวตนก่อน</p>')
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="prjDel" data-id="' + esc(p.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('prForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('pr-name')) { A.toast('ใส่ชื่อโปรเจกต์', 'warn'); return; }
      const now = new Date().toISOString(); const rec = isNew ? { id: uid(), createdAt: now } : D().projects.find((x) => x.id === p.id);
      const qc = QC.map(() => false); document.querySelectorAll('.pr-qc:checked').forEach((c) => { qc[Number(c.value)] = true; });
      Object.assign(rec, { name: v('pr-name'), status: v('pr-st'), label: v('pr-lb'), subjectId: v('pr-sub'), week: v('pr-wk') ? Number(v('pr-wk')) : '', qc, updatedAt: now });
      FIELDS.forEach((f) => { rec[f[0]] = v('pr-' + f[0]); });
      if (isNew) D().projects.push(rec); A.save('projects'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.prjDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบโปรเจกต์นี้?', 'ลบ', true))) return; const x = D().projects.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('projects'); } A.rerender(); };
})();
