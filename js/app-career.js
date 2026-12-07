/* Views: Interview & Confidence Center, practice, mock interview, STAR bank, persona, jobs, history, KPI, weekly report, Kaizen ideas */
(function () {
  const C = window.IEC; const A = window.A; const D = A.D; const IV = C.iv;
  const { esc, nl, uid, today, addDays, diffDays, thDate, thDay, trunc, pct, clamp } = A;
  const R = A.routes;
  A.CH_STATUS = { not: 'Not Started · ยังไม่เริ่ม', progress: 'In Progress · กำลังทำ', done: 'Completed · เสร็จแล้ว' };
  const topicById = (id) => IV.topics.find((t) => t.id === id);

  /* challenge of the day: weekday task + rotating topic so practice covers all 20 topics */
  A.challengeFor = (date) => {
    const wd = A.parse(date).getDay(); const base = IV.weekday[wd];
    const dayN = Math.max(0, diffDays(date, D().meta.startDate));
    const rot = IV.topics[dayN % IV.topics.length];
    return Object.assign({}, base, { topic: base.topic || (base.mock ? null : rot.id), rotTopic: rot.id, dayN: dayN + 1 });
  };
  A.setChallenge = (date, status) => { const c = D().challenges; c[date] = Object.assign(c[date] || {}, { status, at: new Date().toISOString() }); A.save('challenges'); };

  /* ---------- text analysis (offline rules, transparent) ---------- */
  const has = (t, arr) => arr.filter((w) => t.includes(w)).length;
  A.analyze = (text, topic, job) => {
    const t = String(text || '').toLowerCase(); const raw = String(text || '');
    const chars = raw.replace(/\s/g, '').length;
    const secs = Math.round(chars / 7); // Thai speech ≈ 6–8 chars/sec
    const fill = has(t, ['เอ่อ', 'อืม', 'แบบว่า', 'ประมาณว่า', 'คือแบบ', 'อ่า ', 'um', 'uh']);
    const neg = has(t, ['ไม่เก่ง', 'ไม่ค่อยมั่นใจ', 'ไม่มั่นใจ', 'ขอโทษ', 'คงไม่', 'ไม่รู้จะ', 'ไม่แน่ใจว่าจะ', 'ไม่ดีพอ', 'โง่']);
    const star = { S: has(t, ['ตอนที่', 'ช่วงที่', 'ระหว่างฝึกงาน', 'สถานการณ์', 'ตอนฝึกงาน', 'situation', 'ในโครงการ']) > 0, T: has(t, ['หน้าที่', 'รับผิดชอบ', 'เป้าหมาย', 'ได้รับมอบหมาย', 'task', 'goal']) > 0, A: has(t, ['ฉันได้', 'ผมได้', 'ดิฉันได้', 'จึง', 'ลงมือ', 'วิเคราะห์', 'จับเวลา', 'เก็บข้อมูล', 'action', 'i ']) > 0, R: has(t, ['ผลลัพธ์', 'ผลคือ', 'ทำให้', 'ลดลง', 'เพิ่มขึ้น', 'ได้เรียนรู้', 'result', 'สำเร็จ']) > 0 };
    const starN = Object.values(star).filter(Boolean).length;
    const nums = (raw.match(/\d+(\.\d+)?\s*(%|วินาที|นาที|ชิ้น|ครั้ง|บาท|ชม|ชั่วโมง|วัน|เดือน)?/g) || []).length;
    const because = has(t, ['เพราะ', 'ดังนั้น', 'จึง', 'สาเหตุ', 'เนื่องจาก', 'because', 'therefore', 'ข้อมูล', 'วิเคราะห์']);
    const structure = has(t, ['แรก', 'ประการ', 'ข้อแรก', 'อย่างที่สอง', 'สุดท้าย', 'สรุป', 'first', 'second', '1.', '2.']);
    const growth = has(t, ['เรียนรู้', 'พัฒนา', 'ปรับปรุง', 'ฝึก', 'ยินดี', 'พร้อม', 'learn', 'improve']);
    const value = has(t, ['ช่วย', 'สร้างคุณค่า', 'มีส่วน', 'contribute', 'ลดต้นทุน', 'เพิ่มประสิทธิภาพ', 'คุณภาพ']);
    const ie = has(t, ['cycle time', 'oee', 'kaizen', 'line balancing', 'takt', 'lean', '5s', 'pfmea', 'apqp', 'ppap', 'plc', 'excel', 'ข้อมูล', 'ไลน์', 'กระบวนการ']);
    const company = job && job.company ? (t.includes(String(job.company).toLowerCase()) ? 1 : 0) : 0;
    const companyWords = has(t, ['บริษัท', 'องค์กร', 'ตำแหน่ง', 'ทีม', 'แผนก', 'company', 'position']);
    const sentences = raw.split(/[\n.!?।]|ครับ|ค่ะ|คะ/).map((s) => s.trim()).filter((s) => s.length > 3);
    const avgLen = sentences.length ? chars / sentences.length : chars;

    const target = topic && topic.id === 'intro' ? [60, 90] : [45, 120];
    const lenScore = chars < 40 ? 0 : secs < target[0] * 0.5 ? 2 : secs < target[0] ? 4 : secs <= target[1] ? 6 : secs <= target[1] * 1.6 ? 4 : 2;
    const sc = {
      content: clamp(lenScore + Math.min(5, nums * 2 + (ie ? 1 : 0)) + Math.round(starN * 1.5) + Math.min(3, ie), 0, 20),
      comm: clamp(6 + Math.min(4, structure * 2) + (avgLen < 120 ? 3 : avgLen < 200 ? 1 : 0) + (chars >= 40 ? 2 : 0) - fill * 2, 0, 15),
      analysis: clamp(3 + Math.min(6, because * 2) + Math.min(4, nums * 2) + (star.A && star.R ? 2 : 0), 0, 15),
      attitude: clamp(5 + Math.min(4, growth * 2) + (value ? 1 : 0) - neg * 2, 0, 10),
      fit: topic && !topic.fit ? null : clamp(2 + Math.min(3, companyWords) + (company ? 3 : 0) + (value ? 2 : 0), 0, 10),
      pro: clamp(5 - neg - (fill > 2 ? 1 : 0) - (chars < 40 ? 2 : 0), 0, 5)
    };
    const good = [], fix = [];
    if (starN >= 3) good.push('คำตอบมีโครง STAR ค่อนข้างครบ (' + Object.keys(star).filter((k) => star[k]).join('') + ')'); else if (topic && ['problem', 'behavioral', 'teamwork', 'failure', 'leadership', 'conflict'].includes(topic.id)) fix.push('ยังขาด STAR: ' + Object.keys(star).filter((k) => !star[k]).join(', ') + ' ลองเพิ่มสถานการณ์ หน้าที่ สิ่งที่คุณทำ และผลลัพธ์');
    if (nums) good.push('มีตัวเลขหรือหลักฐานประกอบ ' + nums + ' จุด ทำให้น่าเชื่อถือ'); else fix.push('เพิ่มตัวเลขจริงอย่างน้อย 1 จุด เช่น จำนวนรอบที่จับเวลา เวลาที่ลดได้ หรือจำนวนวันที่ทำ (ใช้เฉพาะข้อมูลจริง)');
    if (because) good.push('มีการให้เหตุผล (เพราะ/ดังนั้น/ข้อมูล)'); else fix.push('บอกเหตุผลว่า "ทำไม" อย่างน้อย 1 ครั้ง');
    if (growth) good.push('แสดงความพร้อมเรียนรู้และพัฒนา');
    if (neg) fix.push('มีคำที่ลดคุณค่าตัวเอง ' + neg + ' จุด ลองเปลี่ยนจาก "ไม่เก่ง" เป็น "กำลังพัฒนา... โดย..."');
    if (fill) fix.push('มีคำฟุ่มเฟือย ' + fill + ' จุด เวลาพูดจริงให้หยุดสั้น ๆ แทน');
    if (secs < target[0]) fix.push('สั้นไปเล็กน้อย ถ้าพูดจะใช้ประมาณ ' + secs + ' วินาที เป้าหมาย ' + target[0] + '–' + target[1] + ' วินาที');
    else if (secs > target[1] * 1.3) fix.push('ยาวไป (≈' + secs + ' วินาที) ตัดให้เหลือประเด็นหลัก 2–3 ข้อ');
    if (topic && topic.fit && !companyWords) fix.push('ยังไม่เชื่อมกับบริษัทหรือตำแหน่ง ลองใส่ข้อมูลเฉพาะของบริษัทที่สมัคร 1 ข้อ');
    if (value) good.push('บอกคุณค่าที่จะให้กับบริษัท/ทีม');
    return { chars, secs, fill, neg, star, nums, sc, good, fix };
  };
  A.totalScore = (sc, confSelf, personaSelf) => {
    const conf = confSelf != null ? Math.round((confSelf / 10) * 15) : null;
    const persona = personaSelf != null ? Math.round((personaSelf / 10) * 10) : null;
    const parts = { conf, comm: sc.comm, content: sc.content, analysis: sc.analysis, persona, attitude: sc.attitude, fit: sc.fit, pro: sc.pro };
    let got = 0, max = 0;
    IV.scoreCats.forEach((c) => { if (parts[c.k] != null) { got += parts[c.k]; max += c.max; } });
    return { parts, total: max ? Math.round((got / max) * 100) : null, max };
  };

  /* ================= INTERVIEW HUB ================= */
  R.interview = () => {
    const d = D(); const t = today(); const ch = A.challengeFor(t); const st = (d.challenges[t] || {}).status || 'not';
    const sess = d.interviews.slice().sort((a, b) => (a.ts < b.ts ? -1 : 1));
    const last = sess[sess.length - 1];
    const confS = sess.filter((s) => s.confAfter); const lastConf = confS[confS.length - 1];
    const scored = sess.filter((s) => s.total != null); const lastScore = scored[scored.length - 1];
    const days = new Set(sess.map((s) => s.date)); Object.keys(d.challenges).forEach((k) => d.challenges[k].status === 'done' && days.add(k));
    const streak = A.streak(days);
    let h = '<header class="ph"><p class="eyebrow">Interview & Confidence Center</p><h1>ศูนย์ฝึกสัมภาษณ์</h1></header>';
    h += '<div class="stats big"><div><b>' + (lastConf ? A.avg(lastConf.confAfter).toFixed(1) : '—') + '<small>/10</small></b><span>ความมั่นใจล่าสุด (ประเมินตนเอง)</span></div><div><b>' + (lastScore ? lastScore.total : '—') + '<small>/100</small></b><span>คะแนนฝึกล่าสุด (เบื้องต้น)</span></div><div><b>' + streak + '</b><span>วันฝึกต่อเนื่อง</span></div><div><b>' + sess.length + '</b><span>ครั้งที่ฝึกทั้งหมด</span></div></div>';
    if (!sess.length) h += '<p class="muted small">ยังไม่มีคะแนนจริง ตัวเลขจะปรากฏหลังฝึกครั้งแรก</p>';
    h += '<section class="card challenge"><div class="card-h"><h2>Today’s Challenge · Day ' + String(ch.dayN).padStart(2, '0') + '</h2><span class="pill ' + (st === 'done' ? 'good' : st === 'progress' ? 'warn' : '') + '">' + A.CH_STATUS[st] + '</span></div><h3 class="ch-title">' + esc(ch.title) + '</h3><p>' + esc(ch.task) + '</p>' + (ch.topic && !IV.weekday[A.parse(t).getDay()].topic ? '<p class="small muted">หัวข้อหมุนเวียนวันนี้: ' + esc(topicById(ch.topic).n) + '</p>' : '') + '<div class="row wrap"><button class="btn primary" ' + (ch.mock ? 'data-go="mock"' : ch.topic ? 'data-go="practice-' + ch.topic + '"' : 'data-go="ihistory"') + '>' + (st === 'done' ? 'ฝึกซ้ำ' : 'เริ่มเลย') + '</button>' + (st !== 'done' ? '<button class="btn ghost" data-act="chDone">ทำเสร็จแล้ว</button>' : '') + '</div></section>';
    h += '<section class="card mind"><h2>เปลี่ยนความคิด 3 อย่าง</h2><ul class="reframe">' + IV.reframes.map((r) => '<li><s>' + esc(r[0]) + '</s><b>' + esc(r[1]) + '</b></li>').join('') + '</ul><p class="small muted">ความมั่นใจสร้างได้จากการฝึกซ้ำจนรู้ว่ารับมือคำถามได้ ไม่จำเป็นต้องมีก่อนเริ่ม</p></section>';
    h += '<div class="cards">';
    h += '<button class="tile" data-go="practice"><b>ฝึกตามหัวข้อ</b><small>20 หัวข้อ ตั้งแต่แนะนำตัวถึงเจรจาเงินเดือน</small></button>';
    h += '<button class="tile" data-go="mock"><b>Mock Interview</b><small>3 ระดับ: Basic · Professional · Pressure ถามทีละข้อ</small></button>';
    h += '<button class="tile" data-go="star"><b>คลังเรื่อง STAR</b><small>' + d.stories.length + ' เรื่องจากประสบการณ์จริง</small></button>';
    h += '<button class="tile" data-go="persona"><b>บุคลิกภาพในการสัมภาษณ์</b><small>11 ทักษะพร้อมแบบฝึก</small></button>';
    h += '<button class="tile" data-go="jobs"><b>งานที่จะสมัคร & Company Fit</b><small>' + d.jobs.length + ' ตำแหน่ง</small></button>';
    h += '<button class="tile" data-go="ihistory"><b>พัฒนาการและประวัติ</b><small>กราฟความมั่นใจรายสัปดาห์/เดือน</small></button></div>';
    if (last) h += '<p class="small muted">ฝึกล่าสุด: ' + esc(thDate(last.date)) + ' · ' + esc(last.title) + '</p>';
    return h;
  };
  A.acts.chDone = () => { A.setChallenge(today(), 'done'); A.toast('บันทึก Daily Challenge แล้ว'); A.rerender(); };

  /* ================= PRACTICE ================= */
  A.state.pr = null;
  const confSliders = (prefix, vals) => '<div class="conf">' + IV.confItems.map((n, i) => '<div class="cf"><label for="' + prefix + i + '">' + (i + 1) + '. ' + esc(n) + '</label><div class="rng"><input type="range" min="1" max="10" step="1" id="' + prefix + i + '" value="' + (vals[i] || 5) + '"><output>' + (vals[i] || 5) + '</output></div></div>').join('') + '</div>';
  const readSliders = (prefix) => { const o = {}; IV.confItems.forEach((_, i) => { const el = document.getElementById(prefix + i); if (el) o[i] = Number(el.value); }); return o; };
  A.bindRanges = () => document.querySelectorAll('.rng input').forEach((r) => r.addEventListener('input', () => { r.nextElementSibling.textContent = r.value; }));

  R.practice = (topicId) => {
    const d = D();
    if (!topicId) {
      return '<header class="ph"><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><h1>เลือกหัวข้อฝึก</h1></header><div class="list">' + IV.topics.map((t, i) => {
        const n = d.interviews.filter((s) => s.topic === t.id).length;
        return '<button class="li" data-go="practice-' + t.id + '"><b>' + (i + 1) + '. ' + esc(t.n) + '</b><small>' + esc(t.en) + ' · ระดับ ' + t.lv + (n ? ' · ฝึกแล้ว ' + n + ' ครั้ง' : '') + '</small></button>';
      }).join('') + '</div>';
    }
    const topic = topicById(topicId); if (!topic) return R.practice();
    let s = A.state.pr;
    if (!s || s.topic !== topicId) {
      const prevCount = d.interviews.filter((x) => x.topic === topicId).length;
      const qs = A.seeded(topic.qs, topicId + prevCount).slice(0, Math.min(3, topic.qs.length));
      const lastConf = d.interviews.filter((x) => x.confAfter).slice(-1)[0];
      s = A.state.pr = { topic: topicId, step: 'before', qs, answers: qs.map(() => ''), confBefore: lastConf ? lastConf.confAfter : {}, job: '' };
      if (today() && A.challengeFor(today()).topic === topicId && !(d.challenges[today()] || {}).status) A.setChallenge(today(), 'progress');
    }
    let h = '<header class="ph"><button class="back" data-go="practice">‹ หัวข้อทั้งหมด</button><p class="eyebrow">' + esc(topic.en) + '</p><h1>' + esc(topic.n) + '</h1><ol class="steps"><li class="' + (s.step === 'before' ? 'on' : 'ok') + '">ประเมินก่อน</li><li class="' + (s.step === 'answer' ? 'on' : s.step === 'before' ? '' : 'ok') + '">ตอบ</li><li class="' + (s.step === 'result' ? 'on' : s.step === 'saved' ? 'ok' : '') + '">ผลและประเมินหลัง</li></ol></header>';
    if (s.step === 'before') {
      h += '<section class="card"><h2>ความมั่นใจก่อนฝึก</h2><p class="small muted">Self-Assessment 1–10 ตอบตามความรู้สึกจริงตอนนี้ ไม่มีถูกผิด</p>' + confSliders('cb', s.confBefore) + '<div class="row end"><button class="btn primary" data-act="prBefore">ไปตอบคำถาม ›</button></div></section>';
      return h;
    }
    if (s.step === 'answer') {
      h += '<details class="card" open><summary>หลักการคิดก่อนตอบ</summary><ul class="dots">' + topic.think.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul><h3>คำศัพท์อังกฤษที่ใช้ได้</h3><dl class="vocab">' + topic.vocab.map((v) => '<dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd>').join('') + '</dl></details>';
      if (d.stories.length) h += '<details class="card"><summary>เรื่อง STAR ของคุณ (' + d.stories.length + ')</summary>' + d.stories.map((x) => '<div class="ver"><b>' + esc(x.title) + '</b><p class="small">S: ' + esc(trunc(x.s, 80)) + ' · R: ' + esc(trunc(x.r, 80)) + '</p></div>').join('') + '</details>';
      if (topic.fit && d.jobs.length) h += '<div class="card"><label for="prJob">ตอบสำหรับงานที่สมัคร</label><select id="prJob"><option value="">ไม่ระบุบริษัท</option>' + d.jobs.map((j) => '<option value="' + j.id + '"' + (s.job === j.id ? ' selected' : '') + '>' + esc(j.company + ' · ' + j.position) + '</option>').join('') + '</select></div>';
      s.qs.forEach((q, i) => { h += '<section class="card"><p class="q-text"><b>คำถามที่ ' + (i + 1) + ':</b> ' + esc(q) + '</p><label class="sr" for="pa' + i + '">คำตอบ</label><textarea id="pa' + i + '" rows="6" placeholder="พิมพ์คำตอบของคุณเองก่อน ยังไม่มีเฉลยจนกว่าจะส่ง">' + esc(s.answers[i]) + '</textarea><p class="small muted" id="pc' + i + '"></p></section>'; });
      h += '<div class="row end"><button class="btn primary" data-act="prSubmit">ส่งคำตอบเพื่อประเมิน</button></div>';
      return h;
    }
    // result
    const job = d.jobs.find((j) => j.id === s.job);
    const res = s.answers.map((a) => A.analyze(a, topic, job));
    const sum = {}; ['content', 'comm', 'analysis', 'attitude', 'fit', 'pro'].forEach((k) => { const v = res.map((r) => r.sc[k]).filter((x) => x != null); sum[k] = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; });
    s.textScores = sum;
    h += '<section class="card"><h2>ผลประเมินเบื้องต้นจากข้อความ</h2><p class="small warnbox">คะแนนนี้ตรวจด้วยกฎในเครื่อง (ความยาว โครง STAR ตัวเลข เหตุผล คำลดคุณค่าตัวเอง) ไม่ใช่ AI และไม่ใช่การประเมินบุคลิกภาพจริง การสบตา น้ำเสียง และท่าทางประเมินจากข้อความไม่ได้ จึงใช้การประเมินตนเองแทน</p>';
    h += '<div class="scores">' + IV.scoreCats.map((c) => { const v = c.src === 'self' ? null : sum[c.k]; return '<div><span>' + esc(c.n) + '</span>' + (c.src === 'self' ? '<em>ประเมินตนเองด้านล่าง</em>' : v == null ? '<em>ไม่ใช้กับหัวข้อนี้</em>' : '<b>' + v + '/' + c.max + '</b>' + A.bar(v, c.max)) + '</div>'; }).join('') + '</div></section>';
    s.qs.forEach((q, i) => {
      const r = res[i];
      h += '<section class="card"><p class="q-text"><b>' + esc(q) + '</b></p><blockquote>' + nl(s.answers[i] || '(ไม่ได้ตอบ)') + '</blockquote><p class="small muted">≈ ' + r.secs + ' วินาทีเมื่อพูด · ' + r.chars + ' ตัวอักษร</p>';
      if (r.good.length) h += '<h3>จุดแข็งที่เห็น</h3><ul class="dots good">' + r.good.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
      if (r.fix.length) h += '<h3>สิ่งที่ปรับได้</h3><ul class="dots warn">' + r.fix.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
      h += '<details><summary>โครงคำตอบที่ดี (เติมด้วยเรื่องจริงของคุณ)</summary><pre class="example">' + esc(topic.frame) + '</pre></details></section>';
    });
    if (s.step === 'saved') return h + '<section class="card"><p class="verdict good">บันทึกผลการฝึกลง Daily Interview Log แล้ว</p><div class="row wrap"><button class="btn primary" data-go="ihistory">ดูพัฒนาการ</button><button class="btn ghost" data-act="prAgain">ฝึกหัวข้อนี้อีกครั้ง</button></div></section>';
    h += '<section class="card"><h2>ความมั่นใจหลังฝึก</h2><p class="small muted">เทียบกับก่อนฝึก: ' + A.avg(s.confBefore).toFixed(1) + '/10</p>' + confSliders('ca', s.confAfter || s.confBefore) + '</section>';
    h += '<section class="card"><h2>บันทึกการฝึก</h2>' + A.field('prStrength', 'จุดแข็งของฉันวันนี้', s.strength || res.flatMap((r) => r.good).slice(0, 2).join(' / '), 2) + A.field('prImprove', 'สิ่งที่ต้องปรับปรุง', s.improve || res.flatMap((r) => r.fix).slice(0, 2).join(' / '), 2) + A.field('prBetter', 'คำตอบเวอร์ชันปรับปรุง (เขียนใหม่ด้วยตัวเอง)', s.better, 5) + '<label for="prAI">คะแนนจาก AI Coach (ถ้าใช้ ไม่บังคับ)</label><input id="prAI" type="number" min="0" max="100" placeholder="0–100" value="' + esc(s.ai || '') + '"><label class="chk"><input type="checkbox" id="prRevisit" checked> นัดกลับมาฝึกหัวข้อนี้อีก</label><div class="row wrap end"><button class="btn ghost" data-act="prAI">คัดลอกให้ AI Coach ประเมิน</button><button class="btn primary" data-act="prSave">บันทึกผลการฝึก</button></div></section>';
    return h;
  };
  A.after.practice = () => {
    A.bindRanges();
    const s = A.state.pr; if (!s) return;
    s.qs && s.qs.forEach((_, i) => { const ta = document.getElementById('pa' + i); if (!ta) return; const pc = document.getElementById('pc' + i); const up = () => { s.answers[i] = ta.value; const c = ta.value.replace(/\s/g, '').length; pc.textContent = c ? '≈ ' + Math.round(c / 7) + ' วินาทีเมื่อพูดออกเสียง' : ''; }; ta.addEventListener('input', up); up(); });
    const j = document.getElementById('prJob'); if (j) j.addEventListener('change', () => { s.job = j.value; });
  };
  A.acts.prBefore = () => { const s = A.state.pr; s.confBefore = readSliders('cb'); s.step = 'answer'; A.render(); };
  A.acts.prSubmit = () => { const s = A.state.pr; if (!s.answers.some((a) => a.trim())) { A.toast('ตอบอย่างน้อย 1 ข้อก่อนส่ง', 'warn'); return; } s.step = 'result'; A.render(); };
  A.acts.prAgain = () => { A.state.pr = null; A.rerender(); };
  const collectPr = () => { const s = A.state.pr; s.confAfter = readSliders('ca'); s.strength = document.getElementById('prStrength').value; s.improve = document.getElementById('prImprove').value; s.better = document.getElementById('prBetter').value; s.ai = document.getElementById('prAI').value; s.revisit = document.getElementById('prRevisit').checked; return s; };
  A.acts.prAI = () => {
    const s = collectPr(); const topic = topicById(s.topic);
    A.copy('คุณคือ Interview Coach ส่วนตัวของนักศึกษาวิศวกรรมอุตสาหการที่ขาดความมั่นใจ ช่วยประเมินคำตอบสัมภาษณ์\nหัวข้อ: ' + topic.n + '\n' + s.qs.map((q, i) => 'คำถาม: ' + q + '\nคำตอบ: ' + (s.answers[i] || '-')).join('\n\n') + '\n\nให้คะแนนเต็ม 100: ความมั่นใจ 15, การสื่อสาร 15, เนื้อหา 20, การคิดวิเคราะห์ 15, บุคลิกภาพ 10, ทัศนคติ 10, Company Fit 10, ความเป็นมืออาชีพ 5 โดยระบุว่าเป็นการประเมินเบื้องต้นจากข้อความ ห้ามประเมินการสบตา น้ำเสียง หรือภาษากาย ไม่ชมเกินจริง ไม่ทำให้รู้สึกด้อยค่า ชี้จุดแข็งที่อาจมองไม่เห็น และแนะนำวิธีปรับโดยไม่แต่งประสบการณ์ให้');
  };
  A.acts.prSave = () => {
    const s = collectPr(); const topic = topicById(s.topic); const d = D();
    const confSelf = A.avg(s.confAfter); const personaSelf = (s.confAfter[3] + s.confAfter[4] + s.confAfter[5]) / 3;
    const tot = A.totalScore(s.textScores, confSelf, personaSelf);
    d.interviews.push({ id: uid(), date: today(), ts: new Date().toISOString(), kind: 'practice', topic: s.topic, title: topic.n, questions: s.qs, answers: s.answers, confBefore: s.confBefore, confAfter: s.confAfter, parts: tot.parts, total: tot.total, aiScore: s.ai ? Number(s.ai) : null, strength: s.strength, improve: s.improve, better: s.better, revisit: s.revisit, job: s.job || null });
    if (A.challengeFor(today()).topic === s.topic) A.setChallenge(today(), 'done');
    A.save('interviews'); s.step = 'saved'; A.toast('บันทึกผลการฝึกแล้ว'); A.render();
  };

  /* ================= MOCK INTERVIEW ================= */
  A.state.mock = null;
  const ROLES = { hr: 'HR', hm: 'Hiring Manager', dm: 'Department Manager' };
  R.mock = () => {
    const s = A.state.mock;
    if (!s) {
      return '<header class="ph"><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><p class="eyebrow">Mock Interview</p><h1>จำลองการสัมภาษณ์</h1><p class="muted">ถามทีละข้อ ไม่มีเฉลยระหว่างทาง มีคำถามต่อยอดจากคำตอบ และสรุปผลเมื่อจบ</p></header><section class="card form"><label for="mkLv">ระดับ</label><select id="mkLv"><option value="1">Level 1 · Basic Interview (เด็กจบใหม่)</option><option value="2">Level 2 · Professional Interview</option><option value="3">Level 3 · Pressure Interview</option></select><label for="mkRole">ผู้สัมภาษณ์</label><select id="mkRole">' + Object.keys(ROLES).map((k) => '<option value="' + k + '">' + ROLES[k] + '</option>').join('') + '</select><label for="mkConf" class="small muted">ความมั่นใจก่อนเริ่ม (1–10)</label><div class="rng"><input type="range" min="1" max="10" id="mkConf" value="5"><output>5</output></div><div class="row end"><button class="btn primary" data-act="mockStart">เริ่มสัมภาษณ์</button></div></section>';
    }
    if (s.i >= s.qs.length) {
      const res = s.answers.map((a, i) => A.analyze(a, topicById(s.qs[i].topic)));
      const sum = {}; ['content', 'comm', 'analysis', 'attitude', 'fit', 'pro'].forEach((k) => { const v = res.map((r) => r.sc[k]).filter((x) => x != null); sum[k] = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; });
      s.sum = sum;
      let h = '<header class="ph"><p class="eyebrow">สรุปผล Mock Interview · Level ' + s.lv + ' · ' + ROLES[s.role] + '</p><h1>จบการสัมภาษณ์</h1></header><section class="card"><p class="small warnbox">คะแนนเบื้องต้นจากข้อความ ไม่ใช่การประเมินบุคลิกภาพจริง</p><div class="scores">' + IV.scoreCats.filter((c) => c.src === 'text').map((c) => '<div><span>' + esc(c.n) + '</span>' + (sum[c.k] == null ? '<em>—</em>' : '<b>' + sum[c.k] + '/' + c.max + '</b>' + A.bar(sum[c.k], c.max)) + '</div>').join('') + '</div></section>';
      s.qs.forEach((q, i) => { const r = res[i]; h += '<section class="card"><p class="q-text"><b>' + esc(q.q) + '</b></p><blockquote>' + nl(s.answers[i] || '(ข้าม)') + '</blockquote>' + (s.follow[i] ? '<p class="small"><b>ถามต่อ:</b> ' + esc(q.f) + '</p><blockquote>' + nl(s.follow[i]) + '</blockquote>' : '') + (r.fix.length ? '<ul class="dots warn small">' + r.fix.slice(0, 3).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') + '</section>'; });
      if (s.saved) return h + '<div class="row wrap"><button class="btn primary" data-act="mockReset">สัมภาษณ์ใหม่</button><button class="btn ghost" data-go="ihistory">ดูพัฒนาการ</button></div>';
      h += '<section class="card"><h2>ความมั่นใจหลังสัมภาษณ์</h2>' + confSliders('ma', {}) + '<div class="row end"><button class="btn primary" data-act="mockSave">บันทึกผล</button></div></section>';
      return h;
    }
    const q = s.qs[s.i];
    let h = '<header class="ph"><p class="eyebrow">Level ' + s.lv + ' · ' + ROLES[s.role] + ' · ข้อ ' + (s.i + 1) + '/' + s.qs.length + '</p>' + A.bar(s.i, s.qs.length) + '</header><section class="card interviewer"><p class="who">' + ROLES[s.role] + '</p><p class="q-text big">' + esc(q.q) + '</p>';
    if (s.phase === 'follow') h += '<blockquote class="small">' + nl(s.answers[s.i]) + '</blockquote><p class="who">' + ROLES[s.role] + '</p><p class="q-text">' + esc(q.f) + '</p><label class="sr" for="mkA">คำตอบ</label><textarea id="mkA" rows="5" placeholder="ตอบคำถามต่อยอด (ข้ามได้)"></textarea><div class="row between"><button class="btn ghost" data-act="mockNext" data-skip="1">ข้าม</button><button class="btn primary" data-act="mockNext">ข้อต่อไป ›</button></div>';
    else h += '<label class="sr" for="mkA">คำตอบ</label><textarea id="mkA" rows="7" placeholder="ตอบเหมือนอยู่ในห้องสัมภาษณ์จริง" autofocus></textarea><div class="row between"><button class="btn ghost" data-act="mockEnd">จบก่อน</button><button class="btn primary" data-act="mockAnswer">ตอบ</button></div>';
    return h + '</section>';
  };
  A.after.mock = () => A.bindRanges();
  A.acts.mockStart = () => {
    const lv = Number(document.getElementById('mkLv').value); const role = document.getElementById('mkRole').value;
    const seed = today() + Date.now();
    const pool = (lvs) => IV.topics.filter((t) => lvs.includes(t.lv)).flatMap((t) => t.qs.map((q) => ({ q, topic: t.id })));
    let qs;
    if (lv === 1) qs = [{ q: IV.topics[0].qs[0], topic: 'intro' }].concat(A.seeded(pool([1]).filter((x) => x.topic !== 'intro'), seed).slice(0, 4));
    else if (lv === 2) qs = [{ q: IV.topics[1].qs[0], topic: 'about' }].concat(A.seeded(pool([2]), seed).slice(0, 4));
    else qs = [{ q: IV.topics[3].qs[0], topic: 'hire' }].concat(A.seeded(IV.pressureQs.map((q) => ({ q, topic: 'pressure' })), seed).slice(0, 3)).concat(A.seeded(pool([2]).filter((x) => x.topic === 'technical'), seed).slice(0, 1));
    qs.forEach((x, i) => { x.f = IV.followups[A.hash(seed + i) % IV.followups.length]; });
    A.state.mock = { lv, role, qs, i: 0, phase: 'q', answers: [], follow: [], confBefore: Number(document.getElementById('mkConf').value) };
    A.render();
  };
  A.acts.mockAnswer = () => { const s = A.state.mock; const v = document.getElementById('mkA').value.trim(); if (!v) { A.toast('พิมพ์คำตอบก่อน หรือกด "จบก่อน"', 'warn'); return; } s.answers[s.i] = v; s.phase = 'follow'; A.render(); };
  A.acts.mockNext = (el) => { const s = A.state.mock; s.follow[s.i] = el.dataset.skip ? '' : document.getElementById('mkA').value.trim(); s.i++; s.phase = 'q'; A.render(); };
  A.acts.mockEnd = () => { const s = A.state.mock; s.qs = s.qs.slice(0, s.i); A.render(); };
  A.acts.mockReset = () => { A.state.mock = null; A.render(); };
  A.acts.mockSave = () => {
    const s = A.state.mock; const confAfter = readSliders('ma'); const d = D();
    const tot = A.totalScore(s.sum, A.avg(confAfter), (confAfter[3] + confAfter[4] + confAfter[5]) / 3);
    const cb = {}; IV.confItems.forEach((_, i) => { cb[i] = s.confBefore; });
    d.interviews.push({ id: uid(), date: today(), ts: new Date().toISOString(), kind: 'mock', level: s.lv, role: s.role, title: 'Mock Interview Level ' + s.lv, questions: s.qs.map((q) => q.q), answers: s.answers, follow: s.follow, confBefore: cb, confAfter, parts: tot.parts, total: tot.total });
    const ch = A.challengeFor(today()); if (ch.mock) A.setChallenge(today(), 'done');
    A.save('interviews'); s.saved = true; A.toast('บันทึกผล Mock Interview แล้ว'); A.render();
  };

  /* ================= STAR BANK ================= */
  const STAR_SRC = ['สหกิจศึกษา/ฝึกงาน', 'Line Balancing', 'Process Improvement', 'OEE Analysis', 'Cycle Time Analysis', 'Kaizen', 'Energy Saving', 'แก้ไขปัญหาในที่ทำงาน', 'ทำงานร่วมกับทีม', 'วิเคราะห์ข้อมูล', 'กิจกรรม/โครงงานมหาวิทยาลัย'];
  R.star = () => {
    const list = D().stories;
    let h = '<header class="ph row between"><div><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><p class="eyebrow">STAR Method</p><h1>คลังเรื่อง STAR</h1></div><button class="btn primary" data-act="newStar">+ เพิ่มเรื่อง</button></header>';
    h += '<section class="card"><dl class="star-def"><dt>S</dt><dd>Situation สถานการณ์ เกิดที่ไหน เมื่อไร</dd><dt>T</dt><dd>Task หน้าที่หรือเป้าหมายของคุณ</dd><dt>A</dt><dd>Action สิ่งที่คุณลงมือทำเอง 2–3 ขั้น</dd><dt>R</dt><dd>Result ผลลัพธ์จริง ตัวเลขถ้ามี และสิ่งที่เรียนรู้</dd></dl><p class="small muted">ใช้เฉพาะประสบการณ์จริง ถ้ายังไม่มีผลวัดได้ ให้เขียนว่า "ยังไม่ได้วัดผล" และบอกสิ่งที่เรียนรู้แทน งานธรรมดาอย่างการจับเวลาเครื่องจักรก็เป็นเรื่อง STAR ที่ดีได้</p></section>';
    if (!list.length) return h + '<div class="empty"><p>ยังไม่มีเรื่อง เริ่มจากงานที่ทำระหว่างฝึกงานสัปดาห์นี้</p></div>';
    return h + list.map((x) => '<article class="card"><div class="row between"><h3>' + esc(x.title) + '</h3><span class="pill">' + esc(x.src) + '</span></div><dl class="star-def"><dt>S</dt><dd>' + nl(x.s) + '</dd><dt>T</dt><dd>' + nl(x.t) + '</dd><dt>A</dt><dd>' + nl(x.a) + '</dd><dt>R</dt><dd>' + nl(x.r) + ' <span class="pill ' + (x.real ? 'good' : 'warn') + '">' + (x.real ? 'ผลจริง' : 'ยังไม่ได้วัดผล') + '</span></dd></dl><div class="row wrap"><button class="btn sm" data-act="editStar" data-id="' + x.id + '">แก้ไข</button><button class="btn sm ghost danger-t" data-act="delStar" data-id="' + x.id + '">ลบ</button></div></article>').join('');
  };
  A.starForm = (x) => {
    A.sheet('<form id="starForm" class="form"><h2>' + (x.id ? 'แก้ไขเรื่อง STAR' : 'เพิ่มเรื่อง STAR') + '</h2>' + A.field('st-title', 'ชื่อเรื่อง', x.title, 0, 'เช่น จับเวลาเครื่อง Automation หาเวลารอ') + '<label for="st-src">ที่มา</label><select id="st-src">' + STAR_SRC.map((s) => '<option' + (s === x.src ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>' + A.field('st-s', 'S · Situation', x.s, 2) + A.field('st-t', 'T · Task', x.t, 2) + A.field('st-a', 'A · Action', x.a, 3) + A.field('st-r', 'R · Result', x.r, 2) + '<label class="chk"><input type="checkbox" id="st-real"' + (x.real ? ' checked' : '') + '> ผลลัพธ์นี้เป็นข้อมูลจริงที่วัดได้</label><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('starForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim();
      if (!v('st-title') || !v('st-a')) { A.toast('กรอกชื่อเรื่องและ Action', 'warn'); return; }
      const d = D(); const rec = x.id ? d.stories.find((y) => y.id === x.id) : { id: uid(), createdAt: new Date().toISOString() };
      Object.assign(rec, { title: v('st-title'), src: v('st-src'), s: v('st-s'), t: v('st-t'), a: v('st-a'), r: v('st-r'), real: document.getElementById('st-real').checked, updatedAt: new Date().toISOString() });
      if (!x.id) d.stories.push(rec);
      A.save('stories'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.newStar = () => A.starForm({});
  A.acts.editStar = (el) => A.starForm(D().stories.find((x) => x.id === el.dataset.id));
  A.acts.delStar = async (el) => { if (!(await A.ask('ลบเรื่องนี้?', 'ลบ', true))) return; const d = D(); d.stories = d.stories.filter((x) => x.id !== el.dataset.id); A.save('stories'); A.rerender(); };

  /* ================= PERSONA ================= */
  R.persona = () => {
    const log = (D().meta.persona || {})[today()] || [];
    return '<header class="ph"><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><p class="eyebrow">Interview Personality Training</p><h1>บุคลิกภาพในการสัมภาษณ์</h1><p class="muted">อ่านหลักการ ทำแบบฝึก แล้วติ๊กว่าฝึกแล้ววันนี้</p></header>' + IV.persona.map((p, i) => '<section class="card"><div class="row between"><h3>' + (i + 1) + '. ' + esc(p.t) + '</h3><label class="chk"><input type="checkbox" data-act="personaTick" data-i="' + i + '"' + (log.includes(i) ? ' checked' : '') + '> ฝึกแล้ววันนี้</label></div><p>' + esc(p.d) + '</p><p class="small"><b>แบบฝึก:</b> ' + esc(p.drill) + '</p></section>').join('');
  };
  A.acts.personaTick = (el) => {
    const m = D().meta; m.persona = m.persona || {}; const arr = m.persona[today()] || (m.persona[today()] = []); const i = Number(el.dataset.i);
    const k = arr.indexOf(i); if (k >= 0) arr.splice(k, 1); else arr.push(i);
    setTimeout(() => { el.checked = arr.includes(i); }, 0);
    A.save('meta');
  };

  /* ================= JOBS & COMPANY FIT ================= */
  const JSTATUS = ['สนใจ', 'เตรียมเอกสาร', 'สมัครแล้ว', 'นัดสัมภาษณ์', 'รอผล', 'ได้งาน', 'ไม่ผ่าน'];
  R.jobs = () => {
    const list = D().jobs;
    let h = '<header class="ph row between"><div><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><p class="eyebrow">Job Application Tracker</p><h1>งานที่จะสมัคร</h1></div><button class="btn primary" data-act="newJob">+ เพิ่มงาน</button></header>';
    if (!list.length) return h + '<div class="empty"><p>เพิ่มประกาศงานที่สนใจ เช่น ตำแหน่ง Process Engineer หรือ Production Engineer พร้อมคุณสมบัติจากประกาศ แล้วประเมิน Company Fit 6 ด้านก่อนไปสัมภาษณ์</p></div>';
    return h + list.map((j) => {
      const vals = Object.values(j.fit || {}).map(Number); const f = vals.length ? vals.reduce((a, b) => a + b, 0) / (IV.fitCriteria.length * 5) : null;
      return '<article class="card"><div class="row between"><div><h3>' + esc(j.position) + '</h3><p class="muted">' + esc(j.company) + (j.date ? ' · ' + esc(thDate(j.date)) : '') + '</p></div><span class="pill">' + esc(j.status) + '</span></div>' + (f != null ? '<p class="small">Company Fit (ประเมินตนเอง): <b>' + Math.round(f * 100) + '%</b></p>' + A.bar(f, 1) : '') + (j.req ? '<details><summary>คุณสมบัติจากประกาศ</summary><p class="small">' + nl(j.req) + '</p></details>' : '') + '<div class="row wrap"><button class="btn sm" data-act="editJob" data-id="' + j.id + '">เปิด/แก้ไข</button><button class="btn sm ghost" data-act="gapJob" data-id="' + j.id + '">เทียบกับทักษะของฉัน</button></div></article>';
    }).join('');
  };
  A.jobForm = (j) => {
    let h = '<form id="jobForm" class="form"><h2>' + (j.id ? 'แก้ไขงาน' : 'เพิ่มงานที่จะสมัคร') + '</h2><div class="grid2"><div>' + A.field('j-company', 'บริษัท', j.company) + '</div><div>' + A.field('j-position', 'ตำแหน่ง', j.position) + '</div></div><div class="grid2"><div><label for="j-status">สถานะ</label><select id="j-status">' + JSTATUS.map((s) => '<option' + (s === j.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div><div><label for="j-date">วันที่ (สมัคร/สัมภาษณ์)</label><input type="date" id="j-date" value="' + esc(j.date || '') + '"></div></div>' + A.field('j-url', 'ลิงก์ประกาศ', j.url) + A.field('j-business', 'ธุรกิจของบริษัท / สินค้า / ลูกค้า', j.business, 2) + A.field('j-req', 'คุณสมบัติและหน้าที่จากประกาศ', j.req, 4) + A.field('j-value', 'คุณค่าที่ฉันจะให้บริษัทได้', j.value, 2) + '<div class="grid2"><div><label for="j-rv">Resume Version ที่ใช้</label><select id="j-rv"><option value="">— ไม่ระบุ —</option>' + (A.resumeVersions ? A.resumeVersions() : []).map((v) => '<option value="' + esc(v.id) + '"' + (v.id === j.resumeVersion ? ' selected' : '') + '>' + esc(v.name) + '</option>').join('') + '</select></div><div><label for="j-idate">วันสัมภาษณ์</label><input type="date" id="j-idate" value="' + esc(j.interviewDate || '') + '"></div></div><div class="grid2"><div>' + A.field('j-salary', 'เงินเดือนจากประกาศ / ที่เสนอ (ถ้ามี)', j.salary) + '</div><div>' + A.field('j-next', 'Next Action', j.nextAction) + '</div></div>' + '<div class="grid2"><div>' + A.field('j-loc', 'สถานที่ทำงาน', j.location) + '</div><div>' + A.field('j-ctype', 'ประเภทสัญญา (เช่น ประจำ / สัญญาจ้าง)', j.contractType) + '</div></div>' + A.field('j-fb', 'Feedback หลังสัมภาษณ์', j.feedback, 2) + A.field('j-notes', 'บันทึก', j.notes, 2);
    h += '<h3>Company Fit (ประเมินตนเอง 1–5)</h3>' + IV.fitCriteria.map((c, i) => '<div class="cf"><label for="jf' + i + '">' + esc(c) + '</label><div class="rng"><input type="range" min="1" max="5" id="jf' + i + '" value="' + ((j.fit || {})[i] || 3) + '"><output>' + ((j.fit || {})[i] || 3) + '</output></div></div>').join('');
    h += '<div class="row end sticky-actions">' + (j.id ? '<button type="button" class="btn ghost danger-t" data-act="delJob" data-id="' + j.id + '">ลบ</button>' : '') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>';
    A.sheet(h); A.bindRanges();
    document.getElementById('jobForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim();
      if (!v('j-company') || !v('j-position')) { A.toast('กรอกบริษัทและตำแหน่ง', 'warn'); return; }
      const d = D(); const rec = j.id ? d.jobs.find((x) => x.id === j.id) : { id: uid(), createdAt: new Date().toISOString() };
      const fit = {}; IV.fitCriteria.forEach((_, i) => { fit[i] = Number(document.getElementById('jf' + i).value); });
      Object.assign(rec, { company: v('j-company'), position: v('j-position'), status: v('j-status'), date: v('j-date'), url: v('j-url'), business: v('j-business'), req: v('j-req'), value: v('j-value'), notes: v('j-notes'), resumeVersion: v('j-rv'), interviewDate: v('j-idate'), salary: v('j-salary'), location: v('j-loc'), contractType: v('j-ctype'), nextAction: v('j-next'), feedback: v('j-fb'), fit, updatedAt: new Date().toISOString() });
      if (!j.id) d.jobs.push(rec);
      A.save('jobs'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.newJob = () => A.jobForm({ status: 'สนใจ' });
  A.acts.editJob = (el) => A.jobForm(D().jobs.find((x) => x.id === el.dataset.id));
  A.acts.delJob = async (el) => { A.closeSheet(); if (!(await A.ask('ลบงานนี้?', 'ลบ', true))) return; const d = D(); d.jobs = d.jobs.filter((x) => x.id !== el.dataset.id); A.save('jobs'); A.rerender(); };
  A.acts.gapJob = (el) => {
    const j = D().jobs.find((x) => x.id === el.dataset.id); const t = (j.req || '').toLowerCase();
    const map = [['pfmea', 'pfmea'], ['apqp', 'apqp'], ['ppap', 'ppap'], ['iatf', 'iatf'], ['plc', 'plc-01'], ['autocad', 'cad-setup'], ['solid', 'cad-setup'], ['excel', 'data-excel'], ['work study', 'time-study'], ['kaizen', 'kaizen'], ['5ส', 'five-s'], ['5s', 'five-s'], ['qcc', 'qc-tools'], ['8d', 'iatf'], ['spc', 'spc'], ['fmea', 'pfmea'], ['compressor', 'compressor-structure'], ['air condition', 'refrig-cycle'], ['cost', 'cost-roi'], ['oee', 'oee'], ['lean', 'seven-wastes'], ['action plan', 'action-plan'], ['new model', 'new-model'], ['bom', 'eci-bom'], ['ecr', 'eci-bom'], ['eci', 'eci-bom'], ['dfmea', 'dfmea'], ['msa', 'control-plan-msa']];
    const ids = [...new Set(map.filter((m) => t.includes(m[0])).map((m) => m[1]))];
    const d = D();
    const rows = ids.map((id) => { const l = A.lessonById(id); const p = d.lessons[id]; const acc = A.accuracy((x) => x.src === 'lesson' && x.ref === id); return '<li><button class="li" data-act="openLesson" data-id="' + id + '"><b>' + esc(l.title) + '</b><small>' + (p && p.status === 'learned' ? 'เรียนแล้ว' : 'ยังไม่เรียน') + (acc != null ? ' · ตอบถูก ' + pct(acc) : '') + '</small></button></li>'; }).join('');
    A.sheet('<h2>' + esc(j.position) + ' · ' + esc(j.company) + '</h2><p class="muted small">เทียบคำสำคัญในคุณสมบัติประกาศกับบทเรียนในแอป</p>' + (ids.length ? '<ul class="rv">' + rows + '</ul>' : '<p>ยังไม่พบคำสำคัญที่ตรงกับบทเรียน ลองวางคุณสมบัติจากประกาศเป็นภาษาอังกฤษหรือไทยให้ครบ</p>') + '<div class="row end"><button class="btn" data-act="closeSheet">ปิด</button></div>');
  };
  A.acts.openLesson = (el) => { A.closeSheet(); A.go('lesson-' + el.dataset.id); };

  /* ================= INTERVIEW HISTORY & PROGRESS ================= */
  R.ihistory = () => {
    const d = D(); const s = d.interviews.slice().sort((a, b) => (a.ts < b.ts ? -1 : 1));
    let h = '<header class="ph"><button class="back" data-go="interview">‹ ศูนย์ฝึกสัมภาษณ์</button><p class="eyebrow">Progress Tracking</p><h1>พัฒนาการ</h1></header>';
    if (!s.length) return h + '<div class="empty"><p>ยังไม่มีข้อมูล กราฟจะเริ่มแสดงหลังฝึกครั้งแรก (ไม่มีคะแนนตัวอย่างปนกับข้อมูลจริง)</p><button class="btn primary" data-go="practice">เริ่มฝึก</button></div>';
    const mode = A.state.ihMode || 'week';
    const keyOf = (date) => (mode === 'week' ? A.weekStart(date) : date.slice(0, 7));
    const groups = {}; s.forEach((x) => { const k = keyOf(x.date); (groups[k] = groups[k] || []).push(x); });
    const keys = Object.keys(groups).sort().slice(-12);
    const mean = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
    const labels = keys.map((k) => (mode === 'week' ? thDate(k, { day: 'numeric', month: 'short' }) : k.slice(5) + '/' + k.slice(2, 4)));
    const cb = keys.map((k) => mean(groups[k].filter((x) => x.confBefore).map((x) => A.avg(x.confBefore))));
    const ca = keys.map((k) => mean(groups[k].filter((x) => x.confAfter).map((x) => A.avg(x.confAfter))));
    const tot = keys.map((k) => mean(groups[k].filter((x) => x.total != null).map((x) => x.total)));
    const commS = keys.map((k) => mean(groups[k].filter((x) => x.parts && x.parts.comm != null).map((x) => (x.parts.comm / 15) * 100)));
    const fitS = keys.map((k) => mean(groups[k].filter((x) => x.parts && x.parts.fit != null).map((x) => x.parts.fit * 10)));
    h += '<div class="seg"><button class="' + (mode === 'week' ? 'on' : '') + '" data-act="ihMode" data-m="week">รายสัปดาห์</button><button class="' + (mode === 'month' ? 'on' : '') + '" data-act="ihMode" data-m="month">รายเดือน</button></div>';
    h += '<section class="card"><h2>Confidence Progress (ประเมินตนเอง)</h2>' + A.lineChart([{ name: 'ก่อนฝึก', values: cb }, { name: 'หลังฝึก', values: ca }], { labels, ymin: 0, ymax: 10, ticks: [0, 5, 10], title: 'ความมั่นใจ' }) + '</section>';
    h += '<section class="card"><h2>Interview Performance (เบื้องต้นจากข้อความ)</h2>' + A.lineChart([{ name: 'คะแนนรวม', values: tot }, { name: 'การสื่อสาร %', values: commS }, { name: 'Company Fit %', values: fitS }], { labels, ymin: 0, ymax: 100, ticks: [0, 50, 100], title: 'คะแนนสัมภาษณ์', legend: true }) + '</section>';
    const lastC = s.filter((x) => x.confAfter).slice(-1)[0];
    if (lastC) h += '<section class="card"><h2>ความมั่นใจล่าสุดแยก 10 ด้าน</h2><div class="scores">' + IV.confItems.map((n, i) => '<div><span>' + esc(n) + '</span><b>' + (lastC.confAfter[i] || '—') + '/10</b>' + A.bar(lastC.confAfter[i] || 0, 10) + '</div>').join('') + '</div></section>';
    h += '<section class="card"><h2>Daily Interview Log</h2><ul class="rv">' + s.slice().reverse().map((x) => '<li><details><summary><b>' + esc(thDate(x.date)) + ' · ' + esc(x.title) + '</b> <span class="muted small">' + (x.total != null ? x.total + '/100' : '') + (x.confBefore && x.confAfter ? ' · มั่นใจ ' + A.avg(x.confBefore).toFixed(1) + ' → ' + A.avg(x.confAfter).toFixed(1) : '') + (x.aiScore != null ? ' · AI ' + x.aiScore : '') + '</span></summary>' + (x.questions || []).map((q, i) => '<p class="small"><b>' + esc(q) + '</b><br>' + nl((x.answers || [])[i] || '-') + '</p>').join('') + (x.strength ? '<p class="small"><b>จุดแข็ง:</b> ' + esc(x.strength) + '</p>' : '') + (x.improve ? '<p class="small"><b>ต้องปรับ:</b> ' + esc(x.improve) + '</p>' : '') + (x.better ? '<p class="small"><b>เวอร์ชันปรับปรุง:</b><br>' + nl(x.better) + '</p>' : '') + (x.revisit ? '<p class="small pill warn">นัดกลับมาฝึก</p>' : '') + '</details></li>').join('') + '</ul></section>';
    return h;
  };
  A.acts.ihMode = (el) => { A.state.ihMode = el.dataset.m; A.rerender(); };

  /* ================= PERSONAL KPI ================= */
  R.kpi = () => {
    const d = D(); const K = C.kpis;
    const latest = (type) => d.kpi.filter((r) => r.type === type).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    const base = latest('baseline'), cur = latest('current') || base, tgt = latest('target');
    let h = '<header class="ph"><button class="back" data-go="learn">‹ เรียนรู้</button><p class="eyebrow">Personal Engineering KPI</p><h1>KPI & Skill Radar</h1></header>';
    h += '<section class="card"><h2>Skill Radar</h2>';
    if (!base) h += '<p class="warnbox">รอประเมินเริ่มต้น (Baseline) ระบบจะไม่สร้างคะแนนขึ้นเอง</p>';
    else h += A.radar(K.map((k) => k.name.split(' ')[0]), [{ name: 'Baseline', cls: 0, values: K.map((k) => base.scores[k.k]) }, { name: 'Current', cls: 1, values: K.map((k) => cur.scores[k.k]) }, { name: 'Target', cls: 2, values: K.map((k) => (tgt ? tgt.scores[k.k] : null)) }]);
    h += '<div class="row wrap"><button class="btn primary" data-act="kpiForm" data-type="' + (base ? 'current' : 'baseline') + '">' + (base ? 'ประเมินสัปดาห์นี้ (Current)' : 'ประเมินเริ่มต้น (Baseline)') + '</button><button class="btn ghost" data-act="kpiForm" data-type="target">ตั้งเป้าหมาย (Target)</button>' + (base ? '<button class="btn ghost" data-act="kpiForm" data-type="baseline">แก้ Baseline</button>' : '') + '</div></section>';
    if (base) {
      const rows = K.map((k) => {
        const b = base.scores[k.k], c = cur.scores[k.k], t = tgt ? tgt.scores[k.k] : null;
        let prog = '—';
        if (b != null && c != null && t != null) prog = t === b ? 'บรรลุเป้าแล้ว' : Math.round(clamp(((c - b) / (t - b)) * 100, 0, 100)) + '%' + (c > t ? ' (เกินเป้า)' : '');
        return { k, b, c, t, imp: c != null && b != null ? c - b : null, prog };
      });
      const sorted = rows.filter((r) => r.imp != null).sort((a, b) => b.imp - a.imp);
      const weakest = rows.filter((r) => r.c != null).sort((a, b) => a.c - b.c)[0];
      h += '<section class="card"><h2>KPI Dashboard</h2><div class="tbl"><table><thead><tr><th>ทักษะ</th><th>Base</th><th>Now</th><th>Target</th><th>+/−</th><th>Progress</th></tr></thead><tbody>' + rows.map((r) => '<tr><td>' + esc(r.k.name) + '<br><small class="muted">' + esc(r.k.th) + '</small></td><td>' + (r.b ?? '—') + '</td><td><b>' + (r.c ?? '—') + '</b></td><td>' + (r.t ?? '—') + '</td><td>' + (r.imp == null ? '—' : (r.imp > 0 ? '+' : '') + r.imp) + '</td><td>' + esc(r.prog) + '</td></tr>').join('') + '</tbody></table></div>';
      if (sorted[0] && sorted[0].imp > 0) h += '<p>พัฒนาเร็วที่สุด: <b>' + esc(sorted[0].k.name) + '</b></p>';
      if (weakest) h += '<p>ยังอ่อนที่สุด: <b>' + esc(weakest.k.name) + '</b> (' + weakest.c + '/5) → ควรให้ความสำคัญสัปดาห์หน้า ระบบจะเลือกบทเรียนด้านนี้ในแผนอ่านก่อน</p>';
      h += '<p class="small muted">Progress = (Current − Baseline) ÷ (Target − Baseline) × 100 จำกัด 0–100%</p></section>';
    }
    h += '<section class="card"><h2>Learning KPI (คำนวณจากข้อมูลจริง)</h2>' + A.learningKpiHTML() + '</section>';
    h += '<details class="card"><summary>เกณฑ์คะแนน 1–5</summary><dl class="vocab">' + C.kpiLevels.map((l) => '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd>').join('') + '</dl><p class="small muted">ใส่หลักฐานทุกครั้ง เช่น ผล Quiz, บันทึกหน้างาน, ผลงาน ห้ามเพิ่มคะแนนเพียงเพราะเรียนจบ</p></details>';
    if (d.kpi.length) h += '<details class="card"><summary>ประวัติการประเมิน (' + d.kpi.length + ')</summary><ul class="rv">' + d.kpi.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).map((r) => '<li><b>' + esc(thDate(r.date)) + ' · ' + esc(r.type) + '</b> <span class="small muted">เฉลี่ย ' + A.avg(r.scores).toFixed(2) + '</span></li>').join('') + '</ul></details>';
    return h;
  };
  A.learningKpiHTML = () => {
    const d = D(); const t = today();
    const n30 = d.notes.filter((n) => !n.deleted && diffDays(t, n.date) < 30);
    const ownRate = n30.length ? n30.filter((n) => n.ownWords).length / n30.length : null;
    const rows = [
      ['ความรู้ใหม่ที่บันทึก (30 วัน)', n30.length],
      ['ครั้งที่ทบทวน (30 วัน)', d.reviews.filter((r) => diffDays(t, r.date) < 30).length],
      ['อัตราตอบถูก (30 วัน)', pct(A.accuracy(null, 30))],
      ['อธิบายด้วยภาษาตัวเอง', pct(ownRate)],
      ['ความสามารถคำนวณ (Calculation)', pct(A.accuracy((x) => x.lv === 3))],
      ['ประยุกต์/วิเคราะห์/ตัดสินใจ (ระดับ 4–6)', pct(A.accuracy((x) => x.lv >= 4))],
      ['ความต่อเนื่อง (วันที่เรียนใน 30 วัน)', [...A.activeDays()].filter((x) => diffDays(t, x) < 30).length + ' วัน'],
      ['เรียนต่อเนื่อง', A.streak(A.activeDays()) + ' วัน']
    ];
    return '<div class="scores">' + rows.map((r) => '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>').join('') + '</div><p class="small muted">แยกจากคะแนนทักษะการทำงานจริงด้านบน</p>';
  };
  A.acts.kpiForm = (el) => {
    const type = el.dataset.type; const d = D();
    const prev = d.kpi.filter((r) => r.type === type).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    const label = { baseline: 'Baseline: คะแนนวันเริ่มต้น', current: 'Current: คะแนนปัจจุบัน', target: 'Target: เป้าหมาย' }[type];
    let h = '<form id="kpiForm" class="form"><h2>' + label + '</h2><label for="k-date">วันที่ประเมิน</label><input type="date" id="k-date" value="' + today() + '">';
    C.kpis.forEach((k) => {
      const v = prev ? prev.scores[k.k] : ''; const acc = A.accuracy((x) => (x.src === 'lesson' && A.lessonById(x.ref) && A.lessonById(x.ref).kpi === k.k));
      h += '<fieldset class="kf"><legend>' + esc(k.name) + '<small>' + esc(k.th) + (acc != null ? ' · ตอบถูกในบทที่เกี่ยวข้อง ' + pct(acc) : '') + '</small></legend><div class="seg5">' + [1, 2, 3, 4, 5].map((n) => '<label><input type="radio" name="k-' + k.k + '" value="' + n + '"' + (Number(v) === n ? ' checked' : '') + '><span>' + n + '</span></label>').join('') + '</div>' + (type !== 'target' ? '<input name="e-' + k.k + '" placeholder="หลักฐาน เช่น Quiz OEE 80%, จับเวลาเครื่องจริง 20 รอบ" value="' + esc(prev && prev.evidence ? prev.evidence[k.k] || '' : '') + '">' : '') + '</fieldset>';
    });
    h += '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>';
    A.sheet(h);
    document.getElementById('kpiForm').addEventListener('submit', (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const scores = {}, evidence = {};
      C.kpis.forEach((k) => { const v = fd.get('k-' + k.k); if (v) scores[k.k] = Number(v); const ev = fd.get('e-' + k.k); if (ev) evidence[k.k] = String(ev); });
      if (Object.keys(scores).length < C.kpis.length) { A.toast('ให้คะแนนครบทั้ง 12 ด้าน', 'warn'); return; }
      d.kpi.push({ id: uid(), type, date: document.getElementById('k-date').value || today(), scores, evidence });
      A.save('kpi'); A.closeSheet(); A.toast('บันทึก KPI แล้ว'); A.rerender();
    });
  };

  /* ================= WEEKLY REPORT ================= */
  A.weekData = (ws) => {
    const d = D(); const we = addDays(ws, 6); const inW = (x) => x >= ws && x <= we;
    const notes = d.notes.filter((n) => !n.deleted && inW(n.date));
    const reviews = d.reviews.filter((r) => inW(r.date));
    const att = d.attempts.filter((a) => inW(a.date));
    const acc = att.length ? att.reduce((s, a) => s + a.score, 0) / att.length : null;
    const byCat = {}; att.forEach((a) => { const c = a.cat || 'อื่น ๆ'; (byCat[c] = byCat[c] || []).push(a.score); });
    const catAcc = Object.keys(byCat).map((c) => [c, byCat[c].reduce((s, x) => s + x, 0) / byCat[c].length, byCat[c].length]).filter((x) => x[2] >= 2).sort((a, b) => b[1] - a[1]);
    const lessons = Object.keys(d.lessons).filter((k) => d.lessons[k].learnedAt && inW(d.lessons[k].learnedAt)).map(A.lessonById).filter(Boolean);
    const intern = d.intern.filter((x) => !x.deleted && inW(x.date));
    const iv = d.interviews.filter((x) => inW(x.date));
    return { ws, we, notes, reviews, att, acc, catAcc, lessons, intern, iv,
      unclear: notes.filter((n) => n.status === 'unclear' || n.unclear).map((n) => n.title),
      openQs: notes.filter((n) => n.questions).map((n) => n.title + ': ' + n.questions),
      applied: notes.filter((n) => n.status === 'applied' || n.application).map((n) => n.title),
      ideas: d.ideas.filter((x) => inW((x.createdAt || '').slice(0, 10))).map((x) => x.title).concat(intern.filter((x) => x.projectIdea).map((x) => x.projectIdea)) };
  };
  R.week = () => {
    const ws = A.state.ws || A.weekStart(today()); const w = A.weekData(ws); const p = A.weekData(addDays(ws, -7));
    const delta = (a, b) => (b ? (a - b > 0 ? '▲ ' : a - b < 0 ? '▼ ' : '= ') + Math.abs(a - b) : '');
    const best = w.catAcc[0], worst = w.catAcc[w.catAcc.length - 1];
    const nextL = A.pickLesson(addDays(w.we, 1));
    let h = '<header class="ph"><p class="eyebrow">Weekly Learning Review</p><h1>สรุปสัปดาห์</h1><div class="row between"><button class="btn sm ghost" data-act="wk" data-d="-7">‹ ก่อนหน้า</button><b>' + esc(thDate(w.ws)) + ' – ' + esc(thDate(w.we)) + '</b><button class="btn sm ghost" data-act="wk" data-d="7"' + (addDays(ws, 7) > today() ? ' disabled' : '') + '>ถัดไป ›</button></div></header>';
    h += '<div class="seg"><button data-go="review">ทบทวน</button><button data-go="quiz">แบบทดสอบ</button><button class="on">สรุปสัปดาห์</button></div>';
    h += '<div class="stats"><div><b>' + w.notes.length + '</b><span>ความรู้ใหม่ ' + delta(w.notes.length, p.notes.length) + '</span></div><div><b>' + w.lessons.length + '</b><span>บทเรียนจบ</span></div><div><b>' + w.reviews.length + '</b><span>ครั้งที่ทบทวน ' + delta(w.reviews.length, p.reviews.length) + '</span></div><div><b>' + pct(w.acc) + '</b><span>Quiz เฉลี่ย' + (p.acc != null && w.acc != null ? ' (สัปดาห์ก่อน ' + pct(p.acc) + ')' : '') + '</span></div></div>';
    const list = (t, arr) => '<h3>' + t + '</h3>' + (arr.length ? '<ul class="dots">' + arr.slice(0, 12).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p class="muted small">ไม่มีข้อมูลในสัปดาห์นี้</p>');
    h += '<section class="card">' + list('1. สัปดาห์นี้เรียนรู้อะไรบ้าง', w.notes.map((n) => n.title).concat(w.lessons.map((l) => 'บทเรียน: ' + l.title)));
    h += '<h3>5–6. หัวข้อที่เข้าใจดีที่สุด / ยังไม่เข้าใจ</h3><p>' + (best ? 'ดีที่สุด: <b>' + esc(best[0]) + '</b> (' + pct(best[1]) + ')' : 'ยังมีข้อมูล Quiz ไม่พอ (ต้องมีอย่างน้อย 2 ข้อต่อหมวด)') + (worst && worst !== best ? '<br>ต้องฝึกเพิ่ม: <b>' + esc(worst[0]) + '</b> (' + pct(worst[1]) + ')' : '') + '</p>';
    h += list('ยังไม่เข้าใจ', w.unclear) + list('7. คำถามที่ยังตอบไม่ได้', w.openQs) + list('8. ความรู้ที่นำไปใช้ในงานจริง', w.applied) + list('9. เชื่อมโยงกับโปรเจกต์ได้', w.ideas);
    h += '<h3>10. ควรเรียนสัปดาห์ถัดไป</h3><p><b>' + esc(nextL.title) + '</b>' + (worst ? ' และทบทวนหมวด ' + esc(worst[0]) : '') + '</p>';
    h += '<h3>ฝึกงานและสัมภาษณ์</h3><p>บันทึกฝึกงาน ' + w.intern.length + ' วัน · ฝึกสัมภาษณ์ ' + w.iv.length + ' ครั้ง' + (w.iv.filter((x) => x.confAfter).length ? ' · ความมั่นใจเฉลี่ยหลังฝึก ' + (w.iv.filter((x) => x.confAfter).reduce((s, x) => s + A.avg(x.confAfter), 0) / w.iv.filter((x) => x.confAfter).length).toFixed(1) + '/10' : '') + '</p></section>';
    h += '<div class="row wrap"><button class="btn primary" data-act="wkCopy">คัดลอกรายงาน</button><button class="btn ghost" data-act="wkQuiz">Quiz จากสัปดาห์นี้</button></div>';
    A.state.wkText = ['Weekly Learning Report ' + w.ws + ' ถึง ' + w.we, 'ความรู้ใหม่: ' + w.notes.length + ' (สัปดาห์ก่อน ' + p.notes.length + ')', 'บทเรียนจบ: ' + w.lessons.map((l) => l.title).join(', '), 'ทบทวน: ' + w.reviews.length + ' ครั้ง', 'Quiz เฉลี่ย: ' + pct(w.acc), 'เข้าใจดีที่สุด: ' + (best ? best[0] : '-'), 'ต้องฝึกเพิ่ม: ' + (worst ? worst[0] : '-'), 'คำถามค้าง: ' + w.openQs.join(' | '), 'นำไปใช้จริง: ' + w.applied.join(', '), 'ไอเดียโปรเจกต์: ' + w.ideas.join(', '), 'สัปดาห์หน้า: ' + nextL.title].join('\n');
    return h;
  };
  A.acts.wk = (el) => { A.state.ws = addDays(A.state.ws || A.weekStart(today()), Number(el.dataset.d)); A.rerender(); };
  A.acts.wkCopy = () => A.copy(A.state.wkText);
  A.acts.wkQuiz = () => {
    const w = A.weekData(A.state.ws || A.weekStart(today()));
    const pool = w.notes.flatMap((n) => A.questionsFor('note', n.id)).concat(w.lessons.flatMap((l) => A.questionsFor('lesson', l.id)));
    if (!pool.length) { A.toast('สัปดาห์นี้ยังไม่มีบันทึกหรือบทเรียนที่จบ', 'warn'); return; }
    A.state.quiz = { title: 'Quiz ประจำสัปดาห์', qs: A.seeded(pool, Date.now() + '').slice(0, 20), i: 0, scores: [], answered: false };
    A.onAnswer = (key, sc) => { const s = A.state.quiz; if (!s || key !== 'qz' + s.i) return; s.answered = true; s.scores[s.i] = sc; const b = document.getElementById('qNext'); if (b) b.disabled = false; };
    A.go('quiz');
  };

  /* ================= KAIZEN / PROJECT IDEAS ================= */
  const ISTAT = ['ไอเดีย', 'กำลังเก็บข้อมูล', 'วิเคราะห์', 'ขออนุมัติ/ทดลอง', 'เสร็จ', 'พักไว้'];
  const IDF = [['problem', 'ปัญหา / สภาพปัจจุบัน', 2], ['tool', 'เครื่องมือ IE ที่ใช้ (เช่น Time Study, Line Balancing, Pareto)', 1], ['dataNeed', 'ข้อมูลที่ต้องเก็บ', 2], ['idea', 'แนวทางปรับปรุง (ECRS)', 2], ['before', 'ก่อนปรับปรุง (ตัวเลข)', 1], ['after', 'หลังปรับปรุง (ตัวเลข)', 1], ['saving', 'ผลประหยัด / ประโยชน์', 1]];
  R.ideas = () => {
    const list = D().ideas;
    let h = '<header class="ph row between"><div><p class="eyebrow">Kaizen & Project Idea Bank</p><h1>Kaizen / โปรเจกต์</h1></div><button class="btn primary" data-act="newIdea">+ เพิ่มไอเดีย</button></header><div class="seg"><button data-go="log">ความรู้</button><button data-go="intern">บันทึกฝึกงาน</button><button class="on">Kaizen / โปรเจกต์</button></div>';
    if (!list.length) return h + '<div class="empty"><p>เก็บปัญหาที่เห็นในโรงงานเป็นไอเดียโปรเจกต์ เช่น Cycle Time ไม่เท่ากัน, ไลน์ไม่สมดุล, Downtime สูง แล้วติดตามจนเป็นโปรเจกต์นำเสนอตอนจบฝึกงาน</p></div>';
    return h + list.slice().reverse().map((x) => '<article class="card"><div class="row between"><h3>' + esc(x.title) + '</h3><span class="pill">' + esc(x.status) + '</span></div><p class="small"><span class="pill ' + (x.dataType === 'real' ? 'good' : 'warn') + '">' + (x.dataType === 'real' ? 'ข้อมูลจริง' : x.dataType === 'est' ? 'ประมาณการ' : 'ข้อมูลจำลอง') + '</span> ' + esc(x.tool || '') + '</p><p>' + esc(trunc(x.problem, 160)) + '</p>' + (x.before || x.after ? '<p class="small"><b>ก่อน:</b> ' + esc(x.before || '-') + ' → <b>หลัง:</b> ' + esc(x.after || '-') + '</p>' : '') + '<div class="row wrap"><button class="btn sm" data-act="editIdea" data-id="' + x.id + '">เปิด/แก้ไข</button></div></article>').join('');
  };
  A.ideaForm = (x) => {
    let h = '<form id="ideaForm" class="form"><h2>' + (x.id ? 'แก้ไขไอเดีย' : 'เพิ่มไอเดีย Kaizen / โปรเจกต์') + '</h2>' + A.field('id-title', 'ชื่อไอเดีย', x.title) + '<div class="grid2"><div><label for="id-status">สถานะ</label><select id="id-status">' + ISTAT.map((s) => '<option' + (s === x.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div><div><label for="id-dt">ประเภทข้อมูล</label><select id="id-dt"><option value="sim"' + (x.dataType === 'sim' ? ' selected' : '') + '>ข้อมูลจำลอง</option><option value="est"' + (x.dataType === 'est' ? ' selected' : '') + '>ประมาณการ</option><option value="real"' + (x.dataType === 'real' ? ' selected' : '') + '>ข้อมูลจริง (ได้รับอนุญาต)</option></select></div></div>';
    IDF.forEach((f) => { h += A.field('id-' + f[0], f[1], x[f[0]], f[2]); });
    h += '<div class="row end sticky-actions">' + (x.id ? '<button type="button" class="btn ghost danger-t" data-act="delIdea" data-id="' + x.id + '">ลบ</button>' : '') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>';
    A.sheet(h);
    document.getElementById('ideaForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim();
      if (!v('id-title')) { A.toast('ใส่ชื่อไอเดีย', 'warn'); return; }
      const d = D(); const rec = x.id ? d.ideas.find((y) => y.id === x.id) : { id: uid(), createdAt: new Date().toISOString() };
      rec.title = v('id-title'); rec.status = v('id-status'); rec.dataType = v('id-dt'); IDF.forEach((f) => { rec[f[0]] = v('id-' + f[0]); }); rec.updatedAt = new Date().toISOString();
      if (!x.id) d.ideas.push(rec);
      A.save('ideas'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
  A.acts.newIdea = () => A.ideaForm({ status: 'ไอเดีย', dataType: 'sim' });
  A.acts.editIdea = (el) => A.ideaForm(D().ideas.find((x) => x.id === el.dataset.id));
  A.acts.delIdea = async (el) => { A.closeSheet(); if (!(await A.ask('ลบไอเดียนี้?', 'ลบ', true))) return; const d = D(); d.ideas = d.ideas.filter((x) => x.id !== el.dataset.id); A.save('ideas'); A.rerender(); };
})();
