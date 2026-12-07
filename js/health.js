/* Health (#health), PROMPT2 T2.18: fitness log (type, duration, distance, calories, HR, notes; not forced daily),
   weight tracker (date, kg, notes, trend, average; never a success condition), sleep (7–9 h guideline, warn without blame).
   Exercise is stored as Time Tracker entries (cat Exercise) so week/phase hours stay in one place; weight uses the g05 goal tracker. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes; const TR = A.TR;
  const { esc, uid, today, addDays, thDate } = A;
  const TYPES = ['เวท / Strength', 'วิ่ง', 'เดิน', 'ปั่นจักรยาน', 'Cardio อื่น ๆ', 'ยืดเหยียด / Mobility', 'กีฬา', 'อื่น ๆ'];
  const num = (v, dp) => (v == null || v === '' ? '—' : Number(v).toLocaleString('en-US', { maximumFractionDigits: dp == null ? 1 : dp }));

  R.health = () => {
    const k = TR.curWeek(); const pc = TR.weekPace('exercise', k);
    let h = '<header class="ph"><p class="eyebrow">Health</p><h1>สุขภาพ</h1></header>';
    /* exercise */
    const ex = L.entries().filter((e) => e.cat === 'Exercise').sort((a, b) => b.s - a.s);
    h += '<section class="card"><div class="card-h"><h2>ออกกำลังกาย</h2><button class="btn sm primary" data-act="fitAdd">+ บันทึก</button></div><p class="big">' + TR.h(pc.actual) + ' <small>/ ' + (pc.target == null ? 'ไม่มีเป้า' : TR.h(pc.target)) + ' สัปดาห์นี้</small></p>' + (pc.target ? L.pbar(Math.min(1, pc.actual / pc.target)) : '') + TR.pill(pc.st)
      + '<p class="small muted">ไม่บังคับต้องออกทุกวัน นับรวมทั้งสัปดาห์ · การออกกำลังกายจริงไม่นับเป็นชั่วโมงเรียน</p>'
      + (ex.length ? '<ul class="rv">' + ex.slice(0, 8).map((e) => { const f = e.fit || {}; return '<li><b>' + esc(e.activity || 'ออกกำลังกาย') + '</b> <small class="muted">' + esc(thDate(L.dateOf(e.s))) + ' · ' + L.fmtDur(e.e - e.s) + (f.km ? ' · ' + num(f.km, 2) + ' km' : '') + (f.kcal ? ' · ' + num(f.kcal, 0) + ' kcal' : '') + (f.hr ? ' · HR ' + num(f.hr, 0) : '') + '</small></li>'; }).join('') + '</ul>' : '<p class="small muted">ยังไม่มีบันทึก</p>')
      + '<div class="row wrap"><button class="btn sm ghost" data-go="workout">แผนออกกำลังกาย</button><button class="btn sm ghost" data-go="time">จับเวลา</button></div></section>';

    /* weight */
    const ws = L.logs('g05', 'weight'); const last = ws[ws.length - 1];
    const recent = ws.slice(-7); const avg = recent.length ? recent.reduce((a, x) => a + Number(x.val), 0) / recent.length : null;
    const prev = ws.slice(-14, -7); const avgPrev = prev.length ? prev.reduce((a, x) => a + Number(x.val), 0) / prev.length : null;
    h += '<section class="card"><div class="card-h"><h2>น้ำหนัก</h2><button class="btn sm primary" data-act="wtAdd">+ บันทึก</button></div>';
    if (ws.length) {
      const vals = ws.slice(-20).map((x) => Number(x.val)); const lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
      h += '<div class="stats"><div><b>' + num(last.val) + '<small> kg</small></b><span>ล่าสุด ' + esc(thDate(last.date)) + '</span></div><div><b>' + num(avg) + '</b><span>เฉลี่ย ' + recent.length + ' ครั้งล่าสุด</span></div><div><b>' + (avgPrev == null ? '—' : (avg - avgPrev > 0 ? '+' : '') + num(avg - avgPrev)) + '</b><span>เทียบ 7 ครั้งก่อนหน้า</span></div><div><b>' + ws.length + '</b><span>ครั้งที่บันทึก</span></div></div>'
        + A.lineChart([{ name: 'น้ำหนัก (kg)', values: vals }], { labels: ws.slice(-20).map((x) => thDate(x.date, { day: 'numeric', month: 'short' })), ymin: lo, ymax: hi, ticks: [lo, Math.round((lo + hi) / 2), hi], title: 'น้ำหนัก' });
    } else h += '<p class="small muted">ยังไม่มีบันทึก</p>';
    h += '<p class="small muted">ดูเป็นแนวโน้ม ไม่ใช่เกณฑ์ว่าสำเร็จหรือไม่ น้ำหนักขึ้นลงรายวันเป็นเรื่องปกติ · ข้อมูลเดียวกับเป้าหมาย <a href="#goal-g05">Body Recomposition</a></p></section>';

    /* sleep: last 14 nights from Time Tracker */
    const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13));
    const per = days.map((d) => { const s = TR.sleep(d, d); return { d, h: s.avg }; });
    const known = per.filter((x) => x.h != null); const sa = known.length ? known.reduce((a, x) => a + x.h, 0) / known.length : null;
    h += '<section class="card"><div class="card-h"><h2>การนอน 14 วัน</h2><button class="btn sm" data-act="tAdd">+ บันทึกเวลานอน</button></div><div class="slp" role="img" aria-label="ชั่วโมงนอน 14 วันล่าสุด">' + per.map((x) => '<div><i class="' + (x.h == null ? 'none' : x.h < 7 ? 'lo' : x.h > 9 ? 'hi' : 'ok') + '" style="height:' + (x.h == null ? 4 : Math.min(100, (x.h / 10) * 100)) + '%" title="' + esc(thDate(x.d) + ': ' + (x.h == null ? 'ไม่มีบันทึก' : num(x.h) + ' ชม.')) + '"></i><small>' + Number(x.d.slice(8)) + '</small></div>').join('') + '</div>'
      + '<p class="small">' + (sa == null ? 'ยังไม่มีบันทึกการนอน (บันทึกในหมวด Sleep ของ Time Tracker)' : 'เฉลี่ย <b>' + num(sa) + ' ชม.</b> จาก ' + known.length + ' คืนที่บันทึก · แนวทาง 7–9 ชม.') + '</p>'
      + (sa != null && sa < 7 ? '<p class="small warnbox">นอนเฉลี่ยน้อยกว่า 7 ชม. ลองเผื่อเวลานอนในตาราง การพักผ่อนช่วยให้เรียนและออกกำลังกายได้ผลมากขึ้น</p>' : '') + '<p class="small muted">วันที่ไม่มีบันทึกแสดงเป็นสีเทา ไม่ได้แปลว่าไม่ได้นอน</p></section>';
    return h;
  };
  A.navOf.health = 'planner';

  A.acts.fitAdd = () => {
    const now = new Date(); const hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    A.sheet('<form id="ftForm" class="form"><h2>บันทึกการออกกำลังกาย</h2><div class="grid2"><div><label for="ft-ty">ประเภท</label><select id="ft-ty">' + TYPES.map((t) => '<option>' + t + '</option>').join('') + '</select></div><div><label for="ft-d">วันที่</label><input type="date" id="ft-d" value="' + today() + '"></div></div>'
      + '<div class="grid2"><div><label for="ft-s">เวลาเริ่ม</label><input type="time" id="ft-s" value="' + hm + '"></div><div><label for="ft-m">ระยะเวลา (นาที)</label><input type="number" id="ft-m" min="1" step="1" required inputmode="numeric"></div></div>'
      + '<div class="grid2"><div><label for="ft-km">ระยะทาง (km)</label><input type="number" id="ft-km" min="0" step="0.01" inputmode="decimal"></div><div><label for="ft-kc">แคลอรี (kcal)</label><input type="number" id="ft-kc" min="0" step="1" inputmode="numeric"></div></div>'
      + '<label for="ft-hr">Heart rate เฉลี่ย (ถ้ามี)</label><input type="number" id="ft-hr" min="30" max="230" inputmode="numeric">' + A.field('ft-n', 'หมายเหตุ', '', 2)
      + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('ftForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const m = Number(v('ft-m'));
      if (!(m > 0)) { A.toast('ใส่ระยะเวลา', 'warn'); return; }
      const s = L.at(v('ft-d') || today(), v('ft-s') || '00:00'); const en = s + m * 60000;
      const ov = L.entries().filter((x) => x.e > s && x.s < en);
      const go = () => {
        const now2 = new Date().toISOString();
        D().time.push({ id: uid(), s, e: en, activity: v('ft-ty'), cat: 'Exercise', goalId: 'g05', subjectId: '', note: v('ft-n'), fit: { type: v('ft-ty'), km: v('ft-km'), kcal: v('ft-kc'), hr: v('ft-hr') }, src: 'manual', createdAt: now2, updatedAt: now2 });
        A.save('time'); A.closeSheet(); A.toast('บันทึก ' + m + ' นาทีแล้ว'); A.rerender();
      };
      if (ov.length) A.ask('ช่วงเวลานี้ทับกับ ' + ov.length + ' รายการใน Time Tracker เวลาที่ทับจะไม่ถูกนับซ้ำในสรุปเวลา บันทึกต่อหรือไม่?', 'บันทึก').then((y) => { if (y) go(); });
      else go();
    });
  };
  A.acts.wtAdd = () => {
    A.sheet('<form id="wgForm" class="form"><h2>บันทึกน้ำหนัก</h2><div class="grid2"><div><label for="wg-d">วันที่</label><input type="date" id="wg-d" value="' + today() + '"></div><div><label for="wg-v">น้ำหนัก (kg)</label><input type="number" id="wg-v" min="20" max="250" step="0.1" required inputmode="decimal"></div></div>' + A.field('wg-n', 'หมายเหตุ', '', 2) + '<div class="row end sticky-actions"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('wgForm').addEventListener('submit', (e) => {
      e.preventDefault(); const v = Number(document.getElementById('wg-v').value); if (!(v >= 20 && v <= 250)) { A.toast('ใส่น้ำหนัก 20–250 kg', 'warn'); return; }
      L.addLog('g05', 'weight', v, document.getElementById('wg-d').value || today(), { note: document.getElementById('wg-n').value.trim(), src: 'health' });
      A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  };
})();
