/* IE Career Lab — core: utilities, router, layout, sheets, spaced repetition, plan engine, quiz engine, charts */
(function () {
  const C = window.IEC;
  const A = (window.A = { acts: {}, views: {}, state: {} });
  const D = () => window.Store.data;
  A.D = D;

  /* ---------- utilities ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => ymd(new Date());
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const diffDays = (a, b) => Math.round((parse(a) - parse(b)) / 86400000);
  const weekStart = (s) => { const d = parse(s); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return ymd(d); };
  const thDate = (s, opt) => { try { return parse(s).toLocaleDateString('th-TH', opt || { day: 'numeric', month: 'short', year: '2-digit' }); } catch (e) { return s; } };
  const thDay = (s) => thDate(s, { weekday: 'long', day: 'numeric', month: 'long' });
  const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const seeded = (arr, seed) => arr.map((v, i) => [hash(seed + ':' + i), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pct = (n) => (n == null || isNaN(n) ? '—' : Math.round(n * 100) + '%');
  const trunc = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  Object.assign(A, { esc, nl, uid, ymd, today, parse, addDays, diffDays, weekStart, thDate, thDay, hash, seeded, clamp, pct, trunc });

  A.lessonById = (id) => C.lessons.find((l) => l.id === id);
  A.trackById = (id) => C.tracks.find((t) => t.id === id);
  A.save = (...names) => window.Store.touch(...names);

  /* ---------- toast / sheet / confirm ---------- */
  A.toast = (msg, kind) => {
    const t = document.getElementById('toast');
    t.textContent = msg; t.className = 'toast show ' + (kind || '');
    clearTimeout(A._tt); A._tt = setTimeout(() => { t.className = 'toast'; }, 2600);
  };
  A.sheet = (html, opts) => {
    const s = document.getElementById('sheet');
    s.querySelector('.sheet-body').innerHTML = html;
    s.hidden = false; document.body.classList.add('noscroll');
    s.querySelector('.sheet-panel').scrollTop = 0;
    A._sheetClose = opts && opts.onClose;
    const f = s.querySelector('[autofocus]'); if (f && window.matchMedia('(min-width: 700px)').matches) f.focus();
  };
  A.closeSheet = () => {
    const s = document.getElementById('sheet'); s.hidden = true; document.body.classList.remove('noscroll');
    s.querySelector('.sheet-body').innerHTML = '';
    if (A._sheetClose) { const f = A._sheetClose; A._sheetClose = null; f(); }
  };
  A.ask = (msg, okLabel, danger) => new Promise((resolve) => {
    const m = document.getElementById('confirm');
    m.querySelector('.confirm-msg').innerHTML = msg;
    const ok = m.querySelector('[data-c=ok]');
    ok.textContent = okLabel || 'ยืนยัน'; ok.className = 'btn ' + (danger ? 'danger' : 'primary');
    m.hidden = false;
    const done = (v) => { m.hidden = true; ok.onclick = null; m.querySelector('[data-c=cancel]').onclick = null; resolve(v); };
    ok.onclick = () => done(true);
    m.querySelector('[data-c=cancel]').onclick = () => done(false);
  });
  A.copy = async (text) => {
    try { await navigator.clipboard.writeText(text); A.toast('คัดลอกแล้ว'); return true; }
    catch (e) {
      A.sheet('<h2>คัดลอกข้อความ</h2><p class="muted">เบราว์เซอร์ไม่อนุญาตให้คัดลอกอัตโนมัติ กดค้างที่ข้อความแล้วเลือกคัดลอก</p><textarea id="copybox" class="mono" rows="12" readonly>' + esc(text) + '</textarea><div class="row end"><button class="btn" data-act="closeSheet">ปิด</button></div>');
      const b = document.getElementById('copybox'); if (b) { b.focus(); b.select(); }
      return false;
    }
  };
  A.download = (name, text, type) => {
    try {
      const blob = new Blob([text], { type: type || 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
      return true;
    } catch (e) { return false; }
  };

  /* ---------- router ---------- */
  A.routes = {};
  A.go = (name) => { if (location.hash.slice(1) === name) A.render(); else location.hash = name; };
  A.render = () => {
    const raw = location.hash.slice(1) || 'home';
    let name = raw, arg = null;
    const m = raw.match(/^([a-z]+)-(.+)$/);
    if (m && A.routes[m[1]] && !A.routes[raw]) { name = m[1]; arg = m[2]; }
    const fn = A.routes[name] || A.routes.home || A.routes.today;
    const view = document.getElementById('view');
    try { view.innerHTML = fn(arg); }
    catch (e) { console.error(e); view.innerHTML = '<div class="card"><h2>หน้านี้แสดงผลไม่ได้</h2><p class="muted">' + esc(e.message) + '</p><button class="btn" data-go="today">กลับหน้าวันนี้</button></div>'; }
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === (A.navOf[name] || name)));
    if (A.after[name]) A.after[name](arg);
    const sn = view.querySelector('.subnav'); const on = sn && sn.querySelector('.on'); if (on) sn.scrollLeft = Math.max(0, on.offsetLeft - sn.offsetLeft - (sn.clientWidth - on.offsetWidth) / 2);
    if (!A._keepScroll) window.scrollTo(0, 0);
    A._keepScroll = false;
  };
  A.rerender = () => { A._keepScroll = true; A.render(); };
  A.after = {};
  A.navOf = { today: 'today', tomorrow: 'today', plan: 'today', log: 'log', note: 'log', intern: 'log', review: 'review', quiz: 'review', learn: 'learn', lesson: 'learn', track: 'learn', plclab: 'learn', interview: 'interview', practice: 'interview', mock: 'interview', star: 'interview', persona: 'interview', jobs: 'interview', ihistory: 'interview' };

  document.addEventListener('click', (ev) => {
    const g = ev.target.closest('[data-go]');
    if (g) { ev.preventDefault(); A.go(g.dataset.go); return; }
    const a = ev.target.closest('[data-act]');
    if (a && A.acts[a.dataset.act]) { ev.preventDefault(); A.acts[a.dataset.act](a, ev); }
  });
  A.acts.closeSheet = () => A.closeSheet();

  /* ---------- spaced repetition ---------- */
  const GAPS = [1, 2, 4, 7, 16]; // review at day 1, 3, 7, 14, 30 after learning
  A.RATINGS = ['จำไม่ได้เลย', 'จำได้เล็กน้อย', 'จำได้แต่ยังอธิบายไม่คล่อง', 'เข้าใจและอธิบายได้', 'เข้าใจและนำไปประยุกต์ใช้ได้'];
  A.srsNew = (date) => ({ stage: 0, due: addDays(date || today(), 1), last: null, lastRating: null, lapses: 0, gap: 1, hist: [] });
  A.srsRate = (s, rating, date) => {
    date = date || today();
    let gap;
    if (rating <= 1) { s.stage = 0; s.lapses = (s.lapses || 0) + 1; gap = 1; }
    else if (rating === 2) { s.stage = Math.max(0, s.stage - 1); gap = 1; }
    else if (rating === 3) { gap = Math.max(1, Math.round((s.gap || 1) * 0.7)); if (s.stage === 0) gap = 1; }
    else {
      s.stage += 1;
      gap = s.stage < GAPS.length ? GAPS[s.stage] : Math.round((s.gap || 16) * (rating === 5 ? 2.5 : 2));
      if (rating === 5 && s.stage < GAPS.length) gap = Math.round(gap * 1.3);
    }
    s.gap = gap; s.due = addDays(date, gap); s.last = date; s.lastRating = rating;
    s.hist = (s.hist || []).concat([{ d: date, r: rating }]).slice(-30);
    return s;
  };
  A.srsPull = (s) => { const t = addDays(today(), 1); if (s && s.due > t) { s.due = t; } };

  A.srItems = () => {
    const out = [];
    D().notes.forEach((n) => { if (!n.deleted && n.srs) out.push({ type: 'note', id: n.id, title: n.title, cat: n.category, srs: n.srs, ref: n }); });
    Object.keys(D().lessons).forEach((id) => {
      const p = D().lessons[id]; const l = A.lessonById(id);
      if (l && p.status === 'learned' && p.srs) out.push({ type: 'lesson', id, title: l.title, cat: l.cat, srs: p.srs, ref: l });
    });
    return out;
  };
  A.accuracy = (filter, sinceDays) => {
    const since = sinceDays ? addDays(today(), -sinceDays) : '0000';
    const at = D().attempts.filter((x) => x.date >= since && (!filter || filter(x)));
    if (!at.length) return null;
    return at.reduce((s, x) => s + (x.score || 0), 0) / at.length;
  };
  A.itemAcc = (it) => A.accuracy((x) => x.src === it.type && x.ref === it.id);
  A.isWeak = (it) => { const r = it.srs.lastRating; const acc = A.itemAcc(it); return (r != null && r <= 2) || (it.srs.lapses || 0) >= 2 || (acc != null && acc < 0.5); };
  A.isStrong = (it) => it.srs.stage >= 4 && (it.srs.lastRating || 0) >= 4 && !A.isWeak(it);

  /* ---------- question sources ---------- */
  A.questionsFor = (src, ref) => {
    if (src === 'lesson') { const l = A.lessonById(ref); return l ? l.q.map((q, i) => Object.assign({ src, ref, qi: i, topic: l.title, cat: l.cat }, q)) : []; }
    const n = D().notes.find((x) => x.id === ref); if (!n) return [];
    const qs = [];
    const keysFromVocab = (n.vocabEn || '').split(/[,\n]/).map((s) => s.trim()).filter((s) => s.length > 1).slice(0, 4).map((w) => [w, w.toLowerCase()]);
    qs.push({ src, ref, qi: 0, t: 'short', lv: 2, topic: n.title, cat: n.category, q: 'อธิบาย "' + n.title + '" ด้วยภาษาของคุณเอง', model: n.ownWords || n.learned || '(ยังไม่ได้บันทึกคำอธิบาย)', keys: keysFromVocab });
    if (n.application) qs.push({ src, ref, qi: 1, t: 'short', lv: 4, topic: n.title, cat: n.category, q: 'จะนำ "' + n.title + '" ไปใช้กับงานจริงอย่างไร', model: n.application, keys: [] });
    if (n.formula) qs.push({ src, ref, qi: 2, t: 'short', lv: 3, topic: n.title, cat: n.category, q: 'เขียนสูตรหรือวิธีคำนวณของ "' + n.title + '" และบอกความหมายของตัวแปร', model: n.formula, keys: [] });
    if (n.unclear || n.questions) qs.push({ src, ref, qi: 3, t: 'short', lv: 5, topic: n.title, cat: n.category, q: 'คำถามที่เคยค้างไว้: ' + (n.questions || n.unclear) + ' — ตอนนี้ตอบได้หรือยัง', model: 'ไม่มีเฉลยอัตโนมัติ ตรวจกับพี่เลี้ยง ตำรา หรือ AI แล้วอัปเดตบันทึกนี้', keys: [] });
    const others = D().notes.filter((x) => !x.deleted && x.id !== n.id && x.learned).slice(-30);
    if (n.learned && others.length >= 3) {
      const pick = seeded(others, n.id).slice(0, 3);
      const opts = seeded([n].concat(pick), n.id + 'o');
      qs.push({ src, ref, qi: 4, t: 'mcq', lv: 1, topic: n.title, cat: n.category, q: 'ข้อใดคือสิ่งที่คุณบันทึกไว้เกี่ยวกับ "' + n.title + '"', o: opts.map((x) => trunc(x.learned, 110)), a: opts.indexOf(n),
        why: 'นี่คือสิ่งที่คุณบันทึกไว้ในหัวข้อนี้', wrong: opts.map((x) => (x === n ? '' : 'ข้อความนี้มาจากบันทึก "' + x.title + '"')) });
    }
    return qs;
  };

  /* ---------- plan engine (15-minute van plan) ---------- */
  A.kpiCurrent = () => {
    const recs = D().kpi.filter((r) => r.type === 'current').sort((a, b) => (a.date < b.date ? 1 : -1));
    const base = D().kpi.filter((r) => r.type === 'baseline').sort((a, b) => (a.date < b.date ? 1 : -1));
    return (recs[0] || base[0] || { scores: {} }).scores;
  };
  const FOCUS = {
    production: { ie: 20, hvac: 10, plc: 8, tools: 8, auto: 4 },
    process: { ie: 16, auto: 12, plc: 8, hvac: 8, tools: 6 },
    newmodel: { auto: 20, hvac: 12, ie: 10, tools: 8, plc: 4 },
    compressor: { hvac: 20, ie: 14, plc: 10, auto: 6, tools: 6 },
    quality: { auto: 18, ie: 14, tools: 8, hvac: 6, plc: 4 },
    automation: { plc: 20, ie: 12, tools: 8, hvac: 6, auto: 4 }
  };
  A.FOCUS_LABEL = { production: 'Production Engineer', process: 'Process Engineer', newmodel: 'New Model / APQP Engineer', compressor: 'Compressor / HVAC Engineer', quality: 'Quality Engineer', automation: 'Automation / PLC' };
  A.pickLesson = (D0) => {
    const d = D(); const focus = FOCUS[d.meta.focus || 'production'];
    const recentCats = {}; const unclearCats = {};
    d.notes.forEach((n) => { if (n.deleted) return; if (diffDays(D0, n.date) <= 3) recentCats[n.category] = 1; if (n.status === 'unclear') unclearCats[n.category] = 1; });
    const kc = A.kpiCurrent();
    const N = C.lessons.length;
    let best = null;
    C.lessons.forEach((l, i) => {
      const p = d.lessons[l.id];
      if (p && p.status === 'learned') return;
      let s = (N - i) / N * 10 + (focus[l.track] || 0);
      if (d.meta.nextLesson === l.id) s += 100;
      if (recentCats[l.cat]) s += 30;
      if (unclearCats[l.cat]) s += 25;
      if (kc[l.kpi]) s += (5 - kc[l.kpi]) * 6;
      if (p && p.status === 'started') s += 12;
      if (!best || s > best.s) best = { s, l };
    });
    if (best) return best.l;
    const weak = A.srItems().filter((it) => it.type === 'lesson').sort((a, b) => (A.itemAcc(a) || 1) - (A.itemAcc(b) || 1));
    return weak.length ? weak[0].ref : C.lessons[0];
  };
  A.genPlan = (D0) => {
    const items = A.srItems();
    const key = (it) => it.type + ':' + it.id;
    const due = items.filter((it) => it.srs.due <= D0).sort((a, b) => (a.srs.due < b.srs.due ? -1 : a.srs.due > b.srs.due ? 1 : (A.isWeak(b) ? 1 : 0) - (A.isWeak(a) ? 1 : 0)));
    const chosen = due.slice(0, 3);
    const have = new Set(chosen.map(key));
    if (chosen.length < 3) items.filter((it) => A.isWeak(it) && !have.has(key(it))).forEach((it) => { if (chosen.length < 3) { chosen.push(it); have.add(key(it)); } });
    if (chosen.length < 3) items.slice().sort((a, b) => (a.srs.due < b.srs.due ? -1 : 1)).forEach((it) => { if (chosen.length < 3 && !have.has(key(it))) { chosen.push(it); have.add(key(it)); } });
    const lesson = A.pickLesson(D0);
    const recall = [];
    lesson.q.map((q, i) => ({ q, i })).sort((a, b) => a.q.lv - b.q.lv).slice(0, 2).forEach((x) => recall.push({ src: 'lesson', ref: lesson.id, qi: x.i }));
    chosen.forEach((it) => {
      const qs = A.questionsFor(it.type, it.id); if (!qs.length) return;
      const q = qs[hash(D0 + it.id) % qs.length]; recall.push({ src: it.type, ref: it.id, qi: q.qi });
    });
    if (recall.length < 3) lesson.q.forEach((q, i) => { if (recall.length < 3 && !recall.some((r) => r.src === 'lesson' && r.ref === lesson.id && r.qi === i)) recall.push({ src: 'lesson', ref: lesson.id, qi: i }); });
    return { date: D0, review: chosen.map((it) => ({ type: it.type, id: it.id })), lesson: lesson.id, recall: recall.slice(0, 5), apply: lesson.apply, done: {}, applyText: '', created: new Date().toISOString() };
  };
  A.planFor = (D0, persist) => {
    const d = D();
    if (d.plans[D0]) return d.plans[D0];
    const p = A.genPlan(D0);
    if (persist) { d.plans[D0] = p; A.save('plans'); }
    return p;
  };
  A.dailyExtras = (plan) => {
    const l = A.lessonById(plan.lesson);
    const en = (l.en || []).slice(0, 5);
    plan.review.forEach((r) => { if (en.length < 5 && r.type === 'lesson') { const rl = A.lessonById(r.id); if (rl && rl.en && rl.en[0]) en.push(rl.en[0]); } });
    const jp = (l.jp || []).slice(0, 2);
    const g = C.jpVocab[hash(plan.date) % C.jpVocab.length];
    if (!jp.some((x) => x[0] === g[0])) jp.push(g);
    const analysis = l.q.filter((q) => q.t === 'short').sort((a, b) => b.lv - a.lv)[0];
    return { lesson: l, en, jp: jp.slice(0, 3), formula: l.formula, analysis: analysis ? analysis.q : null, observe: (l.observe || []).slice(0, 3) };
  };

  /* ---------- short-answer checker (offline keyword rubric) ---------- */
  A.checkShort = (q, ans) => {
    const text = String(ans || '').toLowerCase();
    const keys = q.keys || [];
    if (!keys.length) return { verdict: null, hit: [], miss: [], ratio: null };
    const hit = [], miss = [];
    keys.forEach((k) => { const words = k.slice(1).length ? k.slice(1) : [k[0]]; if (words.some((w) => text.includes(String(w).toLowerCase()))) hit.push(k[0]); else miss.push(k[0]); });
    const ratio = hit.length / keys.length;
    const verdict = ratio >= 0.75 ? 'ok' : ratio >= 0.4 ? 'part' : 'miss';
    return { verdict, hit, miss, ratio };
  };
  A.VERDICT = { ok: ['เข้าใจถูกต้อง', 'good'], part: ['เข้าใจบางส่วน', 'warn'], miss: ['ยังขาดประเด็นสำคัญ หรืออาจเข้าใจคลาดเคลื่อน', 'bad'] };
  A.LEVELS = ['', 'Basic Knowledge', 'Understanding', 'Calculation', 'Application', 'Analysis', 'Engineering Judgment'];

  A.recordAttempt = (q, score, ans, extra) => {
    const rec = Object.assign({ id: uid(), date: today(), ts: new Date().toISOString(), src: q.src, ref: q.ref, qi: q.qi, t: q.t, lv: q.lv, cat: q.cat, score, ans: ans == null ? null : String(ans).slice(0, 2000) }, extra || {});
    D().attempts.push(rec);
    if (score < 1) {
      if (q.src === 'lesson' && D().lessons[q.ref] && D().lessons[q.ref].srs) A.srsPull(D().lessons[q.ref].srs);
      if (q.src === 'note') { const n = D().notes.find((x) => x.id === q.ref); if (n && n.srs) A.srsPull(n.srs); }
    }
    const saves = ['attempts', 'lessons', 'notes'];
    A.save(...saves);
    return rec;
  };

  /* Render a question block. key = unique DOM key. */
  const TH = ['ก', 'ข', 'ค', 'ง'];
  A.qHTML = (q, key) => {
    const head = '<div class="q-meta"><span class="chip">' + esc(A.LEVELS[q.lv] || '') + '</span><span class="muted small">' + esc(trunc(q.topic, 48)) + '</span></div><p class="q-text">' + nl(q.q) + '</p>';
    if (q.t === 'mcq') {
      return '<div class="qbox" id="q-' + key + '">' + head + '<div class="opts">' + q.o.map((o, i) => '<button class="opt" data-act="mcq" data-key="' + key + '" data-i="' + i + '"><b>' + TH[i] + '.</b> <span>' + esc(o) + '</span></button>').join('') + '</div><div class="q-res"></div></div>';
    }
    return '<div class="qbox" id="q-' + key + '">' + head + '<label class="sr" for="ans-' + key + '">คำตอบของคุณ</label><textarea id="ans-' + key + '" rows="4" placeholder="พิมพ์คำตอบด้วยภาษาของคุณเองก่อน แล้วค่อยกดตรวจ"></textarea><div class="row"><button class="btn primary" data-act="short" data-key="' + key + '">ตรวจคำตอบ</button></div><div class="q-res"></div></div>';
  };
  A.qReg = {};
  A.acts.mcq = (el) => {
    const key = el.dataset.key; const q = A.qReg[key]; if (!q) return;
    const box = document.getElementById('q-' + key); if (box.dataset.done) return;
    box.dataset.done = '1';
    const i = Number(el.dataset.i); const ok = i === q.a;
    box.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); if (j === i && !ok) b.classList.add('wrong'); });
    let h = '<div class="verdict ' + (ok ? 'good' : 'bad') + '">' + (ok ? 'ถูกต้อง' : 'ยังไม่ถูก') + ' · คำตอบที่ถูกคือ ' + TH[q.a] + '</div>';
    h += '<p><b>เหตุผล:</b> ' + nl(q.why) + '</p>';
    const w = (q.wrong || []).map((r, j) => (j !== q.a && r ? '<li><b>' + TH[j] + '.</b> ' + esc(r) + '</li>' : '')).join('');
    if (w) h += '<p class="small"><b>ทำไมตัวเลือกอื่นไม่ถูก</b></p><ul class="small">' + w + '</ul>';
    h += '<p class="small muted">หลักการที่เกี่ยวข้อง: ' + esc(q.cat || '') + ' · ' + esc(q.topic || '') + '</p>';
    box.querySelector('.q-res').innerHTML = h;
    A.recordAttempt(q, ok ? 1 : 0, i);
    if (A.onAnswer) A.onAnswer(key, ok ? 1 : 0);
  };
  A.acts.short = (el) => {
    const key = el.dataset.key; const q = A.qReg[key]; if (!q) return;
    const box = document.getElementById('q-' + key);
    const ans = box.querySelector('textarea').value.trim();
    if (!ans) { A.toast('พิมพ์คำตอบก่อน แล้วค่อยกดตรวจ', 'warn'); return; }
    const r = A.checkShort(q, ans);
    el.disabled = true; box.querySelector('textarea').readOnly = true;
    let h = '';
    if (r.verdict) {
      const v = A.VERDICT[r.verdict];
      h += '<div class="verdict ' + v[1] + '">' + v[0] + ' <span class="small">(ตรวจด้วยคำสำคัญในเครื่อง ไม่ใช่ AI)</span></div>';
      if (r.hit.length) h += '<p class="small"><b>ประเด็นที่คุณพูดถึงแล้ว:</b> ' + r.hit.map(esc).join(', ') + '</p>';
      if (r.miss.length) h += '<p class="small"><b>ประเด็นที่อาจขาด:</b> ' + r.miss.map(esc).join(', ') + '</p>';
    } else {
      h += '<div class="verdict neutral">เทียบกับคำตอบตัวอย่างแล้วประเมินตัวเอง</div>';
    }
    h += '<div class="model"><b>คำตอบตัวอย่าง</b><p>' + nl(q.model) + '</p><p class="small muted">ไม่จำเป็นต้องตอบเหมือนทุกคำ ถ้าความหมายและประเด็นครบถือว่าใช้ได้</p></div>';
    h += '<p class="small"><b>ประเมินตัวเองหลังเทียบคำตอบ</b></p><div class="row wrap"><button class="btn sm good" data-act="selfGrade" data-key="' + key + '" data-s="1">ถูกต้อง</button><button class="btn sm warn" data-act="selfGrade" data-key="' + key + '" data-s="0.5">บางส่วน</button><button class="btn sm bad" data-act="selfGrade" data-key="' + key + '" data-s="0">ยังไม่ถูก</button><button class="btn sm ghost" data-act="aiPrompt" data-key="' + key + '">คัดลอกให้ AI ตรวจ</button></div>';
    box.querySelector('.q-res').innerHTML = h;
    A.qReg[key]._ans = ans; A.qReg[key]._auto = r.verdict ? { ok: 1, part: 0.5, miss: 0 }[r.verdict] : null;
  };
  A.acts.selfGrade = (el) => {
    const key = el.dataset.key; const q = A.qReg[key]; if (!q || q._graded) return;
    q._graded = true; const s = Number(el.dataset.s);
    el.parentElement.querySelectorAll('button[data-act=selfGrade]').forEach((b) => { b.disabled = true; if (b === el) b.classList.add('picked'); });
    A.recordAttempt(q, s, q._ans, { auto: q._auto });
    A.toast('บันทึกผลแล้ว');
    if (A.onAnswer) A.onAnswer(key, s);
  };
  A.acts.aiPrompt = (el) => {
    const q = A.qReg[el.dataset.key]; if (!q) return;
    A.copy('คุณคืออาจารย์ Industrial Engineering ช่วยตรวจคำตอบของนักศึกษาฝึกงาน\nหัวข้อ: ' + q.topic + '\nคำถาม: ' + q.q + '\nคำตอบของนักศึกษา: ' + (q._ans || '') + '\nคำตอบตัวอย่าง: ' + q.model + '\n\nให้ประเมินว่า เข้าใจถูกต้อง / เข้าใจบางส่วน / ยังเข้าใจผิด ระบุประเด็นที่ขาด อธิบายเหตุผลอย่างละเอียด ไม่บังคับให้ใช้คำเหมือนเฉลย และอย่าแต่งข้อมูลโรงงานเพิ่ม');
  };

  /* ---------- charts (SVG, theme tokens) ---------- */
  A.lineChart = (series, opt) => {
    opt = opt || {};
    const W = 340, H = opt.h || 170, L = 30, R = 10, T = 12, B = 28;
    const xs = opt.labels || [];
    const n = Math.max(xs.length, 1);
    const ymin = opt.ymin != null ? opt.ymin : 0, ymax = opt.ymax != null ? opt.ymax : 10;
    const X = (i) => L + (n === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (n - 1));
    const Y = (v) => T + (1 - (v - ymin) / (ymax - ymin)) * (H - T - B);
    let g = '';
    const ticks = opt.ticks || [ymin, (ymin + ymax) / 2, ymax];
    ticks.forEach((t) => { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" class="grid"/><text x="' + (L - 6) + '" y="' + (Y(t) + 4) + '" class="axis" text-anchor="end">' + t + '</text>'; });
    (opt.refs || []).forEach((r) => { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(r.v) + '" y2="' + Y(r.v) + '" class="ref ' + (r.cls || '') + '"/><text x="' + (W - R) + '" y="' + (Y(r.v) - 3) + '" class="axis" text-anchor="end">' + esc(r.label || String(r.v)) + '</text>'; });
    const every = Math.ceil(n / 6);
    xs.forEach((lb, i) => { if (i % every === 0 || i === n - 1) g += '<text x="' + X(i) + '" y="' + (H - 8) + '" class="axis" text-anchor="middle">' + esc(lb) + '</text>'; });
    series.forEach((s, si) => {
      const pts = s.values.map((v, i) => (v == null ? null : [X(i), Y(v)])).filter(Boolean);
      if (!pts.length) return;
      g += '<polyline points="' + pts.map((p) => p.join(',')).join(' ') + '" class="ln s' + si + '" fill="none"/>';
      pts.forEach((p, i) => { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === pts.length - 1 ? 4 : 2.5) + '" class="pt s' + si + '"/>'; });
    });
    const legend = series.map((s, si) => '<span class="lg"><i class="sw s' + si + '"></i>' + esc(s.name) + '</span>').join('');
    return '<figure class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.title || 'กราฟ') + '">' + g + '</svg>' + (series.length > 1 || opt.legend ? '<figcaption>' + legend + ((opt.refs || []).length ? '<span class="lg"><i class="sw ref"></i>เส้นประ = เป้า</span>' : '') + '</figcaption>' : '') + '</figure>';
  };
  A.radar = (axes, sets, max) => {
    max = max || 5; const S = 300, c = S / 2, r = 100, n = axes.length;
    const P = (i, v) => { const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [c + Math.cos(ang) * r * (v / max), c + Math.sin(ang) * r * (v / max)]; };
    let g = '';
    for (let lv = 1; lv <= max; lv++) g += '<polygon class="grid" fill="none" points="' + axes.map((_, i) => P(i, lv).join(',')).join(' ') + '"/>';
    axes.forEach((a, i) => { const e = P(i, max); const t = P(i, max + 0.9); g += '<line class="grid" x1="' + c + '" y1="' + c + '" x2="' + e[0] + '" y2="' + e[1] + '"/><text class="axis" font-size="9" x="' + t[0] + '" y="' + (t[1] + 3) + '" text-anchor="middle">' + esc(a) + '</text>'; });
    sets.forEach((s, si) => {
      if (!s.values.some((v) => v)) return;
      g += '<polygon class="area s' + s.cls + '" points="' + s.values.map((v, i) => P(i, v || 0).join(',')).join(' ') + '"/>';
      s.values.forEach((v, i) => { if (v) { const p = P(i, v); g += '<circle class="pt s' + s.cls + '" r="3" cx="' + p[0] + '" cy="' + p[1] + '"><title>' + esc(axes[i] + ': ' + v + '/5 (' + s.name + ')') + '</title></circle>'; } });
    });
    return '<figure class="chart radar"><svg viewBox="-30 -10 ' + (S + 60) + ' ' + (S + 20) + '" role="img" aria-label="Skill radar">' + g + '</svg><figcaption>' + sets.map((s) => '<span class="lg"><i class="sw s' + s.cls + '"></i>' + esc(s.name) + '</span>').join('') + '</figcaption></figure>';
  };
  A.bar = (v, max, cls) => '<div class="bar ' + (cls || '') + '"><i style="width:' + clamp((v / (max || 1)) * 100, 0, 100) + '%"></i></div>';

  /* streak of days with any learning or interview activity */
  A.activeDays = () => {
    const s = new Set();
    const d = D();
    d.notes.forEach((n) => !n.deleted && s.add(n.date));
    d.attempts.forEach((a) => s.add(a.date));
    d.reviews.forEach((r) => s.add(r.date));
    d.interviews.forEach((r) => s.add(r.date));
    d.intern.forEach((r) => !r.deleted && s.add(r.date));
    return s;
  };
  A.streak = (set) => {
    let n = 0; let day = today();
    if (!set.has(day)) day = addDays(day, -1);
    while (set.has(day)) { n++; day = addDays(day, -1); }
    return n;
  };
})();
