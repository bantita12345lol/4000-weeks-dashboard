/* Job Offer comparison (#offers, PROMPT5 T5.10 formula F-33) and Certificate tracker (#certs, PROMPT5 T5.07 / T5.10).
   F-33 weights are the PDF's: Fit 30%, Growth 25%, Work content/tools 20%, Salary/benefits 15%, Location/WLB 10%.
   The PDF gives no rating scale, so each criterion is rated 1–5 (assumption A-15, labelled on screen); score = Σ weight × rating.
   Certificates: no names or prices are seeded (M-18: prices in the PDF are from the chat date and must be re-checked). */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const L = A.L;
  const { esc, uid, today, thDate } = A;
  const CRIT = [['fit', 'Fit กับสายที่ตั้งเป้า', 0.30, 'PDF เขียนว่า Fit กับ Data/BI'], ['growth', 'โอกาสเติบโต', 0.25], ['work', 'ลักษณะงาน / เครื่องมือที่ได้ใช้', 0.20], ['pay', 'เงินเดือน / สวัสดิการ', 0.15], ['loc', 'สถานที่ / Work-life balance', 0.10]];
  const score = (o) => { const r = o.r || {}; if (!CRIT.every((c) => r[c[0]])) return null; return CRIT.reduce((a, c) => a + c[2] * r[c[0]], 0); };

  R.offers = () => {
    const ls = D().offers.filter((x) => !x.deleted).map((o) => ({ o, s: score(o) })).sort((a, b) => (b.s || 0) - (a.s || 0));
    let h = '<header class="ph"><p class="eyebrow">Job Offer</p><h1>เปรียบเทียบข้อเสนองาน</h1><p class="small muted">น้ำหนักตาม PDF: ' + CRIT.map((c) => c[1] + ' ' + Math.round(c[2] * 100) + '%').join(' · ') + '<br>ให้คะแนนแต่ละข้อ 1–5 (PDF ไม่ได้กำหนดสเกล ใช้ 1–5 เป็นสมมติฐาน) คะแนนช่วยคิด ไม่ได้ตัดสินแทน</p></header>';
    h += '<div class="row end"><button class="btn primary" data-act="ofAdd">+ เพิ่มข้อเสนอ</button></div>';
    h += ls.length ? '<div class="list">' + ls.map(({ o, s }) => '<button class="li" data-act="ofEdit" data-id="' + esc(o.id) + '"><span class="row between"><b>' + esc(o.company) + (o.position ? ' · ' + esc(o.position) : '') + '</b><span class="pill accent">' + (s == null ? 'ยังให้คะแนนไม่ครบ' : s.toFixed(2) + ' / 5') + '</span></span><small>' + esc([o.salary ? 'เงินเดือน ' + o.salary : '', o.location, o.deadline ? 'ตอบภายใน ' + thDate(o.deadline) : ''].filter(Boolean).join(' · ')) + '</small>' + (s == null ? '' : L.pbar(s / 5, 'thin')) + '</button>').join('') + '</div>' : '<section class="card"><p class="small muted">ยังไม่มีข้อเสนองาน เมื่อได้รับข้อเสนอจริงค่อยเพิ่มเพื่อเทียบกัน</p></section>';
    return h + '<p class="small"><a href="#jobs">Job Tracker</a></p>';
  };
  A.navOf.offers = 'interview';
  A.acts.ofAdd = () => ofForm({ r: {} });
  A.acts.ofEdit = (el) => ofForm(D().offers.find((x) => x.id === el.dataset.id));
  function ofForm(o) {
    const isNew = !o.id; const sel = (k) => '<select id="of-' + k + '"><option value="">—</option>' + [1, 2, 3, 4, 5].map((n) => '<option' + ((o.r || {})[k] === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>';
    A.sheet('<form id="ofForm" class="form"><h2>' + (isNew ? 'เพิ่มข้อเสนองาน' : 'แก้ไขข้อเสนองาน') + '</h2>' + A.field('of-co', 'บริษัท', o.company) + A.field('of-po', 'ตำแหน่ง', o.position)
      + '<div class="grid2"><div>' + A.field('of-sa', 'เงินเดือน / สวัสดิการ (ตามข้อเสนอจริง)', o.salary) + '</div><div>' + A.field('of-lo', 'สถานที่', o.location) + '</div></div><label for="of-dl">ต้องตอบภายใน</label><input type="date" id="of-dl" value="' + esc(o.deadline || '') + '">'
      + '<fieldset class="opts"><legend>ให้คะแนน 1–5</legend>' + CRIT.map((c) => '<label for="of-' + c[0] + '">' + c[1] + ' (' + Math.round(c[2] * 100) + '%)' + (c[3] ? ' <small class="muted">' + c[3] + '</small>' : '') + '</label>' + sel(c[0])).join('') + '</fieldset>'
      + A.field('of-n', 'หมายเหตุ / ข้อกังวล', o.note, 2)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="ofDel" data-id="' + esc(o.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('ofForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('of-co')) { A.toast('ใส่ชื่อบริษัท', 'warn'); return; }
      const rec = isNew ? { id: uid(), createdAt: new Date().toISOString() } : D().offers.find((x) => x.id === o.id);
      const r = {}; CRIT.forEach((c) => { const n = v('of-' + c[0]); if (n) r[c[0]] = Number(n); });
      Object.assign(rec, { company: v('of-co'), position: v('of-po'), salary: v('of-sa'), location: v('of-lo'), deadline: v('of-dl'), r, note: v('of-n'), updatedAt: new Date().toISOString() });
      if (isNew) D().offers.push(rec); A.save('offers'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.ofDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบข้อเสนองานนี้?', 'ลบ', true))) return; const x = D().offers.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('offers'); } A.rerender(); };

  /* ================= Certificates ================= */
  const COST = ['ฟรีจริง', 'ฟรีเฉพาะเรียน (สอบมีค่าใช้จ่าย)', 'มีค่าสอบ'];
  const CST = ['วางแผน', 'กำลังเรียน', 'นัดสอบแล้ว', 'ได้รับแล้ว'];
  R.certs = () => {
    const ls = D().certs.filter((x) => !x.deleted).sort((a, b) => ((a.month || '9') < (b.month || '9') ? -1 : 1));
    let h = '<header class="ph"><p class="eyebrow">Certificates</p><h1>ใบรับรอง</h1><p class="small muted">ราคาและเงื่อนไขเปลี่ยนได้ ตรวจจากเว็บไซต์ทางการก่อนจ่ายเงินทุกครั้ง · "ได้รับแล้ว" ต้องมีลิงก์หรือหลักฐาน</p></header>';
    h += '<section class="card"><div class="stats">' + CST.map((s) => '<div><b>' + ls.filter((x) => x.st === s).length + '</b><span>' + s + '</span></div>').join('') + '</div></section>';
    h += '<div class="row end"><button class="btn primary" data-act="ctAdd">+ เพิ่มใบรับรอง</button></div>';
    h += ls.length ? '<div class="list">' + ls.map((c) => '<button class="li" data-act="ctEdit" data-id="' + esc(c.id) + '"><span class="row between"><b>' + esc(c.name) + '</b><span class="pill ' + (c.st === 'ได้รับแล้ว' ? 'good' : c.st === 'วางแผน' ? '' : 'accent') + '">' + esc(c.st) + '</span></span><small>' + esc([c.provider, c.cost, c.price ? c.price + (c.priceAt ? ' (ตรวจ ' + thDate(c.priceAt) + ')' : ' (ยังไม่ได้ตรวจราคา)') : '', c.month ? 'เป้า ' + c.month : ''].filter(Boolean).join(' · ')) + '</small></button>').join('') + '</div>' : '<section class="card"><p class="small muted">ยังไม่มีรายการ</p></section>';
    return h;
  };
  A.navOf.certs = 'interview';
  A.acts.ctAdd = () => ctForm({ st: 'วางแผน', cost: COST[0] });
  A.acts.ctEdit = (el) => ctForm(D().certs.find((x) => x.id === el.dataset.id));
  function ctForm(c) {
    const isNew = !c.id;
    A.sheet('<form id="ctForm" class="form"><h2>' + (isNew ? 'เพิ่มใบรับรอง' : 'แก้ไขใบรับรอง') + '</h2>' + A.field('ct-n', 'ชื่อ', c.name) + A.field('ct-p', 'ผู้ออก (Provider)', c.provider)
      + '<div class="grid2"><div><label for="ct-c">ค่าใช้จ่าย</label><select id="ct-c">' + COST.map((s) => '<option' + (s === c.cost ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div><div><label for="ct-s">สถานะ</label><select id="ct-s">' + CST.map((s) => '<option' + (s === c.st ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div></div>'
      + '<div class="grid2"><div>' + A.field('ct-pr', 'ราคา (ถ้ามี)', c.price) + '</div><div><label for="ct-pa">วันที่ตรวจราคา</label><input type="date" id="ct-pa" value="' + esc(c.priceAt || '') + '"></div></div>'
      + '<label for="ct-m">เดือนเป้าหมาย</label><input type="month" id="ct-m" value="' + esc(c.month || '') + '">' + A.field('ct-u', 'ลิงก์ทางการ', c.url) + A.field('ct-e', 'หลักฐาน (ลิงก์ Credential / ไฟล์) ต้องมีถ้าได้รับแล้ว', c.evidence) + A.field('ct-no', 'หมายเหตุ', c.note, 2)
      + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="ctDel" data-id="' + esc(c.id) + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('ctForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('ct-n')) { A.toast('ใส่ชื่อใบรับรอง', 'warn'); return; }
      if (v('ct-s') === 'ได้รับแล้ว' && !v('ct-e')) { A.toast('ได้รับแล้วต้องมีหลักฐาน', 'warn'); return; }
      const rec = isNew ? { id: uid(), createdAt: new Date().toISOString() } : D().certs.find((x) => x.id === c.id);
      Object.assign(rec, { name: v('ct-n'), provider: v('ct-p'), cost: v('ct-c'), st: v('ct-s'), price: v('ct-pr'), priceAt: v('ct-pa'), month: v('ct-m'), url: v('ct-u'), evidence: v('ct-e'), note: v('ct-no'), updatedAt: new Date().toISOString() });
      if (isNew) D().certs.push(rec); A.save('certs'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.ctDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบใบรับรองนี้?', 'ลบ', true))) return; const x = D().certs.find((y) => y.id === el.dataset.id); if (x) { x.deleted = new Date().toISOString(); A.save('certs'); } A.rerender(); };
})();
