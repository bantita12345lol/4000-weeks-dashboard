/* Section sub-navigation + bottom-tab mapping for every route. */
(function () {
  const A = window.A; const R = A.routes; const esc = A.esc;
  const GROUPS = {
    time: [['time', 'จับเวลา'], ['cal', 'Time Blocks'], ['analytics', 'วิเคราะห์'], ['lifeweeks', '4,000 Weeks']],
    life: [['planner', 'Planner'], ['goals', 'เป้าหมาย'], ['habits', 'นิสัย'], ['workout', 'ออกกำลังกาย'], ['reflect', 'Reflection'], ['dash', 'Dashboard']],
    learn: [['today', 'วันนี้'], ['learn', 'บทเรียน'], ['aiweek', 'AI สัปดาห์นี้'], ['iemap', 'แผนที่ IE'], ['frm', 'Financial Risk'], ['claude28', 'Claude 28 วัน'], ['pbi', 'Power BI'], ['pbilab', 'Power BI ทีละขั้น'], ['review', 'ทบทวน'], ['log', 'บันทึก'], ['plclab', 'PLC Lab']],
    career: [['interview', 'สัมภาษณ์'], ['resume', 'Resume & ATS'], ['jobs', 'งานที่สมัคร'], ['portfolio', 'Portfolio'], ['kpi', 'KPI']]
  };
  A.subnav = (g, active) => '<nav class="subnav" aria-label="เมนูย่อย">' + GROUPS[g].map((x) => '<button class="' + (x[0] === active ? 'on' : '') + '" data-go="' + x[0] + '"' + (x[0] === active ? ' aria-current="page"' : '') + '>' + esc(x[1]) + '</button>').join('') + '</nav>';

  /* put the sub-nav right after the page header of existing routes */
  const wrap = (name, g, act) => {
    const fn = R[name]; if (!fn) return; act = act || name;
    R[name] = (arg) => { const h = fn(arg); const i = h.indexOf('</header>'); return i < 0 ? A.subnav(g, act) + h : h.slice(0, i + 9) + A.subnav(g, act) + h.slice(i + 9); };
  };
  ['today', 'learn', 'review', 'log', 'plclab', 'aiweek', 'iemap', 'frm', 'claude28', 'pbi', 'pbilab'].forEach((n) => wrap(n, 'learn'));
  ['interview', 'jobs', 'kpi'].forEach((n) => wrap(n, 'career')); wrap('ideas', 'career', 'portfolio');
  const workout = R.workout; if (workout) R.workout = (a) => { const h = workout(a); const i = h.indexOf('</header>'); return h.slice(0, i + 9) + A.subnav('life', 'workout') + h.slice(i + 9); };

  const map = {
    home: 'home',
    planner: 'planner', goals: 'planner', goal: 'planner', habits: 'planner', reflect: 'planner', dash: 'planner', workout: 'planner',
    time: 'time', cal: 'time', analytics: 'time', lifeweeks: 'time',
    today: 'today', tomorrow: 'today', plan: 'today', log: 'today', note: 'today', intern: 'today', review: 'today', quiz: 'today', learn: 'today', lesson: 'today', track: 'today', plclab: 'today', aiweek: 'today', iemap: 'today', frm: 'today', claude28: 'today', pbi: 'today', pbilab: 'today',
    interview: 'interview', practice: 'interview', mock: 'interview', star: 'interview', persona: 'interview', jobs: 'interview', ihistory: 'interview', kpi: 'interview', resume: 'interview', week: 'today', ideas: 'interview', portfolio: 'interview',
    more: 'more', data: 'more', prefs: 'more', help: 'more'
  };
  Object.assign(A.navOf, map);
})();
