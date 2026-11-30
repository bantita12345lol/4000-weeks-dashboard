/* Industrial & Manufacturing Engineering learning map (sections 00–08) + gap lessons written in the Learning Loop format.
   All example numbers are simulated for practice and labelled as such. */
(function (C) {
  const L = (o) => C.lessons.push(o);

  L({ id: 'ie-4m-kpi', track: 'ie', cat: 'Industrial Engineering Fundamentals', kpi: 'tech', title: 'IPO, 4M1E / 5M1E, QCDSM และ KPI ในโรงงาน', min: 6,
    guide: 'ถ้ายอดผลิตวันนี้ต่ำกว่าแผน จะเริ่มหาสาเหตุจากตรงไหนอย่างเป็นระบบ?',
    points: [
      'มองระบบการผลิตเป็น IPO: Input (คน วัตถุดิบ เครื่องจักร พลังงาน ข้อมูล) → Process (แปรรูป ประกอบ ตรวจ) → Output (สินค้า ของเสีย ข้อมูล) ถ้าอยากให้ Output ดีขึ้น ต้องย้อนไปดู Input และ Process',
      '4M1E = Man, Machine, Material, Method + Environment ส่วน 5M1E เพิ่ม Measurement ใช้เป็นหัวก้างปลา และเป็นเช็กลิสต์เมื่อมีการเปลี่ยนแปลง (4M change)',
      'QCDSM = Quality, Cost, Delivery, Safety, Morale (บางโรงงานใช้ E = Environment) เป็นมุมมองผลลัพธ์ของโรงงาน ใช้จัดกลุ่ม KPI',
      'KPI ที่ดีต้องมี นิยาม สูตร แหล่งข้อมูล ความถี่ เจ้าของ และเป้าหมาย แยก Leading indicator (เช่น % PM ตามแผน) กับ Lagging indicator (เช่น % ของเสีย)',
      'ตัวอย่าง KPI: Q = % ของเสีย, FPY, ppm ลูกค้า · C = ต้นทุนต่อชิ้น, Man-hour/unit · D = % ส่งตรงเวลา, ยอดเทียบแผน · S = อุบัติเหตุ, Near miss · M = ข้อเสนอ Kaizen ต่อคน',
      '4M change (Henkaten): เมื่อคน เครื่อง วัสดุ หรือวิธีเปลี่ยน ต้องแจ้งและยืนยันคุณภาพก่อนผลิต เชื่อมกับ Change management ใน IATF 16949'
    ],
    formula: 'Achievement % = Actual ÷ Target × 100\nDefect ppm = ชิ้นเสีย ÷ จำนวนผลิต × 1,000,000\nMan-hour/unit = (คน × ชั่วโมง) ÷ จำนวนผลิต',
    example: 'ข้อมูลจำลอง: แผน 1,200 ชิ้น ผลิตได้ 1,080 ชิ้น เสีย 18 ชิ้น ใช้คน 12 คน × 8 ชม.\nAchievement = 1,080 ÷ 1,200 = 90%\nDefect = 18 ÷ 1,080 × 1,000,000 ≈ 16,667 ppm (≈ 1.67%)\nMan-hour/unit = 96 ÷ 1,080 ≈ 0.089 ชม. ≈ 5.3 นาที/ชิ้น',
    en: [['Input-Process-Output', 'ปัจจัยนำเข้า-กระบวนการ-ผลลัพธ์'], ['4M change', 'การเปลี่ยนแปลง 4M'], ['Leading / Lagging indicator', 'ตัวชี้วัดนำ / ตัวชี้วัดตาม'], ['Achievement rate', 'อัตราทำได้ตามเป้า']],
    jp: [['Henkaten', '変化点', 'จุดเปลี่ยนแปลง (4M change) ที่ต้องเฝ้าระวัง']],
    observe: ['บอร์ดหน้าไลน์แสดง KPI อะไร อยู่ในหมวด QCDSM ไหนบ้าง', 'วันนี้มี 4M change อะไรในไลน์ เช่น พนักงานใหม่ ล็อตวัสดุใหม่ ซ่อมเครื่อง'],
    apply: 'เลือก KPI 1 ตัวในแผนก เขียน นิยาม สูตร แหล่งข้อมูล ความถี่ และเจ้าของ ให้ครบ',
    practice: 'ทำตาราง KPI Tree ใน Excel: QCDSM 5 หมวด หมวดละ 1–2 KPI พร้อมสูตร ถ้าใส่ตัวเลข ให้ติดป้ายว่าเป็นข้อมูลจำลองหรือข้อมูลจริง',
    sim: ['หัวหน้าถามว่า "ทำไมเมื่อวานยอดไม่ถึงแผน" ตอบโดยแยกตาม 4M1E และบอกว่าจะเก็บข้อมูลอะไรเพิ่ม', 'สัมภาษณ์งาน: "KPI ที่วิศวกรฝ่ายผลิตควรดูมีอะไรบ้าง และคุณจะใช้มันอย่างไร"'],
    q: [
      { t: 'mcq', lv: 1, q: 'ใน 4M1E ตัว E หมายถึงอะไร', o: ['Energy', 'Environment', 'Engineer', 'Efficiency'], a: 1, why: '4M1E = Man, Machine, Material, Method และ Environment เช่น อุณหภูมิ ความชื้น ฝุ่น แสง' },
      { t: 'mcq', lv: 3, q: 'ผลิต 5,000 ชิ้น เสีย 10 ชิ้น คิดเป็นกี่ ppm', o: ['200 ppm', '2,000 ppm', '20 ppm', '0.2 ppm'], a: 1, why: '10 ÷ 5,000 × 1,000,000 = 2,000 ppm (0.2%)' },
      { t: 'short', lv: 4, q: 'Leading indicator กับ Lagging indicator ต่างกันอย่างไร ยกตัวอย่างอย่างละ 1 ตัวในงานผลิต', model: 'Leading วัดสิ่งที่ทำล่วงหน้าและเปลี่ยนผลได้ เช่น % PM ตามแผน % พนักงานผ่านการอบรม ส่วน Lagging วัดผลที่เกิดแล้ว เช่น % ของเสีย จำนวนอุบัติเหตุ ควรดูทั้งสองแบบ',
        keys: [['Leading = ล่วงหน้า / ป้องกัน', 'ล่วงหน้า', 'ก่อน', 'ป้องกัน', 'pm', 'อบรม'], ['Lagging = ผลที่เกิดแล้ว', 'ผล', 'เกิดแล้ว', 'ของเสีย', 'อุบัติเหตุ'], ['ยกตัวอย่าง', 'เช่น', '%']] }
    ] });

  L({ id: 'stats-basic', track: 'tools', cat: 'Data Analysis & Statistics', kpi: 'data', title: 'สถิติพื้นฐาน: Mean, SD, Variance, Probability และ Normal distribution', min: 6,
    guide: 'ไลน์ A กับไลน์ B มี Cycle time เฉลี่ยเท่ากัน ทำไมไลน์หนึ่งส่งงานไม่ทันบ่อยกว่า?',
    points: [
      'ค่ากลาง: Mean (ค่าเฉลี่ย), Median (ค่ากลางเมื่อเรียงลำดับ ทนต่อ Outlier), Mode (ค่าที่พบบ่อยที่สุด)',
      'การกระจาย: Range = Max − Min, Variance = ค่าเฉลี่ยของกำลังสองของระยะห่างจาก Mean, SD = √Variance มีหน่วยเดียวกับข้อมูล',
      'ข้อมูลตัวอย่าง (Sample) หารด้วย n − 1 (Excel: STDEV.S) ข้อมูลทั้งประชากรหารด้วย n (STDEV.P) งานโรงงานส่วนใหญ่เป็น Sample',
      'Normal distribution เป็นรูประฆัง: ประมาณ 68% / 95% / 99.7% อยู่ในช่วง ±1 / ±2 / ±3 SD และ z = (x − mean) ÷ SD บอกว่าค่านั้นห่างค่าเฉลี่ยกี่ SD',
      'ดู Histogram ก่อนใช้สูตรที่สมมติว่าเป็น Normal: ข้อมูลเบ้ มีสองยอด (มักมาจาก 2 เครื่องหรือ 2 กะ) หรือมี Outlier ต้องแยกวิเคราะห์',
      'ความน่าจะเป็นพื้นฐาน: P(A หรือ B) = P(A) + P(B) − P(A และ B) และถ้าอิสระกัน P(A และ B) = P(A) × P(B) เช่น Rolled FPY ของหลายสถานี'
    ],
    formula: 'Mean x̄ = Σx ÷ n\ns² = Σ(x − x̄)² ÷ (n − 1), s = √s²\nz = (x − x̄) ÷ s\nRolled FPY = FPY₁ × FPY₂ × …',
    example: 'ข้อมูลจำลอง Cycle time 5 ค่า (วินาที): 40, 42, 38, 41, 39\nMean = 200 ÷ 5 = 40\nΣ(x − 40)² = 0 + 4 + 4 + 1 + 1 = 10 → s² = 10 ÷ 4 = 2.5 → s ≈ 1.58 วินาที\nRolled FPY 3 สถานี: 98% × 97% × 99% ≈ 94.1%',
    en: [['Median', 'มัธยฐาน'], ['Variance', 'ความแปรปรวน'], ['Standard deviation', 'ส่วนเบี่ยงเบนมาตรฐาน'], ['Outlier', 'ค่าผิดปกติ'], ['Histogram', 'ฮิสโตแกรม'], ['Rolled throughput yield', 'ผลได้สะสมทุกขั้นตอน']],
    observe: ['เวลาทำงานของพนักงานคนเดียวกันในแต่ละรอบต่างกันมากแค่ไหน', 'ในบันทึกมีข้อมูลไหนที่ดูผิดปกติ (Outlier) และเกิดจากอะไร'],
    apply: 'หา Mean, Median และ SD ของ 6, 8, 7, 9, 30 แล้วอธิบายว่าทำไม Mean กับ Median ต่างกันมาก',
    practice: 'ใน Excel ใส่ข้อมูลจำลอง 30 ค่า ใช้ AVERAGE, MEDIAN, STDEV.S แล้วทำ Histogram (Insert → Chart → Histogram) ติดป้ายว่าเป็นข้อมูลจำลอง',
    sim: ['หัวหน้าเห็นว่า Cycle time เฉลี่ยต่ำกว่า Takt แต่ไลน์ยังรองาน อธิบายด้วย SD และการกระจาย', 'สัมภาษณ์งาน: "ทำไมต้องดูทั้งค่าเฉลี่ยและ SD"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ข้อมูลมี Outlier ค่าใหญ่มาก 1 ค่า ค่ากลางแบบใดสะท้อนข้อมูลส่วนใหญ่ได้ดีกว่า', o: ['Mean', 'Median', 'Range', 'Variance'], a: 1, why: 'Median ไม่ถูกดึงด้วยค่าสุดโต่ง ส่วน Mean ถูกดึงไปทาง Outlier' },
      { t: 'mcq', lv: 3, q: 'สองสถานีต่อกัน FPY 90% ทั้งคู่ Rolled FPY เท่าไร', o: ['90%', '81%', '180%', '95%'], a: 1, why: '0.9 × 0.9 = 0.81 ของดีผ่านทั้งสองสถานีโดยไม่ต้องแก้ 81%' },
      { t: 'short', lv: 4, q: 'Histogram ของขนาดชิ้นงานมีสองยอด แปลว่าอะไรได้บ้าง และควรทำอะไรต่อ', model: 'อาจมีข้อมูลจากสองแหล่งปนกัน เช่น 2 เครื่อง 2 กะ 2 ล็อตวัสดุ หรือ 2 แม่พิมพ์ ควรแยกข้อมูล (Stratify) ตามแหล่งแล้วดูทีละกลุ่ม ก่อนคำนวณ Cpk',
        keys: [['สองแหล่งปนกัน', 'สอง', '2', 'เครื่อง', 'กะ', 'ล็อต', 'แม่พิมพ์'], ['แยกข้อมูล', 'แยก', 'stratif', 'กลุ่ม']] }
    ] });

  L({ id: 'stats-hypo', track: 'tools', cat: 'Data Analysis & Statistics', kpi: 'data', title: 'Sampling, Hypothesis Testing, Correlation และ Regression', min: 7,
    guide: 'หลังทำ Kaizen ของเสียลดจาก 3.0% เหลือ 2.6% ดีขึ้นจริง หรือแค่บังเอิญ?',
    points: [
      'Sampling: สุ่มให้เป็นตัวแทนครอบคลุมทุกกะ เครื่อง และล็อต (Stratified sampling) อย่าเก็บเฉพาะช่วงที่สะดวก ความคลาดเคลื่อนลดลงตาม √n',
      'Hypothesis testing: H0 = ไม่มีความต่าง, H1 = มีความต่าง ถ้า p-value < α (ปกติ 0.05) ปฏิเสธ H0 สรุปว่าต่างอย่างมีนัยสำคัญทางสถิติ',
      'เลือกการทดสอบ: ค่าเฉลี่ย 2 กลุ่มอิสระ = 2-sample t-test, ก่อน/หลังกับชิ้นหรือคนเดิม = Paired t-test, สัดส่วนของเสีย = 2-proportion test, มากกว่า 2 กลุ่ม = ANOVA',
      'Type I error = สรุปว่าดีขึ้นทั้งที่ไม่จริง, Type II error = มองไม่เห็นการปรับปรุงที่มีจริง (มักเพราะข้อมูลน้อยเกินไป)',
      'Correlation (r) อยู่ระหว่าง −1 ถึง 1 บอกความสัมพันธ์เชิงเส้น แต่ไม่บอกเหตุและผล; Regression y = a + bx ใช้ประมาณค่า และ R² บอกสัดส่วนความแปรปรวนที่สมการอธิบายได้',
      'นัยสำคัญทางสถิติไม่เท่ากับความสำคัญทางธุรกิจ ต้องดูขนาดของผลและต้นทุนประกอบด้วย'
    ],
    formula: 'SE ของผลต่างสัดส่วน ≈ √(p̄(1 − p̄)(1/n₁ + 1/n₂))\nz = (p₁ − p₂) ÷ SE\nRegression: y = a + b·x, b = r × (s_y ÷ s_x)\nตัดสิน: p-value < 0.05 → ต่างอย่างมีนัยสำคัญ',
    example: 'ข้อมูลจำลอง: ก่อน 30 เสียจาก 1,000 = 3.0%, หลัง 26 เสียจาก 1,000 = 2.6%\np̄ = 56 ÷ 2,000 = 0.028 → SE ≈ √(0.028 × 0.972 × 0.002) ≈ 0.0074\nz ≈ 0.004 ÷ 0.0074 ≈ 0.54 → p-value ≈ 0.59 (> 0.05)\nสรุป: ยังบอกไม่ได้ว่าดีขึ้นจริง ต้องเก็บข้อมูลเพิ่มหรือดูผลนานขึ้น',
    en: [['Null hypothesis', 'สมมติฐานว่าง'], ['p-value', 'ค่า p'], ['Significance level (α)', 'ระดับนัยสำคัญ'], ['Regression', 'การถดถอย'], ['Coefficient of determination (R²)', 'สัมประสิทธิ์การตัดสินใจ'], ['Stratified sampling', 'การสุ่มแบบแบ่งชั้น']],
    observe: ['ข้อมูลก่อน/หลังปรับปรุงที่แผนกใช้รายงาน เก็บกี่ชิ้น กี่วัน ครอบคลุมทุกกะไหม'],
    apply: 'ตั้ง H0 และ H1 สำหรับคำถาม "จิ๊กใหม่ทำให้เวลาประกอบลดลงหรือไม่" และบอกว่าควรใช้การทดสอบแบบใด',
    practice: 'ใน Excel เปิด Data Analysis ToolPak → t-Test: Two-Sample กับข้อมูลจำลองเวลาประกอบก่อน/หลังอย่างละ 15 ค่า แล้วอ่าน p-value (ติดป้ายว่าข้อมูลจำลอง)',
    sim: ['หัวหน้าอยากประกาศว่า Kaizen ลดของเสียได้ 13% จากข้อมูล 1 สัปดาห์ อธิบายอย่างสุภาพว่าควรพิสูจน์อย่างไรก่อน', 'สัมภาษณ์งาน: "p-value คืออะไร อธิบายให้คนที่ไม่ใช่วิศวกรเข้าใจ"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ทดสอบได้ p-value = 0.03 ที่ α = 0.05 สรุปอย่างไร', o: ['ยอมรับ H0', 'ปฏิเสธ H0 ต่างอย่างมีนัยสำคัญ', 'ข้อมูลผิด', 'ต้องได้ p = 0 เท่านั้น'], a: 1, why: '0.03 < 0.05 จึงปฏิเสธ H0 ว่าไม่มีความต่าง' },
      { t: 'mcq', lv: 3, q: 'วัดเวลาประกอบของพนักงาน 10 คนเดิม ก่อนและหลังใช้จิ๊ก ควรใช้การทดสอบใด', o: ['2-sample t-test', 'Paired t-test', 'c-chart', 'Regression'], a: 1, why: 'คนเดิมวัดสองครั้ง ข้อมูลจับคู่กัน Paired t-test ตัดความต่างระหว่างคนออกไป' },
      { t: 'short', lv: 4, q: 'เก็บข้อมูลแค่ 2 วันแล้วบอกว่า "ไม่มีผลต่าง" มีความเสี่ยงอะไร', model: 'เสี่ยง Type II error คือมีผลจริงแต่ข้อมูลน้อยเกินไปจนมองไม่เห็น และ 2 วันอาจไม่ครอบคลุมกะ ล็อต หรือรุ่น ควรเพิ่มขนาดตัวอย่างและช่วงเวลา',
        keys: [['Type II / ข้อมูลน้อย', 'type ii', 'type 2', 'น้อย', 'ตัวอย่าง'], ['ไม่ครอบคลุม', 'กะ', 'ล็อต', 'ครอบคลุม', 'ตัวแทน'], ['เก็บเพิ่ม', 'เพิ่ม', 'นานขึ้น']] }
    ] });

  L({ id: 'productivity', track: 'ie', cat: 'Production Planning & Control', kpi: 'oee', title: 'Productivity: แรงงาน เครื่องจักร และวัตถุดิบ', min: 5,
    guide: 'ผลิตได้มากขึ้น 10% แต่ใช้คนเพิ่ม 15% แบบนี้ Productivity ดีขึ้นหรือแย่ลง?',
    points: [
      'Productivity = Output ÷ Input ต่างจาก Production (ปริมาณที่ผลิต) ผลิตได้มากขึ้นไม่ได้แปลว่า Productivity ดีขึ้น',
      'Labor productivity = ชิ้นดี ÷ Man-hour หรือ UPPH (Units per person per hour) ต้องกำหนดให้ชัดว่านับ OT และคนสนับสนุนหรือไม่',
      'Machine productivity = ชิ้น ÷ Machine-hour, Utilization = เวลาเดิน ÷ เวลาที่มี ส่วน OEE ดูลึกกว่าว่าเสียไปกับ Availability, Performance, Quality เท่าไร',
      'Material productivity ดูจาก Yield = สิ่งที่ได้ ÷ สิ่งที่ใช้ เศษ (Scrap) และงานแก้ (Rework) ทำให้ Yield ลดลง',
      'Partial productivity ดูทีละ Input, Total factor productivity ดูรวมเป็นเงิน ระวังผลข้างเคียง เช่น ลดคนแล้ว OT เพิ่ม',
      'เปรียบเทียบข้ามช่วงเวลาต้องใช้ Product mix เดียวกัน หรือแปลงเป็น Standard hour ก่อน'
    ],
    formula: 'Productivity = Output ÷ Input\nUPPH = ชิ้นดี ÷ (คน × ชั่วโมง)\nUtilization = Run time ÷ Available time\nYield = Output material ÷ Input material\n% เปลี่ยน = (ใหม่ − เดิม) ÷ เดิม × 100',
    example: 'ข้อมูลจำลอง: เดิม 1,000 ชิ้น / 10 คน / 8 ชม. → UPPH = 12.5\nใหม่ 1,100 ชิ้น (+10%) / 11.5 คน (+15%) / 8 ชม. → UPPH = 1,100 ÷ 92 ≈ 11.96\nProductivity แรงงานลดลงประมาณ 4.3% ทั้งที่ผลิตได้มากขึ้น',
    en: [['Productivity', 'ผลิตภาพ'], ['UPPH (Units per person per hour)', 'ชิ้นต่อคนต่อชั่วโมง'], ['Utilization', 'อัตราการใช้งาน'], ['Yield', 'ผลได้'], ['Standard hour', 'ชั่วโมงมาตรฐาน']],
    observe: ['ไลน์ของคุณวัด Productivity ด้วยตัวชี้วัดอะไร นับคนสนับสนุนและ OT ด้วยไหม'],
    apply: 'ไลน์ใช้เหล็กแผ่น 500 กก. ได้ชิ้นงาน 430 กก. หา Yield และเสนอ 2 วิธีลดเศษ',
    practice: 'ทำตาราง Excel เปรียบเทียบ UPPH, Utilization และ Yield ของ 2 สัปดาห์ (ใช้ข้อมูลจำลอง หรือข้อมูลจริงที่ได้รับอนุญาต และติดป้ายว่าเป็นแบบไหน)',
    sim: ['ผู้จัดการพอใจที่ยอดผลิตเพิ่ม แต่คุณเห็นว่า OT เพิ่มมาก นำเสนอภาพ Productivity ที่ครบกว่าใน 1 นาที', 'สัมภาษณ์งาน: "Production กับ Productivity ต่างกันอย่างไร"'],
    q: [
      { t: 'mcq', lv: 3, q: 'ผลิตชิ้นดี 960 ชิ้น ใช้คน 8 คน ทำงาน 8 ชม. UPPH เท่าไร', o: ['120', '15', '12', '7.5'], a: 1, why: '960 ÷ (8 × 8) = 960 ÷ 64 = 15 ชิ้นต่อคนต่อชั่วโมง' },
      { t: 'mcq', lv: 2, q: 'ใช้วัตถุดิบ 200 กก. ได้ชิ้นงาน 170 กก. Yield เท่าไร', o: ['15%', '85%', '117%', '30%'], a: 1, why: '170 ÷ 200 = 0.85 = 85% อีก 15% เป็นเศษหรือสูญเสีย' },
      { t: 'short', lv: 4, q: 'ทำไมยอดผลิตเพิ่มขึ้นแต่ Productivity อาจลดลง', model: 'Productivity คือ Output ÷ Input ถ้า Input เช่น คน ชั่วโมง OT วัตถุดิบ เพิ่มในสัดส่วนที่มากกว่า Output อัตราส่วนจะลดลง ต้องดูทั้งตัวเศษและตัวส่วน',
        keys: [['Output ÷ Input', 'input', 'หาร', 'อัตราส่วน', 'ต่อ'], ['Input เพิ่มมากกว่า', 'คน', 'ot', 'ชั่วโมง', 'มากกว่า', 'เพิ่ม']] }
    ] });

  L({ id: 'or-queuing', track: 'ie', cat: 'Engineering Calculation', kpi: 'data', title: 'Operations Research: Queuing, Simulation และ Decision Analysis', min: 7,
    guide: 'ถ้าเครื่องตรวจรับงานได้ทันโดยเฉลี่ย ทำไมยังมีงานรอกองหน้าเครื่อง?',
    points: [
      'Operations Research (OR) ใช้แบบจำลองคณิตศาสตร์ช่วยตัดสินใจ: LP/Optimization (จัดสรรทรัพยากร), Queuing (คิว), Simulation (ระบบซับซ้อนหรือมีความสุ่ม), Decision analysis (เลือกทางภายใต้ความไม่แน่นอน)',
      'Queuing: λ = อัตรางานเข้า, μ = อัตราบริการ, ρ = λ ÷ μ (Utilization) เมื่อ ρ เข้าใกล้ 1 คิวและเวลารอพุ่งขึ้นแบบไม่เป็นเส้นตรง',
      'สูตร M/M/1 ใช้ประมาณ: Lq = ρ² ÷ (1 − ρ), Wq = Lq ÷ λ ถ้าเวลาเข้าและเวลาบริการแปรปรวนมาก คิวยิ่งยาว ความแปรปรวนจึงเป็นศัตรูของ Flow',
      'Simulation (Monte Carlo, Discrete-event เช่น Arena, FlexSim, SimPy) ใช้ทดลองเปลี่ยนไลน์ในคอมพิวเตอร์ก่อนลงทุนจริง ต้อง Validate กับข้อมูลจริงก่อนเชื่อผล',
      'Decision analysis: Expected value (EV) = Σ ความน่าจะเป็น × ผลลัพธ์ และ Decision tree ช่วยเทียบทางเลือก เช่น ซ่อมเครื่องเก่า หรือซื้อเครื่องใหม่',
      'Linear Programming ทบทวนได้ในบท AI สัปดาห์ 4 (ใช้ Excel Solver)'
    ],
    formula: 'ρ = λ ÷ μ\nM/M/1: Lq = ρ² ÷ (1 − ρ), Wq = Lq ÷ λ, W = Wq + 1/μ\nEV = Σ pᵢ × ผลลัพธ์ᵢ',
    example: 'ข้อมูลจำลอง: งานเข้า 9 ชิ้น/ชม. เครื่องตรวจได้ 10 ชิ้น/ชม. → ρ = 0.9\nLq = 0.81 ÷ 0.1 = 8.1 ชิ้นรอ, Wq = 8.1 ÷ 9 = 0.9 ชม. (54 นาที)\nถ้าเพิ่มความเร็วเป็น 12 ชิ้น/ชม. → ρ = 0.75 → Lq = 0.5625 ÷ 0.25 = 2.25 ชิ้น, Wq = 0.25 ชม. (15 นาที)',
    en: [['Arrival rate (λ)', 'อัตราการเข้ามา'], ['Service rate (μ)', 'อัตราการให้บริการ'], ['Queue length', 'ความยาวคิว'], ['Discrete-event simulation', 'การจำลองแบบเหตุการณ์ไม่ต่อเนื่อง'], ['Expected value', 'ค่าคาดหมาย'], ['Decision tree', 'แผนภูมิต้นไม้การตัดสินใจ']],
    observe: ['จุดไหนในไลน์มีงานรอกอง (WIP) มากที่สุด และงานเข้ามาสม่ำเสมอหรือมาเป็นก้อน'],
    apply: 'ทางเลือก A ลงทุน 100,000 บาท มีโอกาส 70% ประหยัด 200,000 และ 30% ประหยัด 50,000 หา EV ของผลประหยัดสุทธิ (ตัวเลขสมมติ)',
    practice: 'ใน Excel ทำ Monte Carlo ง่าย ๆ 100 แถว: สุ่มเวลาห่างระหว่างงานเข้าและเวลาบริการด้วย RAND() แล้วคำนวณเวลารอ Wₙ = MAX(0, Wₙ₋₁ + Sₙ₋₁ − Aₙ) เปรียบเทียบเมื่อ ρ ≈ 0.7 กับ 0.95 (ข้อมูลจำลอง)',
    sim: ['หัวหน้าอยากให้เครื่องตรวจทำงาน 100% ของเวลาเพื่อความคุ้มค่า อธิบายว่า Utilization ที่สูงมากทำให้คิวยาวอย่างไร', 'สัมภาษณ์งาน: "จะใช้ Simulation ช่วยตัดสินใจปรับไลน์อย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'งานเข้า 8 ชิ้น/ชม. เครื่องทำได้ 10 ชิ้น/ชม. Utilization (ρ) เท่าไร', o: ['0.8', '1.25', '0.2', '18'], a: 0, why: 'ρ = λ ÷ μ = 8 ÷ 10 = 0.8' },
      { t: 'mcq', lv: 3, q: 'เมื่อ ρ เข้าใกล้ 1 เกิดอะไรกับความยาวคิว', o: ['ลดลงเป็น 0', 'คงที่', 'เพิ่มขึ้นอย่างรวดเร็ว', 'เพิ่มขึ้นเป็นเส้นตรง'], a: 2, why: 'Lq = ρ² ÷ (1 − ρ) ตัวส่วนเข้าใกล้ 0 คิวจึงพุ่งขึ้นอย่างรวดเร็ว' },
      { t: 'short', lv: 4, q: 'คำนวณ EV สุทธิของทางเลือก A ในข้อ Apply และบอกว่าควรตัดสินใจจาก EV อย่างเดียวได้ไหม', model: 'EV ผลประหยัด = 0.7 × 200,000 + 0.3 × 50,000 = 155,000 หักเงินลงทุน 100,000 ได้ EV สุทธิ 55,000 บาท แต่ควรดูความเสี่ยงกรณีแย่ (สุทธิ −50,000) และความน่าเชื่อถือของความน่าจะเป็นด้วย',
        keys: [['155,000', '155'], ['55,000 สุทธิ', '55'], ['ดูความเสี่ยงด้วย', 'เสี่ยง', 'แย่', 'ขาดทุน', '-50', '−50']] }
    ] });

  L({ id: 'maint-mtbf', track: 'ie', cat: 'OEE & TPM', kpi: 'machine', title: 'Maintenance: PM, PdM, CM, AM และ MTBF / MTTR', min: 6,
    guide: 'เครื่องเสียเดือนละ 4 ครั้ง ครั้งละ 30 นาที กับเสีย 1 ครั้งนาน 2 ชั่วโมง แบบไหนแย่กว่า และแก้ต่างกันอย่างไร?',
    points: [
      'Corrective/Breakdown Maintenance (CM) = ซ่อมหลังเสีย, Preventive (PM) = ตามเวลาหรือรอบ, Predictive (PdM) = ตามสภาพจริง เช่น การสั่น อุณหภูมิ กระแส, Autonomous (AM) = พนักงานผลิตดูแลพื้นฐานเอง',
      'MTBF = เวลาเดินรวม ÷ จำนวนครั้งที่เสีย บอกความน่าเชื่อถือ (ยิ่งสูงยิ่งดี) · MTTR = เวลาซ่อมรวม ÷ จำนวนครั้ง บอกความเร็วในการกลับมาเดิน (ยิ่งต่ำยิ่งดี)',
      'Availability ≈ MTBF ÷ (MTBF + MTTR) เชื่อมโดยตรงกับตัว A ใน OEE',
      'แยก MTTR เป็นช่วง: รอช่าง → หาสาเหตุ → รออะไหล่ → ซ่อม → ทดสอบ การลด MTTR มักได้จากการลดเวลารอ ไม่ใช่เวลาซ่อมจริง',
      'Downtime classification: Planned (PM เปลี่ยนรุ่น ประชุม) vs Unplanned (Breakdown, Minor stop, รอวัสดุ) และแยกตามสาเหตุด้วยรหัสมาตรฐาน เพื่อทำ Pareto ได้',
      'Maintenance KPI: MTBF, MTTR, PM compliance (% PM ตามแผน), Breakdown hours, ต้นทุนซ่อม, สัดส่วน PM ต่อ CM'
    ],
    formula: 'MTBF = Operating time ÷ จำนวน Failure\nMTTR = Repair time รวม ÷ จำนวน Failure\nAvailability = MTBF ÷ (MTBF + MTTR)\nPM compliance = PM ที่ทำตามกำหนด ÷ PM ที่วางแผน × 100',
    example: 'ข้อมูลจำลอง 1 เดือน: เวลาเดิน 400 ชม. เสีย 5 ครั้ง ซ่อมรวม 10 ชม.\nMTBF = 400 ÷ 5 = 80 ชม., MTTR = 10 ÷ 5 = 2 ชม.\nAvailability = 80 ÷ 82 ≈ 97.6%\nแยก MTTR 2 ชม. = รอช่าง 40 นาที + รออะไหล่ 50 นาที + ซ่อม 30 นาที → จุดปรับปรุงแรกคือการสำรองอะไหล่',
    en: [['Mean Time Between Failures', 'เวลาเฉลี่ยระหว่างการเสีย'], ['Mean Time To Repair', 'เวลาเฉลี่ยในการซ่อม'], ['Predictive maintenance', 'การบำรุงรักษาเชิงพยากรณ์'], ['Downtime', 'เวลาหยุดเครื่อง'], ['Spare parts', 'อะไหล่สำรอง']],
    jp: [['Hozen', '保全', 'การบำรุงรักษา']],
    observe: ['ใบแจ้งซ่อมบันทึกเวลาเริ่มเสีย เวลาช่างมาถึง และเวลาซ่อมเสร็จแยกกันไหม', 'มีรหัสสาเหตุ Downtime มาตรฐาน หรือเขียนแบบอิสระ'],
    apply: 'เวลาเดิน 200 ชม. เทียบ (ก) เสีย 4 ครั้ง ครั้งละ 30 นาที กับ (ข) เสีย 1 ครั้ง 2 ชม. หา MTBF และ MTTR ของทั้งสองกรณี และบอกว่าแต่ละแบบควรแก้ด้วยวิธีใด',
    practice: 'สร้างแบบฟอร์ม Downtime log ใน Excel: วันที่ เครื่อง เวลาเริ่ม เวลาช่างมาถึง เวลาเสร็จ รหัสสาเหตุ แล้วทำสูตร MTBF/MTTR และ Pareto ตามรหัส (ข้อมูลจำลอง 15 แถว ติดป้ายไว้) หรือลองเครื่องมือ OEE/Loss ใน Portfolio P02',
    sim: ['หัวหน้าช่างบอกว่า "MTTR สูงเพราะเครื่องเก่า" แต่คุณมีข้อมูลว่าเวลาส่วนใหญ่คือรออะไหล่ จะคุยอย่างไรไม่ให้เป็นการโทษกัน', 'สัมภาษณ์งาน: "MTBF กับ MTTR ต่างกันอย่างไร จะปรับปรุงแต่ละตัวอย่างไร"'],
    q: [
      { t: 'mcq', lv: 3, q: 'เครื่องเดิน 300 ชม. เสีย 6 ครั้ง MTBF เท่าไร', o: ['1,800 ชม.', '50 ชม.', '6 ชม.', '0.02 ชม.'], a: 1, why: 'MTBF = 300 ÷ 6 = 50 ชม.' },
      { t: 'mcq', lv: 2, q: 'ติดเซนเซอร์วัดการสั่นของมอเตอร์ แล้วเปลี่ยนลูกปืนเมื่อค่าสั่นเริ่มสูง คือการบำรุงรักษาแบบใด', o: ['Corrective', 'Preventive ตามเวลา', 'Predictive', 'Autonomous'], a: 2, why: 'ใช้สภาพจริงของเครื่องเป็นตัวตัดสินใจ จึงเป็น Predictive maintenance' },
      { t: 'short', lv: 4, q: 'เสนอ 3 วิธีลด MTTR โดยไม่ต้องซื้อเครื่องใหม่', model: 'บันทึกเวลาแยกช่วงเพื่อหาว่ารออะไร, สำรองอะไหล่ที่เสียบ่อยไว้ใกล้ไลน์, ทำคู่มือแก้ปัญหา (Troubleshooting guide) และฝึกช่าง/พนักงาน, ปรับระบบแจ้งเหตุ (Andon) ให้ช่างมาเร็ว',
        keys: [['อะไหล่', 'อะไหล่', 'spare'], ['คู่มือ / ฝึก', 'คู่มือ', 'ฝึก', 'อบรม', 'guide'], ['แจ้งเร็ว / แยกเวลา', 'andon', 'แจ้ง', 'แยก', 'บันทึก']] }
    ] });

  L({ id: 'spc-charts', track: 'ie', cat: 'Quality Control & Quality Engineering', kpi: 'quality', title: 'SPC เชิงลึก: X̄-R, p-chart, c-chart, กฎอ่านกราฟ และ Cpk vs Ppk', min: 7,
    guide: 'จุดทั้งหมดยังอยู่ในเส้นควบคุม แต่ 8 จุดติดกันอยู่เหนือเส้นกลาง ต้องทำอะไรไหม?',
    points: [
      'Control limit (UCL / CL / LCL) คำนวณจากข้อมูลของกระบวนการเอง (±3σ) ไม่ใช่ Spec limit ที่ลูกค้ากำหนด ห้ามเอามาปนกัน',
      'ข้อมูลแบบวัดค่า (Variable): X̄-R (กลุ่มย่อย n = 2–9), X̄-S (n ≥ 10), I-MR (ทีละชิ้น) · ข้อมูลแบบนับ (Attribute): p-chart (สัดส่วนของเสีย), np-chart, c-chart (จำนวนตำหนิต่อหน่วยขนาดเท่ากัน), u-chart',
      'กฎอ่านกราฟที่ใช้บ่อย (Western Electric / Nelson): 1 จุดนอก ±3σ · 2 ใน 3 จุดเกิน 2σ ข้างเดียวกัน · 7–9 จุดติดกันอยู่ข้างเดียวของ CL · 6 จุดขึ้นหรือลงต่อเนื่อง (Trend) = มี Special cause',
      'Common cause = ความแปรปรวนปกติของระบบ ต้องแก้ที่ระบบ · Special cause = มีสาเหตุเฉพาะ ต้องหาและแก้ทันที อย่าปรับเครื่องทุกครั้งที่ค่าขยับ (Over-adjustment ทำให้แปรปรวนมากขึ้น)',
      'Cp/Cpk ใช้ σ ภายในกลุ่มย่อย (ระยะสั้น), Pp/Ppk ใช้ σ รวมทั้งหมด (ระยะยาว) ถ้า Ppk ต่ำกว่า Cpk มาก แปลว่ามีการเลื่อนระหว่างกลุ่มย่อย',
      'ต้องให้กระบวนการอยู่ในการควบคุมก่อน การคำนวณ Capability จึงมีความหมาย ลูกค้ายานยนต์มักต้องการ Cpk ≥ 1.33 และ Ppk ≥ 1.67 ช่วงเริ่มผลิต'
    ],
    formula: 'X̄-R: UCL = X̿ + A₂R̄, LCL = X̿ − A₂R̄, UCL_R = D₄R̄ (n = 5: A₂ = 0.577, D₄ = 2.114, D₃ = 0)\np-chart: p̄ ± 3√(p̄(1 − p̄) ÷ n)\nc-chart: c̄ ± 3√c̄ (ถ้า LCL ติดลบใช้ 0)',
    example: 'ข้อมูลจำลอง p-chart: p̄ = 0.02 ตรวจวันละ n = 500\n√(0.02 × 0.98 ÷ 500) ≈ 0.00626 → UCL ≈ 0.02 + 0.0188 = 3.88%, LCL ≈ 0.12%\nวันหนึ่งเสีย 22 ชิ้น = 4.4% เกิน UCL → หา Special cause\nc-chart: ตำหนิเฉลี่ย 4 จุด/แผ่น → UCL = 4 + 3 × 2 = 10, LCL = 4 − 6 < 0 → ใช้ 0',
    en: [['Common cause / Special cause', 'สาเหตุทั่วไป / สาเหตุพิเศษ'], ['Rational subgroup', 'กลุ่มย่อยที่มีเหตุผล'], ['Attribute data', 'ข้อมูลแบบนับ'], ['Out of control', 'อยู่นอกการควบคุม'], ['Over-adjustment', 'การปรับแต่งมากเกินไป'], ['Process performance (Ppk)', 'สมรรถนะกระบวนการระยะยาว']],
    observe: ['มี Control chart ที่ไลน์ไหม ใครเป็นคนบันทึก และเมื่อจุดออกนอกเส้นทำอะไรต่อ (มี OCAP หรือไม่)'],
    apply: 'ข้อมูลจำลอง c-chart: รอยขีดข่วนเฉลี่ย 9 จุดต่อตู้ หา UCL และ LCL',
    practice: 'ใน Excel ทำ p-chart จากข้อมูลจำลอง 20 วัน (n = 200 ต่อวัน) คำนวณ p̄, UCL, LCL แล้ววาดกราฟเส้น ติดป้ายว่าข้อมูลจำลอง',
    sim: ['พนักงานปรับเครื่องทุกครั้งที่ค่าวัดขยับเล็กน้อย อธิบายเรื่อง Over-adjustment และเสนอให้ใช้ Control chart ตัดสิน', 'สัมภาษณ์งาน: "Control limit กับ Spec limit ต่างกันอย่างไร" และ "Cpk กับ Ppk ต่างกันอย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'นับจำนวนจุดตำหนิบนแผ่นเหล็กขนาดเท่ากันทุกแผ่น ควรใช้ Control chart แบบใด', o: ['X̄-R', 'p-chart', 'c-chart', 'I-MR'], a: 2, why: 'นับจำนวนตำหนิต่อหน่วยที่ขนาดคงที่ ใช้ c-chart' },
      { t: 'mcq', lv: 3, q: '8 จุดติดกันอยู่เหนือ CL แต่ไม่เกิน UCL หมายความว่าอย่างไร', o: ['ปกติ ไม่ต้องทำอะไร', 'มีสัญญาณ Special cause ค่าเฉลี่ยอาจเลื่อน ควรหาสาเหตุ', 'ต้องหยุดผลิตทันทีทุกกรณี', 'ต้องขยาย Control limit'], a: 1, why: 'ตามกฎ Run rule จุดติดกันข้างเดียวกันหลายจุดบ่งชี้ว่าค่าเฉลี่ยเลื่อน แม้ไม่มีจุดออกนอกเส้น' },
      { t: 'short', lv: 4, q: 'Control limit กับ Spec limit ต่างกันอย่างไร', model: 'Control limit คำนวณจากข้อมูลกระบวนการ (±3σ) บอกว่ากระบวนการเสถียรหรือไม่ ส่วน Spec limit มาจากลูกค้าหรือแบบ บอกว่าชิ้นงานใช้ได้หรือไม่ กระบวนการอาจ In control แต่ผลิตของนอกสเปกได้',
        keys: [['Control = จากกระบวนการ', 'กระบวนการ', 'ข้อมูล', '3σ', '3 sigma', 'เสถียร'], ['Spec = จากลูกค้า/แบบ', 'ลูกค้า', 'แบบ', 'drawing', 'ใช้ได้']] }
    ] });

  L({ id: 'coq-8d', track: 'ie', cat: 'Quality Control & Quality Engineering', kpi: 'quality', title: 'QA vs QC, การจัดระดับของเสีย, Cost of Quality และ CAPA / 8D', min: 6,
    guide: 'ทำไมการจ่ายเงินเพื่อป้องกันของเสียมักถูกกว่าการตรวจให้เข้มขึ้น?',
    points: [
      'QC (Quality Control) = ตรวจจับของเสียในผลิตภัณฑ์ (ตรวจรับ ตรวจระหว่างผลิต ตรวจขั้นสุดท้าย) · QA (Quality Assurance) = สร้างระบบให้มั่นใจว่าจะไม่เกิด (มาตรฐาน กระบวนการ Audit)',
      'จัดระดับของเสีย: Critical (ความปลอดภัย/กฎหมาย), Major (ใช้งานไม่ได้ หรือลูกค้าจะร้องเรียน), Minor (ไม่กระทบการใช้งาน) ใช้กำหนดระดับการตรวจและการตอบสนอง · Defect (จุดตำหนิ) ต่างจาก Defective (ชิ้นเสีย)',
      'Cost of Quality 4 กลุ่ม: Prevention (อบรม FMEA Poka-yoke), Appraisal (ตรวจ วัด สอบเทียบ), Internal failure (Scrap Rework ก่อนส่ง), External failure (Claim คืนสินค้า เสียชื่อเสียง) ยิ่งพบช้ายิ่งแพง',
      'Correction = แก้ของเสียตรงหน้า · Corrective Action (CA) = แก้สาเหตุไม่ให้เกิดซ้ำ · Preventive Action (PA) = ป้องกันปัญหาที่ยังไม่เกิด รวมเรียกว่า CAPA',
      '8D: D0 เตรียม · D1 ตั้งทีม · D2 อธิบายปัญหา (5W2H, Is / Is not) · D3 กักกัน · D4 หา Root cause · D5 เลือกวิธีแก้ · D6 ทำและยืนยันผล · D7 ป้องกันเกิดซ้ำ (แก้มาตรฐาน FMEA Control plan) · D8 ปิดงานและขอบคุณทีม',
      'หา Root cause ทั้ง 2 ทาง: ทำไมเกิด (Occurrence) และทำไมตรวจไม่เจอจนหลุดถึงลูกค้า (Escape / Detection)'
    ],
    formula: 'COQ = Prevention + Appraisal + Internal failure + External failure\nCOPQ (Cost of poor quality) = Internal + External failure\nกฎ 1-10-100: แก้ที่ต้นทาง 1 → ในโรงงาน 10 → ที่ลูกค้า 100 (สัดส่วนโดยประมาณ ไม่ใช่ค่าตายตัว)',
    example: 'ข้อมูลจำลองต่อเดือน: อบรมและ Poka-yoke 20,000 · ตรวจและสอบเทียบ 60,000 · Scrap/Rework 90,000 · Claim ลูกค้า 130,000 บาท\nCOQ = 300,000 บาท โดยเป็น Failure 220,000 (≈ 73%)\nถ้าเพิ่ม Prevention 30,000 แล้ว Failure ลดลงมากกว่านั้นก็คุ้ม แต่ต้องวัดผลจริงก่อนรายงานว่าประหยัด',
    en: [['Quality Assurance / Quality Control', 'การประกันคุณภาพ / การควบคุมคุณภาพ'], ['Containment', 'การกักกัน'], ['Corrective action', 'การแก้ไขที่สาเหตุ'], ['Cost of poor quality', 'ต้นทุนจากคุณภาพไม่ดี'], ['Escape point', 'จุดที่ของเสียหลุด']],
    jp: [['Fuguai', '不具合', 'ข้อบกพร่อง ความผิดปกติ']],
    observe: ['เมื่อมีของเสียหลุด แผนกทำ 8D หรือรายงานรูปแบบไหน และมีส่วน "ทำไมตรวจไม่เจอ" ไหม'],
    apply: 'จัดค่าใช้จ่ายต่อไปนี้เข้า 4 กลุ่ม COQ: สอบเทียบเวอร์เนีย · คัดแยกของที่ลูกค้าส่งคืน · ทำ PFMEA · เจียรแก้ชิ้นงานในไลน์',
    practice: 'เขียน 8D ฝึกจากกรณีสมมติ "ลูกค้าพบสกรูหลวม 3 ชิ้น" ให้ครบ D2–D7 ใน 1 หน้า (ระบุว่าเป็นกรณีสมมติ ไม่ใช่ข้อมูลจริง)',
    sim: ['ลูกค้าโทรมาแจ้งของเสีย หัวหน้าให้คุณทำ D3 ภายใน 24 ชม. วางแผนกักกันว่าต้องตรวจที่ไหนบ้าง (สต็อกโรงงาน ระหว่างขนส่ง ที่ลูกค้า)', 'สัมภาษณ์งาน: "Correction กับ Corrective action ต่างกันอย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ค่าสอบเทียบเครื่องมือวัดจัดอยู่ใน COQ กลุ่มใด', o: ['Prevention', 'Appraisal', 'Internal failure', 'External failure'], a: 1, why: 'การตรวจ วัด และสอบเทียบเป็นค่าใช้จ่ายเพื่อประเมินคุณภาพ (Appraisal)' },
      { t: 'mcq', lv: 2, q: 'ใน 8D ขั้นตอนใดคือการกักกันไม่ให้ของเสียไปถึงลูกค้าเพิ่ม', o: ['D1', 'D3', 'D5', 'D8'], a: 1, why: 'D3 = Interim containment action กักกันและคัดแยกทันทีระหว่างรอหาสาเหตุ' },
      { t: 'short', lv: 4, q: 'Correction กับ Corrective action ต่างกันอย่างไร ยกตัวอย่าง', model: 'Correction คือแก้ของที่เสียตรงหน้า เช่น ขันสกรูที่หลวมให้แน่น ส่วน Corrective action คือแก้ที่สาเหตุไม่ให้เกิดซ้ำ เช่น เปลี่ยนเป็นไขควงควบคุมแรงบิดพร้อมตัวนับ แล้วแก้ WI และ PFMEA',
        keys: [['Correction = แก้ของตรงหน้า', 'ตรงหน้า', 'ชิ้น', 'ของเสีย', 'ขัน'], ['Corrective = แก้สาเหตุ', 'สาเหตุ', 'เกิดซ้ำ', 'root'], ['ตัวอย่าง', 'เช่น']] }
    ] });

  L({ id: 'mfg-tech', track: 'ie', cat: 'Machine & Automation', kpi: 'process', title: 'เทคโนโลยีการผลิต: Machining, Injection, Stamping, Welding, Assembly และ Conveyor', min: 7,
    guide: 'ถ้าต้องผลิตชิ้นงาน 100,000 ชิ้นต่อเดือน จะเลือกกระบวนการขึ้นรูปแบบใด และพารามิเตอร์ไหนคุมคุณภาพ?',
    points: [
      'Machining (กลึง กัด เจาะ เจียร): ตัดเนื้อวัสดุออก แม่นยำสูง พารามิเตอร์หลัก Cutting speed, Feed, Depth of cut, สภาพมีดตัด ปัญหาที่พบ: มีดสึก ขนาดเพี้ยน ผิวหยาบ',
      'Injection molding (ฉีดพลาสติก): หลอม → ฉีด → ย้ำ → หล่อเย็น → ปลดชิ้นงาน พารามิเตอร์: อุณหภูมิหลอม แรงดันฉีด/ย้ำ เวลาหล่อเย็น ข้อบกพร่อง: Short shot, Flash, Sink mark, Warpage และเวลาหล่อเย็นมักเป็นส่วนใหญ่ของ Cycle time',
      'Stamping (ปั๊มโลหะแผ่น): ตัด เจาะ ดัด ขึ้นรูปด้วยแม่พิมพ์ เช่น Progressive die เร็วมาก เหมาะงานจำนวนมาก ปัญหา: Burr, Crack, Springback, แม่พิมพ์สึก ต้องมีระบบป้องกันมือ (Two-hand control, Light curtain)',
      'Welding: MIG/MAG, TIG, Spot, Brazing (ใช้มากกับท่อทองแดงในคอมเพรสเซอร์และแอร์) พารามิเตอร์: กระแส แรงดัน ความเร็ว แก๊สปกคลุม ข้อบกพร่อง: Porosity, รอยไม่ซึม, รั่ว ตรวจด้วย Leak test',
      'Assembly line และ Conveyor: แบบ Manual / Semi-auto / Auto, Conveyor แบบ Belt, Roller, Pallet ต้องคุม Takt, Poka-yoke และแรงขัน (Torque) ระบบอัตโนมัติใช้ PLC Sensor และ Robot',
      'เลือกกระบวนการจาก: วัสดุ รูปร่าง ปริมาณ ความแม่นยำ และเทียบต้นทุนแม่พิมพ์ (Fixed cost) กับต้นทุนต่อชิ้น (Variable cost) ด้วยจุดคุ้มทุน'
    ],
    formula: 'จุดคุ้มทุนระหว่าง 2 กระบวนการ: Q* = (FC₂ − FC₁) ÷ (VC₁ − VC₂)\nเวลาตัด (กลึง) ≈ ความยาวตัด ÷ (Feed × รอบต่อนาที)',
    example: 'ข้อมูลจำลอง: Machining ไม่ต้องทำแม่พิมพ์ (FC = 0) ต้นทุน 25 บาท/ชิ้น · Stamping ค่าแม่พิมพ์ 300,000 บาท ต้นทุน 5 บาท/ชิ้น\nQ* = 300,000 ÷ (25 − 5) = 15,000 ชิ้น → ถ้าผลิตมากกว่า 15,000 ชิ้น Stamping ถูกกว่า',
    en: [['Cutting speed / Feed', 'ความเร็วตัด / อัตราป้อน'], ['Injection molding', 'การฉีดขึ้นรูป'], ['Progressive die', 'แม่พิมพ์ต่อเนื่อง'], ['Brazing', 'การบัดกรีแข็ง'], ['Torque', 'แรงบิด'], ['Leak test', 'การทดสอบรั่ว']],
    jp: [['Kanagata', '金型', 'แม่พิมพ์']],
    observe: ['ในโรงงานมีกระบวนการไหนจากรายการนี้บ้าง และแต่ละกระบวนการมีพารามิเตอร์อะไรระบุใน WI หรือ Control plan'],
    apply: 'เลือก 1 กระบวนการในโรงงานที่ฝึกงาน เขียนพารามิเตอร์ที่คุม 3 ตัว ข้อบกพร่องที่พบ 2 แบบ และวิธีตรวจ',
    practice: 'ทำ Process card 1 หน้า: ชื่อกระบวนการ · Input → พารามิเตอร์ → Output · ข้อบกพร่องหลัก · วิธีตรวจ (ใช้ความรู้ทั่วไป ไม่ใส่ข้อมูลลับของบริษัท)',
    sim: ['ชิ้นงานฉีดพลาสติกเกิด Short shot เพิ่มขึ้นช่วงบ่าย ไล่หาสาเหตุด้วย 4M1E', 'สัมภาษณ์งาน: "จะเลือกระหว่าง Machining กับ Stamping สำหรับชิ้นงานใหม่อย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'Short shot และ Sink mark เป็นข้อบกพร่องของกระบวนการใด', o: ['Stamping', 'Injection molding', 'Welding', 'Machining'], a: 1, why: 'Short shot = พลาสติกเติมแม่พิมพ์ไม่เต็ม, Sink mark = ผิวยุบจากการหดตัว เป็นปัญหาของงานฉีดพลาสติก' },
      { t: 'mcq', lv: 3, q: 'แม่พิมพ์ 200,000 บาท ต้นทุน 4 บาท/ชิ้น เทียบกับวิธีที่ไม่ต้องใช้แม่พิมพ์ 24 บาท/ชิ้น จุดคุ้มทุนคือกี่ชิ้น', o: ['8,333', '10,000', '50,000', '20,000'], a: 1, why: '200,000 ÷ (24 − 4) = 10,000 ชิ้น' },
      { t: 'short', lv: 4, q: 'งาน Brazing ท่อทองแดงในคอมเพรสเซอร์ ควรคุมพารามิเตอร์และตรวจอะไรบ้าง', model: 'คุมอุณหภูมิหรือความแรงไฟ เวลาให้ความร้อน ชนิดและปริมาณลวดเติม ความสะอาดผิวท่อ แก๊สไนโตรเจนกันออกไซด์ภายใน แล้วตรวจด้วยสายตาและ Leak test (เช่น Helium หรือแรงดัน)',
        keys: [['ความร้อน/เวลา', 'อุณหภูมิ', 'ความร้อน', 'เวลา', 'ไฟ'], ['วัสดุเติม/ความสะอาด', 'ลวด', 'สะอาด', 'flux', 'ไนโตรเจน'], ['Leak test', 'leak', 'รั่ว', 'helium', 'ฮีเลียม']] }
    ] });

  L({ id: 'proj-charter', track: 'ie', cat: 'Communication & Reporting', kpi: 'pm', title: 'โครงการปรับปรุง: Problem statement, Charter, Baseline และ Cost-benefit', min: 6,
    guide: 'โปรเจกต์ที่ดีเริ่มจากคำถามแบบไหน และจะพิสูจน์ผลให้ผู้จัดการเชื่อได้อย่างไร?',
    points: [
      'Problem statement ที่ดีบอก อะไร ที่ไหน เมื่อไร เท่าไร กระทบอะไร โดยยังไม่ใส่สาเหตุหรือวิธีแก้ เช่น "ไลน์ A มีรอยขีดข่วน 2.4% ช่วง ก.ย.–ต.ค. สูงกว่าเป้า 1%" (ตัวอย่างสมมติ)',
      'Project charter: ปัญหา · เป้าหมายแบบ SMART · ขอบเขต (ทำ/ไม่ทำ) · ทีมและบทบาท · Timeline · KPI · ความเสี่ยง และควรได้รับอนุมัติก่อนเริ่ม',
      'Data collection plan: นิยาม KPI วิธีวัด ใครเก็บ ความถี่ จำนวน ตรวจระบบวัดก่อน (MSA) และแยกข้อมูลจริงกับข้อมูลประมาณการให้ชัด',
      'Baseline = ผลก่อนปรับปรุงในช่วงเวลาที่พอ (เช่น 4 สัปดาห์) หลังปรับปรุงเก็บช่วงเวลาเท่ากันเพื่อเทียบ และติดตามต่อว่ายั่งยืน',
      'Cost-benefit: ต้นทุน (เงินลงทุน เวลาคน) เทียบผลประโยชน์ (เวลา ของเสีย พลังงาน) แยก Hard saving (เป็นเงินจริง ฝ่ายบัญชียืนยันได้) กับ Soft saving (ประมาณการ) ห้ามรายงานผลประมาณการว่าเป็นผลจริง',
      'รายงานและนำเสนอตามลำดับ: ปัญหา → ข้อมูล → สาเหตุ → การแก้ → ผล → มาตรฐาน → ขั้นต่อไป ใช้ A3 หน้าเดียวและกราฟก่อน/หลัง'
    ],
    formula: 'SMART = Specific, Measurable, Achievable, Relevant, Time-bound\nPayback (เดือน) = เงินลงทุน ÷ ผลประหยัดต่อเดือน\nNet benefit ปีแรก = ผลประหยัด 12 เดือน − เงินลงทุน',
    example: 'กรณีสมมติ: ทำจิ๊กลดเวลาเปลี่ยนรุ่น ลงทุน 15,000 บาท\nBaseline 4 สัปดาห์: เปลี่ยนรุ่นเฉลี่ย 40 นาที · หลังทำ 4 สัปดาห์: 28 นาที (ตัวเลขสมมติ)\nเปลี่ยนรุ่น 60 ครั้ง/เดือน → ลด 720 นาที = 12 ชม. × 600 บาท/ชม. (ประมาณการ) = 7,200 บาท/เดือน\nPayback ≈ 2.1 เดือน (เป็น Soft saving จนกว่าฝ่ายการเงินยืนยัน)',
    en: [['Problem statement', 'ข้อความระบุปัญหา'], ['Project charter', 'กฎบัตรโครงการ'], ['Scope', 'ขอบเขต'], ['Baseline', 'ค่าก่อนปรับปรุง'], ['Hard / Soft saving', 'ผลประหยัดจริง / ผลประหยัดประมาณการ'], ['Stakeholder', 'ผู้มีส่วนได้ส่วนเสีย']],
    observe: ['โปรเจกต์ที่พี่เลี้ยงทำอยู่มี Baseline และเป้าหมายเป็นตัวเลขไหม และใครเป็นคนอนุมัติ'],
    apply: 'เขียน Problem statement 1 ข้อจากสิ่งที่เห็นในไลน์ (ไม่ใส่สาเหตุ) และเป้าหมายแบบ SMART 1 ข้อ',
    practice: 'ทำ Project charter 1 หน้าสำหรับโปรเจกต์ฝึกงานของคุณ ช่องตัวเลขที่ยังไม่มีให้เขียนว่า "รอข้อมูล" แทนการเดา',
    sim: ['นำเสนอผู้จัดการ 3 นาทีเพื่อขออนุมัติโปรเจกต์ และตอบคำถาม "จะรู้ได้อย่างไรว่าได้ผลจริง"', 'สัมภาษณ์งาน: "เล่าโปรเจกต์ปรับปรุงที่คุณทำ ตามลำดับ ปัญหา → ข้อมูล → การแก้ → ผล" (ใช้เฉพาะเรื่องจริงของคุณ)'],
    q: [
      { t: 'mcq', lv: 2, q: 'ข้อใดเป็น Problem statement ที่ดีที่สุด', o: ['พนักงานไม่ตั้งใจทำงานจึงเกิดของเสีย', 'ต้องซื้อเครื่องใหม่', 'ไลน์ B ของเสียรอยบุบ 3.1% ใน ต.ค. สูงกว่าเป้า 1.5%', 'คุณภาพไม่ดี'], a: 2, why: 'บอกอะไร ที่ไหน เมื่อไร เท่าไร เทียบเป้า โดยไม่ใส่สาเหตุหรือวิธีแก้ล่วงหน้า' },
      { t: 'mcq', lv: 2, q: 'ผลประหยัดที่คำนวณจากเวลาที่ลดลงคูณค่าแรงประมาณ แต่ไม่ได้ลดคนหรือ OT จริง ควรรายงานเป็นอะไร', o: ['Hard saving', 'Soft saving (ประมาณการ)', 'กำไรสุทธิ', 'ไม่ต้องรายงาน'], a: 1, why: 'ยังไม่ใช่เงินที่ลดลงจริงในบัญชี จึงเป็น Soft saving และต้องติดป้ายให้ชัด' },
      { t: 'short', lv: 4, q: 'ทำไมต้องเก็บ Baseline ก่อนเริ่มปรับปรุง', model: 'เพื่อมีค่าก่อนปรับปรุงไว้เปรียบเทียบอย่างยุติธรรม ถ้าไม่มี Baseline จะพิสูจน์ไม่ได้ว่าผลดีขึ้นจริงหรือเพราะปัจจัยอื่น และใช้ตั้งเป้าหมายที่เป็นตัวเลขได้',
        keys: [['เปรียบเทียบก่อน/หลัง', 'เปรียบเทียบ', 'ก่อน', 'หลัง', 'เทียบ'], ['พิสูจน์ผลจริง', 'พิสูจน์', 'จริง', 'หลักฐาน'], ['ตั้งเป้า', 'เป้า']] }
    ] });

  /* ---------- The map: sections → topics (one topic per week) ---------- */
  const T = (t, topics, ls, go) => ({ t, topics, ls: ls || [], go });
  C.ieMap = [
    { n: '00', name: 'พื้นฐานวิศวกรรมอุตสาหการ', subs: [
      T('บทบาทวิศวกร IE และระบบการผลิต', ['บทบาท IE', 'Manufacturing system', 'QCDSM'], ['ie-intro']),
      T('IPO, 4M1E / 5M1E และ KPI', ['Input-Process-Output', '4M1E / 5M1E', 'QCDSM', 'KPI'], ['ie-4m-kpi']),
      T('การแก้ปัญหาและการปรับปรุงต่อเนื่อง', ['Problem solving', 'PDCA', 'Continuous improvement', 'A3'], ['kaizen', 'a3-report'])
    ] },
    { n: '01', name: 'คณิตศาสตร์และสถิติสำหรับวิศวกร', subs: [
      T('สถิติเชิงพรรณนา ความน่าจะเป็น และ Normal distribution', ['Mean / Median / Mode', 'SD / Variance', 'Probability', 'Normal distribution'], ['stats-basic', 'ai-w03']),
      T('Sampling, Hypothesis testing, Correlation / Regression', ['Sampling', 'Hypothesis testing', 'Correlation', 'Regression', 'Statistical process analysis'], ['stats-hypo'])
    ] },
    { n: '02', name: 'วิศวกรรมอุตสาหการ (IE)', subs: [
      T('Work Study: Method, Motion และ Time Study', ['Method study', 'Motion study', 'Stopwatch', 'Rating / Allowance', 'Standard time'], ['method-study', 'time-study', 'work-sampling', 'pts-most', 'standard-work']),
      T('Productivity: แรงงาน เครื่องจักร วัตถุดิบ', ['Labor productivity', 'Machine productivity', 'Material yield'], ['productivity']),
      T('Line Balancing', ['Cycle time / Takt time', 'Bottleneck', 'Workload', 'Yamazumi', 'Line efficiency', 'Operator balancing'], ['cycle-takt', 'line-balancing', 'toc-bottleneck']),
      T('เครื่องมือ IE', ['Pareto', 'Fishbone', '5 Why', 'Flow process chart', 'Spaghetti diagram', 'ECRS', 'VSM'], ['qc-tools', 'method-study', 'vsm']),
      T('Facility & Layout', ['Plant layout', 'Material handling', 'Ergonomics', 'Safety'], ['layout-mh', 'ergonomics-safety']),
      T('Lean Manufacturing', ['7/8 Wastes', '5S', 'Kaizen', 'JIT / Kanban', 'One piece flow', 'Poka-yoke', 'SMED'], ['seven-wastes', 'five-s', 'jit-kanban', 'poka-yoke', 'smed']),
      T('Operations Research', ['Linear programming', 'Optimization', 'Simulation', 'Queuing', 'Decision analysis'], ['or-queuing', 'ai-w04'])
    ] },
    { n: '03', name: 'วิศวกรรมกระบวนการ (Process Engineering)', subs: [
      T('พื้นฐานกระบวนการ', ['Process flow', 'Process mapping', 'Process parameter', 'Process capability', 'Standardization'], ['standard-work', 'compressor-process', 'spc']),
      T('การวิเคราะห์กระบวนการ', ['PFD / OPC', 'Bottleneck', 'Cycle time', 'Downtime', 'Root cause', 'Variation'], ['method-study', 'toc-bottleneck', 'qc-tools']),
      T('การปรับปรุงกระบวนการ', ['PDCA', 'DMAIC', 'Kaizen', 'ECRS', 'Cost reduction', 'Energy saving'], ['kaizen', 'six-sigma', 'cost-roi', 'energy']),
      T('คุณภาพและความเสี่ยงของกระบวนการ', ['PFMEA / DFMEA', 'Control plan', 'SOP / WI', 'Change management'], ['pfmea', 'dfmea', 'control-plan-msa', 'eci-bom']),
      T('เทคโนโลยีกระบวนการและ Automation', ['PLC', 'Sensor / Actuator', 'Pneumatic / Hydraulic', 'Robotics', 'Industry 4.0'], ['plc-01', 'plc-02', 'plc-07'])
    ] },
    { n: '04', name: 'วิศวกรรมการผลิต (Production Engineering)', subs: [
      T('การวางแผนและควบคุมการผลิต (PP&C)', ['MPS / MRP', 'BOM', 'Inventory / WIP', 'Capacity', 'Lead time'], ['capacity', 'forecast-mrp', 'inventory-eoq']),
      T('เครื่องจักรและอุปกรณ์: OEE และ MTBF / MTTR', ['Utilization', 'OEE (A / P / Q)', 'MTBF / MTTR', 'Downtime classification'], ['oee', 'maint-mtbf']),
      T('การบำรุงรักษา (Maintenance & TPM)', ['PM / PdM / CM / AM', 'TPM', 'Maintenance KPI'], ['tpm', 'maint-mtbf']),
      T('เทคโนโลยีการผลิต', ['Machining', 'Injection molding', 'Stamping', 'Welding / Brazing', 'Assembly line', 'Conveyor'], ['mfg-tech', 'compressor-structure']),
      T('การปรับปรุงการผลิตและงานรุ่นใหม่', ['New model', 'Action plan', 'Production improvement'], ['new-model', 'action-plan'])
    ] },
    { n: '05', name: 'การควบคุมคุณภาพ (QC)', subs: [
      T('พื้นฐาน QA / QC และ Cost of Quality', ['QA vs QC', 'Defect classification', 'Cost of quality'], ['coq-8d']),
      T('QC 7 Tools', ['Check sheet', 'Pareto', 'Fishbone', 'Histogram', 'Scatter', 'Control chart', 'Stratification'], ['qc-tools']),
      T('SPC และ Process capability', ['UCL / CL / LCL', 'X̄-R', 'p / c chart', 'Cp / Cpk / Ppk'], ['spc', 'spc-charts']),
      T('MSA: Gage R&R', ['Accuracy / Precision', 'Repeatability / Reproducibility', 'Gage R&R', 'Bias / Linearity / Stability'], ['control-plan-msa']),
      T('การแก้ปัญหาคุณภาพ: 8D และ CAPA', ['8D', '5 Why', 'Root cause analysis', 'Corrective / Preventive action'], ['coq-8d', 'iatf', 'a3-report']),
      T('ระบบบริหารคุณภาพ (QMS)', ['ISO 9001', 'IATF 16949', 'APQP', 'PPAP', 'FMEA / CP / MSA / SPC'], ['iatf', 'apqp', 'ppap'])
    ] },
    { n: '06', name: 'ข้อมูลและซอฟต์แวร์', subs: [
      T('Excel สำหรับวิศวกร', ['Formulas', 'Pivot table', 'Charts', 'Power Query'], ['data-excel']),
      T('Power BI และ Dashboard', ['Data model', 'DAX', 'Dashboard design']),
      T('Minitab สำหรับสถิติและ SPC', ['Graphical summary', 'Control chart', 'Capability', 'Gage R&R', 'Hypothesis test']),
      T('Python และ SQL สำหรับข้อมูลการผลิต', ['Pandas', 'NumPy', 'Matplotlib', 'SQL'], [], 'aiweek'),
      T('CAD และ Simulation', ['AutoCAD', 'SolidWorks', 'Arena', 'Digital twin'], ['cad-setup'])
    ] },
    { n: '07', name: 'ทักษะโครงการและทักษะวิชาชีพ', subs: [
      T('นิยามปัญหา Charter Baseline และ Cost-benefit', ['Problem definition', 'Data collection', 'Project charter', 'Baseline', 'Cost-benefit'], ['proj-charter', 'cost-roi']),
      T('รายงาน การนำเสนอ และการสื่อสาร', ['Report writing', 'Presentation', 'A3', 'Horenso'], ['a3-report', 'horenso']),
      T('ภาษาอังกฤษและการสัมภาษณ์งาน', ['English for work', 'TOEIC', 'Interview'], ['en-work', 'en-toeic'], 'interview')
    ] },
    { n: '08', name: 'โปรเจกต์ในโลกจริง', subs: [
      T('โปรเจกต์ Line balancing / ลด Cycle time', ['Line balancing', 'Cycle time reduction', 'Standard time'], ['line-balancing'], 'portfolio-p01'),
      T('โปรเจกต์ OEE, Downtime และ MTTR / MTBF dashboard', ['OEE improvement', 'Downtime analysis', 'MTTR / MTBF dashboard', 'Energy'], ['oee', 'maint-mtbf'], 'portfolio-p02'),
      T('โปรเจกต์ลดของเสียด้วย DOE', ['Defect reduction', 'DOE', 'Capacity analysis'], ['six-sigma'], 'portfolio-p03'),
      T('โปรเจกต์ PFMEA และ Control plan', ['PFMEA', 'Control plan', 'Poka-yoke'], ['pfmea', 'poka-yoke'], 'portfolio-p04')
    ] }
  ];
})(window.IEC);
