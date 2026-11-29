/* Resume & ATS Center: builder (no seeded personal data), XYZ bullet builder & checker, JD keyword analysis
   (analytical estimate, not a real ATS), plain-text 1-page export, versions, final evaluation, 12 career prompts. */
(function () {
  const A = window.A; const D = A.D; const R = A.routes;
  const { esc, nl, uid, today, trunc } = A;
  const RS = () => { const r = D().resume; ['education', 'experience', 'projects', 'skills', 'certs', 'languages', 'versions'].forEach((k) => { if (!Array.isArray(r[k])) r[k] = []; }); r.profile = r.profile || {}; return r; };
  const LEVELS = ['Proficient', 'Intermediate', 'Basic', 'Currently Learning'];
  const LEVEL_TH = { Proficient: 'ใช้ทำงานได้คล่อง มีผลงานยืนยัน', Intermediate: 'ใช้ได้เอง อาจต้องเปิดดูบ้าง', Basic: 'รู้พื้นฐาน เคยลองใช้', 'Currently Learning': 'กำลังเรียน ยังไม่เคยใช้ในงานจริง' };
  const SKCAT = ['Technical', 'Tools & Software', 'Languages', 'Professional'];
  const SEC = {
    education: { t: 'Education', f: [['degree', 'วุฒิ เช่น B.Eng.'], ['major', 'สาขา เช่น Industrial Engineering'], ['school', 'สถาบัน'], ['start', 'เริ่ม (MM/YYYY)'], ['end', 'จบ / คาดว่าจบ (MM/YYYY)'], ['gpa', 'GPA (เว้นว่างถ้าไม่ต้องการแสดง)'], ['note', 'รางวัล / กิจกรรม / วิชาที่เกี่ยวข้อง (หนึ่งบรรทัดต่อข้อ)', 3]], head: (x) => [x.degree, x.major].filter(Boolean).join(', ') || x.school, sub: (x) => [x.school, dr(x)].filter(Boolean).join(' · ') },
    experience: { t: 'Experience', f: [['role', 'ตำแหน่ง เช่น Production Engineering Intern'], ['company', 'บริษัท / องค์กร'], ['loc', 'จังหวัด / ประเทศ'], ['start', 'เริ่ม (MM/YYYY)'], ['end', 'สิ้นสุด (MM/YYYY หรือ Present)'], ['bullets', 'สิ่งที่ทำจริง (หนึ่งบรรทัดต่อหนึ่ง Bullet) ใช้หน้า "Bullet XYZ" ช่วยเขียนได้', 6]], head: (x) => x.role, sub: (x) => [x.company, x.loc, dr(x)].filter(Boolean).join(' · ') },
    projects: { t: 'Projects / Portfolio', f: [['name', 'ชื่อโปรเจกต์'], ['kind', 'ประเภท เช่น Personal Project, Internship Project, Senior Project'], ['period', 'ช่วงเวลา (MM/YYYY – MM/YYYY)'], ['bullets', 'สิ่งที่ทำและผลลัพธ์ (หนึ่งบรรทัดต่อ Bullet) ถ้าใช้ข้อมูลจำลองให้เขียนว่า simulated data', 5], ['tools', 'เครื่องมือ เช่น Excel, Python, AutoCAD'], ['link', 'ลิงก์ GitHub / Portfolio']], head: (x) => x.name, sub: (x) => [x.kind, x.period, x.tools].filter(Boolean).join(' · ') },
    certs: { t: 'Certifications & Training', f: [['name', 'ชื่อใบรับรอง / การอบรม'], ['org', 'ผู้ออก'], ['date', 'เดือน/ปี (MM/YYYY)']], head: (x) => x.name, sub: (x) => [x.org, x.date].filter(Boolean).join(' · ') },
    languages: { t: 'Languages', f: [['name', 'ภาษา'], ['level', 'ระดับ / คะแนนจริง เช่น TOEIC 650 (05/2026) หรือ JLPT N4 กำลังเตรียมสอบ']], head: (x) => x.name, sub: (x) => x.level }
  };
  const dr = (x) => [x.start, x.end].filter(Boolean).join(' – ');
  const lines = (s) => String(s || '').split('\n').map((l) => l.replace(/^[-•*\s]+/, '').trim()).filter(Boolean);

  /* ---------- keyword dictionary (IE / production / process / new model / compressor) ---------- */
  const KW = [
    ['Lean Manufacturing', 'lean'], ['Kaizen', 'kaizen', 'ไคเซ็น'], ['5S', '5s', '5ส'], ['PDCA', 'pdca'], ['DMAIC', 'dmaic'], ['Six Sigma', 'six sigma', '6 sigma'],
    ['Overall Equipment Effectiveness (OEE)', 'oee', 'overall equipment effectiveness'], ['Total Productive Maintenance (TPM)', 'tpm', 'total productive maintenance'],
    ['Line Balancing', 'line balanc', 'yamazumi'], ['Cycle Time', 'cycle time'], ['Takt Time', 'takt'], ['Time Study', 'time study', 'work study', 'motion study'], ['Standard Work', 'standard work', 'work instruction', ' sop', 'standard operating'],
    ['Capacity Planning', 'capacity'], ['Bottleneck Analysis', 'bottleneck'], ['Productivity Improvement', 'productivity'], ['Cost Reduction', 'cost reduction', 'cost saving', 'ลดต้นทุน'], ['Root Cause Analysis', 'root cause', 'why-why', '5 why', 'fishbone', 'rca'],
    ['QC 7 Tools', 'qc tool', 'qc 7', 'pareto'], ['8D Problem Solving', '8d'], ['Statistical Process Control (SPC)', 'spc', 'statistical process control', 'cpk'], ['Measurement System Analysis (MSA)', 'msa', 'gage r&r', 'measurement system'],
    ['PFMEA', 'pfmea', 'process fmea'], ['FMEA', ' fmea', '(fmea', '/fmea', ',fmea'], ['DFMEA', 'dfmea'], ['Control Plan', 'control plan'], ['APQP', 'apqp'], ['PPAP', 'ppap'], ['IATF 16949', 'iatf', '16949'], ['ISO 9001', 'iso 9001', 'iso9001'], ['ISO 14001', '14001'],
    ['Poka-yoke', 'poka', 'mistake proof', 'error proof'], ['Jig & Fixture Design', 'jig', 'fixture'], ['New Model Introduction', 'new model', 'npi', 'new product introduction'], ['Trial Production', 'trial', 'pilot run'], ['Mass Production', 'mass production'],
    ['Engineering Change (ECN/ECR)', 'ecn', 'ecr', 'engineering change'], ['Bill of Materials (BOM)', 'bom', 'bill of material'], ['Process Improvement', 'process improvement', 'continuous improvement'], ['Process Flow', 'process flow', 'flow chart', 'flowchart'], ['Layout Improvement', 'layout'],
    ['Programmable Logic Controller (PLC)', 'plc', 'ladder'], ['Automation', 'automation', 'robot'], ['AutoCAD', 'autocad'], ['SolidWorks', 'solidworks'], ['Microsoft Excel', 'excel'], ['Power BI', 'power bi'], ['Python', 'python'], ['SQL', 'sql'], ['Minitab', 'minitab'], ['SAP', ' sap'],
    ['Data Analysis', 'data analy', 'analyz', 'analys'], ['Dashboard', 'dashboard'], ['Compressor', 'compressor'], ['HVAC / Air Conditioning', 'hvac', 'air condition', 'refrigerat'], ['Automotive', 'automotive'],
    ['Safety / KYT', 'safety', 'kyt'], ['Energy Saving', 'energy'], ['Project Management', 'project manag'], ['Cross-functional Coordination', 'cross-functional', 'cross functional', 'coordinat'], ['Communication', 'communicat'], ['Teamwork', 'teamwork', 'team work'], ['Problem Solving', 'problem solving', 'problem-solving'],
    ['English', 'english', 'toeic'], ['Japanese', 'japanese', 'jlpt']
  ];
  const has = (txt, k) => k.slice(1).some((a) => txt.includes(a));
  const VERBS = ['achieved', 'analyzed', 'applied', 'automated', 'built', 'calculated', 'collected', 'conducted', 'coordinated', 'created', 'cut', 'decreased', 'designed', 'developed', 'documented', 'drafted', 'eliminated', 'established', 'evaluated', 'identified', 'implemented', 'improved', 'increased', 'initiated', 'introduced', 'investigated', 'launched', 'led', 'managed', 'measured', 'modeled', 'monitored', 'optimized', 'organized', 'prepared', 'presented', 'programmed', 'proposed', 'redesigned', 'reduced', 'resolved', 'standardized', 'streamlined', 'tracked', 'trained', 'validated', 'visualized'];
  const WEAK = [['responsible for', 'ขึ้นต้นด้วยกริยาที่บอกสิ่งที่ทำ เช่น Managed / Conducted'], ['helped', 'ระบุส่วนที่คุณทำเอง เช่น Collected / Analyzed'], ['assisted', 'ระบุงานส่วนที่คุณรับผิดชอบเอง'], ['worked on', 'บอกผลงาน เช่น Developed / Improved'], ['supported', 'บอกสิ่งที่ส่งมอบ เช่น Prepared / Tracked'], ['duties', 'เขียนเป็นผลงาน ไม่ใช่รายการหน้าที่'], ['various', 'ระบุให้เจาะจง'], ['etc', 'ระบุให้ครบหรือตัดออก'], ['participated in', 'บอกบทบาทของคุณ เช่น Coordinated / Presented']];
  const checkBullet = (b) => {
    const t = b.trim(); const lw = t.toLowerCase(); const words = t.split(/\s+/).filter(Boolean).length; const out = [];
    const first = lw.split(/\s+/)[0] || '';
    const verb = VERBS.some((v) => first.startsWith(v.slice(0, Math.max(4, v.length - 2))));
    out.push([verb, verb ? 'ขึ้นต้นด้วย Action Verb' : 'ควรขึ้นต้นด้วย Action Verb (เช่น Analyzed, Reduced, Standardized)']);
    const num = /\d/.test(t); out.push([num, num ? 'มีตัวเลข/ผลที่วัดได้ (ตรวจว่าเป็นตัวเลขจริงที่พิสูจน์ได้)' : 'ยังไม่มีตัวเลข ถ้ามีผลที่วัดได้จริงให้ใส่ ถ้าไม่มีอย่าแต่ง ให้บอกขอบเขตงานแทน เช่น จำนวนสถานี/ชิ้นงาน']);
    const how = /\b(by|using|through|via|with)\b/i.test(t); out.push([how, how ? 'บอกวิธีการ (Z)' : 'ยังไม่บอกวิธีทำ ลองเติม "by ..." หรือ "using ..."']);
    out.push([words >= 8 && words <= 32, words < 8 ? 'สั้นเกินไป (' + words + ' คำ)' : words > 32 ? 'ยาวเกินไป (' + words + ' คำ) ควรไม่เกิน 2 บรรทัด' : 'ความยาวเหมาะสม (' + words + ' คำ)']);
    WEAK.forEach((w) => { if (lw.includes(w[0])) out.push([false, 'คำอ่อน "' + w[0] + '": ' + w[1]]); });
    if (/\b(i|my|me)\b/i.test(t)) out.push([false, 'ตัดสรรพนาม I / my ออก']);
    if (/[ก-๙]/.test(t)) out.push([false, 'มีภาษาไทยปน ถ้าเป็น Resume ภาษาอังกฤษควรเขียนเป็นอังกฤษทั้งหมด']);
    return out;
  };

  /* ---------- plain-text resume ---------- */
  A.resumeText = () => {
    const r = RS(); const p = r.profile; const o = [];
    if (p.name) o.push(p.name.toUpperCase());
    const ct = [p.title, p.phone, p.email, p.location, p.linkedin, p.portfolio].filter(Boolean).join(' | '); if (ct) o.push(ct);
    const sec = (t) => { o.push(''); o.push(t.toUpperCase()); };
    if (r.summary) { sec('Professional Summary'); o.push(r.summary.trim()); }
    if (r.education.length) { sec('Education'); r.education.forEach((x) => { o.push([[x.degree, x.major].filter(Boolean).join(', '), x.school].filter(Boolean).join(' — ') + (dr(x) ? ' | ' + dr(x) : '')); if (x.gpa) o.push('GPA: ' + x.gpa); lines(x.note).forEach((b) => o.push('- ' + b)); }); }
    if (r.experience.length) { sec('Experience'); r.experience.forEach((x) => { o.push([x.role, [x.company, x.loc].filter(Boolean).join(', ')].filter(Boolean).join(' — ') + (dr(x) ? ' | ' + dr(x) : '')); lines(x.bullets).forEach((b) => o.push('- ' + b)); }); }
    if (r.projects.length) { sec('Projects'); r.projects.forEach((x) => { o.push([x.name, x.kind].filter(Boolean).join(' — ') + (x.period ? ' | ' + x.period : '')); lines(x.bullets).forEach((b) => o.push('- ' + b)); if (x.tools) o.push('Tools: ' + x.tools); if (x.link) o.push(x.link); }); }
    const sk = r.skills.filter((s) => s.name && s.level !== 'Currently Learning'); const learn = r.skills.filter((s) => s.name && s.level === 'Currently Learning');
    if (r.skills.length) { sec('Skills'); SKCAT.forEach((c) => { const l = sk.filter((s) => (s.cat || 'Technical') === c); if (l.length) o.push(c + ': ' + l.map((s) => s.name + ' (' + s.level + ')').join(', ')); }); if (learn.length) o.push('Currently learning: ' + learn.map((s) => s.name).join(', ')); }
    if (r.certs.length) { sec('Certifications & Training'); r.certs.forEach((x) => o.push('- ' + [x.name, x.org, x.date].filter(Boolean).join(', '))); }
    if (r.languages.length) { sec('Languages'); o.push(r.languages.map((x) => x.name + (x.level ? ': ' + x.level : '')).join(' | ')); }
    return o.join('\n').trim();
  };
  const estLines = (txt) => txt.split('\n').reduce((a, l) => a + Math.max(1, Math.ceil(l.length / 95)), 0);

  /* ---------- ATS-style analysis (analytical estimate) ---------- */
  const analyze = () => {
    const r = RS(); const jd = (r.jd || '').toLowerCase(); const txt = ' ' + A.resumeText().toLowerCase() + ' ';
    const want = KW.filter((k) => has(' ' + jd + ' ', k)); const matched = want.filter((k) => has(txt, k)); const missing = want.filter((k) => !has(txt, k));
    const allB = r.experience.concat(r.projects).flatMap((x) => lines(x.bullets)); const good = allB.filter((b) => { const c = checkBullet(b); return c[0][0] && c[2][0]; }).length;
    const p = r.profile; const L2 = estLines(A.resumeText());
    const parts = [
      ['คำสำคัญตรงกับประกาศ', 40, want.length ? matched.length / want.length : 0, want.length ? matched.length + '/' + want.length + ' คำ' : 'ยังไม่ได้วางประกาศงาน'],
      ['หัวข้อมาตรฐานครบ', 20, [r.summary, r.education.length, r.experience.length || r.projects.length, r.skills.length].filter(Boolean).length / 4, 'Summary, Education, Experience/Projects, Skills'],
      ['ข้อมูลติดต่อ', 10, [p.name, p.email, p.phone].filter(Boolean).length / 3, 'ชื่อ อีเมล เบอร์โทร'],
      ['Bullet มี Action Verb + วิธีการ', 20, allB.length ? good / allB.length : 0, allB.length ? good + '/' + allB.length + ' ข้อ' : 'ยังไม่มี Bullet'],
      ['ความยาวประมาณ 1 หน้า', 10, L2 >= 20 && L2 <= 58 ? 1 : L2 < 20 ? L2 / 20 : Math.max(0, 1 - (L2 - 58) / 30), 'ประมาณ ' + L2 + ' บรรทัด']
    ];
    const score = Math.round(parts.reduce((a, x) => a + x[1] * x[2], 0));
    const acr = matched.concat(missing).filter((k) => /\(([A-Z]+)\)/.test(k[0]) && txt.includes(k[0].match(/\(([A-Z]+)\)/)[1].toLowerCase()) && !txt.includes(k[0].split(' (')[0].toLowerCase())).map((k) => k[0]);
    return { want, matched, missing, parts, score, acr, lines: L2, bullets: allB };
  };

  /* ---------- 12 career prompts (copy to any AI; nothing is sent automatically) ---------- */
  const RULES = '\n\nกติกาสำคัญ: ห้ามแต่งประสบการณ์ ห้ามสร้างตัวเลขผลงาน และห้ามเพิ่มทักษะที่ฉันไม่มีจริง ถ้าข้อมูลไม่พอให้ถามฉันก่อนและใส่ [ต้องยืนยัน] แทนตัวเลขที่ยังไม่มี ข้อมูลจำลองต้องเขียนกำกับว่า simulated';
  const PROMPTS = [
    ['six', '6-Second Resume (XYZ)', 'ทำหน้าที่เป็น Senior Recruiter ที่คัดกรองเรซูเม่ภายใน 6 วินาที ปรับเรซูเม่ของฉันให้: Professional Summary 2–3 ประโยค, ทุก Bullet ใช้สูตร XYZ (Accomplished X as measured by Y by doing Z), ใช้กริยาที่มีพลังแทน helped/supported/worked on, จัดให้อยู่ใน 1 หน้า, จัดหมวดทักษะให้ตรงตำแหน่ง, Education แสดง GPA เฉพาะถ้า ≥ 3.5, จัด Visual hierarchy ให้อ่านง่าย, ระบุ 3 ข้อความที่อ่อนที่สุดพร้อม Before/After แล้วสรุปสิ่งที่ปรับแยกต่างหาก\n\nเรซูเม่ปัจจุบัน:\n{resume}\n\nตำแหน่งที่สมัคร:\n{jd}'],
    ['ats', 'ATS Optimization', 'ทำหน้าที่เป็นที่ปรึกษาที่เข้าใจระบบ ATS (เช่น Workday, Greenhouse, Lever, iCIMS) วิเคราะห์คำสำคัญในประกาศ ใส่คำเหล่านั้นอย่างเป็นธรรมชาติเฉพาะจุดที่ฉันมีประสบการณ์จริง ใช้ทั้งชื่อเต็มและตัวย่อ ใช้หัวข้อมาตรฐาน ตัดตาราง/คอลัมน์/กราฟิก แนะนำรูปแบบไฟล์ (.docx หรือ .pdf) ใช้รูปแบบวันที่ MM/YYYY เดียวกันทั้งหมด จัดทักษะเทคนิคก่อน Soft skills และประเมินคะแนนความเข้ากันโดยประมาณ /100 พร้อมรายงานคำที่เพิ่มและตำแหน่งที่ใส่\n\nเรซูเม่ปัจจุบัน:\n{resume}\n\nประกาศงาน:\n{jd}'],
    ['quant', 'Quantify Achievements', 'ทำหน้าที่เป็นที่ปรึกษาเรซูเม่ที่เน้นผลลัพธ์ที่วัดได้ แปลงแต่ละ Bullet เป็นสูตร "By [method], I [achievement], resulting in [measurable result]" พิจารณามิติ: ลดต้นทุน, ประหยัดเวลา, ขอบเขต (จำนวนสถานี/ชิ้นงาน/ข้อมูล), คุณภาพ (Defect/Rework), การพัฒนากระบวนการที่ยังใช้งานอยู่ แสดงต้นฉบับเทียบฉบับใหม่ ห้ามแต่งตัวเลขที่ขาด ให้ถามคำถามเพื่อขอตัวเลขจริงจากฉันแทน\n\nBullet ปัจจุบัน:\n{bullets}'],
    ['cover', 'Cover Letter', 'ทำหน้าที่เป็น Recruiter ที่อ่านจดหมายสมัครงานจำนวนมาก เขียนจดหมาย 250–300 คำ: ประโยคเปิดที่เชื่อมประสบการณ์ของฉันกับความต้องการของบริษัท, อ้างข้อมูลบริษัทเฉพาะที่ตรวจสอบได้ (ถ้าไม่แน่ใจให้เว้น [ข้อมูลบริษัท] ให้ฉันเติม), 3 สมรรถนะที่ตรงประกาศ, 1 ผลงานที่วัดได้จริง, ความเข้ากับวัฒนธรรมองค์กร, สิ่งที่จะทำใน 90 วันแรก, ปิดท้ายขอสัมภาษณ์อย่างมั่นใจ และบอกว่าประโยคใดต้องเปลี่ยนทุกครั้งที่สมัคร\n\nประกาศงาน:\n{jd}\n\nเรซูเม่:\n{resume}\n\nเหตุผลที่อยากทำงานที่นี่: [เขียนเอง]'],
    ['linkedin', 'LinkedIn Profile', 'ทำหน้าที่เป็น Executive Recruiter ที่ค้นหาผู้สมัครผ่าน LinkedIn จัดโปรไฟล์ใหม่: Headline สูตร [ตำแหน่ง] | [ความเชี่ยวชาญ] | [คุณค่าที่ให้], About 3 ย่อหน้า, Experience แบบ LinkedIn, Featured 3–5 ชิ้น, รายการทักษะที่ฉันมีจริงเรียงตามความสำคัญ, คำค้นที่ Recruiter ใช้, กลยุทธ์ขอ Recommendation พร้อมร่างข้อความ และไอเดียภาพหน้าปก\n\nข้อมูลของฉัน:\n{resume}\n\nตำแหน่งที่มุ่งหวัง: {target}'],
    ['change', 'Career Direction / Transferable Skills', 'ช่วยวิเคราะห์ทักษะที่ถ่ายโอนได้จากการเรียนและฝึกงานของฉัน ไปยังตำแหน่ง {target} บอกช่องว่างทักษะที่ต้องปิด เรียงตามผลกระทบ พร้อมแผน 90 วันที่ทำได้จริง และวิธีเล่าเรื่องในเรซูเม่โดยไม่บิดเบือนประสบการณ์\n\nข้อมูลของฉัน:\n{resume}'],
    ['interview', 'Interview Preparation', 'ทำหน้าที่เป็น Engineering Manager ที่สัมภาษณ์ตำแหน่ง {target} จากประกาศนี้ ทำรายการคำถามที่น่าจะถูกถาม 15 ข้อ (Technical, Behavioral STAR, Japanese company mindset) บอกสิ่งที่ผู้สัมภาษณ์ต้องการฟังในแต่ละข้อ และโครงคำตอบจากประสบการณ์จริงของฉันเท่านั้น\n\nประกาศงาน:\n{jd}\n\nเรซูเม่:\n{resume}'],
    ['salary', 'Salary Negotiation', 'ช่วยเตรียมการคุยเรื่องเงินเดือนสำหรับ New Graduate ตำแหน่ง {target} ในประเทศไทย: วิธีหาช่วงเงินเดือนจากแหล่งที่ตรวจสอบได้ (อย่าเดาตัวเลขเอง ถ้าไม่มีข้อมูลให้บอกว่าต้องหาจากที่ใด), ประโยคตอบเมื่อถูกถามเงินเดือนที่คาดหวัง, การพิจารณาสวัสดิการรวม และสิ่งที่ไม่ควรพูด'],
    ['culture', 'Culture Fit (บริษัทญี่ปุ่น)', 'ช่วยเตรียมตอบคำถามเรื่องความเข้ากับวัฒนธรรมองค์กรแบบบริษัทญี่ปุ่น (Horenso, Kaizen, Genchi Genbutsu, ทำงานเป็นทีม, ตรงต่อเวลา, รายงานปัญหาเร็ว) สร้างคำถาม 8 ข้อ พร้อมวิธีตอบด้วยตัวอย่างจริงจากประสบการณ์ของฉัน และสิ่งที่ควรถามกลับผู้สัมภาษณ์\n\nเรซูเม่:\n{resume}'],
    ['gap', 'Career Gap / จุดที่ต้องอธิบาย', 'ช่วยฉันอธิบายช่วงเวลาหรือจุดที่อาจถูกถาม (เช่น ช่วงว่าง ผลการเรียนบางวิชา ประสบการณ์ยังน้อย) อย่างตรงไปตรงมา ไม่ปกปิด ไม่แต่งเรื่อง เน้นสิ่งที่ได้เรียนรู้และสิ่งที่ทำต่อจากนั้น ให้ทั้งเวอร์ชันในเรซูเม่และคำตอบสัมภาษณ์ 30 วินาที\n\nสิ่งที่ต้องอธิบาย: [เขียนเอง]\n\nเรซูเม่:\n{resume}'],
    ['search', 'Job Search Strategy', 'ช่วยวางกลยุทธ์หางานตำแหน่ง {target} ในชลบุรี/EEC สำหรับจบปี 2027: ประเภทบริษัทที่เหมาะ, ช่องทางหางาน, จำนวนใบสมัครต่อสัปดาห์ที่สมเหตุสมผล, วิธีปรับเรซูเม่ต่อประกาศ, การติดตามผล และตัวชี้วัดที่ควรติดตามในตาราง Job Tracker (ห้ามระบุชื่อบริษัทว่ากำลังรับสมัครถ้าไม่มีแหล่งยืนยัน)'],
    ['mock', 'Mock Interview', 'ทำหน้าที่เป็นผู้สัมภาษณ์ตำแหน่ง {target} สัมภาษณ์ฉันทีละคำถาม รอฉันตอบก่อนถามข้อต่อไป หลังแต่ละคำตอบให้คะแนน 1–5 ด้านเนื้อหา โครงสร้าง STAR ความชัดเจน และภาษาอังกฤษ พร้อมตัวอย่างคำตอบที่ดีขึ้นโดยใช้ข้อมูลจริงของฉันเท่านั้น เริ่มจาก Tell me about yourself\n\nเรซูเม่:\n{resume}\n\nประกาศงาน:\n{jd}']
  ];
  const fill = (tpl) => { const r = RS(); const res = A.resumeText() || '[ยังไม่ได้กรอกเรซูเม่ในแอป วางเรซูเม่ที่นี่]'; const b = r.experience.concat(r.projects).flatMap((x) => lines(x.bullets)).map((x) => '- ' + x).join('\n') || '[วาง Bullet ที่นี่]'; return tpl.replace(/\{resume\}/g, res).replace(/\{jd\}/g, (r.jd || '').trim() || '[วางประกาศงานที่นี่]').replace(/\{bullets\}/g, b).replace(/\{target\}/g, r.target || D().meta.targetRole || '[ตำแหน่งเป้าหมาย]') + RULES; };

  /* ================= ROUTE ================= */
  const TABS = [['build', 'เรซูเม่'], ['bullets', 'Bullet XYZ'], ['ats', 'ATS Check'], ['export', 'Final & Export'], ['prompts', 'Prompt อาชีพ']];
  R.resume = (tab) => {
    tab = TABS.some((t) => t[0] === tab) ? tab : 'build'; const r = RS();
    let h = '<header class="ph"><p class="eyebrow">Resume &amp; ATS Center</p><h1>Resume &amp; ATS</h1></header>' + A.subnav('career', 'resume');
    h += '<div class="seg">' + TABS.map((t) => '<button class="' + (t[0] === tab ? 'on' : '') + '" data-go="resume-' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    if (tab === 'build') {
      h += '<p class="warnbox small">กรอกเฉพาะข้อมูลจริงของคุณ ระบบไม่ใส่ประสบการณ์ ตัวเลข หรือทักษะให้เอง ข้อมูลเก็บในเครื่องนี้เท่านั้น</p>';
      const p = r.profile;
      h += '<form id="rsProfile" class="card form"><h2>ข้อมูลติดต่อ</h2><div class="grid2"><div>' + A.field('rp-name', 'ชื่อ-นามสกุล (ภาษาอังกฤษ)', p.name) + '</div><div>' + A.field('rp-title', 'ตำแหน่งที่สมัคร เช่น Production Engineer', p.title) + '</div></div><div class="grid2"><div>' + A.field('rp-email', 'อีเมล', p.email) + '</div><div>' + A.field('rp-phone', 'เบอร์โทร', p.phone) + '</div></div><div class="grid2"><div>' + A.field('rp-loc', 'ที่อยู่ (จังหวัด)', p.location) + '</div><div>' + A.field('rp-li', 'LinkedIn', p.linkedin) + '</div></div>' + A.field('rp-pf', 'Portfolio / GitHub', p.portfolio) + A.field('rp-sum', 'Professional Summary (2–3 ประโยค)', r.summary, 3) + '<div class="row end"><button class="btn primary">บันทึก</button></div></form>';
      Object.keys(SEC).forEach((k) => { if (k === 'languages') return; h += secCard(k); });
      h += '<section class="card"><div class="card-h"><h2>Skills</h2><button class="btn sm" data-act="rsSkill">+ เพิ่มทักษะ</button></div><p class="small muted">ระดับ: ' + LEVELS.map((l) => '<b>' + l + '</b> = ' + esc(LEVEL_TH[l])).join(' · ') + '</p>' + (r.skills.length ? '<div class="list">' + r.skills.map((s) => '<button class="li" data-act="rsSkill" data-id="' + s.id + '"><b>' + esc(s.name) + '</b><small>' + esc((s.cat || 'Technical') + ' · ' + s.level) + (s.evidence ? ' · หลักฐาน: ' + esc(trunc(s.evidence, 60)) : '') + '</small></button>').join('') + '</div>' : '<p class="small muted">ยังไม่มีทักษะ เพิ่มเฉพาะที่ทำได้จริงและบอกหลักฐานได้</p>') + '</section>';
      h += secCard('languages');
    } else if (tab === 'bullets') {
      h += '<section class="card"><h2>Bullet Builder: สูตร XYZ</h2><p class="small">Accomplished <b>[X]</b> as measured by <b>[Y]</b>, by doing <b>[Z]</b> ใส่ Y เฉพาะตัวเลขจริงที่พิสูจน์ได้ ถ้ายังไม่มี เว้นว่างไว้</p><form id="xyzForm" class="form"><label for="x-v">Action Verb</label><select id="x-v">' + VERBS.map((v) => '<option>' + v[0].toUpperCase() + v.slice(1) + '</option>').join('') + '</select>' + A.field('x-x', 'X: สิ่งที่ทำสำเร็จ (อังกฤษ) เช่น the assembly line workload across 6 stations', '') + A.field('x-y', 'Y: ผลที่วัดได้จริง (ไม่บังคับ) เช่น reducing idle time from 40 to 25 min/shift', '') + A.field('x-z', 'Z: วิธีการ เช่น by conducting time studies and reassigning tasks', '') + '<p class="small muted">ตัวอย่างเป็นแนวการเขียนเท่านั้น ไม่ใช่ผลงานของคุณ</p><div class="model mono" id="x-out" aria-live="polite"></div><label for="x-to">บันทึกลงใน</label><select id="x-to">' + r.experience.map((x) => '<option value="experience:' + x.id + '">' + esc(x.role || 'Experience') + ' · ' + esc(x.company || '') + '</option>').join('') + r.projects.map((x) => '<option value="projects:' + x.id + '">' + esc(x.name || 'Project') + '</option>').join('') + '</select><div class="row end"><button type="button" class="btn ghost" data-act="xyzCopy">คัดลอก</button><button class="btn primary"' + (r.experience.length + r.projects.length ? '' : ' disabled') + '>เพิ่มเป็น Bullet</button></div>' + (r.experience.length + r.projects.length ? '' : '<p class="small muted">เพิ่ม Experience หรือ Project ในแท็บเรซูเม่ก่อน</p>') + '</form></section>';
      h += '<section class="card"><h2>Bullet Checker + Before / After</h2>' + A.field('bc-in', 'วาง Bullet (หนึ่งบรรทัดต่อข้อ) หรือกดปุ่มด้านล่างเพื่อดึงจากเรซูเม่', r.bcDraft || '', 5) + '<div class="row wrap"><button class="btn" data-act="bcRun">ตรวจ</button><button class="btn ghost" data-act="bcPull">ดึง Bullet จากเรซูเม่</button></div><div id="bc-out"></div></section>';
    } else if (tab === 'ats') {
      const a = analyze();
      h += '<section class="card form"><h2>ประกาศงานเป้าหมาย</h2>' + A.field('jd-t', 'ตำแหน่ง', r.target || '', 0) + A.field('jd-in', 'วางคุณสมบัติและหน้าที่จากประกาศงาน (อังกฤษหรือไทย)', r.jd, 7) + '<div class="row end"><button class="btn primary" data-act="jdSave">วิเคราะห์</button></div></section>';
      h += '<section class="card"><div class="card-h"><h2>คะแนนเชิงวิเคราะห์</h2><span class="pill accent">' + a.score + '/100</span></div><p class="warnbox small">การประเมินเชิงวิเคราะห์ ไม่ใช่คะแนนจากระบบ ATS จริง ระบบ ATS แต่ละบริษัทให้น้ำหนักต่างกัน ใช้ดูว่าควรปรับตรงไหน</p>' + a.parts.map((x) => '<div class="gva"><div class="row between"><span>' + esc(x[0]) + ' <small class="muted">(' + x[1] + ' คะแนน)</small></span><span class="n">' + Math.round(x[1] * x[2]) + ' · ' + esc(x[3]) + '</span></div>' + A.L.pbar(x[2]) + '</div>').join('') + '</section>';
      if (a.want.length) h += '<section class="card"><h2>คำสำคัญจากประกาศ</h2><h3>มีในเรซูเม่แล้ว (' + a.matched.length + ')</h3><p>' + (a.matched.map((k) => '<span class="pill good">' + esc(k[0]) + '</span>').join(' ') || '<span class="muted small">ยังไม่มี</span>') + '</p><h3>ยังไม่มี (' + a.missing.length + ')</h3><p>' + (a.missing.map((k) => '<span class="pill warn">' + esc(k[0]) + '</span>').join(' ') || '<span class="muted small">ครบแล้ว</span>') + '</p><p class="small">เพิ่มคำที่ยังไม่มี <b>เฉพาะเมื่อคุณมีประสบการณ์หรือเรียนจริง</b> โดยใส่ในจุดที่ทำจริง (Experience/Project) ไม่ใช่ใส่แค่ในรายการทักษะ ถ้ายังไม่มี ให้ตั้งเป็นเป้าหมายเรียนรู้แทน</p>' + (a.acr.length ? '<p class="small">ใช้ตัวย่อแต่ยังไม่มีชื่อเต็ม: ' + a.acr.map(esc).join(', ') + ' (ATS บางระบบค้นด้วยชื่อเต็ม)</p>' : '') + '</section>';
      h += '<section class="card"><h2>รูปแบบที่ ATS อ่านง่าย</h2><ul class="dots"><li>ไฟล์จากหน้า Export เป็นข้อความล้วน 1 คอลัมน์ ไม่มีตาราง กล่องข้อความ หรือกราฟิก</li><li>ใช้หัวข้อมาตรฐาน: Professional Summary, Education, Experience, Projects, Skills</li><li>วันที่ใช้รูปแบบเดียวกันทั้งหมด (แนะนำ MM/YYYY)</li><li>ส่งเป็น .docx หรือ PDF ที่สร้างจากข้อความ (ไม่ใช่รูปสแกน) ตามที่ระบบรับสมัครกำหนด</li><li>ชื่อตำแหน่งในเรซูเม่ต้องตรงกับที่ทำจริง เช่น Intern ไม่เปลี่ยนเป็น Engineer</li></ul></section>';
    } else if (tab === 'export') {
      const a = analyze(); const txt = A.resumeText(); const ev = finalEval(a);
      h += '<section class="card"><h2>Final Evaluation</h2><ul class="rv">' + ev.map((x) => '<li class="row between"><span>' + (x[0] ? '✓ ' : '○ ') + esc(x[1]) + '</span>' + (x[2] ? '<small class="muted">' + esc(x[2]) + '</small>' : '') + '</li>').join('') + '</ul><p class="small muted">ตรวจจากข้อมูลที่กรอก ไม่ได้ตรวจความถูกต้องของเนื้อหา ต้องให้คนจริง (อาจารย์/พี่ที่ทำงาน) อ่านอีกครั้ง</p></section>';
      h += '<section class="card"><div class="card-h"><h2>เรซูเม่ 1 หน้า (ATS-friendly)</h2><span class="small muted">≈ ' + a.lines + ' บรรทัด</span></div>' + (txt ? '<pre class="example resume-pre">' + esc(txt) + '</pre>' : '<p class="empty small">ยังไม่มีข้อมูล กรอกในแท็บเรซูเม่ก่อน</p>') + '<div class="row wrap"><button class="btn primary" data-act="rsCopy">คัดลอกข้อความ</button><button class="btn" data-act="rsTxt">ดาวน์โหลด .txt</button><button class="btn ghost" data-act="rsPrint">พิมพ์ / บันทึก PDF</button><button class="btn ghost" data-act="rsVer">บันทึกเป็นเวอร์ชัน</button></div><p class="small muted">นำข้อความไปวางใน Word / Google Docs ใช้ฟอนต์มาตรฐาน (Calibri / Arial 10–11pt) แล้วบันทึกเป็น .docx หรือ PDF</p></section>';
      h += '<section class="card"><h2>Resume Versions (' + r.versions.length + ')</h2>' + (r.versions.length ? '<div class="list">' + r.versions.slice().reverse().map((v) => '<details><summary>' + esc(v.name) + ' <small class="muted">' + esc(A.thDate(v.date)) + (v.target ? ' · ' + esc(v.target) : '') + '</small></summary><pre class="example resume-pre">' + esc(v.text) + '</pre><div class="row wrap"><button class="btn sm" data-act="rsVerCopy" data-id="' + v.id + '">คัดลอก</button><button class="btn sm ghost danger-t" data-act="rsVerDel" data-id="' + v.id + '">ลบ</button></div></details>').join('') + '</div>' : '<p class="small muted">บันทึกเวอร์ชันเมื่อปรับเรซูเม่ให้ตรงกับแต่ละบริษัท แล้วเลือกเวอร์ชันได้ใน Job Tracker</p>') + '</section>';
    } else {
      h += '<p class="small muted">กดคัดลอกแล้ววางใน AI ที่ใช้ (ChatGPT, Claude, Gemini) ระบบเติมเรซูเม่และประกาศงานจากแอปให้อัตโนมัติ แอปไม่ได้ส่งข้อมูลไปที่ใด และทุก Prompt มีกติกาห้ามแต่งประสบการณ์ ตัวเลข และทักษะ</p>';
      h += '<div class="list">' + PROMPTS.map((p, i) => '<details><summary>' + (i + 1) + '. ' + esc(p[1]) + '</summary><p class="small">' + nl(trunc(p[2].split('\n\n')[0], 420)) + '</p><div class="row wrap"><button class="btn sm primary" data-act="rsPrompt" data-k="' + p[0] + '">คัดลอก Prompt พร้อมข้อมูล</button></div></details>').join('') + '</div>';
    }
    return h;
  };
  const secCard = (k) => { const s = SEC[k]; const l = RS()[k]; return '<section class="card"><div class="card-h"><h2>' + esc(s.t) + '</h2><button class="btn sm" data-act="rsAdd" data-k="' + k + '">+ เพิ่ม</button></div>' + (l.length ? '<div class="list">' + l.map((x, i) => '<div class="rsrow"><button class="li" data-act="rsEdit" data-k="' + k + '" data-id="' + x.id + '"><b>' + esc(s.head(x) || '(ยังไม่ตั้งชื่อ)') + '</b><small>' + esc(s.sub(x) || '') + (x.bullets ? ' · ' + lines(x.bullets).length + ' bullets' : '') + '</small></button><span class="vctl"><button class="iconbtn" data-act="rsMove" data-k="' + k + '" data-id="' + x.id + '" data-n="-1" aria-label="เลื่อนขึ้น"' + (i ? '' : ' disabled') + '>↑</button><button class="iconbtn" data-act="rsMove" data-k="' + k + '" data-id="' + x.id + '" data-n="1" aria-label="เลื่อนลง"' + (i < l.length - 1 ? '' : ' disabled') + '>↓</button></span></div>').join('') + '</div>' : '<p class="small muted">ยังไม่มี</p>') + '</section>'; };
  const finalEval = (a) => {
    const r = RS(); const p = r.profile; const txt = A.resumeText();
    const dates = r.education.concat(r.experience).flatMap((x) => [x.start, x.end]).concat(r.certs.map((c) => c.date)).filter((x) => x && !/present/i.test(x));
    const sumWords = (r.summary || '').split(/\s+/).filter(Boolean).length;
    return [
      [!!(p.name && p.email && p.phone), 'ข้อมูลติดต่อครบ (ชื่อ อีเมล เบอร์)'],
      [sumWords >= 25 && sumWords <= 80, 'Professional Summary 2–3 ประโยค', sumWords ? sumWords + ' คำ' : 'ยังไม่มี'],
      [r.education.length > 0, 'มี Education'],
      [r.experience.length + r.projects.length > 0 && r.experience.concat(r.projects).every((x) => lines(x.bullets).length >= 2), 'ทุก Experience/Project มีอย่างน้อย 2 Bullet'],
      [a.bullets.length > 0 && a.parts[3][2] >= 0.8, 'Bullet ส่วนใหญ่มี Action Verb และวิธีการ', a.parts[3][3]],
      [r.skills.length > 0 && r.skills.every((s) => LEVELS.includes(s.level)), 'ทักษะทุกตัวระบุระดับ'],
      [r.skills.filter((s) => s.level === 'Proficient').every((s) => s.evidence), 'ทักษะระดับ Proficient มีหลักฐานกำกับ'],
      [dates.length === 0 || dates.every((d) => /^\d{2}\/\d{4}$/.test(d.trim())), 'วันที่ใช้รูปแบบ MM/YYYY เหมือนกัน'],
      [!/\b(i|my|me)\b/i.test(txt), 'ไม่ใช้สรรพนาม I / my'],
      [a.lines <= 58, 'ความยาวไม่เกินประมาณ 1 หน้า', '≈ ' + a.lines + ' บรรทัด'],
      [!r.jd || a.want.length === 0 || a.matched.length / a.want.length >= 0.6, 'คำสำคัญตรงกับประกาศอย่างน้อย 60%', a.parts[0][3]]
    ];
  };

  A.after.resume = (tab) => {
    const pf = document.getElementById('rsProfile');
    if (pf) pf.addEventListener('submit', (e) => { e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); const r = RS(); Object.assign(r.profile, { name: v('rp-name'), title: v('rp-title'), email: v('rp-email'), phone: v('rp-phone'), location: v('rp-loc'), linkedin: v('rp-li'), portfolio: v('rp-pf') }); r.summary = v('rp-sum'); A.save('resume'); A.toast('บันทึกแล้ว'); });
    const xf = document.getElementById('xyzForm');
    if (xf) {
      const comp = () => { const g = (id) => document.getElementById(id).value.trim(); const x = g('x-x'), y = g('x-y'), z = g('x-z'); const s = x ? g('x-v') + ' ' + x + (y ? ', ' + y : '') + (z ? ', ' + (/^(by|using|through)\b/i.test(z) ? z : 'by ' + z) : '') : ''; document.getElementById('x-out').textContent = s ? s.replace(/\s+/g, ' ').replace(/\.?$/, '') : 'พิมพ์ X, Y, Z เพื่อดูตัวอย่าง Bullet'; return s; };
      ['x-v', 'x-x', 'x-y', 'x-z'].forEach((id) => document.getElementById(id).addEventListener('input', comp)); comp(); A._xyz = comp;
      xf.addEventListener('submit', (e) => { e.preventDefault(); const s = comp(); if (!s) return; const [k, id] = document.getElementById('x-to').value.split(':'); const it = RS()[k].find((x) => x.id === id); if (!it) return; it.bullets = (it.bullets ? it.bullets.trim() + '\n' : '') + s.replace(/\s+/g, ' '); A.save('resume'); A.toast('เพิ่ม Bullet แล้ว'); ['x-x', 'x-y', 'x-z'].forEach((i) => { document.getElementById(i).value = ''; }); comp(); });
    }
  };
  A.acts.xyzCopy = () => { const s = A._xyz && A._xyz(); if (s) A.copy(s); };
  A.acts.bcPull = () => { document.getElementById('bc-in').value = RS().experience.concat(RS().projects).flatMap((x) => lines(x.bullets)).join('\n'); A.acts.bcRun(); };
  A.acts.bcRun = () => {
    const v = document.getElementById('bc-in').value; RS().bcDraft = v; A.save('resume'); const ls = lines(v); const out = document.getElementById('bc-out');
    if (!ls.length) { out.innerHTML = '<p class="small muted">ยังไม่มี Bullet</p>'; return; }
    const scored = ls.map((b) => { const c = checkBullet(b); return [b, c, c.filter((x) => !x[0]).length]; });
    const weakest = scored.slice().sort((a, b) => b[2] - a[2]).slice(0, 3).filter((x) => x[2] > 0);
    out.innerHTML = (weakest.length ? '<h3>3 ข้อที่ควรปรับก่อน (Before → After)</h3>' + weakest.map((x, i) => '<div class="ba"><p class="small"><b>Before:</b> ' + esc(x[0]) + '</p><p class="small"><b>แนว After:</b> ' + esc(suggest(x[0])) + '</p><label for="ba' + i + '" class="small">เขียน After ของคุณ (ใช้ข้อมูลจริง)</label><textarea id="ba' + i + '" rows="2"></textarea></div>').join('') : '<p class="okbox small">ทุกข้อผ่านเกณฑ์พื้นฐานแล้ว</p>') + '<h3>ผลตรวจทุกข้อ</h3>' + scored.map((x) => '<div class="bchk"><p><b>' + esc(x[0]) + '</b></p><ul class="dots small">' + x[1].map((c) => '<li class="' + (c[0] ? 'ok' : 'no') + '">' + (c[0] ? '✓ ' : '! ') + esc(c[1]) + '</li>').join('') + '</ul></div>').join('');
  };
  const suggest = (b) => { let t = b.trim().replace(/^(responsible for|helped( to)?|assisted( in| with)?|worked on|supported|participated in)\s*/i, ''); const lw = t.toLowerCase(); const first = lw.split(/\s+/)[0]; const verb = VERBS.some((v) => first.startsWith(v.slice(0, Math.max(4, v.length - 2)))); return (verb ? t.charAt(0).toUpperCase() + t.slice(1) : '[Action Verb] ' + t) + (/\d/.test(t) ? '' : ', [ผลที่วัดได้จริง เช่น จาก ... เป็น ... ถ้ามี]') + (/\b(by|using|through)\b/i.test(t) ? '' : ', by [วิธีที่ทำ]'); };
  A.acts.jdSave = () => { const r = RS(); r.jd = document.getElementById('jd-in').value; r.target = document.getElementById('jd-t').value.trim(); A.save('resume'); A.rerender(); };
  A.acts.rsAdd = (el) => rsForm(el.dataset.k, {});
  A.acts.rsEdit = (el) => rsForm(el.dataset.k, RS()[el.dataset.k].find((x) => x.id === el.dataset.id));
  A.acts.rsMove = (el) => { const l = RS()[el.dataset.k]; const i = l.findIndex((x) => x.id === el.dataset.id); const j = i + Number(el.dataset.n); if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; A.save('resume'); A.rerender(); };
  function rsForm(k, x) {
    const s = SEC[k]; const isNew = !x.id;
    A.sheet('<form id="rsForm" class="form"><h2>' + (isNew ? 'เพิ่ม ' : 'แก้ไข ') + esc(s.t) + '</h2>' + s.f.map((f) => A.field('rs-' + f[0], f[1], x[f[0]], f[2])).join('') + (k === 'experience' || k === 'projects' ? '<p class="small muted">เขียนเป็นภาษาอังกฤษ ขึ้นต้นด้วย Action Verb ใส่ตัวเลขเฉพาะที่วัดได้จริง</p>' : '') + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="rsDel" data-k="' + k + '" data-id="' + x.id + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('rsForm').addEventListener('submit', (e) => { e.preventDefault(); const rec = isNew ? { id: uid() } : x; s.f.forEach((f) => { rec[f[0]] = document.getElementById('rs-' + f[0]).value.trim(); }); if (isNew) RS()[k].push(rec); A.save('resume'); A.closeSheet(); A.toast('บันทึกแล้ว'); A.rerender(); });
  }
  A.acts.rsDel = async (el) => { A.closeSheet(); if (!(await A.ask('ลบรายการนี้?', 'ลบ', true))) return; const r = RS(); r[el.dataset.k] = r[el.dataset.k].filter((x) => x.id !== el.dataset.id); A.save('resume'); A.rerender(); };
  A.acts.rsSkill = (el) => {
    const x = el.dataset.id ? RS().skills.find((s) => s.id === el.dataset.id) : { level: 'Basic', cat: 'Technical' }; const isNew = !x.id;
    A.sheet('<form id="skForm" class="form"><h2>' + (isNew ? 'เพิ่มทักษะ' : 'แก้ไขทักษะ') + '</h2>' + A.field('sk-n', 'ชื่อทักษะ เช่น Line Balancing, Excel Pivot Table, AutoCAD 2D', x.name) + '<div class="grid2"><div><label for="sk-c">หมวด</label><select id="sk-c">' + SKCAT.map((c) => '<option' + (c === x.cat ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div><div><label for="sk-l">ระดับ</label><select id="sk-l">' + LEVELS.map((l) => '<option' + (l === x.level ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div></div><p class="small muted" id="sk-h">' + esc(LEVEL_TH[x.level]) + '</p>' + A.field('sk-e', 'หลักฐาน เช่น ใช้ในโปรเจกต์ฝึกงาน, ผล Quiz ในแอป, ใบรับรอง', x.evidence, 2) + '<div class="row end sticky-actions">' + (isNew ? '' : '<button type="button" class="btn ghost danger-t" data-act="rsDel" data-k="skills" data-id="' + x.id + '">ลบ</button>') + '<button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('sk-l').addEventListener('change', (e) => { document.getElementById('sk-h').textContent = LEVEL_TH[e.target.value]; });
    document.getElementById('skForm').addEventListener('submit', (e) => { e.preventDefault(); const v = (id) => document.getElementById(id).value.trim(); if (!v('sk-n')) return; const rec = isNew ? { id: uid() } : x; Object.assign(rec, { name: v('sk-n'), cat: v('sk-c'), level: v('sk-l'), evidence: v('sk-e') }); if (isNew) RS().skills.push(rec); A.save('resume'); A.closeSheet(); A.rerender(); });
  };
  A.acts.rsCopy = () => A.copy(A.resumeText());
  A.acts.rsTxt = () => A.download('resume-' + today() + '.txt', A.resumeText(), 'text/plain');
  A.acts.rsPrint = () => { const w = document.createElement('div'); w.id = 'printResume'; w.textContent = A.resumeText(); document.body.appendChild(w); document.body.classList.add('printing'); setTimeout(() => { window.print(); setTimeout(() => { document.body.classList.remove('printing'); w.remove(); }, 500); }, 50); };
  A.acts.rsVer = () => {
    A.sheet('<form id="verForm" class="form"><h2>บันทึกเวอร์ชันเรซูเม่</h2>' + A.field('vr-n', 'ชื่อเวอร์ชัน เช่น Production Engineer · บริษัท A', RS().target || '') + A.field('vr-t', 'ตำแหน่ง / บริษัทเป้าหมาย', RS().target || '') + '<div class="row end"><button type="button" class="btn ghost" data-act="closeSheet">ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>');
    document.getElementById('verForm').addEventListener('submit', (e) => { e.preventDefault(); const n = document.getElementById('vr-n').value.trim() || 'Version ' + (RS().versions.length + 1); RS().versions.push({ id: uid(), name: n, target: document.getElementById('vr-t').value.trim(), date: today(), text: A.resumeText() }); A.save('resume'); A.closeSheet(); A.toast('บันทึกเวอร์ชันแล้ว'); A.rerender(); });
  };
  A.acts.rsVerCopy = (el) => { const v = RS().versions.find((x) => x.id === el.dataset.id); if (v) A.copy(v.text); };
  A.acts.rsVerDel = async (el) => { if (!(await A.ask('ลบเวอร์ชันนี้?', 'ลบ', true))) return; RS().versions = RS().versions.filter((x) => x.id !== el.dataset.id); A.save('resume'); A.rerender(); };
  A.acts.rsPrompt = (el) => { const p = PROMPTS.find((x) => x[0] === el.dataset.k); A.copy(fill(p[2])); };
  A.resumeVersions = () => RS().versions;
})();
