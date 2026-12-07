/* 4,000 Weeks: Live timer, manual entries, time-block calendar, annual/monthly analytics, year in review, life weeks. */
(function () {
  const A = window.A; const D = A.D; const L = A.L; const R = A.routes;
  const { esc, uid, today, addDays, parse, ymd, thDate, clamp } = A;
  const MN = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const st = (A.state.time = A.state.time || { cal: 'day', day: today(), year: new Date().getFullYear(), cmp: null, mode: 'tracked', month: today().slice(0, 7) });
  const num = (n, dp) => Number(n).toLocaleString('en-US', { maximumFractionDigits: dp == null ? 1 : dp });

  /* ================= LIVE TIMER + TODAY ================= */
  R.time = () => {
    const t = L.timer(); const d = today(); const [ds, de] = L.dayRange(d); const s = L.summary(ds, de);
    const now = Date.now(); const elapsed = now - ds; const left = de - now;
    const tasks = D().tasks.filter((x) => x.date === d && !x.done && x.time).sort((a, b) => (a.time < b.time ? -1 : 1));
    const next = tasks.find((x) => L.at(d, x.time) >= now);
    const plannedLeft = tasks.filter((x) => L.at(d, x.time) >= now).reduce((a, x) => a + Number(x.dur || 0) * 60000, 0);
    let h = '<header class="ph"><p class="eyebrow">4,000 Weeks · Time Tracker</p><h1>เวลาของฉัน</h1></header>';
    h += A.subnav('time', 'time');
    const C = 2 * Math.PI * 88;
    h += '<section class="card timer-card">';
    if (t) {
      h += '<div class="tring-wrap"><svg viewBox="0 0 200 200" class="tring" aria-hidden="true"><circle cx="100" cy="100" r="88" class="ring-bg"/><circle id="tring" cx="100" cy="100" r="88" class="ring-fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - (L.elapsed(t) % L.HOUR) / L.HOUR)).toFixed(1) + '" transform="rotate(-90 100 100)" style="stroke:' + L.color(t.cat) + '"/></svg><div class="tclock-in"><span class="pill" style="background:' + L.color(t.cat) + ';color:#fff">' + esc(t.cat) + '</span><b id="tclock" class="tclock">' + L.clock(L.elapsed(t)) + '</b><span class="small">' + esc(t.activity) + (t.goalId && L.goal(t.goalId) ? ' · ' + esc(L.goal(t.goalId).name) : '') + '</span><span class="small muted">' + (t.run ? 'กำลังจับเวลา' : 'หยุดชั่วคราว (ไม่นับเวลา)') + ' · เริ่ม ' + L.hm(t.started) + '</span></div></div>';
      h += '<div class="row wrap center">' + (t.run ? '<button class="btn" data-act="tPause">❚❚ Pause</button>' : '<button class="btn primary" data-act="tResume">▶ Resume</button>') + '<button class="btn primary" data-act="tStop">■ Stop &amp; Save</button><button class="btn ghost danger-t" data-act="tReset">Reset</button></div><p class="small muted center">วงแหวนนับรอบละ 1 ชั่วโมง · ปิดหน้า/รีเฟรชได้ เวลายังเดินต่อ · มีตัวจับเวลาได้ครั้งละ 1 กิจกรรม</p>';
    } else {
      h += '<h2>เริ่มจับเวลา</h2><form id="tStart" class="form"><div class="grid2"><div><label for="ts-act">กิจกรรม</label><input id="ts-act" required placeholder="เช่น อ่านหนังสือ TOEIC"></div><div><label for="ts-cat">หมวดหมู่</label><select id="ts-cat">' + L.catOpts('Study') + '</select></div></div><label for="ts-goal">เชื่อมกับเป้าหมาย (ไม่บังคับ)</label><select id="ts-goal">' + L.goalOpts('') + '</select>' + (A.S ? '<label for="ts-sub">วิชา (ไม่บังคับ ใช้นับชั่วโมงรายวิชา)</label><select id="ts-sub">' + A.S.opts('') + '</select>' : '') + '<div class="row end"><button class="btn primary">▶ Start</button></div></form>';
    }
    h += '<h3>Quick Start</h3><div class="qs">' + (D().life.quick || []).map((q) => '<button class="qbtn" data-act="qStart" data-id="' + q.id + '"><i style="background:' + L.color(q.cat) + '"></i>' + esc(q.activity) + '</button>').join('') + '</div><div class="row end"><button class="btn sm ghost" data-act="qEdit">แก้ไขปุ่ม Quick Start</button></div></section>';

    h += '<section class="card"><div class="card-h"><h2>วันนี้ ' + esc(thDate(d, { weekday: 'short', day: 'numeric', month: 'short' })) + '</h2><button class="btn sm" data-act="tAdd">+ เพิ่มเวลาเอง</button></div>';
    h += '<div class="stats"><div><b>' + L.fmtH(s.union) + '<small> ชม.</small></b><span>บันทึกแล้ววันนี้</span></div><div><b>' + L.fmtH(Math.max(0, elapsed - L.union(L.clip(ds, now)))) + '<small> ชม.</small></b><span>ผ่านไปแต่ยังไม่ได้บันทึก</span></div><div><b>' + L.fmtH(left) + '<small> ชม.</small></b><span>เหลือในวันนี้</span></div><div><b>' + L.fmtH(Math.max(0, left - plannedLeft)) + '<small> ชม.</small></b><span>ยังไม่ได้วางแผน</span></div></div>';
    h += '<p class="small">กิจกรรมถัดไป: ' + (next ? '<b>' + esc(next.time + ' ' + next.title) + '</b>' : '<span class="muted">ยังไม่มีงานที่ตั้งเวลาไว้ใน Planner</span>') + '</p>';
    h += L.dayStrip(d) + entryList(s.parts.map((p) => p.e), d) + '</section>';
    const [ws] = [L.dayStart(A.weekStart(d))]; const ms = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime(); const ys = L.yearRange(new Date().getFullYear())[0];
    h += '<section class="card"><h2>เวลาที่บันทึก</h2><div class="stats"><div><b>' + L.fmtH(s.union) + '</b><span>วันนี้ (ชม.)</span></div><div><b>' + L.fmtH(L.union(L.clip(ws, now))) + '</b><span>สัปดาห์นี้</span></div><div><b>' + L.fmtH(L.union(L.clip(ms, now))) + '</b><span>เดือนนี้</span></div><div><b>' + num(L.h(L.union(L.clip(ys, now))), 0) + '</b><span>ปีนี้ จาก ' + num(L.yearHours(new Date().getFullYear()), 0) + '</span></div></div><div class="row wrap"><button class="btn sm" data-go="analytics-year">Where did my hours go?</button><button class="btn sm ghost" data-go="cal">ปฏิทิน Time Block</button><button class="btn sm ghost" data-act="csvTime">Export CSV</button></div></section>';
    return h;
  };
  A.after.time = () => {
    const f = document.getElementById('tStart');
    if (f) f.addEventListener('submit', async (e) => { e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('ts-act')) return; if (await L.startTimer({ activity: v('ts-act'), cat: v('ts-cat'), goalId: v('ts-goal'), subjectId: document.getElementById('ts-sub') ? v('ts-sub') : '' })) A.rerender(); });
  };
  /* horizontal 24h strip of a day */
  L.dayStrip = (d) => {
    const [ds, de] = L.dayRange(d); const parts = L.clip(ds, de); const pct = (ms) => ((ms - ds) / (de - ds)) * 100;
    let g = parts.map((p) => '<i style="left:' + pct(p.s).toFixed(2) + '%;width:' + Math.max(0.3, pct(p.t) - pct(p.s)).toFixed(2) + '%;background:' + L.color(p.e.cat) + '" title="' + esc(L.hm(p.s) + '–' + L.hm(p.t) + ' ' + p.e.activity + ' (' + p.e.cat + ')') + '"></i>').join('');
    if (d === today()) g += '<b style="left:' + pct(Date.now()).toFixed(2) + '%" title="ตอนนี้"></b>';
    return '<div class="strip" role="img" aria-label="ไทม์ไลน์ 24 ชั่วโมง">' + g + '</div><div class="strip-ax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>';
  };
  const entryList = (list, d) => {
    if (!list.length) return '<p class="empty small">ยังไม่มีบันทึกเวลาในวันนี้ กด Start หรือ + เพิ่มเวลาเอง</p>';
    return '<ul class="elist">' + list.slice().sort((a, b) => a.s - b.s).map((e) => {
      const cross = L.dateOf(e.s) !== L.dateOf(e.e - 1);
      return '<li><button class="li erow" data-act="tEdit" data-id="' + e.id + '"><i style="background:' + L.color(e.cat) + '"></i><span><b>' + esc(e.activity || '(ไม่ระบุกิจกรรม)') + '</b><small>' + L.hm(e.s) + '–' + L.hm(e.e) + (cross ? ' (' + (L.dateOf(e.s) !== d ? 'เริ่มเมื่อวาน' : 'ข้ามเที่ยงคืน') + ')' : '') + ' · ' + esc(e.cat) + (e.goalId && L.goal(e.goalId) ? ' · ' + esc(L.goal(e.goalId).name) : '') + (e.src === 'legacy' ? ' · จาก 4,000 Weeks เดิม' : '') + '</small></span><span class="n">' + L.fmtDur(e.e - e.s) + '</span></button></li>';
    }).join('') + '</ul>';
  };
  A.acts.tPause = () => { L.pause(); A.rerender(); };
  A.acts.tResume = () => { L.resume(); A.rerender(); };
  A.acts.tStop = async () => { await L.stopTimer(); A.rerender(); };
  A.acts.tReset = () => L.resetTimer();
  A.acts.qStart = async (el) => { const q = (D().life.quick || []).find((x) => x.id === el.dataset.id); if (q && (await L.startTimer(q))) { A.toast('เริ่มจับเวลา ' + q.activity); A.rerender(); } };
  A.acts.qEdit = () => {
    const qs = D().life.quick || [];
    const row = (q) => '<div class="qrow" data-id="' + q.id + '"><input class="q-a" value="' + esc(q.activity) + '" aria-label="ชื่อกิจกรรม"><select class="q-c" aria-label="หมวดหมู่">' + L.catOpts(q.cat) + '</select><select class="q-g" aria-label="เป้าหมาย">' + L.goalOpts(q.goalId, '— ไม่ผูกเป้าหมาย —') + '</select><button type="button" class="btn sm ghost danger-t" data-act="qDel" aria-label="ลบ">✕</button></div>';
    A.sheet('<h2>ปุ่ม Quick Start</h2><p class="small muted">กดครั้งเดียวเพื่อเริ่มจับเวลา แก้ชื่อ หมวดหมู่ และเป้าหมายที่ผูกได้</p><div id="qrows">' + qs.map(row).join('') + '</div><div class="row between"><button class="btn sm" data-act="qAdd">+ เพิ่มปุ่ม</button><span class="row"><button class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary" data-act="qSave">บันทึก</button></span></div>');
    A._qrow = row;
  };
  A.acts.qAdd = () => { const box = document.getElementById('qrows'); box.insertAdjacentHTML('beforeend', A._qrow({ id: uid(), activity: '', cat: 'Study', goalId: '' })); };
  A.acts.qDel = (el) => el.closest('.qrow').remove();
  A.acts.qSave = () => {
    D().life.quick = [...document.querySelectorAll('#qrows .qrow')].map((r) => ({ id: r.dataset.id, activity: r.querySelector('.q-a').value.trim(), cat: r.querySelector('.q-c').value, goalId: r.querySelector('.q-g').value })).filter((q) => q.activity);
    A.save('life'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
  };

  /* ---------- manual entry form (supports crossing midnight) ---------- */
  A.acts.tAdd = (el) => entryForm({ s: null, date: (el && el.dataset.d) || st.day || today() });
  A.acts.tEdit = (el) => entryForm(D().time.find((x) => x.id === el.dataset.id));
  function entryForm(e) {
    const isNew = !e.id; const date = isNew ? e.date : L.dateOf(e.s);
    const sh = isNew ? '' : L.hm(e.s); const eh = isNew ? '' : L.hm(e.e);
    A.sheet('<form id="tForm" class="form"><h2>' + (isNew ? 'เพิ่มเวลาเอง' : 'แก้ไขเวลา') + '</h2><label for="tf-d">วันที่เริ่ม</label><input type="date" id="tf-d" value="' + esc(date) + '" required><div class="grid2"><div><label for="tf-s">เวลาเริ่ม</label><input type="time" id="tf-s" value="' + sh + '" required></div><div><label for="tf-e">เวลาสิ้นสุด</label><input type="time" id="tf-e" value="' + eh + '" required></div></div><p id="tf-dur" class="small muted" aria-live="polite"></p><label for="tf-a">ชื่อกิจกรรม</label><input id="tf-a" value="' + esc(e.activity || '') + '" required><div class="grid2"><div><label for="tf-c">หมวดหมู่</label><select id="tf-c">' + L.catOpts(e.cat || 'Study') + '</select></div><div><label for="tf-g">เป้าหมาย</label><select id="tf-g">' + L.goalOpts(e.goalId || '') + '</select></div></div>' + (A.S ? '<label for="tf-sb">วิชา (ไม่บังคับ)</label><select id="tf-sb">' + A.S.opts(e.subjectId || '') + '</select>' : '') + '<label for="tf-n">รายละเอียด</label><textarea id="tf-n" rows="2">' + esc(e.note || '') + '</textarea><div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="tDel" data-id="' + e.id + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    const calc = () => {
      const d = document.getElementById('tf-d').value, s = document.getElementById('tf-s').value, en = document.getElementById('tf-e').value; const out = document.getElementById('tf-dur');
      if (!d || !s || !en) { out.textContent = ''; return null; }
      const a = L.at(d, s); let b = L.at(d, en); let cross = false; if (b <= a) { b = L.at(addDays(d, 1), en); cross = true; }
      out.textContent = 'รวม ' + L.fmtDur(b - a) + (cross ? ' · ข้ามเที่ยงคืน สิ้นสุด ' + thDate(addDays(d, 1)) + ' ' + en : ''); return [a, b];
    };
    ['tf-d', 'tf-s', 'tf-e'].forEach((id) => document.getElementById(id).addEventListener('input', calc)); calc();
    document.getElementById('tForm').addEventListener('submit', async (ev) => {
      ev.preventDefault(); const r = calc(); if (!r) return; const v = (id) => document.getElementById(id).value.trim();
      if (!v('tf-a')) { A.toast('ใส่ชื่อกิจกรรม', 'warn'); return; }
      const others = L.entries().filter((x) => x.id !== e.id && x.e > r[0] && x.s < r[1]);
      if (others.length && !(await A.ask('ช่วงเวลานี้ทับกับ ' + others.length + ' รายการ (' + esc(others.map((o) => L.hm(o.s) + '–' + L.hm(o.e) + ' ' + o.activity).join(', ')) + ')<br>เวลาที่ทับจะไม่ถูกนับซ้ำใน Data Coverage ยังต้องการบันทึก?', 'บันทึก'))) return;
      const now = new Date().toISOString(); const rec = isNew ? { id: uid(), src: 'manual', createdAt: now } : D().time.find((x) => x.id === e.id);
      Object.assign(rec, { s: r[0], e: r[1], activity: v('tf-a'), cat: v('tf-c'), goalId: v('tf-g'), subjectId: document.getElementById('tf-sb') ? v('tf-sb') : (rec.subjectId || ''), note: v('tf-n'), updatedAt: now });
      if (isNew) D().time.push(rec); A.save('time'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender();
    });
  }
  A.acts.tDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบรายการเวลานี้?', 'ลบ', true))) return; D().time = D().time.filter((x) => x.id !== el.dataset.id); A.save('time'); A.rerender(); };

  /* ================= TIME-BLOCK CALENDAR ================= */
  const lanes = (parts) => { const out = []; const ends = []; parts.sort((a, b) => a.s - b.s).forEach((p) => { let i = ends.findIndex((e) => e <= p.s); if (i < 0) { i = ends.length; ends.push(0); } ends[i] = p.t; out.push([p, i]); }); return [out, Math.max(1, ends.length)]; };
  R.cal = () => {
    const v = st.cal; const d = st.day;
    let h = '<header class="ph"><p class="eyebrow">Time Blocking</p><h1>ปฏิทินเวลา</h1></header>' + A.subnav('time', 'cal');
    h += '<div class="seg">' + [['day', 'Day'], ['week', 'Week'], ['month', 'Month']].map((x) => '<button class="' + (v === x[0] ? 'on' : '') + '" data-act="calView" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const label = v === 'day' ? thDate(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : v === 'week' ? thDate(A.weekStart(d)) + ' – ' + thDate(addDays(A.weekStart(d), 6)) : parse(d).toLocaleDateString('th-TH', { month: 'long', year: 'numeric' });
    h += '<div class="row between calnav"><button class="btn sm ghost" data-act="calMove" data-n="-1" aria-label="ก่อนหน้า">‹</button><b>' + esc(label) + '</b><span class="row"><button class="btn sm ghost" data-act="calToday">วันนี้</button><button class="btn sm ghost" data-act="calMove" data-n="1" aria-label="ถัดไป">›</button></span></div>';
    if (v === 'day') {
      const [ds, de] = L.dayRange(d); const parts = L.clip(ds, de); const [ls, n] = lanes(parts.slice()); const PX = 44;
      let g = ''; for (let i = 0; i <= 24; i++) g += '<div class="hl" style="top:' + i * PX + 'px"><span>' + String(i).padStart(2, '0') + ':00</span></div>';
      ls.forEach(([p, i]) => { const top = ((p.s - ds) / L.HOUR) * PX; const ht = Math.max(14, ((p.t - p.s) / L.HOUR) * PX); g += '<button class="blk' + (n > 1 && parts.some((q) => q !== p && q.s < p.t && q.t > p.s) ? ' ov' : '') + '" data-act="tEdit" data-id="' + p.e.id + '" style="top:' + top + 'px;height:' + ht + 'px;left:calc(52px + ' + (i * (100 / n)).toFixed(2) + '% - ' + ((52 * i) / n).toFixed(1) + 'px);width:calc(' + (100 / n).toFixed(2) + '% - ' + (52 / n + 4).toFixed(1) + 'px);--c:' + L.color(p.e.cat) + '" title="' + esc(L.hm(p.s) + '–' + L.hm(p.t) + ' ' + p.e.activity) + '"><b>' + esc(p.e.activity || p.e.cat) + '</b><small>' + L.hm(p.s) + '–' + L.hm(p.t) + '</small></button>'; });
      if (d === today()) g += '<i class="nowln" style="top:' + ((Date.now() - ds) / L.HOUR) * PX + 'px"></i>';
      const sm = L.summary(ds, de); const gaps = []; let cur = ds; parts.slice().sort((a, b) => a.s - b.s).forEach((p) => { if (p.s - cur >= 30 * 60000) gaps.push([cur, p.s]); cur = Math.max(cur, p.t); }); if (de - cur >= 30 * 60000) gaps.push([cur, de]);
      h += '<section class="card"><div class="stats"><div><b>' + L.fmtH(sm.union) + '</b><span>ชม. ที่บันทึก</span></div><div><b>' + L.fmtH(sm.span - sm.union) + '</b><span>ชม. ว่าง/ไม่ได้บันทึก</span></div><div><b>' + L.fmtH(sm.overlap) + '</b><span>ชม. ที่ทับซ้อน</span></div><div><b>' + parts.length + '</b><span>รายการ</span></div></div>' + (sm.overlap > 0 ? '<p class="small warnbox">มีช่วงเวลาทับซ้อน (กรอบเส้นประ) เวลาที่ทับจะนับครั้งเดียวใน Data Coverage แต่นับแยกในแต่ละหมวด</p>' : '') + '<div class="dayview" style="height:' + (24 * PX + 10) + 'px">' + g + '</div><div class="row end"><button class="btn sm" data-act="tAdd" data-d="' + d + '">+ เพิ่มเวลาในวันนี้</button></div>' + (gaps.length ? '<details><summary>ช่วงว่าง / ยังไม่ได้บันทึก (' + gaps.length + ')</summary><ul class="small">' + gaps.map((g2) => '<li>' + L.hm(g2[0]) + '–' + (g2[1] === de ? '24:00' : L.hm(g2[1])) + ' · ' + L.fmtDur(g2[1] - g2[0]) + '</li>').join('') + '</ul></details>' : '') + '</section>';
    } else if (v === 'week') {
      const ws = A.weekStart(d); const PX = 18; let cols = '';
      for (let i = 0; i < 7; i++) {
        const dd = addDays(ws, i); const [ds, de] = L.dayRange(dd); const parts = L.clip(ds, de); const [ls, n] = lanes(parts.slice());
        cols += '<div class="wcol' + (dd === today() ? ' now' : '') + '"><button class="wh" data-act="calDay" data-d="' + dd + '">' + esc(parse(dd).toLocaleDateString('th-TH', { weekday: 'short' })) + '<b>' + parse(dd).getDate() + '</b></button><div class="wbody" style="height:' + 24 * PX + 'px">' + ls.map(([p, li]) => '<button class="wb" data-act="tEdit" data-id="' + p.e.id + '" style="top:' + (((p.s - ds) / L.HOUR) * PX).toFixed(1) + 'px;height:' + Math.max(3, ((p.t - p.s) / L.HOUR) * PX).toFixed(1) + 'px;left:' + ((li * 100) / n).toFixed(1) + '%;width:' + (100 / n).toFixed(1) + '%;background:' + L.color(p.e.cat) + '" title="' + esc(L.hm(p.s) + '–' + L.hm(p.t) + ' ' + p.e.activity + ' (' + p.e.cat + ')') + '" aria-label="' + esc(p.e.activity) + '"></button>').join('') + '</div><small class="n">' + L.fmtH(L.union(parts)) + 'h</small></div>';
      }
      h += '<section class="card"><div class="week"><div class="wax">' + [0, 6, 12, 18].map((x) => '<span style="top:' + (x * PX + 34) + 'px">' + String(x).padStart(2, '0') + '</span>').join('') + '</div>' + cols + '</div><p class="small muted">แตะชื่อวันเพื่อดูแบบ Day · แตะแถบสีเพื่อแก้ไข · ตัวเลขล่างคือชั่วโมงที่บันทึก (ไม่นับซ้ำ)</p>' + catLegend() + '</section>';
    } else {
      const y = parse(d).getFullYear(), m = parse(d).getMonth(); const first = new Date(y, m, 1); const nd = new Date(y, m + 1, 0).getDate(); const pad = (first.getDay() + 6) % 7;
      let g = '<div class="mhead">' + ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'].map((x) => '<span>' + x + '</span>').join('') + '</div><div class="month">' + '<i></i>'.repeat(pad);
      for (let i = 1; i <= nd; i++) {
        const dd = ymd(new Date(y, m, i)); const [ds, de] = L.dayRange(dd); const sm = L.summary(ds, de); const tot = sm.sum || 1;
        g += '<button class="mday' + (dd === today() ? ' now' : '') + '" data-act="calDay" data-d="' + dd + '" title="' + esc(thDate(dd) + ' · บันทึก ' + L.fmtH(sm.union) + ' ชม.') + '"><span>' + i + '</span>' + (sm.union ? '<em>' + L.fmtH(sm.union, 0) + 'h</em><div class="mbar">' + Object.keys(sm.cats).map((c) => '<i style="width:' + ((sm.cats[c] / tot) * 100).toFixed(1) + '%;background:' + L.color(c) + '"></i>').join('') + '</div>' : '') + '</button>';
      }
      h += '<section class="card">' + g + '</div>' + catLegend() + '</section>';
    }
    return h;
  };
  const catLegend = () => '<p class="legend">' + L.CATS.map((c) => '<span class="lg"><i class="sw" style="background:' + L.color(c[0]) + '"></i>' + esc(c[0]) + '</span>').join('') + '</p>';
  A.acts.calView = (el) => { st.cal = el.dataset.v; A.rerender(); };
  A.acts.calToday = () => { st.day = today(); A.rerender(); };
  A.acts.calDay = (el) => { st.day = el.dataset.d; st.cal = 'day'; A.rerender(); };
  A.acts.calMove = (el) => { const n = Number(el.dataset.n); if (st.cal === 'day') st.day = addDays(st.day, n); else if (st.cal === 'week') st.day = addDays(st.day, 7 * n); else { const x = parse(st.day); st.day = ymd(new Date(x.getFullYear(), x.getMonth() + n, 1)); } A.rerender(); };

  /* ================= ANALYTICS ================= */
  const catTable = (cats, total, days, opt) => {
    const rows = Object.keys(cats).filter((k) => cats[k] > 0).sort((a, b) => cats[b] - cats[a]);
    if (!rows.length) return '<p class="empty small">ยังไม่มีเวลาที่บันทึกในช่วงนี้</p>';
    return '<div class="ctable">' + rows.map((k) => '<button class="crow" data-act="catDetail" data-k="' + esc(k) + '"><i style="background:' + L.color(k) + '"></i><span><b>' + esc(k) + '</b><small>' + esc(L.catTh(k)) + '</small></span><span class="n"><b>' + num(L.h(cats[k])) + ' ชม.</b><small>' + (total ? ((cats[k] / total) * 100).toFixed(1) : 0) + '% · ' + num(L.daysCount(cats[k]), 1) + ' วัน' + (days ? ' · ' + num(L.h(cats[k]) / days, 2) + ' ชม./วัน' : '') + '</small></span></button>').join('') + '</div>' + (opt && opt.note ? '<p class="small muted">' + opt.note + '</p>' : '');
  };
  A.state.range = null;
  A.acts.catDetail = (el) => {
    const r = A.state.range; if (!r) return; const k = el.dataset.k; const s = L.summary(r[0], r[1]);
    const acts = Object.keys(s.acts).filter((x) => x.startsWith(k + '|')).map((x) => [x.slice(k.length + 1), s.acts[x]]).sort((a, b) => b[1] - a[1]);
    const n = s.parts.filter((p) => p.e.cat === k).length;
    A.sheet('<h2><i class="sw" style="background:' + L.color(k) + '"></i> ' + esc(k) + ' · ' + esc(L.catTh(k)) + '</h2><p class="small muted">' + esc(r[2]) + ' · ' + n + ' รายการ · รวม ' + num(L.h(s.cats[k] || 0)) + ' ชม.</p><div class="ctable">' + acts.map((a) => '<div class="crow"><span><b>' + esc(a[0]) + '</b></span><span class="n"><b>' + num(L.h(a[1])) + ' ชม.</b><small>' + (((a[1] / (s.cats[k] || 1)) * 100).toFixed(1)) + '% ของหมวด</small></span></div>').join('') + '</div><div class="row end"><button class="btn" data-act="closeSheet">ปิด</button></div>');
  };
  R.analytics = (tab) => {
    tab = tab || 'year';
    let h = '<header class="ph"><p class="eyebrow">Life Analytics</p><h1>' + (tab === 'month' ? 'Monthly Report' : tab === 'review' ? 'Year in Review' : tab === 'heat' ? 'Time Consistency' : 'Where Did My ' + num(L.yearHours(st.year), 0) + ' Hours Go?') + '</h1></header>' + A.subnav('time', 'analytics');
    h += '<div class="seg">' + [['year', 'ทั้งปี'], ['month', 'รายเดือน'], ['heat', 'Heatmap'], ['review', 'Year in Review']].map((x) => '<button class="' + (tab === x[0] ? 'on' : '') + '" data-go="analytics-' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const ty = new Date().getFullYear();
    const yearPick = '<div class="row wrap"><div class="seg sm">' + [[ty, 'This Year'], [ty - 1, 'Last Year']].map((x) => '<button class="' + (st.year === x[0] ? 'on' : '') + '" data-act="setYear" data-y="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><label class="inline">Custom <input type="number" id="cyear" min="1950" max="2100" value="' + st.year + '" inputmode="numeric"></label></div>';
    if (tab === 'year') {
      const y = st.year; const [rs, re] = L.yearRange(y); const s = L.summary(rs, re); A.state.range = [rs, re, 'ปี ' + y];
      const YH = L.yearHours(y) * L.HOUR; const elapsedDays = Math.max(1, s.elapsed / L.DAY);
      const items = L.CAT_KEYS.map((k) => ({ key: k, label: k, value: s.cats[k] || 0, color: L.color(k), tip: num(L.h(s.cats[k] || 0)) + ' ชม.' }));
      if (st.mode === 'year') { items.push({ key: '', label: 'ผ่านไปแล้วแต่ยังไม่ได้บันทึก', value: s.untrackedElapsed, color: 'var(--cnone)', tip: num(L.h(s.untrackedElapsed)) + ' ชม. (ไม่จัดหมวด)' }); if (s.future > 0) items.push({ key: '', label: 'ยังมาไม่ถึง', value: s.future, color: 'var(--surface2)', tip: num(L.h(s.future)) + ' ชม.' }); }
      const ranked = Object.keys(s.cats).filter((k) => s.cats[k] > 0).sort((a, b) => s.cats[b] - s.cats[a]);
      h += yearPick;
      h += '<section class="card"><div class="seg sm">' + [['tracked', '% ของเวลาที่บันทึก'], ['year', 'เทียบเวลาทั้งปี']].map((x) => '<button class="' + (st.mode === x[0] ? 'on' : '') + '" data-act="setMode" data-m="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><div class="donut-wrap">' + L.donut(items, { act: 'catDetail', center: num(L.h(st.mode === 'year' ? YH : s.sum), 0), sub: st.mode === 'year' ? 'ชม. ทั้งปี ' + y : 'ชม. ที่บันทึก', title: 'สัดส่วนเวลา ' + y }) + '</div>';
      h += '<div class="stats"><div><b>' + num(L.yearHours(y), 0) + '</b><span>ชม. ทั้งปี ' + (L.isLeap(y) ? '(ปีอธิกสุรทิน 366 วัน)' : '(365 วัน)') + '</span></div><div><b>' + num(L.h(s.union), 0) + '</b><span>ชม. ที่บันทึกจริง</span></div><div><b>' + ((s.union / YH) * 100).toFixed(1) + '%</b><span>Data Coverage ทั้งปี</span></div><div><b>' + num(L.h(s.untrackedElapsed + s.future), 0) + '</b><span>Untracked Hours' + (s.future > 0 ? ' (รวม ' + num(L.h(s.future), 0) + ' ชม. ที่ยังมาไม่ถึง)' : '') + '</span></div></div>';
      h += '<p class="small">Coverage ของเวลาที่ผ่านไปแล้ว: <b>' + (s.elapsed ? ((L.union(L.clip(rs, Math.min(re, Date.now()))) / s.elapsed) * 100).toFixed(1) : '0') + '%</b> · เฉลี่ยบันทึก ' + num(L.h(s.union) / elapsedDays, 2) + ' ชม./วัน</p>';
      if (s.union < YH * 0.95) h += '<p class="warnbox small">ผลวิเคราะห์ยังไม่ครอบคลุมทั้งปี เปอร์เซ็นต์ในโหมด "% ของเวลาที่บันทึก" คิดจากเวลาที่บันทึกจริงเท่านั้น เวลาที่ไม่ได้บันทึกไม่ถูกนำไปจัดหมวดใด ๆ</p>';
      if (s.overlap > 0) h += '<p class="small muted">มีเวลาทับซ้อน ' + num(L.h(s.overlap)) + ' ชม. ผลรวมรายหมวดจึงมากกว่าเวลาที่บันทึกจริง</p>';
      h += catTable(s.cats, s.sum, elapsedDays) + (ranked.length ? '<p class="small">ใช้เวลามากที่สุด: <b>' + esc(ranked[0]) + '</b> · น้อยที่สุด: <b>' + esc(ranked[ranked.length - 1]) + '</b> (เฉพาะหมวดที่มีบันทึก)</p>' : '') + '</section>';
      const months = MN.map((_, m) => L.summary(...L.monthRange(y, m)));
      h += '<section class="card"><h2>ชั่วโมงที่บันทึกรายเดือน</h2>' + L.bars(MN, L.CAT_KEYS.map((k) => ({ name: k, color: L.color(k), values: months.map((x) => L.h(x.cats[k] || 0)) })), { fmt: (v) => num(v, 0), unit: ' ชม.', title: 'ชั่วโมงรายเดือน' }) + '</section>';
      const cy = st.cmp || y - 1; const s2 = L.summary(...L.yearRange(cy));
      h += '<section class="card"><div class="card-h"><h2>Compare Years</h2><label class="inline">เทียบกับ <input type="number" id="cmpyear" value="' + cy + '" min="1950" max="2100" inputmode="numeric"></label></div><div class="tbl"><table><thead><tr><th>หมวด</th><th class="n">' + y + '</th><th class="n">' + cy + '</th><th class="n">ต่าง</th></tr></thead><tbody>' + L.CAT_KEYS.filter((k) => s.cats[k] || s2.cats[k]).map((k) => { const a = L.h(s.cats[k] || 0), b = L.h(s2.cats[k] || 0); return '<tr><td><i class="sw" style="background:' + L.color(k) + '"></i> ' + esc(k) + '</td><td class="n">' + num(a) + '</td><td class="n">' + num(b) + '</td><td class="n">' + (a - b >= 0 ? '+' : '') + num(a - b) + '</td></tr>'; }).join('') + '<tr><td><b>ที่บันทึก (ไม่นับซ้ำ)</b></td><td class="n"><b>' + num(L.h(s.union)) + '</b></td><td class="n"><b>' + num(L.h(s2.union)) + '</b></td><td></td></tr><tr><td>Coverage</td><td class="n">' + ((s.union / YH) * 100).toFixed(1) + '%</td><td class="n">' + ((s2.union / (L.yearHours(cy) * L.HOUR)) * 100).toFixed(1) + '%</td><td></td></tr></tbody></table></div><p class="small muted">ถ้า Coverage สองปีต่างกันมาก การเทียบชั่วโมงอาจไม่ยุติธรรม ให้ดูเปอร์เซ็นต์ร่วมด้วย</p></section>';
      h += goalVsActual(rs, re, y);
    } else if (tab === 'month') {
      const [yy, mm] = st.month.split('-').map(Number); const [rs, re] = L.monthRange(yy, mm - 1); const s = L.summary(rs, re); A.state.range = [rs, re, MN[mm - 1] + ' ' + yy];
      const pv = L.summary(...L.monthRange(yy, mm - 2)); const days = Math.max(1, s.elapsed / L.DAY); const nd = new Date(yy, mm, 0).getDate();
      h += '<div class="row"><label class="inline">เดือน <input type="month" id="amonth" value="' + st.month + '"></label></div>';
      h += '<section class="card"><div class="donut-wrap">' + L.donut(L.CAT_KEYS.map((k) => ({ key: k, label: k, value: s.cats[k] || 0, color: L.color(k), tip: num(L.h(s.cats[k] || 0)) + ' ชม.' })), { act: 'catDetail', center: num(L.h(s.sum), 0), sub: 'ชม. ที่บันทึก' }) + '</div><div class="stats"><div><b>' + num(L.h(s.union)) + '</b><span>Total Tracked (ชม.)</span></div><div><b>' + num(L.h(s.union) / days, 2) + '</b><span>เฉลี่ย ชม./วัน</span></div><div><b>' + ((s.union / s.span) * 100).toFixed(1) + '%</b><span>Coverage ของเดือน</span></div><div><b>' + esc(Object.keys(s.cats).sort((a, b) => s.cats[b] - s.cats[a])[0] || '—') + '</b><span>Most Used</span></div></div>' + catTable(s.cats, s.sum, days) + '</section>';
      const dl = []; const dv = {}; for (let i = 1; i <= nd; i++) { const dd = ymd(new Date(yy, mm - 1, i)); dl.push(String(i)); const sm = L.summary(...L.dayRange(dd)); L.CAT_KEYS.forEach((k) => { (dv[k] = dv[k] || []).push(L.h(sm.cats[k] || 0)); }); }
      h += '<section class="card"><h2>Daily Activity</h2>' + L.bars(dl, L.CAT_KEYS.map((k) => ({ name: k, color: L.color(k), values: dv[k] })), { max: 24, fmt: (v) => num(v, 0), unit: ' ชม.', maxLabels: 8 }) + '</section>';
      const dlt = (k) => L.h((s.cats[k] || 0) - (pv.cats[k] || 0));
      const sleepDays = new Set(s.parts.filter((p) => p.e.cat === 'Sleep').map((p) => L.dateOf(p.e.e))).size;
      const ins = [];
      ins.push('เรียน/พัฒนาตัวเอง ' + num(L.h(s.cats.Study || 0)) + ' ชม. ' + (pv.sum ? (dlt('Study') >= 0 ? 'มากกว่า' : 'น้อยกว่า') + 'เดือนก่อน ' + num(Math.abs(dlt('Study'))) + ' ชม.' : '(เดือนก่อนไม่มีข้อมูลให้เทียบ)'));
      ins.push('ออกกำลังกายเฉลี่ย ' + num(L.h(s.cats.Exercise || 0) / Math.max(1, days / 7), 1) + ' ชม./สัปดาห์');
      ins.push('บันเทิง / Social Media ' + num(L.h(s.cats.Entertainment || 0)) + ' ชม.' + (s.sum ? ' (' + (((s.cats.Entertainment || 0) / s.sum) * 100).toFixed(1) + '% ของเวลาที่บันทึก)' : ''));
      ins.push(sleepDays ? 'เวลานอนเฉลี่ย ' + num(L.h(s.cats.Sleep || 0) / sleepDays, 1) + ' ชม./คืน (จาก ' + sleepDays + ' คืนที่มีบันทึก)' : 'ยังไม่มีบันทึกการนอนในเดือนนี้');
      h += '<section class="card"><h2>Insight (คำนวณจากข้อมูลที่บันทึก)</h2><ul class="dots">' + ins.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul><h3>เทียบกับเดือนก่อน</h3><div class="tbl"><table><tbody>' + L.CAT_KEYS.filter((k) => s.cats[k] || pv.cats[k]).map((k) => '<tr><td><i class="sw" style="background:' + L.color(k) + '"></i> ' + esc(k) + '</td><td class="n">' + num(L.h(pv.cats[k] || 0)) + ' → ' + num(L.h(s.cats[k] || 0)) + '</td><td class="n">' + (dlt(k) >= 0 ? '+' : '') + num(dlt(k)) + '</td></tr>').join('') + '</tbody></table></div></section>';
    } else if (tab === 'heat') {
      h += yearPick;
      const lv = (hrs) => (hrs <= 0 ? -1 : hrs < 6 ? 1 : hrs < 12 ? 2 : hrs < 18 ? 3 : 4);
      h += '<section class="card"><h2>บันทึกครบแค่ไหนในแต่ละวัน</h2>' + L.months(st.year, (d) => { const u = L.union(L.clip(...L.dayRange(d))); return { lv: lv(L.h(u)), tip: u ? 'บันทึก ' + L.fmtH(u) + ' ชม.' : 'ไม่ได้บันทึก' }; }, { act: 'calDay2', legend: 'สีอ่อน→เข้ม: บันทึก <6, 6–12, 12–18, 18+ ชม. · ช่องว่าง = ไม่ได้บันทึก (ไม่ใช่เวลาว่าง)' }) + '</section>';
      const cat = st.hcat || 'Study';
      h += '<section class="card"><div class="card-h"><h2>ความสม่ำเสมอรายหมวด</h2><select id="hcat" aria-label="หมวด">' + L.catOpts(cat) + '</select></div>' + L.months(st.year, (d) => { const sm = L.summary(...L.dayRange(d)); const hh = L.h(sm.cats[cat] || 0); return { lv: hh <= 0 ? -1 : hh < 0.5 ? 1 : hh < 1 ? 2 : hh < 2 ? 3 : 4, tip: hh ? num(hh, 2) + ' ชม.' : '' }; }, { legend: 'ระดับ: <30 นาที, 30–60 นาที, 1–2 ชม., 2 ชม.+' }) + '</section>';
    } else {
      const y = st.year; const s = L.summary(...L.yearRange(y)); const s2 = L.summary(...L.yearRange(y - 1)); const rv = D().yearReviews[y] || {};
      h += yearPick;
      const big = Object.keys(s.cats).sort((a, b) => s.cats[b] - s.cats[a]); const topAct = Object.keys(s.acts).sort((a, b) => s.acts[b] - s.acts[a])[0];
      h += '<section class="card"><div class="donut-wrap">' + L.donut(L.CAT_KEYS.map((k) => ({ key: k, label: k, value: s.cats[k] || 0, color: L.color(k), tip: num(L.h(s.cats[k] || 0)) + ' ชม.' })), { center: num(L.h(s.union), 0), sub: 'ชม. ที่บันทึก ' + y }) + '</div><div class="stats"><div><b>' + num(L.h(s.cats.Study || 0), 0) + '</b><span>ชม. เรียนรู้</span></div><div><b>' + num(L.h(s.cats.Exercise || 0), 0) + '</b><span>ชม. ออกกำลังกาย</span></div><div><b>' + num(L.h(s.cats.Work || 0), 0) + '</b><span>ชม. ทำงาน</span></div><div><b>' + num(L.h((s.cats.Rest || 0) + (s.cats.Sleep || 0)), 0) + '</b><span>ชม. พักผ่อน+นอน</span></div></div><p class="small">กิจกรรมที่ใช้เวลามากที่สุด: <b>' + (topAct ? esc(topAct.split('|')[1]) + ' (' + num(L.h(s.acts[topAct])) + ' ชม.)' : '—') + '</b> · เทียบปี ' + (y - 1) + ': บันทึก ' + num(L.h(s2.union), 0) + ' → ' + num(L.h(s.union), 0) + ' ชม.</p>' + L.bars(MN, [{ name: String(y), color: 'var(--s0)', values: MN.map((_, m) => L.h(L.summary(...L.monthRange(y, m)).union)) }], { fmt: (v) => num(v, 0), unit: ' ชม.', legend: false }) + '</section>';
      const Q = ['ปีนี้ฉันใช้เวลาไปกับอะไรมากที่สุด?', 'สิ่งที่ฉันให้เวลากับมันมากที่สุดคืออะไร?', 'ฉันใช้เวลากับสิ่งที่สำคัญจริง ๆ หรือไม่?', 'สิ่งใดควรเพิ่มเวลา?', 'สิ่งใดควรลดเวลา?', 'ปีหน้าฉันอยากจัดสรรเวลาใหม่อย่างไร?'];
      h += '<form id="yrForm" class="card form"><h2>สรุปปี ' + y + '</h2><p class="small muted">ข้อมูลช่วยคิด: หมวดที่มากที่สุดตามบันทึกคือ ' + esc(big[0] || '—') + ' (ตอบด้วยความรู้สึกของคุณเอง ระบบไม่เดาให้)</p>' + Q.map((q, i) => A.field('yr' + i, (i + 1) + '. ' + q, rv['q' + i], 2)).join('') + (rv.legacy || rv.proud || rv.lesson || rv.next ? '<h3>จาก 4,000 Weeks เดิม</h3>' + A.field('yr-proud', 'สิ่งที่ภูมิใจ', rv.proud, 2) + A.field('yr-lesson', 'บทเรียน', rv.lesson, 2) + A.field('yr-next', 'ปีหน้า', rv.next, 2) : '') + '<div class="row end"><button class="btn primary">บันทึก</button></div></form>';
    }
    return h;
  };
  A.after.analytics = (tab) => {
    const cy = document.getElementById('cyear'); if (cy) cy.addEventListener('change', () => { const y = Number(cy.value); if (y >= 1950 && y <= 2100) { st.year = y; A.rerender(); } });
    const cp = document.getElementById('cmpyear'); if (cp) cp.addEventListener('change', () => { const y = Number(cp.value); if (y >= 1950 && y <= 2100) { st.cmp = y; A.rerender(); } });
    const am = document.getElementById('amonth'); if (am) am.addEventListener('change', () => { if (am.value) { st.month = am.value; A.rerender(); } });
    const hc = document.getElementById('hcat'); if (hc) hc.addEventListener('change', () => { st.hcat = hc.value; A.rerender(); });
    const f = document.getElementById('yrForm');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const y = st.year; const r = D().yearReviews[y] = D().yearReviews[y] || {}; for (let i = 0; i < 6; i++) r['q' + i] = document.getElementById('yr' + i).value.trim(); ['proud', 'lesson', 'next'].forEach((k) => { const el = document.getElementById('yr-' + k); if (el) r[k] = el.value.trim(); }); r.updated = new Date().toISOString(); A.save('yearReviews'); A.toast('บันทึกแล้ว'); });
  };
  A.acts.setYear = (el) => { st.year = Number(el.dataset.y); A.rerender(); };
  A.acts.setMode = (el) => { st.mode = el.dataset.m; A.rerender(); };
  A.acts.calDay2 = (el) => { st.day = el.dataset.d; st.cal = 'day'; A.go('cal'); };
  /* Goal vs actual: planned weekly hours per goal vs time linked to it */
  function goalVsActual(rs, re, y) {
    const gs = L.liveGoals().filter((g) => Number(g.weeklyHours) > 0);
    const ws = L.dayStart(A.weekStart(today()));
    let h = '<section class="card"><h2>Goal vs Actual Time (สัปดาห์นี้)</h2>';
    if (!gs.length) return h + '<p class="small muted">ตั้ง "ชั่วโมงที่วางแผนต่อสัปดาห์" ในหน้าเป้าหมาย แล้วผูกเวลาที่จับกับเป้าหมายนั้น จะเห็นการเปรียบเทียบที่นี่</p><button class="btn sm" data-go="goals">ไปที่เป้าหมาย</button></section>';
    return h + gs.map((g) => { const act = L.h(L.goalHours(g.id, ws, ws + 7 * L.DAY)); const p = Number(g.weeklyHours); return '<div class="gva"><div class="row between"><b>' + esc(g.name) + '</b><span class="n">' + num(act) + ' / ' + num(p) + ' ชม.</span></div>' + L.pbar(clamp(act / p, 0, 1)) + '</div>'; }).join('') + '<p class="small muted">นับเฉพาะเวลาที่ผูกกับเป้าหมายนั้น ไม่ได้ตัดสินว่าทุกชั่วโมงต้องมีประสิทธิภาพ</p></section>';
  }

  /* ================= LIFE WEEKS (original 4,000 Weeks overview + settings + weekly goals) ================= */
  R.lifeweeks = () => {
    const lf = D().life; const W = Number(lf.lifeWeeks) || 4000;
    let h = '<header class="ph"><p class="eyebrow">4,000 Weeks</p><h1>' + (lf.displayName ? esc(lf.displayName) + ' · ' : '') + 'My Life in Weeks</h1></header>' + A.subnav('time', 'lifeweeks');
    if (!lf.birthDate) h += '<p class="warnbox">ใส่วันเกิดด้านล่างเพื่อคำนวณสัปดาห์ชีวิต ระบบไม่ใส่วันเกิดให้เอง</p>';
    else {
      const passed = Math.floor((Date.now() - parse(lf.birthDate).getTime()) / (7 * L.DAY)); const cur = Math.min(W, passed + 1); const p = clamp(passed / W, 0, 1);
      const b = parse(lf.birthDate); const n = new Date(); let age = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) age--;
      h += '<section class="card lifecard"><div class="life-ring">' + L.ring(p, (p * 100).toFixed(1) + '%', 'ของ ' + W.toLocaleString('en-US') + ' สัปดาห์') + '</div><div class="stats"><div><b>' + age + '</b><span>อายุ (ปี)</span></div><div><b>' + passed.toLocaleString('en-US') + '</b><span>สัปดาห์ที่ผ่านไป</span></div><div><b>' + cur.toLocaleString('en-US') + '</b><span>สัปดาห์ปัจจุบัน</span></div><div><b>' + Math.max(0, W - cur).toLocaleString('en-US') + '</b><span>สัปดาห์ที่เหลือ</span></div></div></section>';
      let g = ''; for (let i = 0; i < W; i++) g += '<i class="' + (i < passed ? 'p' : i === passed ? 'c' : '') + '"></i>';
      h += '<section class="card"><h2>ตารางสัปดาห์ชีวิต</h2><p class="small muted">1 ช่อง = 1 สัปดาห์ · 1 แถว = 52 สัปดาห์ · สีเข้ม = ผ่านไปแล้ว · จุดเด่น = สัปดาห์นี้</p><div class="lgrid">' + g + '</div>';
      const yrs = Math.ceil(W / 52); h += '<details><summary>ความคืบหน้ารายปีของชีวิต (' + yrs + ' ปี)</summary><div class="ycards">' + Array.from({ length: yrs }, (_, i) => { const pp = clamp((passed - i * 52) / 52, 0, 1); return '<div><b>ปีที่ ' + (i + 1) + '</b><small>' + Math.round(pp * 100) + '%</small>' + L.pbar(pp) + '</div>'; }).join('') + '</div></details></section>';
    }
    const ws = A.weekStart(today()); const wg = D().weekGoals.filter((x) => x.week === ws);
    h += '<section class="card"><div class="card-h"><h2>เป้าหมายสัปดาห์นี้</h2><span class="small muted">' + esc(thDate(ws)) + '</span></div><ul class="todo">' + wg.map((x) => '<li class="' + (x.done ? 'ok' : '') + '"><button class="tick" data-act="wgToggle" data-id="' + x.id + '" aria-label="ทำเสร็จ"></button><div><b>' + esc(x.text) + '</b></div><button class="btn sm ghost" data-act="wgDel" data-id="' + x.id + '" aria-label="ลบ">✕</button></li>').join('') + '</ul><form id="wgForm" class="row"><input id="wg-t" placeholder="เพิ่มเป้าหมายสัปดาห์นี้" aria-label="เป้าหมายสัปดาห์"><button class="btn">เพิ่ม</button></form><p class="small muted">เป้าหมายรายสัปดาห์ชุดเดียวกับใน Planner → Weekly</p></section>';
    h += '<form id="lwForm" class="card form"><h2>ตั้งค่า 4,000 Weeks</h2><div class="grid2"><div><label for="lw-b">วันเกิด</label><input type="date" id="lw-b" value="' + esc(lf.birthDate || '') + '"></div><div><label for="lw-w">จำนวนสัปดาห์ที่ตั้งเป้า</label><input type="number" id="lw-w" min="1" max="10000" value="' + W + '"></div></div><label for="lw-n">ชื่อที่แสดง</label><input id="lw-n" value="' + esc(lf.displayName || '') + '"><div class="row end"><button class="btn primary">บันทึก</button></div>' + (D().meta.legacyAuto || D().meta.legacyFile ? '<p class="small muted">นำเข้าข้อมูลจาก 4,000 Weeks เดิมแล้ว ' + esc(((D().meta.legacyAuto || D().meta.legacyFile).at || '').slice(0, 10)) + ' (ข้อมูลในแอปเดิมยังอยู่ครบ)</p>' : '<p class="small muted">ถ้ามีไฟล์ Export จากแอป 4,000 Weeks เดิม นำเข้าได้ที่ <a href="#data">ข้อมูลและสำรอง</a></p>') + '</form>';
    return h;
  };
  A.after.lifeweeks = () => {
    document.getElementById('lwForm').addEventListener('submit', (e) => { e.preventDefault(); const lf = D().life; lf.birthDate = document.getElementById('lw-b').value; lf.lifeWeeks = clamp(Number(document.getElementById('lw-w').value) || 4000, 1, 10000); lf.displayName = document.getElementById('lw-n').value.trim(); A.save('life'); A.toast('บันทึกแล้ว'); A.rerender(); });
    document.getElementById('wgForm').addEventListener('submit', (e) => { e.preventDefault(); const t = document.getElementById('wg-t').value.trim(); if (!t) return; D().weekGoals.push({ id: uid(), week: A.weekStart(today()), text: t, done: false }); A.save('weekGoals'); A.rerender(); });
  };
  A.acts.wgToggle = (el) => { const x = D().weekGoals.find((g) => g.id === el.dataset.id); x.done = !x.done; A.save('weekGoals'); A.rerender(); };
  A.acts.wgDel = async (el) => { if (!(await A.ask('ลบเป้าหมายนี้?', 'ลบ', true))) return; D().weekGoals = D().weekGoals.filter((g) => g.id !== el.dataset.id); A.save('weekGoals'); A.rerender(); };
})();
