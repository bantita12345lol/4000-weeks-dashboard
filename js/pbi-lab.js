/* Power BI step by step (#pbilab): from zero to a finished dashboard.
   1) "Data just arrived" workflow with copy prompts  2) chart chooser + audience table
   3) click-by-click recipes with done ticks  4) worked case: MTTR / MTBF Breakdown (model, DAX, 4 pages, interaction matrix, build checklist).
   Progress lives in meta.pbiHow and meta.pbiBuild. No API keys: prompts are copied. */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const C = window.IEC; const { esc, today } = A;
  const meta = (k) => { const m = D().meta; m[k] = m[k] || {}; return m[k]; };
  const openS = () => { A.state.plOpen = A.state.plOpen || {}; return A.state.plOpen; };
  const RULE = '\nกติกา: ห้ามแต่งข้อมูลหรือคอลัมน์ที่ไม่มี ตัวเลขตัวอย่างต้องระบุว่าเป็นตัวอย่าง ตอบเป็นภาษาไทย ใส่ศัพท์อังกฤษกำกับ ถ้าชื่อเมนูใน Power BI เวอร์ชันปัจจุบันอาจต่างไป ให้บอกตรง ๆ';
  const HOW = C.pbiHow; const CASE = C.pbiCase;
  const allHow = HOW.flatMap((g, gi) => g[2].map((x, xi) => ({ x, key: gi + '.' + xi, g: g[0] })));
  const lessonIds = ['pbi-00', 'pbi-09', 'pbi-10', 'pbi-11'];
  const learned = (id) => { const p = D().lessons[id]; return !!(p && p.status === 'learned'); };
  const det = (k, title, body, small) => '<details class="card plsec" data-pk="' + k + '"' + (openS()[k] ? ' open' : '') + '><summary>' + esc(title) + (small ? ' <small class="muted">' + esc(small) + '</small>' : '') + '</summary>' + body + '</details>';
  const table = (head, rows) => '<div class="tbl"><table><thead><tr>' + head.map((x) => '<th>' + esc(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c, i) => (i ? '<td>' : '<th scope="row">') + esc(c) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</tbody></table></div>';

  const howPrompt = (x, g) => 'สอนฉันทีละคลิกเรื่อง "' + x.t + '" ใน Power BI Desktop (หมวด ' + g + ')\nขั้นตอนที่ฉันมี:\n' + x.steps.map((s, i) => (i + 1) + ') ' + s).join('\n') + '\n\nขอ: 1) อธิบายทีละขั้นว่าคลิกที่ไหน เห็นอะไรบนจอ 2) ทำไมต้องทำขั้นนี้ 3) ข้อผิดพลาดที่มือใหม่เจอบ่อยและวิธีแก้ 4) ตัวอย่างกับข้อมูล MTTR / MTBF รายเครื่อง รายเดือน (ข้อมูลจำลอง) 5) แบบฝึก 1 ข้อให้ฉันลองทำ แล้วรอฉันส่งผล' + RULE;
  const daxPrompt = (d) => 'อธิบาย DAX นี้ทีละบรรทัดให้นักศึกษา IE ที่เพิ่งเริ่ม Power BI (หัวข้อ: ' + d[0] + ')\n\n' + d[1] + '\n\nโมเดล:\n' + CASE.model + '\n\nขอ: 1) แต่ละบรรทัดทำอะไร 2) Filter context ตอนอยู่ในการ์ด / ใน Matrix เครื่อง × เดือน ต่างกันอย่างไร 3) วิธีทดสอบใน DAX query view 4) ข้อผิดพลาดที่พบบ่อย 5) ถ้าข้อมูลของฉันต่างจากนี้ต้องแก้ตรงไหน' + RULE;
  const pagePrompt = (p) => 'ช่วยฉันสร้างหน้า "' + p.n + '" ใน Power BI ทีละขั้น\nผู้ใช้: ' + p.who + '\nคำถามที่หน้านี้ตอบ: ' + p.q + '\nผัง: ' + p.layout + '\nกราฟ:\n' + p.v.map((v) => '- ' + v.c + ' ' + v.n + ': ตอบ "' + v.q + '" ด้วย ' + v.chart + ' (' + v.why + ')').join('\n') + '\n\nโมเดล:\n' + CASE.model + '\nเป้า: ' + CASE.targets + '\n\nขอ: 1) ลำดับการวางกราฟและขนาดบน Canvas 16:9 2) ฟิลด์ที่ใส่ในแต่ละช่องของแต่ละกราฟ 3) Measure ที่ต้องใช้ (DAX) 4) Format ที่ต้องตั้ง (สี เส้นเป้า Data labels Sort) 5) Edit interactions ของหน้านี้ 6) วิธีตรวจว่าตัวเลขถูก' + RULE;
  const P = (t, d, p) => ({ t, d, p });
  const CPROMPTS = [
    P('สร้างไฟล์จำลอง MTTR / MTBF', 'ใช้ฝึกก่อนทำกับข้อมูลจริง', 'ช่วยเขียน Python (pandas + openpyxl) สร้างไฟล์ Excel ข้อมูลจำลองสำหรับฝึก Power BI แบบนี้:\n- ไฟล์รายเดือน 2026_M01 … 2026_M11, รายสัปดาห์ 2026_WK01 … 2026_WK48 และรายปี 2026_Y แยก Area: ALL, AMG-1, AMG-2 (ชื่อไฟล์เช่น 2026_M11-AMG-1.xlsx)\n- คอลัมน์: Machine, #, MTTR, MTBF แถวสุดท้ายชื่อ Totals (MTTR / MTBF ถ่วงน้ำหนักด้วย #)\n- 10 เครื่อง M-01 … M-10 แบ่ง 5 เครื่องต่อ Area ไฟล์ ALL มีทุกเครื่อง ค่าในไฟล์ ALL ต้องเท่ากับไฟล์ Area ของเครื่องนั้น\n- MTTR ส่วนใหญ่ 8–25 นาที, MTBF 2,000–6,500 นาที ให้ 1 เครื่องแย่ลงต่อเนื่องครึ่งปีหลัง และ 1 เครื่องเริ่มกลางปี (เดือนแรก ๆ ไม่มีข้อมูล)\n- ใส่ seed และหมายเหตุในไฟล์ว่าเป็นข้อมูลจำลอง\nถ้าฉันไม่มี Python ให้บอกวิธีทำใน Excel แทน' + RULE),
    P('ปรับกรณีศึกษาให้เข้ากับข้อมูลจริงของฉัน', 'เมื่อไฟล์จริงมีคอลัมน์ไม่เหมือนตัวอย่าง', 'ฉันจะสร้าง MTTR / MTBF Dashboard ตามแบบนี้:\nโมเดล:\n' + CASE.model + '\nหน้า: ' + CASE.pages.map((p) => p.n).join(' → ') + '\n\nแต่ไฟล์จริงของฉันมีโครงสร้าง: [วางชื่อไฟล์ ชื่อคอลัมน์ ตัวอย่าง 5 แถว โดยลบข้อมูลลับออก]\nช่วย: 1) บอกความต่างจากแบบ 2) ขั้นตอน Power Query ที่ต้องเปลี่ยน 3) Measure ที่ต้องแก้ 4) กราฟที่ทำไม่ได้ด้วยข้อมูลนี้และต้องเก็บอะไรเพิ่ม 5) วิธีตรวจตัวเลขกับยอดรวมในไฟล์' + RULE),
    P('ให้ AI รีวิวแบบ Dashboard ของฉัน', 'ก่อนส่งหัวหน้า', 'รีวิวแบบ Power BI Dashboard นี้เหมือนผู้เชี่ยวชาญ Data visualization ในโรงงาน:\nผู้ใช้และคำถามต่อหน้า:\n' + CASE.pages.map((p) => p.n + ' (' + p.who + '): ' + p.q + ' · กราฟ: ' + p.v.map((v) => v.c + ' ' + v.chart).join('; ')).join('\n') + '\nเป้า: ' + CASE.targets + '\n\nให้คะแนน 1–5 แต่ละหน้าในด้าน: ตอบคำถามได้เร็ว, เลือกกราฟเหมาะ, ใช้สีสม่ำเสมอ, ความหนาแน่น, Interaction แล้วเสนอการปรับที่คุ้มที่สุด 3 ข้อต่อหน้า พร้อมเหตุผล' + RULE),
    P('ซ้อมนำเสนอ Dashboard ให้หัวหน้า', 'ก่อนประชุม', 'ช่วยฉันซ้อมนำเสนอ MTTR / MTBF Dashboard 4 หน้า (' + CASE.pages.map((p) => p.n).join(', ') + ') ให้หัวหน้าฝ่ายผลิตใน 3 นาที เขียนสคริปต์เปิด เล่าแต่ละหน้าว่าให้ใครใช้และตอบคำถามอะไร แล้วเล่นบทหัวหน้าถามคำถามยาก 5 ข้อทีละข้อ (เช่น ทำไม MTTR รวมไม่เท่าค่าเฉลี่ยเครื่อง, ตัวเลขมาจากไหน, อัปเดตบ่อยแค่ไหน) รอฉันตอบแล้วให้ข้อเสนอแนะ ห้ามสมมติผลลัพธ์ที่ฉันยังไม่ได้ทำ' + RULE)
  ];

  R.pbilab = () => {
    const hm = meta('pbiHow'); const bm = meta('pbiBuild');
    const hd = allHow.filter((o) => hm[o.key]).length; const bd = CASE.build.filter((_, i) => bm[i]).length;
    let h = '<header class="ph"><p class="eyebrow">Power BI · เริ่มจากศูนย์ถึงส่งงาน</p><h1>Power BI ทีละขั้น</h1></header>';
    h += '<section class="card"><h2>เส้นทางเรียน</h2><ol class="pl-road"><li><b>ได้ข้อมูลมาแล้วเริ่มยังไง</b> คิดก่อนว่าใครใช้ ถามอะไร ใช้กราฟอะไร</li><li><b>ทำทีละคลิก</b> Power Query → Model → DAX → Dashboard → Publish</li><li><b>กรณีศึกษา MTTR / MTBF</b> แบบรายงาน 4 หน้าของคุณ ตั้งแต่ไฟล์ถึง Interaction</li></ol>' +
      '<ul class="rv">' + lessonIds.map((id) => { const l = A.lessonById(id); return l ? '<li><button class="li iel" data-go="lesson-' + id + '"><b>' + (learned(id) ? '✓ ' : '') + esc(l.title) + '</b><small>Learning Loop ' + A.loopCount(id) + '/6' + (learned(id) ? ' · ผ่าน Recall แล้ว' : '') + '</small></button></li>' : ''; }).join('') + '</ul>' +
      '<div class="row wrap"><button class="btn sm ghost" data-go="pbi">บทเรียน Power BI 1–8 และคลัง DAX</button></div>' +
      '<p class="small muted">ความคืบหน้า: ทำทีละคลิกแล้ว ' + hd + '/' + allHow.length + ' เรื่อง · Checklist กรณีศึกษา ' + bd + '/' + CASE.build.length + ' ขั้น</p>' + A.L.pbar(hd / allHow.length) + '</section>';

    h += det('start', '1 · ได้ข้อมูลมาแล้วเริ่มยังไง', '<p class="small">อย่าเริ่มจากกราฟ เริ่มจากคนใช้และคำถาม ทำตามลำดับ แต่ละขั้นมี Prompt ให้คัดลอกไปใช้กับข้อมูลของคุณ (ลบข้อมูลลับของบริษัทก่อนวางเสมอ)</p><p class="small okbox">ประโยคตรวจทุกกราฟ: "กราฟนี้ตอบคำถาม ___ ให้ ___ เพื่อตัดสินใจ ___" ถ้าเขียนไม่ได้ ให้ตัดกราฟนั้นทิ้ง</p><ul class="rv">' +
      C.pbiStart.map((w, i) => '<li class="plstep"><b>' + esc(w.t) + '</b><p class="small">' + esc(w.d) + '</p><p class="small muted">ได้ผลลัพธ์: ' + esc(w.out) + '</p><button class="btn sm ' + (i === C.pbiStart.length - 1 ? 'primary' : 'ghost') + '" data-act="plStart" data-i="' + i + '">คัดลอก Prompt</button></li>').join('') + '</ul>', C.pbiStart.length + ' ขั้น');

    h += det('chart', '2 · เลือกกราฟจากคำถาม และใครใช้', '<h3>คำถาม → กราฟ</h3>' + table(['คำถาม', 'กราฟ', 'ดี', 'ระวัง'], C.pbiCharts) +
      '<h3>ผู้บริหาร vs คนทำงาน ต้องการไม่เหมือนกัน</h3>' + table(['', 'ผู้บริหาร', 'หัวหน้างาน / ช่าง / วิศวกร'], C.pbiAudience) +
      '<p class="small">หลักที่ใช้: หน้าแรกต้องไม่มีอะไรที่ต้อง "กดก่อนถึงจะเข้าใจ" คนทำงานได้หน้าที่กดเจาะได้ทุกจุด · สีมีความหมายเดียวทั้งรายงาน: แดง = ไม่ผ่าน เขียว = ผ่าน สีกลาง = ไม่มีเป้า · หลีกเลี่ยง Pie, Gauge และ 3D เมื่อมีแบบที่อ่านง่ายกว่า</p>', C.pbiCharts.length + ' แบบ');

    h += det('how', '3 · ทำทีละคลิก', '<p class="small muted">ชื่อเมนูอ้างอิง Power BI Desktop รุ่นปัจจุบัน ถ้าเวอร์ชันของคุณต่างไป ใช้ช่องค้นหาด้านบนของโปรแกรม แต่ละเรื่องกดคัดลอก Prompt ให้ AI สอนต่อได้ และติ๊กเมื่อทำได้แล้ว</p>' +
      HOW.map((g, gi) => { const n = g[2].filter((_, xi) => hm[gi + '.' + xi]).length; return '<details class="plgrp" data-pk="g' + gi + '"' + (openS()['g' + gi] ? ' open' : '') + '><summary>' + esc(g[0]) + ' <small class="muted">' + esc(g[1]) + ' · ' + n + '/' + g[2].length + '</small></summary><ul class="rv">' +
        g[2].map((x, xi) => { const k = gi + '.' + xi; const on = !!hm[k]; return '<li class="plhow"><div class="card-h"><b>' + (on ? '✓ ' : '') + esc(x.t) + '</b></div><ol class="small">' + x.steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol><p class="small muted">เคล็ดลับ: ' + esc(x.tip) + '</p><div class="row wrap"><button class="btn sm ' + (on ? 'good' : 'ghost') + '" data-act="plHow" data-k="' + k + '">' + (on ? '✓ ทำได้แล้ว' : 'ทำได้แล้ว') + '</button><button class="btn sm ghost" data-act="plHowP" data-k="' + k + '">คัดลอก Prompt</button>' + (x.lesson ? '<button class="btn sm ghost" data-go="lesson-' + x.lesson + '">บทเรียน</button>' : '') + '</div></li>'; }).join('') + '</ul></details>'; }).join(''), hd + '/' + allHow.length);

    let cs = '<p class="small warnbox">' + esc(CASE.note) + '</p>';
    cs += '<h3>ไฟล์ข้อมูล</h3>' + table(['ไฟล์', 'ชื่อ', 'มีอะไร', 'ใช้ทำ'], CASE.files);
    cs += '<h3>เป้าและสี</h3><p class="small">' + esc(CASE.targets) + '</p>';
    cs += '<h3>Data model</h3><pre class="dax">' + esc(CASE.model) + '</pre>';
    cs += '<h3>โครงสร้างรายงาน 3 แนวคิด</h3>' + table(['แนวคิด', 'หน้า', 'เหตุผล'], CASE.concepts);
    cs += '<h3>4 หน้า: ใครใช้ ถามอะไร กราฟอะไร</h3>' + CASE.pages.map((p, pi) => '<details class="plgrp" data-pk="p' + pi + '"' + (openS()['p' + pi] ? ' open' : '') + '><summary>' + esc(p.n) + ' <small class="muted">' + esc(p.who) + '</small></summary><p class="small"><b>คำถาม:</b> ' + esc(p.q) + '</p><p class="small"><b>ผัง:</b> ' + esc(p.layout) + '</p><ul class="rv">' +
      p.v.map((v) => '<li class="plv"><b><span class="plcode">' + esc(v.c) + '</span> ' + esc(v.n) + '</b><p class="small">ตอบ: ' + esc(v.q) + '</p><p class="small">กราฟ: ' + esc(v.chart) + '</p><p class="small muted">ทำไม: ' + esc(v.why) + '</p></li>').join('') + '</ul><button class="btn sm ghost" data-act="plPage" data-i="' + pi + '">คัดลอก Prompt สร้างหน้านี้ทีละขั้น</button></details>').join('');
    cs += '<h3>DAX ที่ใช้</h3>' + CASE.dax.map((d, di) => '<details class="plgrp" data-pk="d' + di + '"' + (openS()['d' + di] ? ' open' : '') + '><summary>' + esc(d[0]) + '</summary><pre class="dax">' + esc(d[1]) + '</pre><div class="row wrap"><button class="btn sm ghost" data-act="plDaxCopy" data-i="' + di + '">คัดลอกโค้ด</button><button class="btn sm ghost" data-act="plDax" data-i="' + di + '">คัดลอก Prompt อธิบาย</button></div></details>').join('');
    cs += '<h3>กดรูปไหน รูปไหนเปลี่ยนอย่างไร</h3><p class="small muted">Filter = เหลือเฉพาะค่าที่กด · Highlight = เห็นทุกค่า ค่าที่กดเข้ม (เฉพาะกราฟแท่ง เส้น จุด) · — = ไม่เปลี่ยน · Slicer 5 ตัว Sync ทั้ง 4 หน้า</p>' +
      CASE.inter.map((t, ti) => '<details class="plgrp" data-pk="i' + ti + '"' + (openS()['i' + ti] ? ' open' : '') + '><summary>' + esc(t[0]) + '</summary>' + table(t[1], t[2]) + '</details>').join('');
    cs += '<h3>ทางเลือกที่พิจารณา (ดี / ระวัง)</h3><details class="plgrp" data-pk="alts"' + (openS().alts ? ' open' : '') + '><summary>' + CASE.alts.length + ' แบบ</summary>' + table(['ส่วน', 'แบบ', 'ดี', 'ระวัง'], CASE.alts) + '</details>';
    cs += '<h3>Checklist สร้างจริง</h3><ul class="rv">' + CASE.build.map((b, i) => '<li><label class="chk"><input type="checkbox" data-act="plBuild" data-i="' + i + '"' + (bm[i] ? ' checked' : '') + '> <span>' + (i + 1) + '. ' + esc(b) + '</span></label></li>').join('') + '</ul>';
    cs += '<h3>Prompt สำหรับกรณีศึกษา</h3><ul class="rv">' + CPROMPTS.map((p, i) => '<li><button class="li" data-act="plCase" data-i="' + i + '"><b>' + esc(p.t) + '</b><small>' + esc(p.d) + ' · แตะเพื่อคัดลอก</small></button></li>').join('') + '</ul>';
    h += det('case', '4 · กรณีศึกษา: ' + CASE.title, cs, bd + '/' + CASE.build.length + ' ขั้น');
    h += '<p class="small muted">แอปนี้ไม่เชื่อมต่อ AI และไม่ใช้ API key คัดลอก Prompt ไปวางในแอป AI ที่คุณใช้ ห้ามวางข้อมูลจริงของบริษัทที่เป็นความลับ</p>';
    return h;
  };
  A.after.pbilab = () => { document.querySelectorAll('details[data-pk]').forEach((d) => d.addEventListener('toggle', () => { openS()[d.dataset.pk] = d.open; })); };
  const howOf = (k) => { const [gi, xi] = k.split('.').map(Number); return { x: HOW[gi][2][xi], g: HOW[gi][0] }; };
  A.acts.plStart = (el) => A.copy(C.pbiStart[Number(el.dataset.i)].p + (Number(el.dataset.i) === C.pbiStart.length - 1 ? '' : RULE));
  A.acts.plHow = (el) => { const m = meta('pbiHow'); const k = el.dataset.k; if (m[k]) delete m[k]; else m[k] = today(); A.save('meta'); A.rerender(); };
  A.acts.plHowP = (el) => { const o = howOf(el.dataset.k); A.copy(howPrompt(o.x, o.g)); };
  A.acts.plPage = (el) => A.copy(pagePrompt(CASE.pages[Number(el.dataset.i)]));
  A.acts.plDax = (el) => A.copy(daxPrompt(CASE.dax[Number(el.dataset.i)]));
  A.acts.plDaxCopy = (el) => A.copy(CASE.dax[Number(el.dataset.i)][1]);
  A.acts.plCase = (el) => A.copy(CPROMPTS[Number(el.dataset.i)].p);
  A.acts.plBuild = (el) => { const m = meta('pbiBuild'); const i = el.dataset.i; if (el.checked) m[i] = today(); else delete m[i]; A.save('meta'); A.rerender(); };

  /* entry points: tile on #pbi and on the learn page */
  const pbi = R.pbi; if (pbi) R.pbi = (a) => { const h = pbi(a); const tile = '<button class="tile alt aicard" data-go="pbilab"><b>Power BI ทีละขั้น · เริ่มจากศูนย์</b><small>ได้ข้อมูลมาแล้วเริ่มยังไง · ทำทีละคลิก ' + allHow.length + ' เรื่อง · กรณีศึกษา MTTR / MTBF 4 หน้า</small></button>'; const i = h.indexOf('</header>'); return i < 0 ? tile + h : h.slice(0, i + 9) + tile + h.slice(i + 9); };
})();
