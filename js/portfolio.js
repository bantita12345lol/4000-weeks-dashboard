/* Engineering Portfolio: 4 projects with phases + deliverable checklists.
   Working tools (phase 1): P01 Line Balancing (before/after, Yamazumi) and P02 OEE & Loss calculator (Pareto, MTBF/MTTR, FPY, energy).
   Every number comes from what the user types; each dataset carries a data-type label (simulated / estimate / real). */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const L = A.L;
  const { esc, uid, clamp } = A;
  const num = (n, dp) => (n == null || !isFinite(n) ? '—' : Number(n).toLocaleString('en-US', { maximumFractionDigits: dp == null ? 1 : dp }));
  const PF = () => { const r = D().resume; r.portfolio = r.portfolio || {}; const p = r.portfolio; p.done = p.done || {}; p.lb = p.lb || { dataType: 'sim', avail: '', demand: '', before: [], after: [] }; p.oee = p.oee || { dataType: 'sim', events: [] }; p.notes = p.notes || {}; return p; };
  const DT = { sim: ['ข้อมูลจำลอง (Simulated)', 'warn'], est: ['ประมาณการ (Estimate)', 'warn'], real: ['ข้อมูลจริง (ได้รับอนุญาต)', 'good'] };
  const dtPill = (k) => '<span class="pill ' + DT[k || 'sim'][1] + '">' + DT[k || 'sim'][0] + '</span>';
  const dtSel = (id, v) => '<label for="' + id + '">ประเภทข้อมูล</label><select id="' + id + '">' + Object.keys(DT).map((k) => '<option value="' + k + '"' + (k === (v || 'sim') ? ' selected' : '') + '>' + DT[k][0] + '</option>').join('') + '</select>';

  const PROJECTS = [
    { id: 'p01', no: '01', tag: 'Core IE', name: 'Smart Production Line Balancing & Productivity Optimization', th: 'วิเคราะห์และปรับสมดุลคน เครื่องจักร และกระบวนการ', tool: 'lb',
      kpi: ['Line Efficiency (%)', 'Balance Delay (%)', 'Bottleneck Cycle Time (s)', 'Output / shift', 'Manpower (คน)'],
      phases: [['1–2', 'เลือกไลน์/สถานการณ์จำลอง เก็บ Cycle Time รายสถานี (Time Study)'], ['3', 'คำนวณ Takt, Bottleneck, Line Efficiency, Yamazumi'], ['4', 'ใช้ ECRS ย้ายงานและออกแบบสถานีใหม่'], ['5', 'เปรียบเทียบ Before/After และคำนวณผลประหยัด (ระบุว่าจำลองหรือจริง)'], ['6', 'ทำ README, Presentation และ Resume bullet']],
      del: ['ข้อมูล Time Study รายสถานี', 'Yamazumi Chart ก่อน/หลัง', 'ตาราง Takt / Line Efficiency / Balance Delay', 'ข้อเสนอการย้ายงาน (ECRS) พร้อมเหตุผล', 'Before vs After Case Study', 'GitHub README', 'Presentation ภาษาอังกฤษ', 'Resume Project Description'] },
    { id: 'p02', no: '02', tag: 'Advanced', name: 'AI-Powered Smart Factory Loss Intelligence & Optimization System', th: 'วิเคราะห์ความสูญเสียทั้งโรงงาน: Machine, Production, Quality, Energy & Cost', tool: 'oee',
      kpi: ['OEE +5 pp (เป้าทดลอง)', 'Downtime −15%', 'MTTR −10%', 'Defect Rate −15%', 'FPY +3 pp', 'Output +10%', 'kWh/unit −8%', 'Cost/unit −5%'],
      phases: [['1', 'ออกแบบโรงงานจำลองและปัญหา'], ['2', 'สร้าง Dataset และ Database'], ['3', 'Production Dashboard'], ['4', 'OEE & Downtime (MTBF/MTTR, Pareto)'], ['5', 'Quality & Defect (DPMO, FPY, Scrap cost)'], ['6', 'Line Balance & Productivity'], ['7', 'Energy & Cost'], ['8', 'AI Anomaly Detection'], ['9', 'Root Cause Analysis'], ['10', 'Optimization & Simulation'], ['11', 'Before vs After และตรวจสอบผล'], ['12', 'GitHub, Documentation, Portfolio']],
      del: ['Working Web Application', 'Factory KPI Dashboard', 'OEE & Downtime Analysis', 'Production Line Balancing Analysis', 'Quality & Defect Analysis', 'Energy & Cost Analysis', 'AI Anomaly Detection', 'Optimization Simulation', 'Before vs After Case Study', 'GitHub Repository + README', 'Engineering Presentation ภาษาอังกฤษ', 'Resume Project Description ภาษาอังกฤษ'],
      tech: 'Python · Pandas · SQL · Power BI · Streamlit · Plotly · Scikit-learn · OR-Tools · GitHub (MQTT/IoT ภายหลัง) — เริ่มจากระบบพื้นฐานที่ถูกต้องก่อน แล้วค่อยเพิ่ม AI' },
    { id: 'p03', no: '03', tag: 'Quality', name: 'Design of Experiments (DOE) for Process Parameter Optimization', th: 'ทดลองหาค่าพารามิเตอร์ที่เหมาะสมอย่างเป็นระบบ',
      kpi: ['Main effects / Interaction', 'Cpk ก่อน/หลัง', 'Defect rate ก่อน/หลัง'],
      phases: [['1', 'เลือก Response (CTQ) และปัจจัย 2–3 ตัว ระดับละ 2 ค่า'], ['2', 'ตรวจระบบการวัด (MSA)'], ['3', 'วางแผน Full factorial 2^k + Randomize + Replicate'], ['4', 'วิเคราะห์ Main effect, Interaction, ANOVA (Minitab/Python)'], ['5', 'ยืนยันผล (Confirmation run) และทำ Control Plan']],
      del: ['DOE Plan (factor, level, run order)', 'ข้อมูลผลการทดลอง (ระบุประเภทข้อมูล)', 'Main Effects & Interaction Plot', 'สรุปค่าที่เหมาะสม + Confirmation run', 'Report / README'] },
    { id: 'p04', no: '04', tag: 'Automotive', name: 'PFMEA & Poka-Yoke Risk Reduction', th: 'วิเคราะห์ความเสี่ยงกระบวนการและออกแบบระบบป้องกันความผิดพลาด',
      kpi: ['จำนวน Failure mode ที่ AP = High', 'Detection / Occurrence ก่อน-หลัง', 'จำนวน Poka-yoke ที่เสนอ'],
      phases: [['1', 'Process Flow Diagram ของกระบวนการ 1 ไลน์'], ['2', 'PFMEA (Function, Failure mode, Effect, Cause, Control) แบบ AIAG-VDA'], ['3', 'จัดลำดับด้วย Action Priority (S, O, D)'], ['4', 'ออกแบบ Poka-yoke / Jig ด้วย AutoCAD หรือ SolidWorks'], ['5', 'อัปเดต Control Plan และประเมิน S/O/D ใหม่']],
      del: ['Process Flow Diagram', 'PFMEA Sheet', 'ตารางจัดลำดับความเสี่ยง', 'แบบ Poka-yoke / Jig (CAD)', 'Control Plan ที่อัปเดต', 'Report / README'] }
  ];
  const progress = (p) => { const d = PF().done[p.id] || {}; return p.del.filter((_, i) => d[i]).length / p.del.length; };

  R.portfolio = (arg) => {
    const p = PROJECTS.find((x) => x.id === arg);
    if (p) return projectPage(p);
    let h = '<header class="ph"><p class="eyebrow">Engineering Portfolio</p><h1>Portfolio โปรเจกต์</h1></header>' + A.subnav('career', 'portfolio');
    h += '<p class="small">4 โปรเจกต์ที่ไม่ซ้ำหน้าที่กัน ทำทีละเฟส เริ่มจาก Project 01 ตัวเลขทุกตัวมาจากที่คุณกรอก และต้องติดป้ายว่าเป็นข้อมูลจำลอง ประมาณการ หรือข้อมูลจริง</p>';
    h += '<div class="list">' + PROJECTS.map((x) => { const pr = progress(x); return '<button class="li gcard" data-go="portfolio-' + x.id + '"><span class="row between"><b>Project ' + x.no + ' · ' + esc(x.name) + '</b><span class="pill accent">' + esc(x.tag) + '</span></span><small>' + esc(x.th) + ' · ส่งมอบแล้ว ' + Math.round(pr * 100) + '%' + (x.tool ? ' · มีเครื่องมือคำนวณในแอป' : '') + '</small>' + L.pbar(pr) + '</button>'; }).join('') + '</div>';
    h += '<section class="card"><h2>Kaizen / Project Idea Bank</h2><p class="small muted">เก็บปัญหาที่เห็นหน้างานเป็นไอเดีย แล้วต่อยอดเป็นโปรเจกต์</p><button class="btn sm" data-go="ideas">เปิด Idea Bank (' + D().ideas.length + ')</button></section>';
    return h;
  };
  function projectPage(p) {
    const d = PF().done[p.id] || {};
    let h = '<header class="ph"><button class="back" data-go="portfolio">‹ Portfolio</button><p class="eyebrow">Project ' + p.no + ' · ' + esc(p.tag) + '</p><h1>' + esc(p.name) + '</h1></header><p>' + esc(p.th) + '</p>';
    if (p.tool === 'lb') h += lbTool();
    if (p.tool === 'oee') h += oeeTool();
    h += '<section class="card"><h2>แผนการพัฒนา</h2><div class="tbl"><table><thead><tr><th>สัปดาห์</th><th>สิ่งที่ต้องทำ</th></tr></thead><tbody>' + p.phases.map((x) => '<tr><td class="nowrap">' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td></tr>').join('') + '</tbody></table></div>' + (p.tech ? '<p class="small muted">' + esc(p.tech) + '</p>' : '') + '<h3>KPI ที่จะวัด</h3><p>' + p.kpi.map((k) => '<span class="pill">' + esc(k) + '</span>').join(' ') + '</p>' + (p.id === 'p02' ? '<p class="small warnbox">ตัวเลขเป้าหมายเป็นเป้าการทดลอง ไม่ใช่ผลลัพธ์ที่รับประกัน ต้องแยกผลจำลองออกจากผลจริง และควบคุมเงื่อนไขการผลิตก่อนเทียบ KPI</p>' : '') + '</section>';
    h += '<section class="card"><div class="card-h"><h2>Deliverables</h2><span class="pill accent">' + p.del.filter((_, i) => d[i]).length + '/' + p.del.length + '</span></div><ul class="todo">' + p.del.map((x, i) => '<li class="' + (d[i] ? 'ok' : '') + '"><button class="tick" data-act="pfTick" data-p="' + p.id + '" data-i="' + i + '" aria-label="ทำเสร็จ"></button><div><b>' + esc(x) + '</b></div><span></span></li>').join('') + '</ul></section>';
    h += '<section class="card form"><h2>บันทึกโปรเจกต์</h2>' + A.field('pf-note', 'ปัญหา สมมติฐาน ลิงก์ GitHub สิ่งที่เรียนรู้', PF().notes[p.id] || '', 4) + '<div class="row end"><button class="btn" data-act="pfNote" data-p="' + p.id + '">บันทึก</button></div><p class="small muted">เมื่อทำเสร็จจริง เพิ่มโปรเจกต์นี้ใน <a href="#resume-build">Resume → Projects</a> และเขียน Bullet ด้วยหน้า <a href="#resume-bullets">Bullet XYZ</a> ใส่ตัวเลข Before/After เฉพาะที่พิสูจน์ได้</p></section>';
    return h;
  }
  A.acts.pfTick = (el) => { const d = PF().done; const m = d[el.dataset.p] = d[el.dataset.p] || {}; m[el.dataset.i] = !m[el.dataset.i]; A.save('resume'); A.rerender(); };
  A.acts.pfNote = (el) => { PF().notes[el.dataset.p] = document.getElementById('pf-note').value; A.save('resume'); A.toast('บันทึกแล้ว'); };

  /* ---------- P01: line balancing ---------- */
  const lbCalc = (st, avail, demand) => {
    const ct = st.map((s) => Number(s.ct) || 0).filter((x) => x > 0); if (!ct.length) return null;
    const sum = ct.reduce((a, b) => a + b, 0); const mx = Math.max(...ct); const n = ct.length; const takt = avail > 0 && demand > 0 ? (avail * 60) / demand : null;
    return { n, sum, mx, bn: st.find((s) => Number(s.ct) === mx), eff: sum / (n * mx), delay: 1 - sum / (n * mx), takt, minSt: takt ? Math.ceil(sum / takt) : null, out: avail > 0 ? (avail * 60) / mx : null, ppl: st.reduce((a, s) => a + (Number(s.ppl) || 1), 0) };
  };
  const lbTable = (k, list) => '<div class="tbl"><table class="lbt"><thead><tr><th>สถานี</th><th class="n">CT (วินาที)</th><th class="n">คน</th><th></th></tr></thead><tbody>' + list.map((s) => '<tr data-id="' + s.id + '"><td><input class="lb-n" value="' + esc(s.name) + '" aria-label="ชื่อสถานี"></td><td><input class="lb-c" type="number" step="0.1" min="0" inputmode="decimal" value="' + esc(s.ct) + '" aria-label="Cycle time"></td><td><input class="lb-p" type="number" min="1" inputmode="numeric" value="' + esc(s.ppl || 1) + '" aria-label="จำนวนคน"></td><td><button type="button" class="btn sm ghost danger-t" data-act="lbDel" data-k="' + k + '" data-id="' + s.id + '" aria-label="ลบ">✕</button></td></tr>').join('') + '</tbody></table></div><div class="row wrap"><button type="button" class="btn sm" data-act="lbAdd" data-k="' + k + '">+ สถานี</button>' + (k === 'after' ? '<button type="button" class="btn sm ghost" data-act="lbCopy">คัดลอกจาก Before</button>' : '') + '</div>';
  function lbTool() {
    const s = PF().lb; const av = Number(s.avail), dm = Number(s.demand); const b = lbCalc(s.before, av, dm), a = lbCalc(s.after, av, dm);
    let h = '<form id="lbForm" class="card form"><div class="card-h"><h2>Line Balancing Calculator</h2>' + dtPill(s.dataType) + '</div><div class="grid2"><div><label for="lb-av">เวลาทำงานที่ใช้ได้ต่อกะ (นาที)</label><input id="lb-av" type="number" min="0" inputmode="decimal" value="' + esc(s.avail) + '" placeholder="เช่น 450"></div><div><label for="lb-dm">ความต้องการต่อกะ (ชิ้น)</label><input id="lb-dm" type="number" min="0" inputmode="numeric" value="' + esc(s.demand) + '"></div></div>' + dtSel('lb-dt', s.dataType) + '<h3>Before</h3>' + lbTable('before', s.before) + '<h3>After (ข้อเสนอ)</h3>' + lbTable('after', s.after) + '<div class="row end"><button class="btn primary">คำนวณและบันทึก</button></div></form>';
    if (!b) return h + '<p class="small muted">ใส่ Cycle Time ของแต่ละสถานีใน Before เพื่อเริ่มคำนวณ</p>';
    const row = (lb, x, y, f) => '<tr><td>' + lb + '</td><td class="n">' + f(x) + '</td><td class="n">' + (y ? f(y) : '—') + '</td></tr>';
    const pc = (v) => (v == null ? '—' : num(v * 100, 1) + '%');
    h += '<section class="card"><div class="card-h"><h2>ผลการวิเคราะห์</h2>' + dtPill(s.dataType) + '</div><div class="tbl"><table><thead><tr><th>KPI</th><th class="n">Before</th><th class="n">After</th></tr></thead><tbody>' + row('Takt Time (วินาที)', b.takt, a && a.takt, (v) => num(v, 1)) + row('Bottleneck CT (วินาที)', b.mx, a && a.mx, (v) => num(v, 1)) + row('จำนวนสถานี', b.n, a && a.n, (v) => num(v, 0)) + row('จำนวนคน', b.ppl, a && a.ppl, (v) => num(v, 0)) + row('Line Efficiency', b.eff, a && a.eff, pc) + row('Balance Delay', b.delay, a && a.delay, pc) + row('Output สูงสุดต่อกะ (ชิ้น)', b.out, a && a.out, (v) => num(v, 0)) + row('สถานีขั้นต่ำตามทฤษฎี', b.minSt, a && a.minSt, (v) => num(v, 0)) + '</tbody></table></div>';
    h += '<p class="small">Bottleneck (Before): <b>' + esc(b.bn.name || '-') + '</b> ' + num(b.mx, 1) + ' วินาที' + (b.takt ? (b.mx > b.takt ? ' · <span class="danger-t">เกิน Takt ' + num(b.mx - b.takt, 1) + ' วินาที ไลน์จะผลิตไม่ทันความต้องการ</span>' : ' · ไม่เกิน Takt') : '') + '</p>';
    const chart = (list, t) => L.bars(list.map((x) => x.name || '-'), [{ name: 'Cycle Time', color: 'var(--c1)', values: list.map((x) => Number(x.ct) || 0) }], { avg: b.takt || null, fmt: (v) => num(v, 0), unit: ' วินาที', legend: false, title: 'Yamazumi ' + t, max: Math.max(b.takt || 0, ...list.map((x) => Number(x.ct) || 0)) * 1.15 || 1 });
    h += '<h3>Yamazumi: Before</h3>' + chart(s.before, 'Before') + (a ? '<h3>Yamazumi: After</h3>' + chart(s.after, 'After') : '') + '<p class="small muted">เส้นประ = Takt Time · แท่งที่สูงกว่าเส้นคือสถานีที่ผลิตไม่ทันความต้องการ</p></section>';
    return h;
  }
  const lbRead = () => { const s = PF().lb; s.avail = document.getElementById('lb-av').value; s.demand = document.getElementById('lb-dm').value; s.dataType = document.getElementById('lb-dt').value; document.querySelectorAll('.lbt').forEach((t, i) => { const k = i === 0 ? 'before' : 'after'; s[k] = [...t.querySelectorAll('tbody tr')].map((r) => ({ id: r.dataset.id, name: r.querySelector('.lb-n').value.trim(), ct: r.querySelector('.lb-c').value, ppl: r.querySelector('.lb-p').value })); }); };
  A.acts.lbAdd = (el) => { lbRead(); const l = PF().lb[el.dataset.k]; l.push({ id: uid(), name: 'S' + (l.length + 1), ct: '', ppl: 1 }); A.save('resume'); A.rerender(); };
  A.acts.lbDel = (el) => { lbRead(); const s = PF().lb; s[el.dataset.k] = s[el.dataset.k].filter((x) => x.id !== el.dataset.id); A.save('resume'); A.rerender(); };
  A.acts.lbCopy = () => { lbRead(); const s = PF().lb; s.after = s.before.map((x) => Object.assign({}, x, { id: uid() })); A.save('resume'); A.rerender(); };

  /* ---------- P02: OEE & loss ---------- */
  const oeeCalc = (o) => {
    const P = Number(o.planned) * 60, ict = Number(o.ict), tot = Number(o.total), good = Number(o.good);
    const down = (o.events || []).reduce((a, e) => a + (Number(e.min) || 0), 0) * 60; const fails = (o.events || []).filter((e) => e.fail).length; const rep = (o.events || []).filter((e) => e.fail).reduce((a, e) => a + (Number(e.min) || 0), 0);
    if (!(P > 0)) return null; const run = Math.max(0, P - down);
    const av = run / P; const pf = run > 0 && ict > 0 && tot > 0 ? (ict * tot) / run : null; const q = tot > 0 && good >= 0 ? good / tot : null;
    const kwh = Number(o.kwh), rate = Number(o.rate), cpm = Number(o.cpm);
    return { P, run, down, av, pf, q, oee: pf != null && q != null ? av * pf * q : null, mtbf: fails ? run / 60 / fails : null, mttr: fails ? rep / fails : null, fails, fpy: o.fpGood !== '' && tot > 0 ? Number(o.fpGood) / tot : null, ei: kwh > 0 && good > 0 ? kwh / good : null, ecost: kwh > 0 && rate > 0 ? kwh * rate : null, dcost: cpm > 0 ? (down / 60) * cpm : null };
  };
  function oeeTool() {
    const o = PF().oee; const f = (id, lb, v, ph) => '<div><label for="' + id + '">' + lb + '</label><input id="' + id + '" type="number" min="0" step="any" inputmode="decimal" value="' + esc(v == null ? '' : v) + '" placeholder="' + esc(ph || '') + '"></div>';
    let h = '<form id="oeeForm" class="card form"><div class="card-h"><h2>OEE &amp; Loss Calculator (Phase 1)</h2>' + dtPill(o.dataType) + '</div>' + dtSel('oe-dt', o.dataType) + '<div class="grid2">' + f('oe-p', 'Planned Production Time (นาที)', o.planned) + f('oe-i', 'Ideal Cycle Time (วินาที/ชิ้น)', o.ict) + '</div><div class="grid2">' + f('oe-t', 'Total Count (ชิ้น)', o.total) + f('oe-g', 'Good Count (ชิ้น)', o.good) + '</div><div class="grid2">' + f('oe-f', 'ผ่านครั้งแรกโดยไม่ Rework (ชิ้น)', o.fpGood) + f('oe-k', 'พลังงานที่ใช้ (kWh)', o.kwh) + '</div><div class="grid2">' + f('oe-r', 'ค่าไฟ (บาท/kWh)', o.rate) + f('oe-c', 'ต้นทุนการหยุดเครื่อง (บาท/นาที) ถ้ามี', o.cpm) + '</div>';
    h += '<h3>Downtime Events</h3><div class="tbl"><table class="oet"><thead><tr><th>สาเหตุ</th><th class="n">นาที</th><th>เครื่องเสีย</th><th></th></tr></thead><tbody>' + o.events.map((e) => '<tr data-id="' + e.id + '"><td><input class="oe-why" value="' + esc(e.why) + '" aria-label="สาเหตุ"></td><td><input class="oe-min" type="number" min="0" step="any" inputmode="decimal" value="' + esc(e.min) + '" aria-label="นาที"></td><td><input class="oe-fail" type="checkbox"' + (e.fail ? ' checked' : '') + ' aria-label="นับเป็น Failure"></td><td><button type="button" class="btn sm ghost danger-t" data-act="oeDel" data-id="' + e.id + '" aria-label="ลบ">✕</button></td></tr>').join('') + '</tbody></table></div><p class="small muted">ติ๊ก "เครื่องเสีย" เมื่อเหตุการณ์นั้นเป็น Breakdown ใช้คำนวณ MTBF/MTTR</p><div class="row between"><button type="button" class="btn sm" data-act="oeAdd">+ เหตุการณ์</button><button class="btn primary">คำนวณและบันทึก</button></div></form>';
    const r = oeeCalc(o); if (!r) return h + '<p class="small muted">ใส่ Planned Production Time เพื่อเริ่มคำนวณ</p>';
    const pc = (v) => (v == null ? '—' : num(v * 100, 1) + '%');
    h += '<section class="card"><div class="card-h"><h2>Factory Performance</h2>' + dtPill(o.dataType) + '</div><div class="stats"><div><b>' + pc(r.oee) + '</b><span>OEE</span></div><div><b>' + pc(r.av) + '</b><span>Availability</span></div><div><b>' + pc(r.pf) + '</b><span>Performance</span></div><div><b>' + pc(r.q) + '</b><span>Quality</span></div></div><div class="stats"><div><b>' + num(r.down / 60, 0) + '</b><span>Downtime (นาที)</span></div><div><b>' + num(r.mtbf, 1) + '</b><span>MTBF (นาที)</span></div><div><b>' + num(r.mttr, 1) + '</b><span>MTTR (นาที)</span></div><div><b>' + pc(r.fpy) + '</b><span>FPY</span></div></div><div class="stats"><div><b>' + num(r.ei, 3) + '</b><span>kWh / good unit</span></div><div><b>' + num(r.ecost, 0) + '</b><span>ค่าไฟ (บาท)</span></div><div><b>' + num(r.dcost, 0) + '</b><span>ต้นทุน Downtime (บาท)</span></div><div><b>' + r.fails + '</b><span>Failures</span></div></div>' + (r.pf != null && r.pf > 1 ? '<p class="warnbox small">Performance เกิน 100% แปลว่า Ideal Cycle Time ตั้งไว้ยาวเกินจริง หรือข้อมูลจำนวนชิ้นไม่ถูกต้อง</p>' : '') + '<p class="small muted">OEE = Availability × Performance × Quality · MTBF = Operating Time ÷ Failures · MTTR = Repair Time ÷ Failures · FPY = ผ่านครั้งแรก ÷ ทั้งหมด</p>';
    const agg = {}; o.events.forEach((e) => { const k = e.why || '(ไม่ระบุ)'; agg[k] = (agg[k] || 0) + (Number(e.min) || 0); }); const ks = Object.keys(agg).filter((k) => agg[k] > 0).sort((a, b) => agg[b] - agg[a]); const tot = ks.reduce((a, k) => a + agg[k], 0); let cum = 0;
    if (ks.length) h += '<h3>Pareto: Downtime by Cause</h3>' + L.bars(ks.map((k) => A.trunc(k, 10)), [{ name: 'นาที', color: 'var(--c3)', values: ks.map((k) => agg[k]) }], { fmt: (v) => num(v, 0), unit: ' นาที', legend: false, title: 'Downtime Pareto' }) + '<div class="tbl"><table><thead><tr><th>สาเหตุ</th><th class="n">นาที</th><th class="n">%</th><th class="n">สะสม</th></tr></thead><tbody>' + ks.map((k) => { cum += agg[k]; return '<tr><td>' + esc(k) + '</td><td class="n">' + num(agg[k], 0) + '</td><td class="n">' + num((agg[k] / tot) * 100, 1) + '%</td><td class="n">' + num((cum / tot) * 100, 1) + '%</td></tr>'; }).join('') + '</tbody></table></div><p class="small">ควรเริ่มวิเคราะห์ Root Cause ที่ <b>' + esc(ks[0]) + '</b> ก่อน (มากที่สุดตามข้อมูลที่กรอก) แล้วยืนยันด้วยการดูหน้างานจริง</p>';
    return h + '</section>';
  }
  const oeRead = () => { const o = PF().oee; const v = (id) => document.getElementById(id).value; Object.assign(o, { dataType: v('oe-dt'), planned: v('oe-p'), ict: v('oe-i'), total: v('oe-t'), good: v('oe-g'), fpGood: v('oe-f'), kwh: v('oe-k'), rate: v('oe-r'), cpm: v('oe-c') }); o.events = [...document.querySelectorAll('.oet tbody tr')].map((r) => ({ id: r.dataset.id, why: r.querySelector('.oe-why').value.trim(), min: r.querySelector('.oe-min').value, fail: r.querySelector('.oe-fail').checked })); };
  A.acts.oeAdd = () => { oeRead(); PF().oee.events.push({ id: uid(), why: '', min: '', fail: false }); A.save('resume'); A.rerender(); };
  A.acts.oeDel = (el) => { oeRead(); const o = PF().oee; o.events = o.events.filter((e) => e.id !== el.dataset.id); A.save('resume'); A.rerender(); };
  A.after.portfolio = () => {
    const lf = document.getElementById('lbForm'); if (lf) lf.addEventListener('submit', (e) => { e.preventDefault(); lbRead(); A.save('resume'); A.toast('บันทึกแล้ว'); A.rerender(); });
    const of = document.getElementById('oeeForm'); if (of) of.addEventListener('submit', (e) => { e.preventDefault(); oeRead(); A.save('resume'); A.toast('บันทึกแล้ว'); A.rerender(); });
  };
  A.PROJECTS = PROJECTS; A._clampPf = clamp;
})();
