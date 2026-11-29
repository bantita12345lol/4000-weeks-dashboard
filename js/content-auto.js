/* Module K: Automotive quality & new model preparation. Module L: Compressor & HVAC manufacturing. */
(function (C) {
  C.tracks.push(
    { id: 'auto', name: 'ยานยนต์: APQP · PPAP · FMEA', en: 'Automotive & New Model Development', desc: 'APQP, PPAP, PFMEA, DFMEA, Control Plan, MSA, IATF 16949, 8D, ECI/ECR' },
    { id: 'hvac', name: 'คอมเพรสเซอร์และเครื่องปรับอากาศ', en: 'Compressor & HVAC Manufacturing', desc: 'Refrigeration Cycle, โครงสร้าง Compressor, กระบวนการผลิต, ลดต้นทุน, เตรียม Model ใหม่' }
  );
  C.categories.push('Automotive Quality & APQP', 'Compressor & HVAC Manufacturing');
  const L = (o) => C.lessons.push(o);
  const A = 'Automotive Quality & APQP', H = 'Compressor & HVAC Manufacturing';

  L({ id: 'apqp', track: 'auto', cat: A, kpi: 'pm', title: 'APQP 5 Phases และบทบาท New Model Engineer', min: 7,
    points: [
      'APQP (Advanced Product Quality Planning) คือกรอบวางแผนคุณภาพสำหรับผลิตภัณฑ์ใหม่ในอุตสาหกรรมยานยนต์ (คู่มือโดย AIAG)',
      'Phase 1 Plan & Define: รับ Requirement ลูกค้า เป้าหมายคุณภาพ แผนเบื้องต้น',
      'Phase 2 Product Design & Development: ออกแบบ DFMEA Drawing Prototype',
      'Phase 3 Process Design & Development: Process Flow, PFMEA, Pre-launch Control Plan, Layout, Jig',
      'Phase 4 Product & Process Validation: Trial Run, MSA, Capability Study, PPAP Submission',
      'Phase 5 Feedback, Assessment & Corrective Action: ลดความแปรปรวน ปรับปรุงหลัง Mass Production',
      'New Model Engineer: ทำ Timing Plan, ติดตาม Milestone, จัดการ Open Point, ประสานงานข้ามแผนก (Cross-functional Team)'
    ],
    en: [['Timing Plan', 'แผนเวลาโครงการ'], ['Milestone', 'จุดตรวจสำคัญ'], ['Cross-functional Team', 'ทีมข้ามสายงาน'], ['Open Point / Open Issue', 'ประเด็นค้าง'], ['SOP (Start of Production)', 'วันเริ่มผลิตจริง']],
    observe: ['บริษัทมีโครงการรุ่นใหม่ที่กำลังเตรียมหรือไม่ อยู่ Phase ไหน'],
    apply: 'สร้าง Timing Plan จำลองใน Excel 5 Phase พร้อม Milestone และผู้รับผิดชอบ (ระบุว่าเป็นโครงการจำลอง)',
    q: [
      { t: 'mcq', lv: 1, q: 'PFMEA และ Process Flow ถูกจัดทำใน APQP Phase ใดเป็นหลัก', o: ['Phase 1 Plan & Define', 'Phase 2 Product Design', 'Phase 3 Process Design & Development', 'Phase 5 Feedback'], a: 2, why: 'Phase 3 เป็นช่วงออกแบบกระบวนการผลิต จึงทำ Process Flow, PFMEA, Pre-launch Control Plan', wrong: ['ยังอยู่ช่วงวางแผน', 'เป็นช่วงออกแบบผลิตภัณฑ์ ทำ DFMEA', '', 'เป็นช่วงหลังเริ่มผลิต'] },
      { t: 'short', lv: 4, q: 'ในฐานะ New Model Engineer ถ้า Milestone "Trial Run" ล่าช้า 2 สัปดาห์ คุณจะทำอะไร', model: 'หาสาเหตุความล่าช้า (เช่น Jig ยังไม่มา) ประเมินผลกระทบต่อ Milestone ถัดไปและ SOP ทำแผนเร่งหรือทางเลือก กำหนดผู้รับผิดชอบและวันเสร็จใหม่ บันทึกใน Open Point List และรายงานหัวหน้าและทีมที่เกี่ยวข้องโดยเร็ว',
        keys: [['หาสาเหตุ', 'สาเหตุ', 'ทำไม'], ['ประเมินผลกระทบ', 'ผลกระทบ', 'sop', 'milestone ถัดไป', 'กระทบ'], ['แผนแก้/ผู้รับผิดชอบ', 'แผน', 'ผู้รับผิดชอบ', 'owner', 'วันเสร็จ'], ['รายงาน/สื่อสาร', 'รายงาน', 'แจ้ง', 'สื่อสาร', 'open point']] }
    ] });

  L({ id: 'ppap', track: 'auto', cat: A, kpi: 'quality', title: 'PPAP: 18 Elements, Submission Level และ PSW', min: 7,
    points: [
      'PPAP (Production Part Approval Process) คือการพิสูจน์ต่อลูกค้าว่ากระบวนการผลิตจริงผลิตชิ้นส่วนได้ตามข้อกำหนดอย่างสม่ำเสมอ',
      '18 Elements: Design Records, Engineering Change Documents, Customer Engineering Approval, DFMEA, Process Flow, PFMEA, Control Plan, MSA, Dimensional Results, Material/Performance Test Results, Initial Process Studies, Qualified Lab Documentation, AAR, Sample Parts, Master Sample, Checking Aids, Customer-Specific Requirements, PSW',
      'PSW (Part Submission Warrant) คือเอกสารสรุปที่ Supplier ลงนามรับรอง',
      'Submission Level 1–5: Level 1 ส่ง PSW อย่างเดียว ... Level 3 (ค่าเริ่มต้นที่ใช้บ่อย) ส่ง PSW + ตัวอย่าง + เอกสารสนับสนุนครบ, Level 5 ลูกค้าตรวจที่โรงงาน',
      'ต้องใช้ชิ้นงานจาก Production Run จริง (เครื่องมือ คน วิธี วัตถุดิบ เหมือนจริง) ไม่ใช่ชิ้นทำมือ',
      'ข้อกำหนดเฉพาะของลูกค้า (CSR) อาจเพิ่มหรือเปลี่ยนรายละเอียด ต้องตรวจเสมอ'
    ],
    en: [['PSW', 'ใบรับรองการส่งชิ้นส่วน'], ['AAR (Appearance Approval Report)', 'รายงานอนุมัติรูปลักษณ์'], ['Master Sample', 'ชิ้นงานต้นแบบอ้างอิง'], ['Checking Aids', 'อุปกรณ์ช่วยตรวจ'], ['CSR', 'ข้อกำหนดเฉพาะของลูกค้า']],
    observe: ['แผนก QA เก็บแฟ้ม PPAP อย่างไร (ดูได้เฉพาะเมื่อได้รับอนุญาต)'],
    apply: 'ทำ Checklist 18 Elements สำหรับชิ้นส่วนจำลอง และระบุว่าเอกสารแต่ละตัวมาจากแผนกไหน',
    q: [
      { t: 'mcq', lv: 1, q: 'PSW คืออะไร', o: ['แบบ Drawing ของชิ้นงาน', 'เอกสารสรุปการยื่น PPAP ที่ Supplier ลงนามรับรอง', 'ผลวัดขนาด', 'แผนการผลิต'], a: 1, why: 'Part Submission Warrant สรุปและรับรองว่าการยื่นครบและเป็นไปตามข้อกำหนด', wrong: ['นั่นคือ Design Records', '', 'นั่นคือ Dimensional Results', 'ไม่ใช่องค์ประกอบ PPAP'] },
      { t: 'mcq', lv: 4, q: 'ชิ้นงานที่ส่ง PPAP ควรมาจากที่ใด', o: ['ทำด้วยมือในห้องแล็บ', 'Production Run ที่ใช้เครื่องมือ คน วิธี และวัตถุดิบเหมือนการผลิตจริง', 'ชิ้นงานที่ดีที่สุดที่คัดมา', 'ชิ้นงานของ Supplier รายอื่น'], a: 1, why: 'PPAP ต้องพิสูจน์ความสามารถของกระบวนการจริง', wrong: ['ไม่สะท้อนกระบวนการจริง', '', 'การคัดชิ้นงานทำให้ผลไม่จริง', 'ไม่ถูกต้อง'] }
    ] });

  L({ id: 'pfmea', track: 'auto', cat: A, kpi: 'quality', title: 'PFMEA: คิด Failure Mode ด้วยตัวเอง', min: 8,
    points: [
      'PFMEA วิเคราะห์ว่าแต่ละขั้นของกระบวนการ "ผิดพลาดได้อย่างไร" ก่อนเกิดจริง',
      'โครง: Process Step → Function/Requirement → Failure Mode (ผิดอย่างไร) → Effect (ผลต่อลูกค้า/ขั้นถัดไป) → Cause (ทำไม) → Prevention Control → Detection Control',
      'Severity (S) ความรุนแรงของผล, Occurrence (O) โอกาสเกิดของสาเหตุ, Detection (D) ความสามารถตรวจพบ ให้คะแนน 1–10',
      'แบบเดิมใช้ RPN = S × O × D, คู่มือ AIAG-VDA (2019) ใช้ Action Priority (High/Medium/Low) โดยให้น้ำหนัก S ก่อน',
      'S ลดได้ยาก (ต้องเปลี่ยนแบบ) จึงมักลด O ด้วยการป้องกัน (Poka-yoke) และลด D ด้วยการตรวจจับอัตโนมัติ',
      'PFMEA เชื่อมกับ Process Flow (ขั้นตอนต้องตรงกัน) และ Control Plan (สิ่งที่ควบคุมมาจาก PFMEA)',
      'วิธีคิด Failure Mode: ไม่ทำ, ทำไม่ครบ, ทำมากไป, ทำผิดตำแหน่ง, ทำผิดลำดับ, ทำผิดชิ้น'
    ],
    formula: 'RPN = S × O × D (แบบเดิม)',
    example: 'Step: ขันสกรู M5 แรงบิด 4.0 ± 0.3 N·m\nFailure Mode: แรงบิดต่ำกว่า Spec → Effect: ชิ้นส่วนหลวม เสียงดังที่ลูกค้า (S=7)\nCause: ไขควงไม่ได้สอบเทียบ (O=4) → Detection: ไขควงมีระบบตรวจแรงบิดและ OK/NG (D=3)\nRPN = 84 (ข้อมูลจำลองเพื่อฝึก)',
    en: [['Failure Mode', 'รูปแบบความล้มเหลว'], ['Effect', 'ผลกระทบ'], ['Cause', 'สาเหตุ'], ['Prevention Control', 'การควบคุมเชิงป้องกัน'], ['Detection Control', 'การควบคุมเชิงตรวจจับ'], ['Action Priority', 'ลำดับความสำคัญของการแก้ไข']],
    observe: ['สถานีขันสกรูในไลน์มีระบบตรวจแรงบิดหรือไม่', 'มี Sensor ตรวจชิ้นงานครบก่อนเครื่องทำงานหรือไม่'],
    apply: 'เลือก 1 สถานีในไลน์ คิด Failure Mode อย่างน้อย 3 แบบด้วยตัวเองก่อนดูตัวอย่าง',
    q: [
      { t: 'mcq', lv: 2, q: 'การติดตั้ง Jig ที่ใส่ชิ้นงานกลับด้านไม่ได้ ช่วยลดค่าใดเป็นหลัก', o: ['Severity', 'Occurrence', 'Detection', 'ไม่ลดค่าใดเลย'], a: 1, why: 'Jig ป้องกันไม่ให้สาเหตุเกิด จึงลด Occurrence', wrong: ['S ขึ้นกับผลต่อลูกค้า ไม่เปลี่ยน', '', 'เป็นการป้องกัน ไม่ใช่ตรวจจับ', 'ลด Occurrence'] },
      { t: 'mcq', lv: 3, q: 'S = 8, O = 3, D = 5 RPN เท่าไร', o: ['16', '40', '120', '240'], a: 2, why: '8 × 3 × 5 = 120', wrong: ['บวกแทนคูณ', 'คูณไม่ครบ', '', 'คำนวณผิด'] },
      { t: 'short', lv: 5, q: 'สถานี "ประกอบชิ้นส่วน A เข้ากับ B" คิด Failure Mode มา 3 แบบ พร้อม Effect', model: '1) ไม่ใส่ชิ้นส่วน A (ขาด) → ฟังก์ชันไม่ทำงาน 2) ใส่ A กลับด้าน/ผิดตำแหน่ง → ประกอบขั้นถัดไปไม่ได้หรือเสียงดัง 3) ใส่ไม่สุด/ล็อกไม่แน่น → หลุดระหว่างใช้งาน 4) ใช้ชิ้นส่วนผิดรุ่น → ไม่ตรงสเปกลูกค้า',
        keys: [['ขาด/ไม่ใส่', 'ขาด', 'ไม่ใส่', 'ลืม', 'missing'], ['ผิดตำแหน่ง/กลับด้าน', 'ผิดตำแหน่ง', 'กลับด้าน', 'เอียง'], ['ไม่สุด/หลวม', 'ไม่สุด', 'หลวม', 'ไม่แน่น', 'หลุด'], ['มี Effect ต่อลูกค้า', 'ลูกค้า', 'ใช้งาน', 'ผล', 'effect']] }
    ] });

  L({ id: 'dfmea', track: 'auto', cat: A, kpi: 'quality', title: 'DFMEA และการออกแบบ Bracket', min: 6,
    points: [
      'DFMEA วิเคราะห์ความเสี่ยงที่มาจาก "การออกแบบ" ก่อนผลิต เช่น วัสดุ ขนาด ความแข็งแรง Tolerance',
      'DFMEA ถามว่า: ถ้าผลิตตรงแบบ 100% แล้วยังเสียได้ไหม (เป็นปัญหาการออกแบบ) ส่วน PFMEA ถามว่า: แบบถูก แต่ผลิตผิดได้อย่างไร',
      'Design Prevention: ใช้มาตรฐานการออกแบบ, CAE/FEA, ประวัติจากรุ่นเดิม',
      'Design Verification: ทดสอบความแข็งแรง ความล้า (Fatigue) การกัดกร่อน Salt Spray',
      'ตัวอย่าง Bracket: รูยึดไม่ตรง → ประกอบไม่ได้, ความหนาไม่พอ → แตกร้าวจากการสั่น, วัสดุไม่กันสนิม → เป็นสนิม'
    ],
    en: [['Design Verification', 'การทวนสอบการออกแบบ'], ['Tolerance', 'ค่าความคลาดเคลื่อนที่ยอมรับ'], ['Fatigue', 'ความล้าของวัสดุ'], ['FEA', 'การวิเคราะห์ด้วยไฟไนต์เอลิเมนต์']],
    observe: ['ชิ้นส่วนโลหะในไลน์มีปัญหาสนิมหรือเสียรูปหรือไม่'],
    apply: 'สำหรับ Bracket จำลอง เขียน Failure Mode ด้านการออกแบบ 2 ข้อ และวิธี Verification',
    q: [
      { t: 'mcq', lv: 2, q: 'ข้อใดเป็นประเด็นของ DFMEA มากกว่า PFMEA', o: ['พนักงานขันสกรูไม่แน่น', 'ความหนาของ Bracket ที่ออกแบบไว้ไม่พอรับแรงสั่น', 'เครื่องเชื่อมตั้งค่าผิด', 'ลืมติด Label'], a: 1, why: 'ปัญหามาจากแบบเอง แม้ผลิตตรงแบบก็ยังเสีย', wrong: ['เป็นปัญหากระบวนการ', '', 'เป็นปัญหากระบวนการ', 'เป็นปัญหากระบวนการ'] }
    ] });

  L({ id: 'control-plan-msa', track: 'auto', cat: A, kpi: 'quality', title: 'Control Plan และ MSA (Gauge R&R)', min: 6,
    points: [
      'Control Plan ระบุว่าแต่ละขั้นควบคุมอะไร (Product/Process Characteristic) Spec เท่าไร วัดด้วยอะไร ความถี่ ขนาดตัวอย่าง วิธีบันทึก และ Reaction Plan เมื่อผิดปกติ',
      'มี 3 ช่วง: Prototype, Pre-launch, Production',
      'MSA ตรวจว่าระบบการวัด (เครื่องมือ + คน + วิธี) เชื่อถือได้หรือไม่',
      'Gauge R&R: Repeatability (เครื่องมือเดิม คนเดิม วัดซ้ำ) และ Reproducibility (คนต่างกัน)',
      'เกณฑ์ทั่วไปของ %GRR: < 10% ยอมรับได้, 10–30% อาจยอมรับได้ขึ้นกับความสำคัญ, > 30% ไม่ยอมรับ',
      'ถ้าการวัดไม่น่าเชื่อถือ ข้อมูล SPC และ Cpk ทั้งหมดก็ไม่น่าเชื่อถือ'
    ],
    en: [['Reaction Plan', 'แผนตอบสนองเมื่อผิดปกติ'], ['Characteristic', 'คุณลักษณะที่ควบคุม'], ['Repeatability', 'ความสามารถวัดซ้ำ'], ['Reproducibility', 'ความสามารถวัดซ้ำต่างผู้วัด']],
    observe: ['ที่สถานีตรวจ มีเอกสารบอกความถี่การวัดหรือไม่ วัดด้วยเครื่องมืออะไร'],
    apply: 'ทำ Control Plan 1 แถวสำหรับการขันสกรูจาก PFMEA ที่คิดไว้',
    q: [
      { t: 'mcq', lv: 2, q: '%GRR = 35% หมายความว่าอะไร', o: ['ระบบวัดดีมาก', 'ระบบวัดยังไม่ยอมรับ ต้องปรับปรุงก่อนใช้ข้อมูล', 'กระบวนการผลิตดี', 'Cpk สูง'], a: 1, why: 'ความแปรปรวนจากการวัดสูงเกินไปเมื่อเทียบ Tolerance', wrong: ['ตรงข้าม', '', 'MSA ไม่ได้วัดกระบวนการผลิต', 'ไม่เกี่ยวโดยตรง'] }
    ] });

  L({ id: 'iatf', track: 'auto', cat: A, kpi: 'quality', title: 'IATF 16949, ISO 9001 และ 8D', min: 7,
    points: [
      'ISO 9001 เป็นระบบบริหารคุณภาพทั่วไป IATF 16949 เพิ่มข้อกำหนดเฉพาะยานยนต์บนพื้นฐาน ISO 9001',
      'หัวใจ: Process Approach, Risk-based Thinking, Customer-Specific Requirements, Traceability, Change Management, Supplier Control, Product Safety',
      'ISO 14001 = ระบบการจัดการสิ่งแวดล้อม, FSSC 22000 = ความปลอดภัยอาหาร (พบในบางบริษัทที่ผลิตบรรจุภัณฑ์)',
      '8D: D0 เตรียม, D1 ตั้งทีม, D2 อธิบายปัญหา (5W2H), D3 มาตรการกักกันชั่วคราว (Containment), D4 หาสาเหตุราก (ทั้งสาเหตุเกิดและสาเหตุหลุด), D5 เลือกมาตรการถาวร, D6 ทำและยืนยันผล, D7 ป้องกันเกิดซ้ำ (อัปเดต FMEA/Control Plan/WI), D8 ชื่นชมทีม',
      'ลูกค้ายานยนต์มักขอ Containment ภายใน 24 ชม. (ขึ้นกับลูกค้า)'
    ],
    en: [['Containment', 'การกักกันปัญหา'], ['Traceability', 'การสอบกลับได้'], ['Nonconformity', 'สิ่งที่ไม่เป็นไปตามข้อกำหนด'], ['Corrective Action', 'การแก้ไขป้องกัน'], ['5W2H', 'What Where When Who Why How How many']],
    observe: ['ชิ้นงานมี Lot No. หรือ Label ที่สอบกลับได้หรือไม่', 'มีบอร์ด 8D หรือ Customer Complaint หรือไม่'],
    apply: 'เขียน D2 (อธิบายปัญหาด้วย 5W2H) ของปัญหาที่พบในไลน์ 1 เรื่อง',
    q: [
      { t: 'mcq', lv: 2, q: 'ใน 8D ขั้นตอนใดคือการกักกันชิ้นงานต้องสงสัยเพื่อไม่ให้ถึงลูกค้า', o: ['D1', 'D3', 'D5', 'D8'], a: 1, why: 'D3 Interim Containment Action ปกป้องลูกค้าระหว่างหาสาเหตุ', wrong: ['D1 ตั้งทีม', '', 'D5 เลือกมาตรการถาวร', 'D8 ชื่นชมทีม'] },
      { t: 'short', lv: 5, q: 'ทำไม D4 ต้องหาทั้งสาเหตุที่ทำให้เกิด (Occur) และสาเหตุที่ทำให้หลุดไปถึงลูกค้า (Escape)', model: 'เพราะถ้าแก้แค่สาเหตุการเกิด ระบบตรวจที่หละหลวมยังอาจปล่อยปัญหาอื่นหลุดได้ และถ้าแก้แค่การตรวจ ของเสียยังเกิดอยู่ทำให้ต้นทุนสูง ต้องแก้ทั้งสองด้านจึงป้องกันได้จริง',
        keys: [['สาเหตุการเกิด', 'เกิด', 'occur'], ['สาเหตุการหลุด/การตรวจ', 'หลุด', 'ตรวจ', 'escape', 'detection'], ['ป้องกันเกิดซ้ำ', 'ซ้ำ', 'ป้องกัน', 'ทั้งสอง']] }
    ] });

  L({ id: 'eci-bom', track: 'auto', cat: A, kpi: 'pm', title: 'ECR / ECI / ECN, BOM และ Drawing Revision', min: 5,
    points: [
      'ECR (Engineering Change Request) = คำขอเปลี่ยนแปลงทางวิศวกรรม, ECN/ECI = ประกาศหรือคำสั่งให้เปลี่ยน (ชื่อเรียกต่างกันตามบริษัท)',
      'ทุกการเปลี่ยนต้องประเมินผลกระทบ: แบบ, Jig, Process, PFMEA, Control Plan, สต็อกเดิม, การแจ้งลูกค้า (อาจต้องยื่น PPAP ใหม่)',
      'Drawing Revision: ต้องใช้แบบ Revision ล่าสุดที่อนุมัติแล้วเท่านั้น แบบเก่าต้องถูกเก็บออกจากหน้างาน',
      'BOM (Bill of Materials) = รายการชิ้นส่วน จำนวน รหัส ระดับการประกอบ ใช้ทั้งการสั่งซื้อและการผลิต',
      'Break Point: กำหนดว่าการเปลี่ยนแปลงเริ่มมีผลที่ Lot/วันที่ใด เพื่อการสอบกลับ'
    ],
    en: [['Revision', 'ฉบับแก้ไขของแบบ'], ['Bill of Materials (BOM)', 'รายการวัสดุ'], ['Break Point', 'จุดเริ่มใช้การเปลี่ยนแปลง'], ['Impact Analysis', 'การวิเคราะห์ผลกระทบ']],
    observe: ['เอกสารหน้างานระบุ Revision หรือไม่'],
    apply: 'สมมติว่าเปลี่ยนวัสดุสกรู เขียนรายการสิ่งที่ต้องตรวจผลกระทบ 5 ข้อ',
    q: [
      { t: 'mcq', lv: 4, q: 'เมื่อเปลี่ยนวัสดุชิ้นส่วน เอกสารใดต้องทบทวนด้วย', o: ['เฉพาะ Drawing', 'Drawing, PFMEA/DFMEA, Control Plan, BOM และอาจต้องแจ้งลูกค้า/ยื่น PPAP', 'ไม่ต้องทบทวนอะไร', 'เฉพาะใบสั่งซื้อ'], a: 1, why: 'Change Management ต้องดูผลกระทบทั้งระบบ', wrong: ['ไม่ครบ', '', 'ผิดข้อกำหนด', 'ไม่ครบ'] }
    ] });

  L({ id: 'refrig-cycle', track: 'hvac', cat: H, kpi: 'tech', title: 'Refrigeration Cycle: ระบบทำความเย็นแบบอัดไอ', min: 7,
    points: [
      'Compressor: ดูดสารทำความเย็นที่เป็นไอแรงดันต่ำ อุณหภูมิต่ำ อัดเป็นไอแรงดันสูง อุณหภูมิสูง',
      'Condenser: ระบายความร้อนออกสู่ภายนอก ไอควบแน่นเป็นของเหลวแรงดันสูง',
      'Expansion Valve / Capillary Tube: ลดแรงดัน ทำให้อุณหภูมิลดลงมาก',
      'Evaporator: สารทำความเย็นดูดความร้อนจากอากาศในห้อง ระเหยกลายเป็นไอ แล้ววนกลับเข้า Compressor',
      'COP = ความสามารถทำความเย็น ÷ พลังงานไฟฟ้าที่ใช้ ยิ่งสูงยิ่งประหยัด',
      '12,000 BTU/h = 1 ตันความเย็น ≈ 3.517 kW',
      'Inverter ปรับรอบ Compressor ตามภาระ ประหยัดไฟกว่าการเปิด/ปิดบ่อย'
    ],
    formula: 'COP = Cooling Capacity (kW) ÷ Power Input (kW)\n1 RT = 12,000 BTU/h ≈ 3.517 kW',
    example: 'แอร์ 12,000 BTU/h (3.52 kW) ใช้ไฟ 1.0 kW → COP ≈ 3.5',
    en: [['Refrigerant', 'สารทำความเย็น'], ['Condenser', 'คอยล์ร้อน'], ['Evaporator', 'คอยล์เย็น'], ['COP', 'สัมประสิทธิ์สมรรถนะ'], ['Cooling Capacity', 'ความสามารถทำความเย็น']],
    observe: ['ถ้าบริษัทผลิตคอมเพรสเซอร์ ห้องทดสอบวัดค่าอะไรบ้าง'],
    apply: 'วาด Refrigeration Cycle 4 อุปกรณ์ด้วยมือ ระบุสถานะสารทำความเย็น (ไอ/ของเหลว แรงดันสูง/ต่ำ) ทุกจุด',
    q: [
      { t: 'mcq', lv: 1, q: 'อุปกรณ์ใดทำหน้าที่ดูดความร้อนจากอากาศในห้อง', o: ['Compressor', 'Condenser', 'Expansion Valve', 'Evaporator'], a: 3, why: 'Evaporator ให้สารทำความเย็นระเหยโดยดูดความร้อนจากห้อง', wrong: ['อัดไอ', 'ระบายความร้อนออก', 'ลดแรงดัน', ''] },
      { t: 'mcq', lv: 3, q: 'แอร์ทำความเย็น 7.0 kW ใช้ไฟ 2.0 kW COP เท่าไร', o: ['0.29', '3.5', '5.0', '9.0'], a: 1, why: '7.0 ÷ 2.0 = 3.5', wrong: ['กลับเศษส่วน', '', 'คำนวณผิด', 'บวกกัน'] }
    ] });

  L({ id: 'compressor-structure', track: 'hvac', cat: H, kpi: 'process', title: 'ชนิดและโครงสร้าง Compressor', min: 7,
    points: [
      'Rotary (Rolling Piston): พบมากในแอร์บ้าน ขนาดกะทัดรัด ชิ้นส่วนหลัก: Crankshaft (เพลาเยื้องศูนย์), Cylinder, Rolling Piston, Vane, Main/Sub Bearing',
      'Reciprocating: ลูกสูบชัก พบในตู้เย็นและระบบเล็ก ชิ้นส่วน: Piston, Connecting Rod, Valve Plate',
      'Scroll: ก้นหอยสองชิ้นเคลื่อนสัมพัทธ์ เงียบและมีประสิทธิภาพ พบในแอร์ขนาดกลาง',
      'Screw: สกรูคู่ สำหรับระบบใหญ่ เช่น Chiller',
      'Hermetic = มอเตอร์และปั๊มอยู่ในเปลือกเหล็กเชื่อมปิดสนิท (Shell) ชิ้นส่วนอื่น: Stator, Rotor, Terminal, Accumulator, น้ำมันหล่อลื่น',
      'Critical Characteristics: ระยะช่องว่าง (Clearance) ระดับไมครอนระหว่าง Piston-Cylinder, ความกลม, ความเรียบผิว, ความสะอาด, การรั่ว'
    ],
    en: [['Rotary Compressor', 'คอมเพรสเซอร์แบบโรตารี่'], ['Hermetic', 'แบบปิดสนิท'], ['Crankshaft', 'เพลาข้อเหวี่ยง'], ['Vane', 'ใบกั้น'], ['Clearance', 'ระยะช่องว่าง'], ['Stator / Rotor', 'ส่วนอยู่กับที่ / ส่วนหมุนของมอเตอร์']],
    observe: ['ไลน์ที่ฝึกงานผลิตชิ้นส่วนใดของ Compressor', 'จุดตรวจที่เข้มงวดที่สุดคือจุดไหน'],
    apply: 'เริ่มทำ Component Database ใน Excel: ชิ้นส่วน | หน้าที่ | วัสดุ | กระบวนการผลิต | จุดควบคุม | วิธีตรวจ',
    q: [
      { t: 'mcq', lv: 1, q: 'แอร์บ้านขนาดเล็กส่วนใหญ่ใช้ Compressor แบบใด', o: ['Screw', 'Rotary', 'Centrifugal', 'ไม่มี Compressor'], a: 1, why: 'Rotary มีขนาดเล็ก ต้นทุนเหมาะสม จึงพบมากในแอร์บ้าน', wrong: ['ใช้กับระบบใหญ่', '', 'ใช้กับ Chiller ขนาดใหญ่มาก', 'ทุกระบบอัดไอต้องมี Compressor'] },
      { t: 'short', lv: 4, q: 'ทำไมความสะอาดของชิ้นส่วนจึงสำคัญมากในการประกอบ Compressor แบบ Hermetic', model: 'เพราะ Clearance ระหว่างชิ้นส่วนเล็กมากระดับไมครอน สิ่งสกปรกหรือเศษโลหะทำให้สึกหรอ ติดขัด เสียงดัง และเมื่อเชื่อมปิดเปลือกแล้วเปิดซ่อมไม่ได้ ความชื้นยังทำปฏิกิริยากับน้ำมันและสารทำความเย็น ทำให้อายุการใช้งานสั้นลง',
        keys: [['Clearance เล็ก', 'clearance', 'ไมครอน', 'ช่องว่าง'], ['สึกหรอ/ติดขัด', 'สึก', 'ติด', 'เสียง'], ['ปิดสนิทซ่อมไม่ได้', 'ปิด', 'เชื่อม', 'ซ่อมไม่ได้', 'hermetic'], ['ความชื้น/น้ำมัน', 'ความชื้น', 'น้ำมัน', 'moisture']] }
    ] });

  L({ id: 'compressor-process', track: 'hvac', cat: H, kpi: 'process', title: 'กระบวนการผลิต Compressor ตั้งแต่ต้นจนจบ', min: 8,
    points: [
      'Machining: กลึง (Turning) กัด (Milling) เจาะ (Drilling) เจียร (Grinding) Honing ชิ้นส่วนปั๊ม เช่น Crankshaft, Cylinder, Bearing',
      'Motor: ปั๊ม (Stamping) แผ่นเหล็กซิลิคอน → ซ้อน Core → พันขดลวด (Winding) → ใส่ฉนวน; Rotor หล่ออะลูมิเนียมหรือฝังแม่เหล็ก (รุ่น Inverter/BLDC)',
      'Cleaning → Inspection → Pump Assembly (คัดจับคู่ขนาดเพื่อได้ Clearance) → Motor Assembly (Shrink fit ลงเปลือก)',
      'Welding: เชื่อมเปลือกบน/ล่างและท่อ → Leak Test (มักใช้ Helium หรือแรงดัน)',
      'Vacuum/Drying → เติมน้ำมัน → Run/Performance Test → Electrical Test (Hi-pot, Insulation Resistance) → Final Inspection → Painting → Packing',
      'หมายเหตุ: การเติมสารทำความเย็น (Refrigerant Charging) มักทำที่ไลน์ประกอบเครื่องปรับอากาศ ส่วน Compressor มักส่งออกพร้อมก๊าซเฉื่อยหรืออากาศแห้งเพื่อกันความชื้น (ขึ้นกับบริษัท)',
      'ความสูญเสียที่พบบ่อย: Cycle Time ที่ Machining คอขวด, เวลาเปลี่ยน Tool, ของเสียจากรอยรั่ว, Retest'
    ],
    en: [['Honing', 'การขัดผิวรูละเอียด'], ['Winding', 'การพันขดลวด'], ['Leak Test', 'ทดสอบการรั่ว'], ['Hi-pot Test', 'ทดสอบความทนแรงดันไฟฟ้า'], ['Shrink Fit', 'การสวมอัดด้วยความร้อน']],
    observe: ['สถานีไหนมี Cycle Time ยาวที่สุดในไลน์', 'ของเสียอันดับหนึ่งเกิดที่ขั้นตอนไหน'],
    apply: 'วาด Process Flow ของไลน์ที่ฝึกงานด้วยสัญลักษณ์: ○ Operation □ Inspection → Transport D Delay ▽ Storage',
    q: [
      { t: 'mcq', lv: 2, q: 'การทดสอบใดใช้ตรวจว่าเปลือกที่เชื่อมแล้วไม่มีรอยรั่ว', o: ['Hi-pot Test', 'Leak Test', 'Run Test', 'Visual Inspection'], a: 1, why: 'Leak Test ตรวจการรั่วของรอยเชื่อมและข้อต่อ', wrong: ['ทดสอบฉนวนไฟฟ้า', '', 'ทดสอบการทำงาน', 'ตรวจด้วยตาจับรอยรั่วเล็กไม่ได้'] }
    ] });

  L({ id: 'action-plan', track: 'hvac', cat: H, kpi: 'pm', title: 'Production Action Plan และ Target vs Actual', min: 6,
    points: [
      'Department KPI ตัวอย่าง: Output, OEE, Defect ppm, Cost per Unit, Productivity (ชิ้น/คน/ชม.), Safety',
      'Achievement % = Actual ÷ Target × 100 (สำหรับ KPI ที่ยิ่งน้อยยิ่งดี เช่น Defect ให้คิด Target ÷ Actual หรือดู Gap)',
      'Gap = Target − Actual → วิเคราะห์สาเหตุ → Action Plan',
      'Action Plan ที่ดีมี: Action ชัดเจน, Owner คนเดียว, Due Date, Status, ตัวชี้วัดผล',
      'รายงานผู้จัดการ: เริ่มด้วยสรุปสถานะ (เขียว/เหลือง/แดง) → Gap สำคัญ → สาเหตุ → แผน → สิ่งที่ต้องการให้ช่วยตัดสินใจ'
    ],
    formula: 'Achievement % = Actual ÷ Target × 100\nGap = Target − Actual',
    example: 'Target Output 10,000 ชิ้น/เดือน Actual 9,200 → Achievement 92% Gap 800 ชิ้น',
    en: [['Achievement', 'ผลสำเร็จเทียบเป้า'], ['Gap Analysis', 'การวิเคราะห์ช่องว่าง'], ['Action Owner', 'ผู้รับผิดชอบ'], ['Due Date', 'กำหนดเสร็จ']],
    observe: ['บอร์ด KPI ของแผนกมีตัวชี้วัดอะไร สีอะไรบ้าง'],
    apply: 'สร้างตาราง Action Plan จำลองใน Excel ตามหัวข้อ KPI | Target | Actual | Gap | Root Cause | Action | Owner | Due | Status',
    q: [
      { t: 'mcq', lv: 3, q: 'Target 2,000 Actual 1,700 Achievement เท่าไร', o: ['15%', '85%', '117.6%', '300%'], a: 1, why: '1,700 ÷ 2,000 = 85%', wrong: ['นั่นคือ Gap %', '', 'กลับเศษส่วน', 'ไม่ใช่'] }
    ] });

  L({ id: 'new-model', track: 'hvac', cat: H, kpi: 'pm', title: 'เตรียมการผลิต Model ใหม่: Trial, Pilot, Readiness', min: 7,
    points: [
      'ลำดับทั่วไป: รับ Spec → Feasibility (ผลิตได้ไหมด้วยเครื่องและกำลังที่มี) → Process Design → เตรียมเครื่อง/Jig/Fixture → Trial Run → Pilot (LVPT) → Mass Production',
      'LVPT/HVPT (Low/High Volume Production Trial) ทดลองผลิตปริมาณน้อยและมากเพื่อยืนยันความพร้อม (คำเรียกต่างกันตามบริษัท)',
      'Capacity Survey: เทียบ Volume ของ Model ใหม่กับกำลังเครื่องเดิม หาเครื่องที่ต้องลงทุนเพิ่ม',
      'Production Readiness Checklist: เครื่องพร้อม, Jig ผ่าน, WI พร้อม, คนผ่านอบรม, Gauge ผ่าน MSA, ชิ้นส่วนพร้อม, Control Plan อนุมัติ, Open Point ปิดครบ',
      'Open Point List: ปัญหาจาก Trial ทุกข้อ + ผู้รับผิดชอบ + วันปิด ติดตามทุกสัปดาห์'
    ],
    en: [['Feasibility', 'ความเป็นไปได้'], ['Trial Run', 'การทดลองผลิต'], ['Pilot Production', 'การผลิตนำร่อง'], ['Production Readiness', 'ความพร้อมการผลิต'], ['Mass Production', 'การผลิตจำนวนมาก']],
    observe: ['ถ้ามี Trial Run ระหว่างฝึกงาน ขอเข้าไปสังเกตและจด Open Point'],
    apply: 'เขียน Production Readiness Checklist 10 ข้อสำหรับ Model ใหม่จำลอง',
    q: [
      { t: 'short', lv: 6, q: 'Trial Run ผ่านแต่ยังมี Open Point 3 ข้อ ข้อหนึ่งเกี่ยวกับ Jig ที่บางครั้งยึดชิ้นงานไม่แน่น คุณจะเสนอให้เริ่ม Mass Production หรือไม่', model: 'ไม่ควรเริ่มทันทีถ้าปัญหานั้นกระทบคุณภาพหรือความปลอดภัย ควรประเมินความเสี่ยงด้วย PFMEA ถ้าต้องเริ่มตามกำหนดต้องมีมาตรการชั่วคราว เช่น ตรวจ 100% และได้รับอนุมัติจากหัวหน้าและ QA พร้อมกำหนดวันแก้ถาวร',
        keys: [['ประเมินความเสี่ยง', 'ความเสี่ยง', 'pfmea', 'ผลกระทบ'], ['คุณภาพ/ความปลอดภัย', 'คุณภาพ', 'ปลอดภัย'], ['มาตรการชั่วคราว', 'ชั่วคราว', 'ตรวจ 100', 'containment'], ['อนุมัติ/วันแก้ถาวร', 'อนุมัติ', 'qa', 'ถาวร', 'วัน']] }
    ] });
})(window.IEC);
