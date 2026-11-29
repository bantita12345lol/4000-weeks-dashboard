/* PLC Lab: tiny ladder simulator with a real scan loop (read inputs → solve rungs → write outputs) */
(function () {
  const A = window.A; const C = window.IEC; const { esc } = A;
  const S = { ex: 'self-hold', X: {}, Y: {}, M: {}, T: { acc: 0, done: false }, Cn: { v: 0, done: false }, prev: {}, scans: 0 };
  const reset = () => { S.X = {}; S.Y = {}; S.T = { acc: 0, done: false }; S.Cn = { v: 0, done: false }; S.prev = {}; S.scans = 0; };

  /* contact helpers: {n:'X0', nc:false} → passes? */
  const val = (n) => (n[0] === 'X' ? !!S.X[n] : n[0] === 'Y' ? !!S.Y[n] : n === 'T0' ? S.T.done : n === 'C0' ? S.Cn.done : false);
  const pass = (c) => (c.nc ? !val(c.n) : val(c.n));
  /* Each rung: branches (OR) of series contacts (AND), then a coil */
  const EX = {
    'and-or': { inputs: [['X0', 'ปุ่ม A'], ['X1', 'ปุ่ม B']], rungs: [{ br: [[{ n: 'X0' }, { n: 'X1' }]], coil: 'Y0', lbl: 'ไฟ AND' }, { br: [[{ n: 'X0' }], [{ n: 'X1' }]], coil: 'Y1', lbl: 'ไฟ OR' }] },
    'self-hold': { inputs: [['X0', 'START'], ['X1', 'STOP']], rungs: [{ br: [[{ n: 'X0' }], [{ n: 'Y0' }]], tail: [{ n: 'X1', nc: true }], coil: 'Y0', lbl: 'มอเตอร์' }] },
    interlock: { inputs: [['X0', 'FWD'], ['X1', 'REV'], ['X2', 'STOP']], rungs: [{ br: [[{ n: 'X0' }], [{ n: 'Y0' }]], tail: [{ n: 'X2', nc: true }, { n: 'Y1', nc: true }], coil: 'Y0', lbl: 'เดินหน้า' }, { br: [[{ n: 'X1' }], [{ n: 'Y1' }]], tail: [{ n: 'X2', nc: true }, { n: 'Y0', nc: true }], coil: 'Y1', lbl: 'ถอยหลัง' }] },
    timer: { inputs: [['X0', 'START (กดค้าง)']], rungs: [{ br: [[{ n: 'X0' }]], coil: 'TON T0 3.0s', timer: true, lbl: 'Timer' }, { br: [[{ n: 'T0' }]], coil: 'Y0', lbl: 'ไฟ' }] },
    counter: { inputs: [['X0', 'SENSOR ชิ้นงาน'], ['X1', 'RESET']], rungs: [{ br: [[{ n: 'X0' }]], coil: 'CTU C0 K5', counter: true, lbl: 'นับ ↑' }, { br: [[{ n: 'X1' }]], coil: 'RST C0', rst: true, lbl: 'Reset' }, { br: [[{ n: 'C0' }]], coil: 'Y0', lbl: 'กล่องเต็ม' }] }
  };
  const solve = (r) => { const b = r.br.some((s) => s.every(pass)); return b && (r.tail || []).every(pass); };
  function scan(dt) {
    const ex = EX[S.ex];
    ex.rungs.forEach((r) => {
      const on = solve(r);
      if (r.timer) { if (on) { S.T.acc = Math.min(3000, S.T.acc + dt); S.T.done = S.T.acc >= 3000; } else { S.T.acc = 0; S.T.done = false; } }
      else if (r.counter) { if (on && !S.prev.cnt) { S.Cn.v = Math.min(5, S.Cn.v + 1); S.Cn.done = S.Cn.v >= 5; } S.prev.cnt = on; }
      else if (r.rst) { if (on) { S.Cn.v = 0; S.Cn.done = false; } }
      else { S.Y[r.coil] = on; } /* Y updates within the scan so later rungs see it, as in most PLCs */
    });
    S.scans++;
  }
  const contactHTML = (c) => '<span class="ct ' + (pass(c) ? 'on' : '') + '"><i>' + (c.nc ? '┤/├' : '┤ ├') + '</i><small>' + c.n + (c.nc ? ' NC' : '') + '</small></span>';
  function draw() {
    const box = document.getElementById('ladder'); if (!box) return false;
    const ex = EX[S.ex];
    box.innerHTML = ex.rungs.map((r, i) => {
      const on = solve(r);
      const br = r.br.map((s) => '<div class="br">' + s.map(contactHTML).join('<b class="w"></b>') + '</div>').join('');
      const coilOn = r.timer ? S.T.done : r.counter ? S.Cn.done : r.rst ? on : !!S.Y[r.coil];
      return '<div class="rung ' + (on ? 'pw' : '') + '"><span class="rn">' + i + '</span><div class="brs">' + br + '</div>' + (r.tail || []).map(contactHTML).join('') + '<b class="w grow"></b><span class="coil ' + (coilOn ? 'on' : '') + '"><i>( )</i><small>' + esc(r.coil) + '</small></span><span class="lbl">' + esc(r.lbl) + '</span></div>';
    }).join('');
    const st = document.getElementById('plcState');
    if (st) st.innerHTML = Object.keys(S.Y).map((y) => '<span class="lamp ' + (S.Y[y] ? 'on' : '') + '">' + y + '</span>').join('') + (S.ex === 'timer' ? '<span class="pill">T0 = ' + (S.T.acc / 1000).toFixed(1) + ' / 3.0 s</span>' : '') + (S.ex === 'counter' ? '<span class="pill">C0 = ' + S.Cn.v + ' / 5</span>' : '') + '<span class="pill muted">scan #' + S.scans + '</span>';
    return true;
  }
  let loop = null, last = 0;
  function start() { if (loop) return; last = performance.now(); loop = setInterval(() => { const now = performance.now(); scan(now - last); last = now; if (!draw()) { clearInterval(loop); loop = null; } }, 50); }

  A.routes.plclab = () => {
    const info = C.plcLab.find((x) => x.id === S.ex);
    return '<header class="ph"><button class="back" data-go="track-plc">‹ PLC จาก 0</button><p class="eyebrow">PLC Lab · Simulator</p><h1>' + esc(info.title) + '</h1></header><div class="seg wrap">' + C.plcLab.map((x) => '<button class="' + (x.id === S.ex ? 'on' : '') + '" data-act="plcEx" data-id="' + x.id + '">' + esc(x.title) + '</button>').join('') + '</div>'
      + '<section class="card"><p><b>โจทย์:</b> ' + esc(info.goal) + '</p><p class="small"><b>ทำนายก่อนกด:</b> ' + esc(info.predict) + '</p><div class="ladder-wrap"><div id="ladder" class="ladder"></div></div><div id="plcState" class="row wrap"></div>'
      + '<h3>Input (กดค้าง = ON)</h3><div class="row wrap">' + EX[S.ex].inputs.map((x) => '<button class="pb" data-x="' + x[0] + '">' + x[0] + '<small>' + esc(x[1]) + '</small></button>').join('') + '</div>'
      + '<p class="small muted">สีส้ม = มีกระแสผ่าน / บิตเป็น 1 · PLC วนอ่าน Input → คำนวณ Rung จากบนลงล่าง → เขียน Output ทุก 50 ms ในตัวจำลองนี้</p><div class="row"><button class="btn sm ghost" data-act="plcReset">รีเซ็ต</button></div></section>'
      + '<section class="card"><h2>ต่อยอดด้วยซอฟต์แวร์จริง</h2><p>เขียนวงจรเดียวกันใน OpenPLC Editor หรือ CODESYS แล้วรันใน Simulation ดูขั้นตอนดาวน์โหลดในบท <button class="link" data-go="lesson-plc-08">ติดตั้งซอฟต์แวร์ PLC</button></p></section>';
  };
  A.after.plclab = () => {
    draw(); start();
    document.querySelectorAll('.pb').forEach((b) => {
      const on = (e) => { e.preventDefault(); S.X[b.dataset.x] = true; b.classList.add('on'); };
      const off = () => { S.X[b.dataset.x] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
      b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') on(e); }); b.addEventListener('keyup', off);
    });
  };
  A.acts.plcEx = (el) => { S.ex = el.dataset.id; reset(); A.rerender(); };
  A.acts.plcReset = () => { reset(); draw(); };
})();
