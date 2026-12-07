/* Views: Backup center, Preferences, Help, More menu. Boot sequence, save status, service worker updates. */
(function () {
  const A = window.A; const D = A.D; const Store = window.Store; const C = window.IEC;
  const { esc, today, thDate, trunc } = A;
  const R = A.routes;
  const LABEL = { notes: 'บันทึกความรู้', intern: 'บันทึกฝึกงาน', reviews: 'ประวัติทบทวน', attempts: 'ผลแบบทดสอบ', lessons: 'ความคืบหน้าบทเรียน', plans: 'แผนอ่านรายวัน', kpi: 'การประเมิน KPI', interviews: 'ผลฝึกสัมภาษณ์', challenges: 'Daily Challenge', stories: 'คลัง STAR', jobs: 'งานที่สมัคร', ideas: 'Kaizen / โปรเจกต์', meta: 'การตั้งค่า', time: 'บันทึกเวลา (Time Tracker)', timer: 'ตัวจับเวลาที่กำลังทำงาน', goals: 'เป้าหมาย (Goals)', goalLogs: 'ค่าที่วัดผลของเป้าหมาย', tasks: 'งาน (Tasks)', habits: 'นิสัย (Habits)', habitLog: 'บันทึกนิสัยรายวัน', vision: 'Vision Board', planner: 'Planner', reflections: 'Reflection', journals: 'Journal', weekGoals: 'เป้าหมายรายสัปดาห์ (4,000 Weeks)', yearReviews: 'Year in Review', life: 'ตั้งค่า Life OS / 4,000 Weeks', resume: 'Resume & ATS', tracker: 'แผน 56 สัปดาห์ / 14 Phase', subjects: 'วิชา', cweeks: 'สัปดาห์หลักสูตร', deliverables: 'Deliverables', prioLog: 'ประวัติการจัดลำดับงาน' , errlog: 'Error log ข้อสอบ', readiness: 'Career Readiness', egat: 'EGAT Application Tracker', egatLog: 'EGAT Interview Log', projects: 'Projects', msc: 'MSc Prep Center', comm: 'บันทึกฝึกสื่อสาร', offers: 'ข้อเสนองาน', certs: 'ใบรับรอง' };
  const count = (v) => (Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0);

  /* ================= MORE ================= */
  R.more = () => {
    const G = [
      ['แผน 56 สัปดาห์ (7 ธ.ค. 2569 – 2 ม.ค. 2571)', [['home', 'วันนี้', 'Next Best Action, ลำดับงาน, เป้าวันนี้'], ['wk', 'สัปดาห์นี้', 'เป้า / จริง / คงเหลือ, Checklist, Weekly Review'], ['phase', '14 Phase', 'เป้า Phase, Deliverables, Phase Review'], ['subjects', 'วิชาของฉัน', 'ทะเบียนวิชาและชั่วโมงรายวิชา'], ['stats', 'วิเคราะห์การเรียน', 'KPI, กราฟ, ตัวกรองช่วงเวลา / กลุ่มวิชา'], ['exams-toeic', 'ศูนย์สอบ', 'TOEIC, ก.พ., กฟผ., Error log'], ['ready', 'ความพร้อมสมัครงาน', 'Career Readiness 23 ข้อ + หลักฐาน'], ['projects', 'Projects', 'Portfolio Quality Checklist 12 ข้อ'], ['health', 'สุขภาพ', 'ออกกำลังกาย น้ำหนัก การนอน'], ['msc-plan', 'เตรียมเรียนต่อ ป.โท', 'MSc Prep: มหาวิทยาลัย, Math & Stats, IELTS/TOEFL, เอกสาร'], ['comm', 'ฝึกสื่อสาร', 'อัดเสียง, MREEC, ประเมิน 12 ทักษะ'], ['certs', 'ใบรับรอง', 'Certificate tracker'], ['offers', 'เปรียบเทียบข้อเสนองาน', 'คะแนนถ่วงน้ำหนัก F-33']]],
      ['Life OS 2027–2028', [['vision', 'Vision Board', 'หน้าแรก ภาพชีวิตที่อยากเป็น'], ['planner', 'Planner', 'Yearly / Quarterly / Monthly / Weekly / Daily'], ['goals', 'เป้าหมาย 2027–2028', 'SMART Goals, Milestone, Countdown'], ['habits', 'นิสัย', 'Habit tracker, Streak, Heatmap'], ['workout', 'แผนออกกำลังกาย', 'ก้น ขา หลัง หน้าท้อง จันทร์–ศุกร์'], ['reflect', 'Motivation & Reflection', 'Why, Future Self, Journal'], ['dash', 'Life Dashboard', 'ความคืบหน้าทุกเป้าหมาย']]],
      ['เวลา (4,000 Weeks)', [['time', 'จับเวลา', 'Timer, Quick Start, บันทึกเอง'], ['cal', 'Time Blocks', 'Day / Week / Month'], ['analytics-year', 'Where did my hours go?', 'วิเคราะห์ทั้งปี รายเดือน Heatmap'], ['analytics-review', 'Year in Review', 'สรุปปี 6 คำถาม'], ['lifeweeks', 'My Life in Weeks', '4,000 สัปดาห์ และตั้งค่า']]],
      ['เรียนรู้', [['today', 'วันนี้เรียนอะไร', 'แผนอ่าน 15 นาที'], ['learn', 'บทเรียนทั้งหมด', 'IE, PLC, Automotive, Compressor, ภาษา'], ['review', 'ทบทวน & Quiz', 'Spaced repetition'], ['log', 'บันทึกความรู้', 'Knowledge log'], ['intern', 'บันทึกฝึกงาน', 'Internship Daily Log'], ['plclab', 'PLC Lab', 'จำลอง Ladder'], ['tomorrow', 'พรุ่งนี้จะเรียนรู้อะไร?', 'แผนอ่านบนรถตู้'], ['week', 'สรุปการเรียนรู้ประจำสัปดาห์', 'Weekly Learning Report']]],
      ['อาชีพ', [['interview', 'ฝึกสัมภาษณ์', 'Mock, STAR, Persona'], ['resume', 'Resume & ATS', 'XYZ bullets, ATS check, Prompt 12 แบบ'], ['jobs', 'Job Tracker', 'งานที่สมัคร Company Fit'], ['portfolio', 'Portfolio 4 โปรเจกต์', 'Line Balancing, Factory Loss, DOE, PFMEA'], ['ideas', 'Kaizen / Idea Bank', 'ไอเดียจากหน้างาน'], ['kpi', 'Personal KPI & Skill Radar', '12 ทักษะ']]],
      ['ระบบ', [['data', 'ข้อมูลและสำรอง', 'Export / Import / ถังขยะ'], ['prefs', 'ตั้งค่า', 'ชื่อ เป้าหมายงาน ธีม'], ['help', 'คู่มือการใช้งาน', 'ติดตั้งบนมือถือ ข้อจำกัด']]]
    ];
    let h = '<header class="ph"><h1>เมนูทั้งหมด</h1></header>';
    h += G.map((g) => '<h2 class="sec">' + esc(g[0]) + '</h2><div class="list">' + g[1].map((x) => '<button class="li" data-go="' + x[0] + '"><b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></button>').join('') + '</div>').join('');
    if (!window.IN_ARTIFACT) h += '<h2 class="sec">ลิงก์อื่น</h2><div class="list"><a class="li" href="legacy/"><b>4,000 Weeks เวอร์ชันเดิม</b><small>หน้าเดิมยังเปิดได้ ข้อมูลเดิมยังอยู่ครบ</small></a></div>';
    return h;
  };

  /* ================= DATA / BACKUP CENTER ================= */
  R.data = () => {
    const d = D(); const st = Store.status;
    const modeTxt = { indexeddb: 'IndexedDB ในเบราว์เซอร์นี้', localstorage: 'localStorage ในเบราว์เซอร์นี้ (สำรอง)', memory: 'ไม่มีที่เก็บถาวร ข้อมูลจะหายเมื่อปิดหน้า' }[st.mode];
    const trash = d.notes.filter((n) => n.deleted).concat(d.intern.filter((n) => n.deleted).map((x) => Object.assign({ _intern: true, title: 'บันทึกฝึกงาน ' + x.date }, x)));
    let h = '<header class="ph"><p class="eyebrow">Backup Center</p><h1>ข้อมูลและสำรอง</h1></header>';
    h += '<section class="card"><h2>สถานะการบันทึก</h2><p>ที่เก็บ: <b>' + esc(modeTxt) + '</b></p><p>บันทึกล่าสุด: <b>' + (st.last ? esc(st.last.toLocaleString('th-TH')) : 'ยังไม่มี') + '</b></p>' + (st.error ? '<p class="warnbox">' + esc(st.error) + '</p>' : '') + '<p class="warnbox small">ข้อมูลเก็บในอุปกรณ์และเบราว์เซอร์นี้เท่านั้น ไม่ Sync อัตโนมัติระหว่าง iPhone / iPad / คอมพิวเตอร์ ใช้ Export แล้ว Import ที่อีกเครื่องเพื่อย้ายข้อมูล และควร Export สำรองทุกสัปดาห์' + (d.meta.lastExport ? ' (Export ล่าสุด ' + esc(thDate(d.meta.lastExport.slice(0, 10))) + ')' : ' (ยังไม่เคย Export)') + '</p><div id="est" class="small muted"></div><button class="btn sm ghost" data-act="persist">ขอให้เบราว์เซอร์เก็บข้อมูลถาวร</button></section>';
    h += '<section class="card"><h2>Export</h2><div class="tbl"><table><tbody>' + Store.COLLECTIONS.map((k) => '<tr><td><label class="chk"><input type="checkbox" class="exk" value="' + k + '" checked> ' + esc(LABEL[k]) + '</label></td><td class="n">' + count(d[k]) + '</td></tr>').join('') + '</tbody></table></div><div class="row wrap"><button class="btn primary" data-act="exportJson">ดาวน์โหลด JSON</button><button class="btn ghost" data-act="copyJson">คัดลอก JSON</button></div><h3>CSV สำหรับ Excel</h3><div class="row wrap"><button class="btn sm" data-act="csv" data-k="notes">บันทึกความรู้</button><button class="btn sm" data-act="csv" data-k="intern">บันทึกฝึกงาน</button><button class="btn sm" data-act="csv" data-k="interviews">ฝึกสัมภาษณ์</button><button class="btn sm" data-act="csv" data-k="attempts">ผลแบบทดสอบ</button><button class="btn sm" data-act="csv" data-k="ideas">Kaizen</button><button class="btn sm" data-act="csvTime">บันทึกเวลา</button><button class="btn sm" data-act="csv" data-k="tasks">Tasks</button><button class="btn sm" data-act="csv" data-k="goalLogs">ค่าวัดผลเป้าหมาย</button><button class="btn sm" data-act="csv" data-k="jobs">งานที่สมัคร</button></div><p class="small muted">ไฟล์ตั้งชื่อพร้อมวันที่ และเก็บ Schema Version ไว้สำหรับย้ายไปแอปเวอร์ชันใหม่ ถ้าเปิดใน Claude แล้วปุ่มดาวน์โหลดไม่ทำงาน ให้ใช้ "คัดลอก JSON" แล้ววางเก็บในโน้ต/ไฟล์</p></section>';
    h += '<section class="card"><h2>Import</h2><label for="impFile">เลือกไฟล์ JSON</label><input type="file" id="impFile" accept="application/json,.json"><label for="impText">หรือวาง JSON ที่นี่</label><textarea id="impText" rows="4" class="mono" placeholder="{ &quot;app&quot;: &quot;IE Career Lab&quot;, ... }"></textarea><p class="small muted">รองรับไฟล์สำรองของแอปนี้ และไฟล์ Export จากแอป 4,000 Weeks เดิม (ระบบจะรวมเข้า Time Tracker โดยไม่ลบข้อมูลที่มีอยู่)</p><div class="row"><button class="btn" data-act="impPreview">ตรวจไฟล์และดูตัวอย่าง</button></div><div id="impOut"></div></section>';
    h += '<section class="card"><h2>ถังขยะ (' + trash.length + ')</h2>' + (trash.length ? '<ul class="rv">' + trash.map((n) => '<li class="row between"><span>' + esc(trunc(n.title, 50)) + ' <small class="muted">ลบเมื่อ ' + esc(thDate(n.deleted.slice(0, 10))) + '</small></span><span class="row"><button class="btn sm" data-act="restore" data-id="' + n.id + '" data-c="' + (n._intern ? 'intern' : 'notes') + '">กู้คืน</button><button class="btn sm ghost danger-t" data-act="purge" data-id="' + n.id + '" data-c="' + (n._intern ? 'intern' : 'notes') + '">ลบถาวร</button></span></li>').join('') + '</ul>' : '<p class="muted small">ว่าง</p>') + '</section>';
    h += '<section class="card"><h2>Backup อัตโนมัติ</h2><p class="small">แอปสำรองข้อมูลทั้งหมดไว้ในเครื่องนี้อัตโนมัติก่อนอัปเดตโครงสร้างข้อมูล (เก็บ 2 ชุดล่าสุด) ใช้กู้คืนได้ถ้าข้อมูลหลังอัปเดตผิดปกติ ไฟล์ JSON ที่ดาวน์โหลดเองยังเป็นวิธีที่ปลอดภัยที่สุด</p><div id="autoBk" class="small muted">กำลังโหลด…</div></section>';
    h += '<section class="card"><h2>ล้างข้อมูลทั้งหมด</h2><p class="small">ควร Export ก่อน การล้างกู้คืนไม่ได้</p><button class="btn ghost danger-t" data-act="wipe">ล้างข้อมูลในเครื่องนี้</button></section>';
    return h;
  };
  A.after.data = async () => {
    const bk = document.getElementById('autoBk');
    if (bk) { try { const list = await Store.backupList(); bk.innerHTML = list.length ? '<ul class="rv">' + list.map((b) => '<li class="row between"><span>' + esc(new Date(b.at).toLocaleString('th-TH')) + ' <small class="muted">' + esc(b.reason) + (b.schema ? ' · schema ' + b.schema : '') + '</small></span><span class="row"><button class="btn sm" data-act="bkDownload" data-k="' + esc(b.key) + '">ดาวน์โหลด</button><button class="btn sm ghost danger-t" data-act="bkRestore" data-k="' + esc(b.key) + '">กู้คืน</button></span></li>').join('') + '</ul>' : 'ยังไม่มี Backup อัตโนมัติ (จะสร้างเมื่อมีการอัปเดตโครงสร้างข้อมูล)'; } catch (e) { bk.textContent = 'อ่าน Backup อัตโนมัติไม่ได้: ' + e.message; } }
    const e = await Store.estimate(); const el = document.getElementById('est');
    if (e && el) el.textContent = 'ใช้พื้นที่ประมาณ ' + (e.usage / 1024 / 1024).toFixed(2) + ' MB จาก ' + (e.quota / 1024 / 1024).toFixed(0) + ' MB ที่เบราว์เซอร์ให้';
    const f = document.getElementById('impFile');
    if (f) f.addEventListener('change', () => { const file = f.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { document.getElementById('impText').value = r.result; A.acts.impPreview(); }; r.readAsText(file); });
  };
  A.acts.bkDownload = async (el) => {
    const b = await Store.backupGet(el.dataset.k); if (!b) { A.toast('ไม่พบ Backup นี้', 'warn'); return; }
    const obj = { app: 'IE Career Lab', schema: (b.data.meta && b.data.meta.schema) || 3, exportedAt: b.at, collections: Object.keys(b.data), data: b.data };
    A.download('ie-career-lab-auto-backup-' + b.at.slice(0, 10) + '.json', JSON.stringify(obj, null, 1));
  };
  A.acts.bkRestore = async (el) => {
    const b = await Store.backupGet(el.dataset.k); if (!b) { A.toast('ไม่พบ Backup นี้', 'warn'); return; }
    if (!(await A.ask('กู้คืนข้อมูลจาก Backup วันที่ ' + esc(new Date(b.at).toLocaleString('th-TH')) + '?<br>ข้อมูลที่บันทึกหลังจากนั้นจะหายไป (แอปจะสำรองข้อมูลปัจจุบันไว้ก่อน 1 ชุด)', 'ไปต่อ', true))) return;
    if (!(await A.ask('ยืนยันอีกครั้ง: แทนที่ข้อมูลปัจจุบันด้วย Backup นี้', 'กู้คืน', true))) return;
    try { await Store.backupNow('before-restore'); } catch (e) { if (!(await A.ask('สำรองข้อมูลปัจจุบันไม่สำเร็จ (' + esc(e.message) + ') ยังต้องการกู้คืนต่อหรือไม่?', 'กู้คืนต่อ', true))) return; }
    const ok = await Store.replaceAll(b.data);
    A.toast(ok ? 'กู้คืนแล้ว' : 'กู้คืนแล้วแต่บันทึกไม่สำเร็จ', ok ? '' : 'warn'); setTimeout(() => location.reload(), 600);
  };
  A.acts.persist = async () => { const ok = await Store.persist(); A.toast(ok ? 'เบราว์เซอร์ยืนยันว่าจะเก็บข้อมูลถาวร' : 'เบราว์เซอร์ไม่ยืนยัน ควร Export สำรองเป็นประจำ', ok ? '' : 'warn'); };
  const selected = () => [...document.querySelectorAll('.exk:checked')].map((x) => x.value);
  const fname = (ext, part) => 'ie-career-lab' + (part ? '-' + part : '') + '-' + today() + '.' + ext;
  A.acts.exportJson = async () => {
    await Store.flush(); const keys = selected(); const obj = Store.exportObject(keys);
    const ok = A.download(fname('json', keys.length === Store.COLLECTIONS.length ? 'backup' : 'partial'), JSON.stringify(obj, null, 1));
    D().meta.lastExport = new Date().toISOString(); A.save('meta');
    A.toast(ok ? 'เริ่มดาวน์โหลดแล้ว ถ้าไม่เห็นไฟล์ ให้ใช้ "คัดลอก JSON"' : 'ดาวน์โหลดไม่ได้ ใช้ "คัดลอก JSON" แทน', ok ? '' : 'warn');
  };
  A.acts.copyJson = async () => { await Store.flush(); const ok = await A.copy(JSON.stringify(Store.exportObject(selected()))); if (ok) { D().meta.lastExport = new Date().toISOString(); A.save('meta'); } };
  const csvCell = (v) => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  A.acts.csv = (el) => {
    const k = el.dataset.k; const rows = (D()[k] || []).filter((x) => !x.deleted);
    if (!rows.length) { A.toast('ยังไม่มีข้อมูล', 'warn'); return; }
    const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))].filter((c) => !['images', 'versions', 'srs'].includes(c));
    const csv = '﻿' + cols.join(',') + '\n' + rows.map((r) => cols.map((c) => csvCell(r[c])).join(',')).join('\n');
    if (!A.download(fname('csv', k), csv, 'text/csv;charset=utf-8')) A.copy(csv);
  };
  A.acts.impPreview = () => {
    const out = document.getElementById('impOut'); const txt = document.getElementById('impText').value.trim();
    let obj;
    try { obj = JSON.parse(txt); } catch (e) { out.innerHTML = '<p class="warnbox">ไฟล์ไม่ใช่ JSON ที่ถูกต้อง: ' + esc(e.message) + '</p>'; return; }
    if (obj && A.isLegacy4kw && A.isLegacy4kw(obj)) { A.legacyPreview(obj, out); return; }
    if (!obj || obj.app !== 'IE Career Lab' || !obj.data || typeof obj.data !== 'object') { out.innerHTML = '<p class="warnbox">ไม่ใช่ไฟล์สำรองของ IE Career Lab (ต้องมี app และ data)</p>'; return; }
    if (obj.schema > Store.SCHEMA) { out.innerHTML = '<p class="warnbox">ไฟล์มาจากแอปเวอร์ชันใหม่กว่า (schema ' + obj.schema + ') กรุณาอัปเดตแอปก่อน</p>'; return; }
    const bad = Object.keys(obj.data).filter((k) => !Store.COLLECTIONS.includes(k));
    const d = D(); let rows = '';
    Object.keys(obj.data).filter((k) => Store.COLLECTIONS.includes(k)).forEach((k) => {
      const inc = obj.data[k]; let dup = 0;
      if (Array.isArray(inc)) { const ids = new Set(d[k].map((x) => x.id)); dup = inc.filter((x) => x && ids.has(x.id)).length; }
      else if (inc && typeof inc === 'object') dup = Object.keys(inc).filter((x) => x in d[k]).length;
      rows += '<tr><td>' + esc(LABEL[k]) + '</td><td class="n">' + count(inc) + '</td><td class="n">' + dup + '</td><td class="n">' + count(d[k]) + '</td></tr>';
    });
    A.state.imp = obj;
    out.innerHTML = '<p class="small">ไฟล์ Export เมื่อ ' + esc((obj.exportedAt || '').replace('T', ' ').slice(0, 16)) + ' · schema ' + esc(obj.schema) + '</p>' + (bad.length ? '<p class="small warnbox">ข้ามส่วนที่ไม่รู้จัก: ' + esc(bad.join(', ')) + '</p>' : '') + '<div class="tbl"><table><thead><tr><th>ข้อมูล</th><th>ในไฟล์</th><th>ซ้ำ (id เดียวกัน)</th><th>ในเครื่องตอนนี้</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="small muted">Merge: รวมข้อมูล รายการที่ซ้ำจะเก็บฉบับที่แก้ไขล่าสุด · Replace All: แทนที่ข้อมูลในเครื่องทั้งหมดด้วยไฟล์นี้</p><div class="row wrap"><button class="btn primary" data-act="impMerge">Merge</button><button class="btn ghost danger-t" data-act="impReplace">Replace All</button></div>';
  };
  const newer = (a, b) => ((a.updatedAt || a.ts || a.createdAt || '') >= (b.updatedAt || b.ts || b.createdAt || '') ? a : b);
  A.acts.impMerge = async () => {
    const obj = A.state.imp; if (!obj) return;
    if (!(await A.ask('รวมข้อมูลจากไฟล์เข้ากับข้อมูลในเครื่องนี้?', 'Merge'))) return;
    const d = D(); const backup = JSON.stringify(Store.exportObject());
    try {
      Object.keys(obj.data).filter((k) => Store.COLLECTIONS.includes(k)).forEach((k) => {
        const inc = obj.data[k];
        if (Array.isArray(d[k]) && Array.isArray(inc)) {
          const map = new Map(d[k].map((x) => [x.id, x]));
          inc.forEach((x) => { if (!x || !x.id) return; map.set(x.id, map.has(x.id) ? newer(map.get(x.id), x) : x); });
          d[k] = [...map.values()];
        } else if (inc && typeof inc === 'object' && !Array.isArray(inc)) {
          if (k === 'meta') { Object.keys(inc).forEach((m) => { if (d.meta[m] == null) d.meta[m] = inc[m]; }); }
          else Object.keys(inc).forEach((x) => { d[k][x] = d[k][x] ? newer(d[k][x], inc[x]) : inc[x]; });
        }
      });
      Store.COLLECTIONS.forEach((k) => A.save(k));
      const ok = await Store.flush();
      try { localStorage.setItem('iecl:preImportBackup', backup); } catch (e) { /* optional */ }
      A.toast(ok ? 'Merge สำเร็จและบันทึกแล้ว' : 'Merge แล้วแต่บันทึกไม่สำเร็จ', ok ? '' : 'warn'); A.state.imp = null; A.go('today');
    } catch (e) { await Store.replaceAll(JSON.parse(backup).data); A.toast('Import ล้มเหลว คืนข้อมูลเดิมแล้ว: ' + e.message, 'warn'); }
  };
  A.acts.impReplace = async () => {
    const obj = A.state.imp; if (!obj) return;
    if (!(await A.ask('<b>แทนที่ข้อมูลทั้งหมด</b> ในเครื่องนี้ด้วยไฟล์? ข้อมูลปัจจุบันที่ไม่อยู่ในไฟล์จะหายไป แนะนำให้ Export สำรองก่อน', 'แทนที่ทั้งหมด', true))) return;
    const ok = await Store.replaceAll(obj.data);
    A.toast(ok ? 'แทนที่ข้อมูลแล้ว' : 'บันทึกไม่สำเร็จ', ok ? '' : 'warn'); A.state.imp = null; A.go('today');
  };
  A.acts.restore = (el) => { const x = D()[el.dataset.c].find((n) => n.id === el.dataset.id); delete x.deleted; A.save(el.dataset.c); A.toast('กู้คืนแล้ว'); A.rerender(); };
  A.acts.purge = async (el) => { if (!(await A.ask('ลบถาวร? กู้คืนไม่ได้', 'ลบถาวร', true))) return; const c = el.dataset.c; D()[c] = D()[c].filter((n) => n.id !== el.dataset.id); A.save(c); A.rerender(); };
  A.acts.wipe = async () => {
    if (!(await A.ask('ล้างข้อมูลทั้งหมดในเครื่องนี้? ควร Export ก่อน', 'ไปต่อ', true))) return;
    if (!(await A.ask('ยืนยันอีกครั้ง: ข้อมูลทั้งหมดจะหายถาวร', 'ล้างข้อมูล', true))) return;
    await Store.replaceAll({}); A.toast('ล้างข้อมูลแล้ว'); A.go('today');
  };

  /* ================= PREFERENCES ================= */
  R.prefs = () => {
    const m = D().meta; const theme = A.getTheme();
    return '<header class="ph"><h1>ตั้งค่า</h1></header><form id="prefForm" class="card form"><label for="pf-name">ชื่อเล่น (แสดงบนหน้าวันนี้)</label><input id="pf-name" value="' + esc(m.name || '') + '"><label for="pf-focus">เป้าหมายงาน (ใช้จัดลำดับบทเรียน)</label><select id="pf-focus">' + Object.keys(A.FOCUS_LABEL).map((k) => '<option value="' + k + '"' + ((m.focus || 'production') === k ? ' selected' : '') + '>' + esc(A.FOCUS_LABEL[k]) + '</option>').join('') + '</select><label for="pf-start">วันเริ่มใช้ (นับ Day 01)</label><input type="date" id="pf-start" value="' + esc(m.startDate) + '"><label for="pf-theme">ธีม</label><select id="pf-theme"><option value="">ตามระบบ</option><option value="light"' + (theme === 'light' ? ' selected' : '') + '>สว่าง</option><option value="dark"' + (theme === 'dark' ? ' selected' : '') + '>มืด</option></select><div class="row end"><button class="btn primary">บันทึก</button></div></form><p class="small muted">เวอร์ชันแอป ' + esc(window.APP_VERSION) + ' · schema ' + Store.SCHEMA + '</p>';
  };
  A.after.prefs = () => document.getElementById('prefForm').addEventListener('submit', (e) => {
    e.preventDefault(); const m = D().meta; const v = (id) => document.getElementById(id).value;
    const oldFocus = m.focus; m.name = v('pf-name').trim(); m.focus = v('pf-focus'); m.startDate = v('pf-start') || m.startDate;
    if (oldFocus !== m.focus) delete D().plans[A.addDays(today(), 1)];
    A.setTheme(v('pf-theme')); A.save('meta', 'plans'); A.toast('บันทึกแล้ว');
  });
  A.getTheme = () => { try { return localStorage.getItem('iecl:theme') || ''; } catch (e) { return ''; } };
  A.setTheme = (t) => { try { if (t) localStorage.setItem('iecl:theme', t); else localStorage.removeItem('iecl:theme'); } catch (e) { /* ignore */ } if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme'); };

  /* ================= HELP ================= */
  R.help = () => '<header class="ph"><p class="eyebrow">User Guide</p><h1>คู่มือการใช้งาน</h1></header>'
    + '<section class="card"><h2>วันละ 4 อย่าง</h2><ol><li><b>Record</b> กด + เพิ่มความรู้ ทุกครั้งที่ได้เรียนรู้อะไรใหม่ในโรงงาน</li><li><b>Plan</b> คืนก่อนนอนเปิด "พรุ่งนี้จะเรียนรู้อะไร?" แล้วกดล็อกแผน</li><li><b>Repeat</b> บนรถตู้เปิดแผน 15 นาที ทบทวนเรื่องที่ถึงกำหนด แล้วให้คะแนนความเข้าใจตามจริง</li><li><b>Test</b> ตอบคำถามเองก่อนดูเฉลยเสมอ</li></ol><p>และฝึกสัมภาษณ์ตาม Daily Challenge วันละ 1 ภารกิจ</p></section>'
    + '<section class="card"><h2>แอปนี้มีอะไรบ้าง</h2><ul class="dots"><li><b>หน้าแรก</b> Vision Board, งานและนิสัยวันนี้, Countdown เป้าหมาย</li><li><b>แผนวันนี้</b> Planner รายปีถึงรายวัน เป้าหมาย นิสัย แผนออกกำลังกาย Reflection</li><li><b>เวลา</b> จับเวลา (ปิดหน้าแล้วยังเดินต่อ), Time Blocks, Where did my hours go?, 4,000 Weeks เวลาที่ไม่ได้บันทึกจะไม่ถูกนำไปจัดหมวดเอง</li><li><b>เรียนรู้</b> บทเรียน IE, PLC, Automotive, Compressor, ภาษาญี่ปุ่นและอังกฤษ พร้อม Quiz และทบทวนแบบเว้นระยะ</li><li><b>อาชีพ</b> ฝึกสัมภาษณ์, Resume & ATS, Job Tracker, Portfolio 4 โปรเจกต์</li></ul><p class="small muted">ข้อมูลจาก 4,000 Weeks เดิมในเบราว์เซอร์เดียวกันจะถูกรวมเข้ามาอัตโนมัติโดยไม่ลบของเดิม</p></section>'
    + '<section class="card"><h2>ติดตั้งบน iPhone</h2><ol><li>เปิดลิงก์เว็บแอปด้วย Safari</li><li>กดปุ่มแชร์ (สี่เหลี่ยมมีลูกศรขึ้น)</li><li>เลือก "เพิ่มไปยังหน้าจอโฮม" แล้วกดเพิ่ม</li><li>เปิดจากไอคอนบนหน้าจอโฮม ใช้งานแบบเต็มจอและออฟไลน์ได้</li></ol><h2>ติดตั้งบน Android</h2><ol><li>เปิดลิงก์ด้วย Chrome</li><li>กดเมนู ⋮ → "ติดตั้งแอป" หรือ "เพิ่มลงในหน้าจอหลัก"</li></ol></section>'
    + '<section class="card"><h2>ข้อมูลของคุณ</h2><ul class="dots"><li>เก็บในเบราว์เซอร์ของอุปกรณ์นี้ (IndexedDB) บันทึกอัตโนมัติ ดูสถานะที่มุมขวาบน</li><li>ไม่ Sync ข้ามอุปกรณ์อัตโนมัติ ใช้ Export JSON → Import ที่อีกเครื่อง</li><li>iPhone อาจลบข้อมูลเว็บที่ไม่ได้เปิดนาน ควรติดตั้งลงหน้าจอโฮมและ Export ทุกสัปดาห์</li><li>ข้อมูลที่เปิดผ่าน Claude Artifact กับที่เปิดผ่านเว็บของคุณเอง (GitHub Pages) แยกกันคนละที่ ย้ายด้วย Export/Import</li></ul></section>'
    + '<section class="card"><h2>AI เป็นตัวเลือกเสริม</h2><p>ทุกฟังก์ชันหลักทำงานในเครื่องโดยไม่ใช้ AI การตรวจคำตอบแบบพิมพ์และคะแนนสัมภาษณ์ใช้กฎตรวจคำสำคัญ โครง STAR ตัวเลข และเหตุผล ซึ่งเป็นการประเมินเบื้องต้นเท่านั้น ถ้าต้องการ Feedback ละเอียด กด "คัดลอกให้ AI ตรวจ" แล้ววางใน Claude หรือ AI อื่นที่คุณใช้ ไม่ต้องใส่ API Key ในแอป</p></section>'
    + '<section class="card"><h2>ความปลอดภัยและความลับ</h2><p>ไม่บันทึกข้อมูลลับของบริษัท ชื่อลูกค้า หรือแบบผลิตภัณฑ์ที่เป็นความลับ ตัวเลขในบทเรียนเป็นข้อมูลจำลองเพื่อฝึกคำนวณ ห้ามทดลองแก้เครื่องจักรหรือโปรแกรม PLC จริงโดยไม่ได้รับอนุญาต</p></section>';

  /* ================= BOOT ================= */
  const chip = (s) => {
    const el = document.getElementById('saveChip'); if (!el) return;
    const t = s.last ? s.last.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) : '';
    const map = { idle: s.last ? 'บันทึกล่าสุด ' + t : 'พร้อม', saving: 'กำลังบันทึก…', saved: 'บันทึกแล้ว ' + t, failed: 'บันทึกไม่สำเร็จ' };
    el.textContent = map[s.state] || ''; el.className = 'chip save ' + s.state; el.title = s.error || '';
  };
  async function boot() {
    A.setTheme(A.getTheme());
    await Store.init();
    (A.bootHooks || []).forEach((f) => { try { f(); } catch (e) { console.error('boot hook', e); } });
    Store.onStatus(chip);
    window.addEventListener('hashchange', () => { if (A._timer) { clearInterval(A._timer); A._timer = null; } A.render(); });
    document.getElementById('sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet') A.closeSheet(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.getElementById('sheet').hidden) A.closeSheet(); });
    A.render();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.IN_ARTIFACT) {
      try {
        const reg = await navigator.serviceWorker.register('service-worker.js');
        const show = (w) => { const b = document.getElementById('updateBar'); b.hidden = false; b.querySelector('button').onclick = async () => { await Store.flush(); w.postMessage('skipWaiting'); }; };
        if (reg.waiting) show(reg.waiting);
        reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) show(w); }); });
        let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
      } catch (e) { console.warn('SW', e); }
    }
    const off = () => { document.getElementById('offline').hidden = navigator.onLine; };
    window.addEventListener('online', off); window.addEventListener('offline', off); off();
  }
  boot();
})();
