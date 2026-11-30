/* Industrial & Manufacturing Engineering map: sections 00–08, one topic per week, progress per section.
   A lesson counts as learned once its Recall level is passed (status 'learned'). Topics with no in-app lesson can be learned with a copied AI prompt and ticked by hand. */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const C = window.IEC;
  const { esc, today, weekStart, diffDays, addDays, thDate } = A;
  const byId = {}; C.lessons.forEach((l) => { byId[l.id] = l; });
  const subs = []; C.ieMap.forEach((s, si) => s.subs.forEach((x, xi) => { x.ls = x.ls.filter((id) => byId[id]); x.key = s.n + '.' + (xi + 1); x.si = si; subs.push(x); }));
  const start = () => D().meta.ieStart || weekStart(today());
  const weekNo = () => Math.max(1, Math.floor(diffDays(today(), start()) / 7) + 1);
  const learned = (id) => { const p = D().lessons[id]; return !!(p && p.status === 'learned'); };
  const manual = (x) => !!(D().meta.ieDone || {})[x.key];
  const subDone = (x) => manual(x) || (x.ls.length > 0 && x.ls.every(learned));
  const lessonBtn = (id) => { const l = byId[id]; const ok = learned(id); return '<button class="li iel" data-go="lesson-' + id + '"><b>' + (ok ? '✓ ' : '') + esc(l.title) + '</b><small>Learning Loop ' + A.loopCount(id) + '/6' + (ok ? ' · ผ่าน Recall แล้ว' : '') + '</small></button>'; };
  const prompt = (x) => 'คุณคือครูสอนวิศวกรรมอุตสาหการและการผลิต ให้นักศึกษา IE ที่ฝึกงานฝ่ายผลิตในโรงงานคอมเพรสเซอร์ สอนหัวข้อ: ' + x.t + '\nหัวข้อย่อย: ' + x.topics.join(', ') + '\n\nสอนเป็นภาษาไทยตามลำดับ Learning Loop:\n1) Read: คำถามนำการอ่าน + เนื้อหากระชับ 5–7 ประเด็น + ตัวอย่างในโรงงาน (ตัวเลขสมมติต้องเขียนกำกับว่าเป็นข้อมูลจำลอง)\n2) Recall: Flashcard 5 ใบ และ Quiz 5 ข้อ (ยังไม่เฉลยจนกว่าฉันตอบ)\n3) Explain: ให้ฉันอธิบายแบบสอนมือใหม่ แล้วชี้จุดที่ขาด\n4) Practice: แบบฝึก 1 งานที่ทำได้ใน 30–60 นาที (Excel / Minitab / Power BI / Python ตามหัวข้อ)\n5) Simulate: สถานการณ์จำลองในโรงงานหรือการสัมภาษณ์งาน 1 สถานการณ์\nปิดท้ายด้วย 3 คำถาม Reflect ห้ามแต่งข้อมูลโรงงานจริง';
  const goLabel = { aiweek: 'เรียนใน AI สัปดาห์นี้', interview: 'ฝึกสัมภาษณ์', 'portfolio-p01': 'เปิด Portfolio P01', 'portfolio-p02': 'เปิด Portfolio P02', 'portfolio-p03': 'เปิด Portfolio P03', 'portfolio-p04': 'เปิด Portfolio P04' };
  const subCard = (x, i, now) => {
    const d = subDone(x); const ln = x.ls.filter(learned).length;
    let h = '<div class="iesub' + (now ? ' now' : '') + '"><div class="card-h"><h3>' + (d ? '✓ ' : '') + esc(x.key + ' ' + x.t) + '</h3><span class="pill">สัปดาห์ ' + (i + 1) + '</span></div><p class="small muted">' + esc(x.topics.join(' · ')) + '</p>';
    if (x.ls.length) h += '<ul class="rv">' + x.ls.map((id) => '<li>' + lessonBtn(id) + '</li>').join('') + '</ul><p class="small">บทที่ผ่าน Recall แล้ว ' + ln + '/' + x.ls.length + '</p>';
    else h += '<p class="small muted">ยังไม่มีบทเต็มในแอป เรียนกับ AI ตาม Learning Loop ได้จากปุ่มคัดลอก แล้วทำเครื่องหมายเอง</p>';
    h += '<div class="row wrap">' + (x.go ? '<button class="btn sm" data-go="' + x.go + '">' + esc(goLabel[x.go] || 'เปิด') + '</button>' : '') + '<button class="btn sm ghost" data-act="iePrompt" data-k="' + x.key + '">คัดลอกบทให้ AI สอน</button><button class="btn sm ' + (manual(x) ? 'good' : 'ghost') + '" data-act="ieDone" data-k="' + x.key + '">' + (manual(x) ? '✓ ทำเครื่องหมายแล้ว' : 'ทำเครื่องหมายว่าเรียนแล้ว') + '</button></div></div>';
    return h;
  };
  A.ieMapStats = () => { const per = C.ieMap.map((s) => { const xs = subs.filter((x) => x.si === C.ieMap.indexOf(s)); return [xs.filter(subDone).length, xs.length]; }); return { per, done: subs.filter(subDone).length, total: subs.length }; };
  R.iemap = () => {
    const n = weekNo(); const cur = Math.min(n, subs.length); const x = subs[cur - 1]; const st = A.ieMapStats();
    let h = '<header class="ph"><p class="eyebrow">Industrial & Manufacturing Engineering · สัปดาห์ละ 1 หัวข้อ</p><h1>แผนที่การเรียนรู้ IE</h1></header>';
    h += '<section class="card"><div class="card-h"><h2>หัวข้อสัปดาห์นี้ · ' + cur + ' / ' + subs.length + '</h2><span class="pill accent">' + esc(C.ieMap[x.si].n + ' ' + C.ieMap[x.si].name) + '</span></div>' + (n > subs.length ? '<p class="okbox small">ครบทุกหัวข้อแล้ว ทบทวนบทที่ถึงรอบ และทำโปรเจกต์ใน Portfolio ต่อ</p>' : '') + '<p class="small">ช่วงเรียน: ' + esc(thDate(addDays(start(), (cur - 1) * 7))) + ' – ' + esc(thDate(addDays(start(), cur * 7 - 1))) + '</p>' + subCard(x, cur - 1, true) + '</section>';
    h += '<section class="card"><div class="card-h"><h2>ความคืบหน้ารายหมวด</h2><span class="small">' + st.done + '/' + st.total + ' หัวข้อ</span></div>' + A.L.pbar(st.done / st.total) + '<ul class="iebars">' + C.ieMap.map((s, si) => '<li><span>' + esc(s.n + ' ' + s.name) + '</span><small>' + st.per[si][0] + '/' + st.per[si][1] + '</small>' + A.L.pbar(st.per[si][0] / st.per[si][1]) + '</li>').join('') + '</ul>';
    h += '<form id="ieStart" class="row wrap"><label class="inline">เริ่มสัปดาห์ที่ 1 วันที่ <input type="date" id="ie-s" value="' + esc(start()) + '"></label><button class="btn sm">บันทึก</button></form><p class="small muted">หัวข้อนับว่า "เรียนแล้ว" เมื่อทุกบทในหัวข้อผ่าน Recall (ระดับ 2 ของ Learning Loop) หรือเมื่อทำเครื่องหมายเอง</p></section>';
    h += C.ieMap.map((s, si) => { const xs = subs.filter((y) => y.si === si); return '<details class="card" data-si="' + si + '"' + (si === x.si || openS()[si] ? ' open' : '') + '><summary>' + esc(s.n + '. ' + s.name) + ' <small class="muted">(' + st.per[si][0] + '/' + st.per[si][1] + ')</small></summary>' + xs.map((y) => subCard(y, subs.indexOf(y), y === x)).join('') + '</details>'; }).join('');
    return h;
  };
  A.after.iemap = () => { document.querySelectorAll('details[data-si]').forEach((d) => d.addEventListener('toggle', () => { openS()[d.dataset.si] = d.open; })); document.getElementById('ieStart').addEventListener('submit', (e) => { e.preventDefault(); const v = document.getElementById('ie-s').value; if (v) { D().meta.ieStart = weekStart(v); A.save('meta'); A.rerender(); } }); };
  function openS() { A.state.ieOpen = A.state.ieOpen || {}; return A.state.ieOpen; }
  const find = (k) => subs.find((x) => x.key === k);
  A.acts.iePrompt = (el) => { const x = find(el.dataset.k); if (x) A.copy(prompt(x)); };
  A.acts.ieDone = (el) => { const m = D().meta; m.ieDone = m.ieDone || {}; const k = el.dataset.k; if (m.ieDone[k]) delete m.ieDone[k]; else m.ieDone[k] = today(); A.save('meta'); A.rerender(); };
  A.bootHooks = A.bootHooks || []; A.bootHooks.push(() => { const m = D().meta; if (!m.ieStart) { m.ieStart = weekStart(today()); A.save('meta'); } });
  /* "this week" tile on the Learn page */
  const learn = R.learn; R.learn = (a) => { const h = learn(a); const n = Math.min(weekNo(), subs.length); const x = subs[n - 1]; const st = A.ieMapStats(); const card = '<button class="tile alt aicard" data-go="iemap"><b>แผนที่ IE · หัวข้อสัปดาห์นี้</b><small>' + esc(x.key + ' ' + x.t) + ' · เรียนแล้ว ' + st.done + '/' + st.total + ' หัวข้อ</small></button>'; const i = h.indexOf('<div class="cards">'); return i < 0 ? h + card : h.slice(0, i) + card + h.slice(i); };
})();
