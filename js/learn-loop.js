/* Learning Loop for EVERY lesson ("How to learn anything faster"):
   L1 Read (guiding question, pause & explain) → L2 Recall (closed book, flashcards, quiz, spaced review)
   → L3 Explain (teach simply, write gaps) → L4 Practice (real task) → L5 Simulate reality (factory / interview / workplace)
   → Reflect (what did I learn? can I explain it without looking? how can I apply it today?).
   Progress per level is stored in D().lessons[id].loop. Recall scores are self-checked and labeled as such. */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const C = window.IEC;
  const { esc, nl, today, thDate } = A;
  const LV = [['read', '1 Read', 'อ่านให้เข้าใจ'], ['recall', '2 Recall', 'ทดสอบความจำ'], ['explain', '3 Explain', 'สอนคนอื่น'], ['practice', '4 Practice', 'ลงมือทำ'], ['sim', '5 Simulate', 'จำลองสถานการณ์จริง'], ['reflect', 'Reflect', 'สะท้อนคิด']];
  const loop = (id, create) => { const d = D(); const p = d.lessons[id] || (create ? (d.lessons[id] = { status: 'started', startedAt: today() }) : null); if (!p) return null; p.loop = p.loop || { done: {}, t: {} }; p.loop.done = p.loop.done || {}; p.loop.t = p.loop.t || {}; return p.loop; };
  A.loopCount = (id) => { const p = D().lessons[id]; return p && p.loop ? LV.filter((x) => p.loop.done[x[0]]).length : 0; };
  A.state.loopLv = A.state.loopLv || {};

  const kind = (l) => (l.track === 'lang' ? (l.cat === 'English for Work' ? 'en' : 'jp') : l.track === 'ai' ? 'ai' : 'eng');
  const guide = (l) => l.guide || ({ jp: 'ฉันจะใช้คำ/ประโยคในบทนี้พูดหรือเขียนในที่ทำงานได้อย่างไร?', en: 'ฉันจะใช้ประโยคในบทนี้รายงานหรือสื่อสารงานจริงได้อย่างไร?', ai: l.title + ' คืออะไร ทำงานอย่างไร และจะใช้แก้ปัญหาในโรงงานได้อย่างไร?' }[kind(l)] || l.title.split(':')[0] + ' คืออะไร ใช้แก้ปัญหาอะไรในโรงงาน และวัดผลอย่างไร?');
  const sims = (l) => {
    if (l.sim) return l.sim; const t = l.title.split(':')[0];
    return {
      jp: ['หัวหน้าชาวญี่ปุ่นเดินมาที่ไลน์ตอนเช้า ให้ทักทายและรายงานสถานะงานสั้น ๆ เป็นภาษาญี่ปุ่นโดยใช้คำจากบทนี้อย่างน้อย 3 คำ', 'สัมภาษณ์งานบริษัทญี่ปุ่น: ผู้สัมภาษณ์ขอให้แนะนำตัวและบอกว่าทำไมเรียนภาษาญี่ปุ่น'],
      en: ['Daily meeting with a foreign manager: report today\'s output and one problem in 60 seconds using phrases from this lesson.', 'Job interview: "Tell me about a problem you solved at your internship." Answer in English with STAR.'],
      ai: ['ผู้จัดการโรงงานถามว่า "' + t + ' จะช่วยลด Downtime หรือของเสียของเราได้อย่างไร" ให้อธิบายใน 1 นาที โดยไม่ใช้ศัพท์เทคนิคเกินจำเป็น', 'สัมภาษณ์ตำแหน่ง Data/AI ในโรงงาน: "อธิบาย ' + t + ' และยกตัวอย่างที่คุณเคยลองทำ"'],
      eng: ['ประชุมเช้ากับหัวหน้า (ชาวญี่ปุ่น): "สถานการณ์ ' + t + ' ของไลน์เราตอนนี้เป็นอย่างไร และควรปรับอะไรก่อน?" ตอบใน 60 วินาที แบบสรุปก่อน ตามด้วยตัวเลขและข้อเสนอ', 'สัมภาษณ์งาน Process/Production Engineer: "อธิบาย ' + t + ' และเล่าว่าคุณจะใช้มันในงานจริงอย่างไร" (ใช้ STAR และข้อมูลจริงเท่านั้น)']
    }[kind(l)];
  };
  const area = (id, k, label, rows, ph) => { const v = (loop(id) || { t: {} }).t[k] || ''; return '<label for="lp-' + k + '">' + label + '</label><textarea id="lp-' + k + '" class="lpauto" data-id="' + id + '" data-k="' + k + '" rows="' + (rows || 3) + '" placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea>'; };
  const doneBtn = (id, k, label) => { const dn = (loop(id) || { done: {} }).done[k]; return '<div class="row end"><button class="btn ' + (dn ? 'good' : 'primary') + '" data-act="lpDone" data-id="' + id + '" data-k="' + k + '">' + (dn ? '✓ ผ่านระดับนี้แล้ว' : label) + '</button></div>'; };
  const prompt = (l, mode) => {
    const L2 = loop(l.id) || { t: {} };
    const base = 'บทเรียน: ' + l.title + '\nประเด็นหลัก:\n- ' + l.points.join('\n- ') + '\n\n';
    if (mode === 'explain') return base + 'นี่คือคำอธิบายของฉันแบบสอนมือใหม่:\n' + (L2.t.teach || '[วางคำอธิบาย]') + '\n\nช่วยตรวจว่า: ถูกต้องไหม ขาดประเด็นอะไร ตรงไหนคลุมเครือ แล้วถามคำถามต่อ 3 ข้อเพื่อทดสอบความเข้าใจ ตอบเป็นภาษาไทย ห้ามแต่งข้อมูลโรงงานเพิ่ม';
    return base + 'ช่วยเล่นบทบาทสมมติตามสถานการณ์นี้: ' + sims(l)[0] + '\nถามฉันทีละคำถาม รอฉันตอบ แล้วให้ Feedback ด้านความถูกต้อง ความชัดเจน และสิ่งที่ควรพูดเพิ่ม ใช้ข้อมูลจริงของฉันเท่านั้น';
  };

  R.lesson = (id) => {
    const l = A.lessonById(id); if (!l) return R.learn(); const d = D();
    const p = d.lessons[id] || (d.lessons[id] = { status: 'started', startedAt: today() }); const lp = loop(id, true); A.save('lessons');
    const cnt = A.loopCount(id); const first = (LV.find((x) => !lp.done[x[0]]) || LV[0])[0];
    const lv = A.state.loopLv[id] || first;
    let h = '<header class="ph"><button class="back" data-go="track-' + l.track + '">‹ ' + esc(A.trackById(l.track).name) + '</button><p class="eyebrow">' + esc(l.cat) + ' · ' + l.min + ' นาที</p><h1>' + esc(l.title) + '</h1></header>';
    h += '<section class="card loopbar"><div class="card-h"><b>Learning Loop</b><span class="pill accent">' + cnt + '/6</span></div>' + A.L.pbar(cnt / 6) + '<div class="lvnav">' + LV.map((x) => '<button class="' + (x[0] === lv ? 'on ' : '') + (lp.done[x[0]] ? 'ok' : '') + '" data-act="lpGo" data-id="' + id + '" data-k="' + x[0] + '"><b>' + (lp.done[x[0]] ? '✓ ' : '') + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></button>').join('') + '</div>' + (p.status === 'learned' && p.srs ? '<p class="small">ทบทวนครั้งถัดไป: <b>' + esc(thDate(p.srs.due)) + '</b> (เว้นระยะเพิ่มขึ้น 1 → 3 → 7 → 14 → 30 วัน)</p>' : '') + '</section>';
    const sec = (t, sub, body) => '<section class="card form"><h2>' + t + '</h2>' + (sub ? '<p class="small muted">' + sub + '</p>' : '') + body + '</section>';
    if (lv === 'read') {
      h += sec('Level 1 · Read to Understand', 'อ่านพร้อมคำถามในใจ หยุดหลังประเด็นสำคัญ แล้วอธิบายเป็นคำของตัวเอง', '<div class="guide"><small>คำถามนำการอ่าน</small><b>' + esc(guide(l)) + '</b></div>' + area(id, 'myq', 'คำถามของฉันเอง (ไม่บังคับ)', 1, 'อยากรู้อะไรจากบทนี้') + A.lessonBody(l, false) + '<p class="small muted">หยุดหลังอ่านแต่ละข้อ ถามตัวเองว่า "ถ้าต้องอธิบายข้อนี้ จะพูดว่าอะไร"</p>' + area(id, 'pause', 'หยุดแล้วอธิบายด้วยคำของฉัน', 4, 'สรุปสิ่งที่เข้าใจ 2–4 ประโยค และตอบคำถามนำการอ่าน') + doneBtn(id, 'read', 'อ่านและอธิบายแล้ว → ไป Recall'));
    } else if (lv === 'recall') {
      const cards = (l.en || []).map((v) => [v[0], v[1]]).concat((l.jp || []).map((v) => [v[1] + ' (' + v[0] + ')', v[2]])).concat(l.formula ? [['สูตรของบทนี้คืออะไร?', l.formula]] : []);
      const ck = lp.t.ck || {};
      h += sec('Level 2 · Recall (ปิดหนังสือ)', 'ห้ามเปิดดูเนื้อหา เขียนทุกอย่างที่จำได้ก่อน แล้วค่อยเปิดเทียบ', area(id, 'recall', 'สิ่งที่ฉันจำได้ (ไม่เปิดดู)', 5, 'นิยาม ขั้นตอน สูตร ตัวอย่าง…') + '<details class="chkpts"' + (Object.keys(ck).length ? ' open' : '') + '><summary>เปิดเทียบ: ติ๊กข้อที่ฉันจำได้จริง</summary><ul class="rv">' + l.points.map((pt, i) => '<li><label class="chk"><input type="checkbox" data-act="lpCk" data-id="' + id + '" data-i="' + i + '"' + (ck[i] ? ' checked' : '') + '> <span class="small">' + esc(pt) + '</span></label></li>').join('') + '</ul><p class="small">จำได้ด้วยตัวเอง <b>' + Object.values(ck).filter(Boolean).length + '/' + l.points.length + '</b> ประเด็น (ประเมินตนเอง) ข้อที่จำไม่ได้ให้กลับไปอ่านซ้ำ</p></details>' + (cards.length ? '<h3>Flashcards (แตะเพื่อพลิก)</h3><div class="fcards">' + cards.map((c) => '<button class="fcard" data-act="lpFlip"><span class="f">' + esc(c[0]) + '</span><span class="b">' + nl(c[1]) + '</span></button>').join('') + '</div>' : '') + '<h3>Quiz: ดึงความรู้จากความจำ</h3>' + l.q.map((q, i) => { const qq = Object.assign({ src: 'lesson', ref: l.id, qi: i, topic: l.title, cat: l.cat }, q); const key = 'ls' + i; A.qReg[key] = qq; return A.qHTML(qq, key); }).join('') + '<p class="small muted">เมื่อผ่านระดับนี้ ระบบจะนัดทบทวนแบบเว้นระยะให้อัตโนมัติ (พรุ่งนี้ แล้วห่างขึ้นเรื่อย ๆ ถึง 30 วัน) ดูได้ที่หน้า ทบทวน</p>' + (A.recallGate ? A.recallGate(l).html : '') + doneBtn(id, 'recall', 'ทดสอบตัวเองแล้ว → เริ่มนัดทบทวน'));
    } else if (lv === 'explain') {
      h += sec('Level 3 · Explain (สอนคนอื่น)', 'ถ้าอธิบายง่าย ๆ ไม่ได้ แปลว่ายังเข้าใจไม่ลึกพอ ตรงไหนที่พูดแล้วคลุมเครือ คือช่องว่างที่ต้องกลับไปเรียน', '<p>สมมติว่ากำลังสอน <b>พนักงานใหม่ในไลน์</b> หรือ <b>น้อง ม.ปลาย</b> ที่ไม่รู้เรื่องนี้เลย</p>' + area(id, 'teach', 'คำอธิบายแบบง่ายของฉัน (ไม่ใช้ศัพท์ยาก มีตัวอย่าง 1 ตัวอย่าง)', 6) + area(id, 'gaps', 'ตรงไหนที่อธิบายแล้วติดขัด / ไม่แน่ใจ (Gaps)', 3, 'เช่น ยังไม่แน่ใจว่าทำไมต้องคูณ Allowance') + '<div class="row wrap"><button type="button" class="btn ghost" data-act="lpPrompt" data-id="' + id + '" data-m="explain">คัดลอก Prompt ให้ AI ตรวจคำอธิบาย</button><button type="button" class="btn ghost" data-act="lpGapRead" data-id="' + id + '">กลับไปอ่านจุดที่ติด</button></div><p class="small muted">ลองพูดออกเสียง 1 นาที หรืออัดเสียงตัวเอง ความชัดเจนคือแบบทดสอบความเข้าใจที่ดีที่สุด</p>' + doneBtn(id, 'explain', 'อธิบายได้แล้ว'));
    } else if (lv === 'practice') {
      h += sec('Level 4 · Practice (ลงมือทำงานจริง)', 'ไม่ใช่แค่เรียนทักษะ แต่ฝึกใช้ทักษะ เริ่มจากงานเล็ก ขอ Feedback แล้วค่อยเพิ่มความยาก', '<div class="guide"><small>งานที่ต้องทำ</small><b>' + esc(l.practice || l.apply) + '</b></div>' + (l.formula ? '<p class="small">ลองตั้งโจทย์ใหม่ด้วยตัวเลขของตัวเอง (ระบุว่าเป็นข้อมูลจริงหรือจำลอง) แล้วคำนวณตามสูตรของบทนี้</p>' : '') + (l.observe ? '<p class="small"><b>หน้างาน:</b> ' + esc(l.observe.join(' · ')) + '</p>' : '') + area(id, 'work', 'สิ่งที่ฉันทำจริง / ผลลัพธ์ / สิ่งที่ผิดพลาด', 6) + area(id, 'fb', 'Feedback ที่ได้ (จากพี่เลี้ยง หัวหน้า หรือ AI)', 2) + '<div class="row wrap"><button type="button" class="btn ghost" data-act="lessonNote" data-id="' + id + '">บันทึกเป็นความรู้ของฉัน</button><button type="button" class="btn ghost" data-go="ideas">ต่อยอดเป็น Kaizen</button></div>' + doneBtn(id, 'practice', 'ลงมือทำแล้ว'));
    } else if (lv === 'sim') {
      const ss = sims(l);
      h += sec('Level 5 · Simulate Reality', 'ยิ่งฝึกใกล้สถานการณ์จริงเท่าไร ยิ่งพร้อมเมื่อเจอจริง', ss.map((s, i) => '<div class="guide"><small>สถานการณ์ ' + (i + 1) + '</small><b>' + esc(s) + '</b></div>' + area(id, 'sim' + i, 'คำตอบของฉัน (พูดออกเสียงก่อน แล้วค่อยจด)', 4)).join('') + '<div class="row wrap"><button type="button" class="btn ghost" data-act="lpPrompt" data-id="' + id + '" data-m="sim">คัดลอก Prompt ให้ AI เล่นบทบาทสมมติ</button>' + (kind(l) === 'eng' || kind(l) === 'ai' ? '<button type="button" class="btn ghost" data-go="practice">ฝึกสัมภาษณ์</button>' : '') + '</div>' + doneBtn(id, 'sim', 'ฝึกสถานการณ์จำลองแล้ว'));
    } else {
      h += sec('Reflect · 3 คำถามหลังเรียน', 'ไม่ต้องเรียนทุกอย่าง แต่ต้องเปลี่ยนสิ่งที่เรียนเป็นสิ่งที่ใช้ได้อย่างสม่ำเสมอ: Learn → Recall → Practice → Improve', area(id, 'r1', '1. ฉันได้เรียนรู้อะไร?', 3) + area(id, 'r2', '2. ฉันอธิบายได้โดยไม่ต้องเปิดดูไหม? (ถ้ายังไม่ได้ ตรงไหน)', 2) + area(id, 'r3', '3. วันนี้ฉันจะนำไปใช้อย่างไร?', 2) + doneBtn(id, 'reflect', 'จบ Learning Loop ของบทนี้'));
    }
    if (cnt === 6) h += '<p class="okbox">ครบทั้ง 5 ระดับและ Reflect แล้ว ระบบจะนัดทบทวนให้ตามรอบ ถ้าทบทวนแล้วจำไม่ได้ ให้กลับมาทำ Level 2–3 ซ้ำ</p>';
    A.onAnswer = null;
    return h;
  };
  A.after.lesson = () => {
    let tm; document.querySelectorAll('.lpauto').forEach((el) => el.addEventListener('input', () => { const lp = loop(el.dataset.id, true); lp.t[el.dataset.k] = el.value; clearTimeout(tm); tm = setTimeout(() => A.save('lessons'), 400); }));
  };
  A.acts.lpGo = (el) => { A.state.loopLv[el.dataset.id] = el.dataset.k; A.render(); };
  A.acts.lpDone = (el) => {
    const id = el.dataset.id, k = el.dataset.k; if (k === 'recall' && A.recallGate && !(loop(id) || { done: {} }).done.recall) { const g = A.recallGate(A.lessonById(id)); if (!g.ok) { A.toast(g.msg, 'warn'); return; } } const lp = loop(id, true); lp.done[k] = !lp.done[k]; if (lp.done[k]) lp.done[k + 'At'] = today();
    if (k === 'recall' && lp.done[k]) A.markLearned(id);
    if (lp.done[k]) { const i = LV.findIndex((x) => x[0] === k); const nx = LV.slice(i + 1).find((x) => !lp.done[x[0]]); if (nx) A.state.loopLv[id] = nx[0]; }
    A.save('lessons'); A.render();
  };
  A.acts.lpCk = (el) => { const lp = loop(el.dataset.id, true); lp.t.ck = lp.t.ck || {}; lp.t.ck[el.dataset.i] = el.checked; A.save('lessons'); A.rerender(); };
  A.acts.lpFlip = (el) => el.classList.toggle('flip');
  A.acts.lpPrompt = (el) => A.copy(prompt(A.lessonById(el.dataset.id), el.dataset.m));
  A.acts.lpGapRead = (el) => { A.state.loopLv[el.dataset.id] = 'read'; A.render(); };
  A.LOOP_LEVELS = LV;
})();
