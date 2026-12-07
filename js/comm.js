/* Communication drills (#comm), PROMPT6 T6.06 (5 emphasis drills, 12-skill 1–5 assessment, recorded practice judged by transcript),
   PROMPT1 T1.18 (7 English practice categories) and PROMPT5 T5.09 (5 speaking topics, 10–15 min/day).
   The PDF's rubric descriptors per level were not extracted in Phase 1, so the app shows the 1–5 scale only and no overall score
   (no aggregate formula in the PDF, M-06). Audio is recorded in the browser for playback / download only; it is NOT stored in the
   app or in the JSON export (keeps backups small). Practice minutes can be logged to Time Tracker as Study. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes;
  const { esc, uid, today, thDate, trunc } = A;
  const TYPES = [
    ['oneMin', 'อธิบายใน 1 นาที', [['topic', 'หัวข้อที่อธิบาย', 0]]],
    ['listen', 'ฟัง 5 นาทีแล้วสรุป', [['source', 'สิ่งที่ฟัง (คลิป / ประชุม)', 0], ['topic', 'หัวข้อ (Topic)', 0], ['main', 'ประเด็นหลัก (Main point)', 2], ['next', 'สิ่งที่ต้องทำต่อ (Next action)', 2]]],
    ['mreec', 'พูดเป็นโครงสร้าง MREEC', [['topic', 'หัวข้อ', 0], ['m', 'Main point', 2], ['r', 'Reason', 2], ['e1', 'Evidence', 2], ['e2', 'Example', 2], ['c', 'Conclusion', 2]]],
    ['story', 'Data storytelling', [['topic', 'ข้อมูล / กราฟที่เล่า', 0]]],
    ['present', 'นำเสนองานแบบมืออาชีพ', [['topic', 'เรื่องที่นำเสนอ', 0], ['problem', 'Problem', 2], ['cause', 'Cause', 2], ['kaizen', 'Kaizen / แนวทางแก้', 2], ['qa', 'Q&A ที่ถูกถาม / เตรียมไว้', 2]]],
    ['eng', 'ฝึกพูดภาษาอังกฤษ', [['topic', 'หัวข้อ', 0]]]
  ];
  const CATS = ['General', 'Office', 'Factory', 'Engineering Presentation', 'Data Presentation', 'Job Interview', 'EGAT Interview'];
  const TOPICS5 = ['Self-introduction', 'Education', 'Project', 'Problem solving', 'Career goal'];
  const SKILLS = ['Clarity', 'Conciseness', 'Structure', 'Relevance', 'Logical Flow', 'Vocabulary', 'Voice', 'Confidence', 'Listening', 'Audience Awareness', 'Explanation', 'Q&A'];
  const KINDS = ['Practice', 'Baseline', 'Weekly', 'Presentation', 'Final'];
  const LANGS = ['ไทย', 'English', '日本語'];
  const tname = (id) => (TYPES.find((t) => t[0] === id) || TYPES[0])[1];
  const list = () => D().comm.filter((x) => !x.deleted).sort((a, b) => (a.date !== b.date ? (a.date < b.date ? 1 : -1) : (a.createdAt || '') < (b.createdAt || '') ? 1 : -1));

  R.comm = () => {
    const ls = list(); const wk = A.weekStart(today()); const mins = ls.filter((x) => x.date >= wk).reduce((a, x) => a + (Number(x.min) || 0), 0);
    let h = '<header class="ph"><p class="eyebrow">Communication</p><h1>ฝึกสื่อสาร</h1><p class="small muted">ฝึกสั้น ๆ บ่อย ๆ อัดเสียงแล้วฟังซ้ำ ประเมินจากสิ่งที่ทำได้จริงในคลิป ไม่ใช่จากความรู้สึกมั่นใจอย่างเดียว</p></header>';
    h += '<section class="card"><div class="stats"><div><b>' + ls.length + '</b><span>ครั้งที่ฝึกทั้งหมด</span></div><div><b>' + mins + '<small> นาที</small></b><span>สัปดาห์นี้</span></div><div><b>' + ls.filter((x) => x.scores && Object.keys(x.scores).length).length + '</b><span>ครั้งที่ประเมิน 12 ทักษะ</span></div></div></section>';
    h += '<section class="card"><h2>อัดเสียงฝึกพูด</h2><div class="row wrap"><button class="btn primary" data-act="recStart" id="recBtn">● เริ่มอัด</button><button class="btn" data-act="recStop" id="recStop" disabled>■ หยุด</button><span class="small muted" id="recT"></span></div><div id="recOut"></div><p class="small muted">ไฟล์เสียงอยู่บนเครื่องนี้ชั่วคราว ฟังซ้ำหรือดาวน์โหลดเก็บเองได้ แอปไม่บันทึกไฟล์เสียงลงข้อมูลหรือไฟล์ Export</p></section>';
    h += '<h2 class="sec">เริ่มฝึก</h2><div class="tiles">' + TYPES.map((t) => '<button class="tile" data-act="commAdd" data-t="' + t[0] + '"><b>' + esc(t[1]) + '</b></button>').join('') + '</div>';
    h += '<section class="card"><h2>หัวข้อฝึกภาษาอังกฤษ</h2><p class="small"><b>7 หมวด:</b> ' + CATS.map(esc).join(' · ') + '</p><p class="small"><b>5 หัวข้อพื้นฐาน:</b> ' + TOPICS5.join(' · ') + ' (ฝึกพูด 10–15 นาที/วัน)</p><div class="row wrap"><button class="btn sm ghost" data-go="interview">ฝึกสัมภาษณ์</button><button class="btn sm ghost" data-go="star">คลัง STAR</button></div></section>';
    /* skills progress */
    const sc = ls.slice().reverse().filter((x) => x.scores && Object.keys(x.scores).length);
    if (sc.length) {
      const base = sc.find((x) => x.kind === 'Baseline') || sc[0]; const last = sc[sc.length - 1];
      h += '<section class="card"><h2>ทักษะ 12 ด้าน (1–5)</h2><div class="tbl"><table><thead><tr><th>ทักษะ</th><th class="n">' + (base.kind === 'Baseline' ? 'Baseline' : 'ครั้งแรก') + '</th><th class="n">ล่าสุด</th><th class="n">เปลี่ยน</th></tr></thead><tbody>' + SKILLS.map((s) => { const b = base.scores[s], l = last.scores[s]; return '<tr><td>' + s + '</td><td class="n">' + (b || '—') + '</td><td class="n">' + (l || '—') + '</td><td class="n">' + (b && l ? (l - b > 0 ? '+' : '') + (l - b) : '—') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="small muted">' + esc(thDate(base.date)) + ' → ' + esc(thDate(last.date)) + ' · ไม่มีคะแนนรวม เพราะ PDF ไม่ได้ให้สูตรรวม</p></section>';
    }
    h += '<section class="card"><h2>ประวัติการฝึก</h2>' + (ls.length ? '<div class="list">' + ls.slice(0, 30).map((x) => '<button class="li" data-act="commEdit" data-id="' + esc(x.id) + '"><span class="row between"><b>' + esc(tname(x.type)) + (x.topic ? ' · ' + esc(trunc(x.topic, 30)) : '') + '</b><span class="pill">' + esc(x.kind || 'Practice') + '</span></span><small>' + esc([thDate(x.date), x.lang, x.cat, x.min ? x.min + ' นาที' : ''].filter(Boolean).join(' · ')) + '</small></button>').join('') + '</div>' : '<p class="small muted">ยังไม่มีบันทึก เริ่มจาก Baseline: อัดเสียงแนะนำตัว 1 นาที แล้วประเมิน 12 ทักษะ</p>') + '</section>';
    return h;
  };
  A.navOf.comm = 'interview';

  A.acts.commAdd = (el) => form({ type: el.dataset.t, kind: list().length ? 'Practice' : 'Baseline', lang: el.dataset.t === 'eng' ? 'English' : 'ไทย', date: today(), log: true });
  A.acts.commEdit = (el) => form(D().comm.find((x) => x.id === el.dataset.id));
  function form(x) {
    const isNew = !x.id; const t = TYPES.find((y) => y[0] === x.type) || TYPES[0];
    A.sheet('<form id="cmForm" class="form"><h2>' + esc(t[1]) + '</h2>'
      + '<div class="grid2"><div><label for="cm-d">วันที่</label><input type="date" id="cm-d" value="' + esc(x.date || today()) + '"></div><div><label for="cm-m">เวลาที่ฝึก (นาที)</label><input type="number" id="cm-m" min="0" step="1" inputmode="numeric" value="' + esc(x.min || '') + '"></div></div>'
      + '<div class="grid2"><div><label for="cm-l">ภาษา</label><select id="cm-l">' + LANGS.map((s) => '<option' + (s === x.lang ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div><div><label for="cm-k">ประเภทการประเมิน</label><select id="cm-k">' + KINDS.map((s) => '<option' + (s === x.kind ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div></div>'
      + '<label for="cm-c">หมวดสถานการณ์</label><select id="cm-c"><option value="">— ไม่ระบุ —</option>' + CATS.map((s) => '<option' + (s === x.cat ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + '</select>'
      + (x.type === 'eng' ? '<p class="small muted">หัวข้อพื้นฐาน: ' + TOPICS5.join(', ') + '</p>' : '')
      + t[2].map((f) => A.field('cm-' + f[0], f[1], x[f[0]], f[2])).join('')
      + A.field('cm-tr', 'Transcript (พิมพ์สิ่งที่พูดจริงจากคลิป)', x.transcript, 4)
      + '<details' + (x.scores && Object.keys(x.scores).length ? ' open' : '') + '><summary>ประเมิน 12 ทักษะ (1–5, ไม่บังคับ)</summary><div class="grid2">' + SKILLS.map((s, i) => '<div><label for="cm-s' + i + '">' + s + '</label><select id="cm-s' + i + '"><option value="">—</option>' + [1, 2, 3, 4, 5].map((n) => '<option' + ((x.scores || {})[s] === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></div>').join('') + '</div><p class="small muted">1 = ยังทำไม่ได้ · 5 = ทำได้ดีสม่ำเสมอ ให้คะแนนจากสิ่งที่ได้ยินในคลิป</p></details>'
      + A.field('cm-n', 'สิ่งที่จะปรับครั้งหน้า', x.note, 2)
      + (isNew ? '<label class="chk"><input type="checkbox" id="cm-log"' + (x.log ? ' checked' : '') + '> บันทึกเวลาลง Time Tracker (หมวด Study)</label>' : '')
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="commDel" data-id="' + esc(x.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('cmForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const now = new Date().toISOString();
      const rec = isNew ? { id: uid(), type: x.type, createdAt: now } : D().comm.find((y) => y.id === x.id);
      const scores = {}; SKILLS.forEach((s, i) => { const n = v('cm-s' + i); if (n) scores[s] = Number(n); });
      Object.assign(rec, { date: v('cm-d') || today(), min: v('cm-m') ? Number(v('cm-m')) : '', lang: v('cm-l'), kind: v('cm-k'), cat: v('cm-c'), transcript: v('cm-tr'), note: v('cm-n'), scores, updatedAt: now });
      t[2].forEach((f) => { rec[f[0]] = v('cm-' + f[0]); });
      if (isNew && document.getElementById('cm-log').checked && rec.min > 0) {
        const nowMs = Date.now(); const s = rec.date === today() ? nowMs - rec.min * 60000 : L.at(rec.date, '12:00');
        D().time.push({ id: uid(), s, e: s + rec.min * 60000, activity: 'ฝึกสื่อสาร: ' + t[1], cat: 'Study', goalId: '', subjectId: '', note: rec.topic || '', src: 'manual', commId: rec.id, createdAt: now, updatedAt: now });
        A.save('time');
      }
      if (isNew) D().comm.push(rec); A.save('comm'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.commDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบบันทึกการฝึกนี้? (เวลาที่บันทึกใน Time Tracker ไม่ถูกลบ)', 'ลบ', true))) return; const x = D().comm.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('comm'); } A.rerender(); };

  /* ---------- recorder (MediaRecorder; nothing persisted) ---------- */
  let rec = null, chunks = [], t0 = 0, tick = null, url = null;
  const $ = (id) => document.getElementById(id);
  A.acts.recStart = async () => {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) { A.toast('เบราว์เซอร์นี้อัดเสียงไม่ได้ ใช้แอปอัดเสียงของมือถือแทน แล้วพิมพ์ Transcript ในบันทึก', 'warn'); return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { A.toast('ไม่ได้รับสิทธิ์ใช้ไมโครโฟน', 'warn'); return; }
    chunks = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop()); clearInterval(tick);
      if (url) URL.revokeObjectURL(url); const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); url = URL.createObjectURL(blob);
      const ext = /mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm';
      if ($('recOut')) $('recOut').innerHTML = '<audio controls src="' + url + '"></audio><a class="btn sm" download="practice-' + today() + '.' + ext + '" href="' + url + '">ดาวน์โหลดไฟล์เสียง</a>';
      if ($('recBtn')) $('recBtn').disabled = false; if ($('recStop')) $('recStop').disabled = true;
    };
    rec.start(); t0 = Date.now(); $('recBtn').disabled = true; $('recStop').disabled = false;
    tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); if ($('recT')) $('recT').textContent = 'กำลังอัด ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); else if (rec && rec.state === 'recording') rec.stop(); }, 500);
  };
  A.acts.recStop = () => { if (rec && rec.state === 'recording') rec.stop(); if ($('recT')) $('recT').textContent = ''; };
})();
