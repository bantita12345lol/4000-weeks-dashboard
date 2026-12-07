/* Phase roadmap (#phase) and phase detail (#phase-<1..14>), PROMPT2 T2.18: 14 phases × 4 weeks, targets vs actual,
   phase goals, deliverables, week links and the Phase Review (what was achieved / what is missing / next 4 weeks). */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR;
  const { esc, today, thDate } = A;
  const num = (v) => (Math.round(v * 10) / 10).toLocaleString('en-US');

  R.phase = (arg) => {
    if (!TR.ready()) return '<section class="card"><p>กำลังเตรียมข้อมูล…</p></section>';
    return arg ? detail(Math.min(TR.cfg().phases.length, Math.max(1, Number(arg) || 1))) : overview();
  };

  function overview() {
    const cfg = TR.cfg(); const k = TR.weekOf(today()); const kk = Math.max(0, Math.min(cfg.weeks, k - (today() < cfg.start ? 1 : 0)));
    let h = '<header class="ph"><p class="eyebrow">Phase Roadmap</p><h1>56 สัปดาห์ · 14 Phase</h1><p class="muted small">' + esc(TR.range(cfg.start, TR.phaseEnd(cfg.phases.length))) + '</p></header>';
    h += '<section class="card"><div class="row between"><b>' + (today() < cfg.start ? 'ยังไม่เริ่ม' : TR.wk(Math.min(k, cfg.weeks)) + ' จาก ' + cfg.weeks + ' สัปดาห์') + '</b><span class="small muted">เวลาผ่านไป ' + Math.round((kk / cfg.weeks) * 100) + '%</span></div>' + L.pbar(kk / cfg.weeks) + '<p class="small muted">แถบนี้นับตามปฏิทิน ไม่ใช่ความคืบหน้าของเนื้อหา</p></section>';
    h += '<div class="list">' + cfg.phases.map((p, i) => {
      const n = i + 1; const st = TR.phaseStatus(n); const dels = TR.dels((x) => x.phase === n); const dn = dels.filter(TR.delDone).length;
      return '<button class="li phrow' + (st.t === 'กำลังทำ' || st.k === 'bad' ? ' cur' : '') + '" data-go="phase-' + n + '"><span class="row between"><b>' + esc(String(n).padStart(2, '0') + ' ' + p.name) + '</b>' + TR.pill(st) + '</span><small>' + esc(TR.wk(TR.phaseWeeks(n)[0]) + '–' + TR.wk(TR.phaseWeeks(n)[3]).replace('WK', '') + ' · ' + TR.range(TR.phaseStart(n), TR.phaseEnd(n))) + ' · Deliverables ' + dn + '/' + dels.length + '</small>' + (dels.length ? L.pbar(dn / dels.length, 'thin') : '') + '</button>';
    }).join('') + '</div>';
    return h;
  }

  function detail(n) {
    const cfg = TR.cfg(); const p = TR.phase(n); const st = TR.phaseStatus(n); const weeks = TR.phaseWeeks(n);
    let h = '<header class="ph"><p class="eyebrow"><button class="pill link" data-go="phase">← 14 Phase</button></p><div class="row between wkhead"><button class="btn sm ghost" data-go="phase-' + (n - 1) + '"' + (n <= 1 ? ' disabled' : '') + ' aria-label="Phase ก่อนหน้า">‹</button><h1>' + esc(TR.ph(n)) + '</h1><button class="btn sm ghost" data-go="phase-' + (n + 1) + '"' + (n >= cfg.phases.length ? ' disabled' : '') + ' aria-label="Phase ถัดไป">›</button></div>'
      + '<h2>' + esc(p.name) + '</h2><p class="small muted">' + esc(TR.wk(weeks[0]) + '–' + TR.wk(weeks[3]) + ' · ' + TR.range(TR.phaseStart(n), TR.phaseEnd(n))) + '</p>' + TR.pill(st) + '</header>';

    /* targets */
    h += '<section class="card"><div class="card-h"><h2>เป้า / จริง / คงเหลือ</h2><button class="btn sm ghost" data-act="phTargets" data-n="' + n + '">แก้เป้า Phase</button></div><div class="tbl"><table><thead><tr><th></th><th class="n">เป้า</th><th class="n">จริง</th><th class="n">คงเหลือ</th></tr></thead><tbody>'
      + cfg.cats.map((c) => { const pc = TR.phasePace(c.key, n); return '<tr><td>' + esc(c.label) + '</td><td class="n">' + (pc.target == null ? '—' : num(pc.target)) + '</td><td class="n">' + num(pc.actual) + '</td><td class="n">' + (pc.target == null ? '—' : num(pc.remaining)) + '</td></tr>'; }).join('')
      + '<tr><td>เรียน (Study ทั้งหมด)</td><td class="n">—</td><td class="n">' + num(TR.hours('study', TR.phaseStart(n), TR.phaseEnd(n))) + '</td><td class="n">—</td></tr></tbody></table></div><p class="small muted">หน่วย: ชั่วโมง · นับจาก Time Tracker' + (cfg.cats.some((c) => TR.phaseTarget(c.key, n) == null) ? ' · PDF ไม่ได้กำหนดเป้าชั่วโมงของ Phase นี้ ตั้งเองได้' : '') + '</p></section>';

    /* goals */
    h += '<section class="card"><div class="card-h"><h2>เป้าหมายของ Phase</h2><button class="btn sm ghost" data-act="phGoals" data-n="' + n + '">แก้ไข</button></div>' + (p.goals.length ? '<ul class="dots">' + p.goals.map((g) => '<li>' + esc(g) + '</li>').join('') + '</ul>' : '<p class="small muted">ยังไม่ได้กำหนด (PDF ให้ผู้ใช้กำหนดเอง)</p>') + '</section>';

    /* deliverables */
    const dels = TR.dels((x) => x.phase === n); const dn = dels.filter(TR.delDone).length;
    h += '<section class="card"><div class="card-h"><h2>Deliverables</h2><span class="pill">' + dn + '/' + dels.length + '</span><button class="btn sm" data-act="delAdd" data-n="' + n + '">+ เพิ่ม</button></div>' + (dels.length ? L.pbar(dn / dels.length) + A.delList(dels) : '<p class="small muted">ยังไม่มี</p>') + '</section>';

    /* weeks */
    h += '<section class="card"><h2>สัปดาห์ใน Phase</h2><div class="list">' + weeks.map((k) => {
      const sts = cfg.cats.map((c) => TR.weekPace(c.key, k).st); const o = ['bad', 'warn', 'accent', 'good', 'none']; const w = o.map((x) => sts.find((s) => s.k === x)).find(Boolean);
      const note = TR.note(k); const ck = note ? note.checklist.filter((x) => x.done).length + '/' + note.checklist.length : '0/' + cfg.checklist.length;
      return '<button class="li" data-go="wk-' + k + '"><span class="row between"><b>' + esc(TR.wk(k)) + '</b>' + TR.pill(w) + '</span><small>' + esc(TR.range(TR.weekStart(k), TR.weekEnd(k))) + ' · Checklist ' + ck + '</small></button>';
    }).join('') + '</div></section>';

    /* review */
    const rv = p.review || {};
    h += '<section class="card form"><h2>Phase Review</h2>' + (today() < TR.phaseEnd(n) && !rv.at ? '<p class="small muted">เขียนได้ตลอด แนะนำให้เขียนตอนจบ Phase (' + esc(thDate(TR.phaseEnd(n))) + ')</p>' : '')
      + '<form id="rvForm"><label for="rv-a">ทำอะไรสำเร็จแล้ว</label><textarea id="rv-a" rows="3">' + esc(rv.achieved || '') + '</textarea><label for="rv-m">ยังขาดอะไร</label><textarea id="rv-m" rows="3">' + esc(rv.missing || '') + '</textarea><label for="rv-n">4 สัปดาห์ถัดไปจะทำอะไร</label><textarea id="rv-n" rows="3">' + esc(rv.next4 || '') + '</textarea>'
      + '<div class="row end">' + (rv.at ? '<span class="small muted">บันทึกล่าสุด ' + esc(thDate(rv.at.slice(0, 10))) + '</span>' : '') + '<button class="btn primary">บันทึก Phase Review</button></div></form></section>';
    return h;
  }
  A.after.phase = (arg) => {
    const f = document.getElementById('rvForm'); if (!f) return; const n = Number(arg);
    f.addEventListener('submit', (e) => { e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); TR.phase(n).review = { achieved: v('rv-a'), missing: v('rv-m'), next4: v('rv-n'), at: new Date().toISOString() }; A.save('tracker'); A.toast('บันทึก Phase Review แล้ว'); A.rerender(); });
  };

  A.acts.phTargets = (el) => {
    const n = Number(el.dataset.n); const p = TR.phase(n); const cfg = TR.cfg();
    A.sheet('<form id="ptForm" class="form"><h2>เป้า ' + esc(TR.ph(n)) + '</h2><p class="small muted">ชั่วโมงรวมทั้ง Phase (' + cfg.phaseLen + ' สัปดาห์) · เป้าต่อสัปดาห์ = ค่านี้ ÷ ' + cfg.phaseLen + ' · เว้นว่าง = ไม่มีเป้า · ประวัติการเปลี่ยนถูกเก็บไว้</p>'
      + cfg.cats.map((c) => '<label for="pt-' + c.key + '">' + esc(c.label) + ' (ชม. ต่อ Phase)</label><input type="number" min="0" step="1" id="pt-' + c.key + '" value="' + esc(p.targets[c.key] == null ? '' : p.targets[c.key]) + '">').join('')
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('ptForm').addEventListener('submit', (e) => {
      e.preventDefault();
      cfg.cats.forEach((c) => { const v = document.getElementById('pt-' + c.key).value; const nv = v === '' ? '' : Number(v); if (String(p.targets[c.key]) !== String(nv)) { TR.log('phases.' + n + '.targets.' + c.key, p.targets[c.key], nv); p.targets[c.key] = nv; } });
      A.save('tracker'); A.closeSheet(); A.toast('บันทึกเป้าแล้ว'); A.rerender();
    });
  };
  A.acts.phGoals = (el) => {
    const n = Number(el.dataset.n); const p = TR.phase(n);
    A.sheet('<form id="pgForm" class="form"><h2>เป้าหมาย ' + esc(TR.ph(n)) + '</h2><label for="pg-t">บรรทัดละ 1 เป้าหมาย</label><textarea id="pg-t" rows="7">' + esc(p.goals.join('\n')) + '</textarea><div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('pgForm').addEventListener('submit', (e) => { e.preventDefault(); const nv = document.getElementById('pg-t').value.split('\n').map((x) => x.trim()).filter(Boolean); TR.log('phases.' + n + '.goals', p.goals.join(' | '), nv.join(' | ')); p.goals = nv; A.save('tracker'); A.closeSheet(); A.rerender(); });
  };
})();
