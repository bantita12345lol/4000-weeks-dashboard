/* Seed data for the 56-week tracker (7 Dec 2026 – 2 Jan 2028, 14 phases × 4 weeks).
   Source: PROMPT2 "Weekly Tracker 2026–2027" (PART2 dated roadmap, PART9 targets, PART10 deliverables) and the Phase 01 dashboard example.
   Everything here is written into the user's data once and is editable afterwards. Phases 9–14 have no hour targets in the source (user-defined). */
(function () {
  const C = (window.IEC = window.IEC || {});
  const T = (toeic, exercise) => ({ toeic, exercise });
  C.trackerSeed = {
    start: '2026-12-07',
    weeks: 56,
    phaseLen: 4,
    cats: [
      { key: 'toeic', label: 'TOEIC', match: { goalIds: ['g02', 'g07'], subjectIds: ['s-toeic'] } },
      { key: 'exercise', label: 'Exercise', match: { cats: ['Exercise'] } }
    ],
    /* PROMPT2 flags this itself: template 2 h × 5 weekdays + 11 h × 2 weekend days = 32 h, but the stated target is 36 h. Never reconcile silently. */
    warnTemplate: { toeic: { scheduled: 32, target: 36, resolved: false } },
    colorRule: { yellowFrom: 0.8 },
    checklist: ['อ่านหัวข้อของสัปดาห์', 'ทำแบบฝึกหัด', 'ทำ Deliverable', 'ทำแบบทดสอบ', 'บันทึกชั่วโมงเรียน', 'บันทึกข้อผิดพลาด (Error log)', 'ทบทวน', 'วางแผนสัปดาห์หน้า'],
    phases: [
      { name: 'Foundation', targets: T(144, 56), goals: ['เริ่มออกกำลังกายสม่ำเสมอ', 'สร้างวินัยการเรียน TOEIC', 'วัดพื้นฐานภาษาอังกฤษ (Baseline)', 'วางระบบชีวิตระหว่างฝึกงาน', 'เริ่มเรียนสถิติ'],
        outputs: [['learning', 'Study log 4 สัปดาห์'], ['fitness', 'Fitness log 4 สัปดาห์'], ['learning', 'TOEIC Pre-test และ Post-test'], ['life-career', 'รายงานพฤติกรรมและการใช้เวลา'], ['learning', 'TOEIC Baseline Test'], ['learning', 'Vocabulary Log'], ['learning', 'Listening Error Log'], ['life-career', 'Weekly Review', 4], ['life-career', 'Phase Review']] },
      { name: 'Building Consistency', targets: T(144, 56), goals: ['ฝึก Listening และ Reading', 'ทำแบบฝึกสม่ำเสมอ', 'ออกกำลังกายต่อเนื่อง'],
        outputs: [['learning', 'Practice test'], ['learning', 'สรุปจุดอ่อน Listening / Reading'], ['learning', 'Vocabulary log'], ['life-career', 'รายงานชั่วโมงและความสม่ำเสมอ']] },
      { name: 'Skill Development', targets: T(144, 56), goals: ['เพิ่มความแม่นยำ', 'ฝึก Listening และ Reading เข้มข้น', 'Grammar และ Vocabulary', 'เตรียมความพร้อมสอบ'],
        outputs: [['learning', 'Mock test'], ['learning', 'Error analysis'], ['learning', 'Error log'], ['learning', 'รายการ Grammar / Vocabulary']] },
      { name: 'Exam Preparation', targets: T(144, 56), goals: ['เพิ่มความเร็ว (ก่อนจบฝึกงาน)', 'แก้จุดอ่อน', 'เตรียมเอกสารสมัครงาน', 'Resume และ Portfolio'],
        outputs: [['learning', 'Full mock test'], ['life-career', 'Resume พร้อมใช้'], ['life-career', 'Starter portfolio'], ['life-career', 'สรุปทักษะ']] },
      { name: 'Transition & Intensive Study', targets: T(144, 56), goals: ['จบฝึกงาน เริ่มเรียนเต็มที่', 'สอบ ก.พ. (เมษายน 2570 ตามประกาศจริง)', 'เริ่มสมัครงาน', 'ตั้งตารางเรียนเต็มวันเอง'],
        outputs: [['learning', 'เข้าสอบ ก.พ. ตามตารางจริง'], ['learning', 'สรุปผลสอบ'], ['life-career', 'สมัครงานตามเป้าที่ตั้งเอง'], ['life-career', 'Resume และ Portfolio พร้อม'], ['life-career', 'Job Application Tracker']] },
      { name: 'Career & Skill Development', targets: T(144, 56), goals: ['TOEIC', 'Data Analysis', 'Process Engineering'],
        outputs: [['learning', 'งาน Data Analysis อย่างน้อย 1 ชิ้น'], ['learning', 'งาน Process Improvement อย่างน้อย 1 ชิ้น'], ['life-career', 'ประเมินความพร้อมทักษะ'], ['life-career', 'ติดตามใบสมัครงาน']] },
      { name: 'Portfolio Development', targets: T(144, 56), goals: ['Excel / SQL / Python / Power BI', 'IE / Process'],
        outputs: [['learning', 'Portfolio project'], ['learning', 'Dashboard project'], ['life-career', 'Resume ปรับตามตำแหน่ง'], ['life-career', 'Interview practice log']] },
      { name: 'Career Readiness', targets: T(144, 56), goals: ['ทักษะตามตำแหน่งงาน', 'สัมภาษณ์ภาษาอังกฤษ', 'การนำเสนอ'],
        outputs: [['life-career', 'Portfolio ครบ'], ['life-career', 'สรุปการสมัครงาน'], ['life-career', 'เตรียมสัมภาษณ์'], ['learning', 'ประเมินทักษะ']] },
      { name: 'Advanced Development', targets: T('', ''), goals: [], outputs: [['learning', 'Advanced project'], ['learning', 'ประเมินทักษะ'], ['life-career', 'สรุป 9 Phase']] },
      { name: 'Professional Development', targets: T('', ''), goals: [], outputs: [['life-career', 'ทบทวนการพัฒนาตัวเอง'], ['life-career', 'อัปเดต Portfolio'], ['life-career', 'รายงานความก้าวหน้าอาชีพ']] },
      { name: 'Performance Improvement', targets: T('', ''), goals: [], outputs: [['life-career', 'Performance review'], ['life-career', 'Skill gap analysis'], ['life-career', 'Improvement plan']] },
      { name: 'Consolidation', targets: T('', ''), goals: [], outputs: [['life-career', 'Portfolio ฉบับอัปเดต'], ['learning', 'Knowledge review'], ['life-career', 'รายงานความก้าวหน้าทักษะ']] },
      { name: 'Annual Review Preparation', targets: T('', ''), goals: [], outputs: [['life-career', 'Annual progress report'], ['learning', 'Learning analytics'], ['fitness', 'Fitness analytics'], ['life-career', 'Career review']] },
      { name: 'Final Review', targets: T('', ''), goals: [], outputs: [['life-career', 'รายงานสรุป 56 สัปดาห์'], ['learning', 'ชั่วโมงเรียนรวม'], ['fitness', 'ชั่วโมงออกกำลังกายรวม'], ['learning', 'ความก้าวหน้า TOEIC'], ['fitness', 'ความก้าวหน้าด้านร่างกาย'], ['life-career', 'ความก้าวหน้าอาชีพ'], ['life-career', 'Roadmap ปีถัดไป']] }
    ]
  };
  /* Subjects that already exist in the app (curricula / goals). The 64-subject list from PROMPT2 is not seeded automatically. */
  C.subjectSeed = [
    { id: 's-toeic', name: 'TOEIC', group: 'Exams', goalId: 'g07', priority: 'สูง' },
    { id: 's-kp', name: 'ก.พ. ภาค ก', group: 'Exams', goalId: 'g03', priority: 'สูง' },
    { id: 's-jp', name: 'Japanese (JLPT)', group: 'Exams', goalId: 'g06', priority: 'กลาง' },
    { id: 's-ai', name: 'AI Engineering', group: 'AI', route: 'aiweek', priority: 'กลาง' },
    { id: 's-ie', name: 'IE & Manufacturing', group: 'IE', route: 'iemap', priority: 'กลาง' },
    { id: 's-pbi', name: 'Power BI', group: 'Data Analytics', route: 'pbi', priority: 'กลาง' },
    { id: 's-frm', name: 'Financial Risk', group: 'Career', route: 'frm', priority: 'กลาง' },
    { id: 's-c28', name: 'Claude 28 วัน', group: 'AI', route: 'claude28', priority: 'ต่ำ' }
  ];
  C.subjectGroups = ['Exams', 'Data Analytics', 'IE', 'AI', 'Career', 'Life Skills', 'Health Learning'];
})();
