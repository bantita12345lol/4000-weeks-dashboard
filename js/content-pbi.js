/* Power BI track: Power Query → Data modeling (star schema) → DAX (foundations, CALCULATE, iterators, time intelligence, advanced) → Dashboard design.
   Examples use one simulated manufacturing model (yield, OEE, defects). All numbers are simulated for practice. */
(function (C) {
  C.tracks.push({ id: 'pbi', name: 'Power BI: Dashboard, Data Model และ DAX', en: 'Power BI for manufacturing & risk reporting', desc: 'Power Query, Star schema, DAX ตั้งแต่พื้นฐานถึง CALCULATE / Time intelligence และการออกแบบ Dashboard Yield, OEE, ของเสีย' });
  C.categories.splice(C.categories.indexOf('Other Skills'), 0, 'Power BI & DAX');
  C.pbiModel = 'โมเดลฝึก (ข้อมูลจำลอง)\nFact: Production[Date, LineID, ProductID, Shift, PlannedMin, DowntimeMin, IdealCT_s, Input, Output, Good]\nFact: DefectLog[Date, LineID, ProductID, DefectCode, Qty]\nDim: \'Date\'[Date, Year, MonthNo, Month, Week], Line[LineID, LineName, Area], Product[ProductID, Model, Family], Defect[DefectCode, DefectName, Category]\nความสัมพันธ์: ทุก Dim → Fact แบบ 1 : * ทิศทางกรองทางเดียว (Single)';
  const L = (o) => C.lessons.push(Object.assign({ track: 'pbi', cat: 'Power BI & DAX', kpi: 'data', min: 20 }, o));

  L({ id: 'pbi-01', title: 'Power BI 1 · ภาพรวมการทำงาน และ Power Query',
    guide: 'ข้อมูล Yield ที่ไลน์ส่งมาเป็น Excel หลายไฟล์ หัวตารางไม่เหมือนกัน จะทำให้รายงานอัปเดตเองทุกวันได้อย่างไร?',
    points: [
      'ขั้นตอนหลักของ Power BI: Get data → Transform (Power Query) → Model (ความสัมพันธ์) → Calculate (DAX) → Visualize (Report) → Publish และตั้ง Refresh ใน Power BI Service',
      'Power BI Desktop ใช้สร้างรายงาน, Power BI Service ใช้แชร์ ตั้งเวลา Refresh และสิทธิ์ ถ้าข้อมูลอยู่ในเครื่องหรือเซิร์ฟเวอร์ในโรงงานต้องใช้ Gateway',
      'Power Query บันทึกทุกขั้นตอนการแปลงข้อมูล (Applied steps) เป็นภาษา M กด Refresh แล้วทำซ้ำเองทั้งหมด ไม่ต้องแก้มือทุกวัน',
      'การแปลงที่ใช้บ่อย: Promote headers, Change type, Remove errors / duplicates, Replace values, Split column, Unpivot (เปลี่ยนตารางแนวกว้างเป็นแนวยาว), Merge (คล้าย JOIN), Append (ต่อตาราง), Group by',
      'โฟลเดอร์ไฟล์ Excel ที่หัวตารางเหมือนกัน ใช้ Get data → Folder → Combine files ได้ ถ้าหัวตารางต่างกันต้องจัดชื่อคอลัมน์ให้ตรงกันก่อน Append',
      'กติกาข้อมูลสะอาด: 1 คอลัมน์ = 1 ความหมาย, ชนิดข้อมูลถูกต้อง (วันที่ ตัวเลข ข้อความ), ไม่มีแถวรวมยอดปนในข้อมูลดิบ และเก็บระดับละเอียด (Grain) ที่ชัดเจน เช่น 1 แถว = 1 ไลน์ × 1 กะ × 1 วัน',
      'Query folding: เมื่อดึงจากฐานข้อมูล ขั้นตอนพื้นฐานจะถูกแปลงเป็น SQL ให้ฐานข้อมูลทำ จึงเร็วกว่า ควรทำขั้นตอนกรองและเลือกคอลัมน์ไว้ต้น ๆ'
    ],
    formula: 'Unpivot: Line | Mon | Tue | Wed  →  Line | Day | Qty\nMerge = JOIN: Production + Line (LineID) → ได้ LineName\nAppend = ต่อแถว: Yield_Jan + Yield_Feb → Yield_All',
    example: 'ข้อมูลจำลอง: ไฟล์ Yield 3 ไลน์ เก็บแบบแนวกว้าง (คอลัมน์ละ 1 วัน)\n1) Get data → Folder → Combine\n2) Promote headers → Change type\n3) Unpivot วันที่ → ได้ 3 คอลัมน์ Line, Date, Good\n4) Merge กับตาราง Line เพื่อดึงชื่อไลน์\nไฟล์ใหม่วางในโฟลเดอร์เดิม กด Refresh แล้วรายงานอัปเดตเอง',
    en: [['Power Query', 'เครื่องมือดึงและแปลงข้อมูล'], ['Applied steps', 'ขั้นตอนการแปลงที่บันทึกไว้'], ['Unpivot', 'แปลงคอลัมน์เป็นแถว'], ['Merge / Append', 'รวมแบบ JOIN / ต่อแถว'], ['Grain', 'ระดับความละเอียดของ 1 แถว'], ['Gateway', 'ตัวเชื่อมข้อมูลในองค์กรกับ Service'], ['Query folding', 'ส่งขั้นตอนไปทำที่ฐานข้อมูล']],
    observe: ['รายงาน Yield / Output ในโรงงานทำด้วยมือหรืออัตโนมัติ ใช้เวลาเตรียมวันละกี่นาที'],
    apply: 'ตาราง "Line | 1 ธ.ค. | 2 ธ.ค. | 3 ธ.ค." ควรแปลงอย่างไรก่อนนำไปทำกราฟแนวโน้ม และได้กี่คอลัมน์',
    practice: 'ใช้ Prompt "ชุดข้อมูลฝึก" ในหน้า Power BI สร้างไฟล์ CSV จำลอง แล้วนำเข้า Power BI Desktop ทำ Change type, Unpivot (ถ้ามี) และ Merge ให้ครบ จด Applied steps ที่ใช้',
    sim: ['หัวหน้าถามว่า "ทำไมต้องใช้ Power BI ในเมื่อ Excel ก็ทำกราฟได้" ตอบใน 1 นาทีด้วยประโยชน์เรื่องเวลาเตรียมรายงานและความถูกต้อง', 'สัมภาษณ์ IE / CI Engineer: "เคยทำรายงาน KPI อัตโนมัติไหม ทำอย่างไร" (ตอบเฉพาะสิ่งที่ทำจริง)'],
    q: [
      { t: 'mcq', lv: 1, q: 'ส่วนใดของ Power BI ใช้แปลงและทำความสะอาดข้อมูลก่อนเข้าโมเดล', o: ['DAX', 'Power Query', 'Report view', 'Bookmark'], a: 1, why: 'Power Query ดึงและแปลงข้อมูล ส่วน DAX ใช้คำนวณหลังข้อมูลเข้าโมเดลแล้ว' },
      { t: 'mcq', lv: 2, q: 'ต้องการต่อข้อมูลเดือนมกราคมกับกุมภาพันธ์ที่มีคอลัมน์เหมือนกัน ใช้คำสั่งใด', o: ['Merge', 'Append', 'Unpivot', 'Group by'], a: 1, why: 'Append ต่อแถวของตารางที่โครงสร้างเหมือนกัน Merge ใช้จับคู่คอลัมน์แบบ JOIN' },
      { t: 'mcq', lv: 2, q: 'ตารางมีคอลัมน์วันที่เรียงเป็นแนวนอน ต้องการให้เป็นคอลัมน์ Date เดียว ใช้คำสั่งใด', o: ['Pivot', 'Unpivot', 'Transpose ทั้งตาราง', 'Remove columns'], a: 1, why: 'Unpivot แปลงหลายคอลัมน์เป็นคู่ Attribute / Value ทำให้ได้คอลัมน์วันที่และค่า' },
      { t: 'mcq', lv: 2, q: 'ข้อใดคือ Grain ที่ชัดเจนของตารางผลผลิต', o: ['ข้อมูลทั้งหมดของโรงงาน', '1 แถว = 1 ไลน์ × 1 กะ × 1 วัน', 'แถวรวมยอดรายเดือนปนกับรายวัน', 'ไม่ต้องกำหนด'], a: 1, why: 'Grain บอกว่า 1 แถวคืออะไร ถ้าปนหลายระดับ ผลรวมจะนับซ้ำ' },
      { t: 'short', lv: 4, q: 'ทำไมการแก้ข้อมูลใน Power Query ดีกว่าแก้ใน Excel ด้วยมือทุกวัน', model: 'Power Query บันทึกขั้นตอนไว้ กด Refresh แล้วทำซ้ำเองเหมือนเดิมทุกครั้ง ลดเวลาและความผิดพลาดจากการแก้มือ ตรวจย้อนได้ว่าแปลงอะไรบ้าง และรองรับไฟล์ใหม่ที่เพิ่มเข้ามา',
        keys: [['ทำซ้ำอัตโนมัติ / Refresh', 'refresh', 'อัตโนมัติ', 'ทำซ้ำ', 'ขั้นตอน', 'step'], ['ลดผิดพลาด / ตรวจย้อน', 'ผิดพลาด', 'ตรวจ', 'ถูกต้อง', 'error'], ['ประหยัดเวลา', 'เวลา']] }
    ] });

  L({ id: 'pbi-02', title: 'Power BI 2 · Data Modeling: Star schema และความสัมพันธ์',
    guide: 'ทำไมกราฟ Yield ตามรุ่นสินค้าถึงแสดงตัวเลขเท่ากันทุกแท่ง?',
    points: [
      'Star schema: ตาราง Fact เก็บเหตุการณ์และตัวเลข (ผลผลิต ของเสีย เวลาหยุด) อยู่ตรงกลาง ล้อมด้วยตาราง Dimension ที่ใช้กรองและจัดกลุ่ม (วันที่ ไลน์ รุ่นสินค้า ประเภทของเสีย)',
      'ความสัมพันธ์ปกติคือ Dim (1) → Fact (*) ผ่าน Key เช่น LineID ทิศทางกรอง Single จาก Dim ไป Fact หลีกเลี่ยง Both (Bi-directional) เพราะทำให้ผลกำกวมและช้า',
      'กราฟแสดงค่าเท่ากันทุกแท่งมักเกิดจากไม่มีความสัมพันธ์ หรือทิศทางกรองไปไม่ถึง Fact ให้ตรวจที่ Model view',
      'ต้องมีตารางวันที่ (Date table) แยก วันต่อเนื่องไม่ขาด และ Mark as date table เพื่อใช้ Time intelligence ได้ถูกต้อง',
      'Fact หลายตารางที่ Grain ต่างกัน (Production รายกะ, DefectLog รายรหัสของเสีย) ให้เชื่อมผ่าน Dim ร่วมกัน (Date, Line, Product) ห้ามเชื่อม Fact กับ Fact ตรง ๆ',
      'Role-playing date: Fact มีหลายวันที่ (วันผลิต วันส่ง) สร้างความสัมพันธ์ได้หลายเส้นแต่ Active ได้เส้นเดียว เส้นอื่นเรียกใช้ด้วย USERELATIONSHIP',
      'แนวปฏิบัติ: ซ่อนคอลัมน์ Key ใน Fact, ตั้งชื่อตารางและคอลัมน์ให้อ่านง่าย, ลบคอลัมน์ที่ไม่ใช้เพื่อลดขนาด, Star ดีกว่า Snowflake สำหรับรายงานส่วนใหญ่'
    ],
    formula: 'Line (1) ──► Production (*)   ผ่าน LineID\nProduct (1) ──► Production (*)  ผ่าน ProductID\n\'Date\' (1) ──► Production (*) และ DefectLog (*)\nDefect (1) ──► DefectLog (*)  ผ่าน DefectCode',
    example: 'ข้อมูลจำลอง: Production มี 3 ไลน์ × 2 กะ × 30 วัน = 180 แถว, DefectLog 420 แถว\nถ้าลืมเชื่อม Product → Production: กราฟ Yield ตาม Model ได้ 97.2% ทุกแท่ง (= Yield รวมทั้งโรงงาน)\nเชื่อมแล้ว: Model A 98.1%, Model B 96.0%, Model C 97.4% (ตัวเลขจำลอง)',
    en: [['Fact table', 'ตารางข้อเท็จจริง / ตัวเลข'], ['Dimension table', 'ตารางมิติสำหรับกรอง'], ['Cardinality', 'รูปแบบความสัมพันธ์ 1:1, 1:*, *:*'], ['Cross filter direction', 'ทิศทางการกรอง'], ['Star schema', 'โครงสร้างแบบดาว'], ['Active relationship', 'ความสัมพันธ์ที่ใช้งานอยู่']],
    observe: ['ข้อมูลในโรงงานมีรหัสไลน์ รหัสรุ่น รหัสของเสียที่ใช้ตรงกันทุกระบบไหม ถ้าไม่ตรงจะเชื่อมโมเดลไม่ได้'],
    apply: 'ออกแบบ Star schema สำหรับรายงาน Downtime: Fact ชื่ออะไร มีคอลัมน์อะไร และต้องมี Dim อะไรบ้าง',
    practice: 'สร้างโมเดลจาก "ชุดข้อมูลฝึก": เชื่อมความสัมพันธ์ครบ ทิศทาง Single, Mark date table, ซ่อน Key ใน Fact แล้วแคปภาพ Model view เก็บไว้ใน Portfolio',
    sim: ['เพื่อนร่วมทีมส่งรายงานที่ตัวเลขรวมไม่ตรงกับ Excel มาให้ดู เล่าขั้นตอนตรวจโมเดลที่คุณจะทำ 4 ขั้น', 'สัมภาษณ์: "Star schema คืออะไร ทำไมต้องใช้"'],
    q: [
      { t: 'mcq', lv: 1, q: 'ตารางใดควรเก็บจำนวนชิ้นดี ชิ้นเสีย และเวลาหยุดเครื่อง', o: ['Dimension', 'Fact', 'Date table', 'Parameter'], a: 1, why: 'Fact เก็บเหตุการณ์และตัวเลขที่นำไปรวม Dimension ใช้กรองและจัดกลุ่ม' },
      { t: 'mcq', lv: 2, q: 'ความสัมพันธ์ระหว่าง Line กับ Production ควรเป็นแบบใด', o: ['* : * ทิศทาง Both', '1 : * จาก Line ไป Production ทิศทาง Single', '1 : 1', 'ไม่ต้องเชื่อม'], a: 1, why: 'หนึ่งไลน์มีได้หลายแถวผลผลิต ทิศทาง Single ทำให้ Line กรอง Production ได้ชัดเจน' },
      { t: 'mcq', lv: 3, q: 'กราฟตามรุ่นสินค้าแสดงค่าเท่ากันทุกแท่ง สาเหตุที่เป็นไปได้มากที่สุดคือ', o: ['สูตรผิดเสมอ', 'ไม่มีความสัมพันธ์ระหว่าง Product กับ Fact หรือทิศทางกรองไม่ถึง', 'ข้อมูลน้อยเกินไป', 'ใช้สีผิด'], a: 1, why: 'เมื่อ Dim กรอง Fact ไม่ได้ ทุกแท่งจะแสดงยอดรวมเดียวกัน' },
      { t: 'mcq', lv: 2, q: 'ต้องการใช้ทั้งวันผลิตและวันส่งของกับตาราง Date ทำอย่างไร', o: ['สร้างตาราง Date ซ้ำ 10 ตาราง', 'ความสัมพันธ์ 2 เส้น Active 1 เส้น และใช้ USERELATIONSHIP เรียกอีกเส้น', 'เชื่อม Fact กับ Fact', 'ไม่สามารถทำได้'], a: 1, why: 'Active ได้ครั้งละ 1 เส้น เส้น Inactive เปิดใช้ใน Measure ด้วย USERELATIONSHIP' },
      { t: 'short', lv: 4, q: 'Production (รายกะ) กับ DefectLog (รายรหัสของเสีย) ควรเชื่อมกันอย่างไร เพราะอะไร', model: 'ไม่เชื่อม Fact กับ Fact ตรง ๆ ให้ทั้งสองตารางเชื่อมกับ Dim ร่วมกัน เช่น Date, Line, Product เพราะ Grain ต่างกัน ถ้าเชื่อมตรงจะได้ความสัมพันธ์ * : * และตัวเลขนับซ้ำ',
        keys: [['ผ่าน Dim ร่วม', 'dim', 'มิติ', 'date', 'line', 'product', 'ร่วม'], ['ไม่เชื่อม Fact ตรง', 'ไม่', 'ตรง'], ['Grain ต่าง / นับซ้ำ', 'grain', 'ซ้ำ', 'ต่าง', '*:*']] }
    ] });

  L({ id: 'pbi-03', title: 'Power BI 3 · DAX พื้นฐาน: Measure, Column และ Context',
    guide: 'ทำไม Yield รวมของโรงงานไม่เท่ากับค่าเฉลี่ยของ Yield แต่ละไลน์?',
    points: [
      'DAX (Data Analysis Expressions) ใช้สร้าง Measure (คำนวณตามตัวกรองตอนแสดงผล), Calculated column (คำนวณทีละแถวตอน Refresh เก็บในโมเดล) และ Calculated table',
      'ใช้ Measure สำหรับตัวเลขที่ต้องรวมหรือเป็นอัตราส่วน (Yield, OEE) ใช้ Column เมื่อต้องการค่าต่อแถวไว้กรองหรือจัดกลุ่ม (เช่น กลุ่มขนาดล็อต) เพราะ Column เพิ่มขนาดไฟล์',
      'Row context = กำลังคำนวณทีละแถว (ใน Column หรือ Iterator) · Filter context = ตัวกรองจาก Slicer แถวและคอลัมน์ของ Visual และ Filter pane ที่ใช้กับ Measure',
      'ฟังก์ชันรวมพื้นฐาน: SUM, AVERAGE, MIN, MAX, COUNT, COUNTROWS, DISTINCTCOUNT ใช้ DIVIDE แทนเครื่องหมาย / เพื่อกันการหารด้วยศูนย์',
      'อัตราส่วนต้องคำนวณจากผลรวม: Yield = ผลรวมชิ้นดี ÷ ผลรวม Input ไม่ใช่เฉลี่ย Yield รายไลน์ เพราะไลน์ที่ผลิตน้อยจะมีน้ำหนักเท่าไลน์ที่ผลิตมาก',
      'สร้าง Base measure ก่อน (Good Qty, Input Qty) แล้วใช้ซ้ำใน Measure อื่น ตั้งชื่อชัด จัดเก็บในตาราง Measure และตั้ง Format เป็น % หรือจำนวนเต็ม',
      'อย่าใช้ Implicit measure (ลากคอลัมน์ตัวเลขแล้วให้ Power BI รวมเอง) ในรายงานจริง ควรเขียน Measure เองเพื่อควบคุมสูตร'
    ],
    formula: 'Good Qty = SUM ( Production[Good] )\nInput Qty = SUM ( Production[Input] )\nDefect Qty = SUM ( DefectLog[Qty] )\nYield % = DIVIDE ( [Good Qty], [Input Qty] )\nDefect ppm = DIVIDE ( [Defect Qty], [Input Qty] ) * 1000000\nLines Running = DISTINCTCOUNT ( Production[LineID] )',
    example: 'ข้อมูลจำลอง: Line 1 Input 10,000 Good 9,900 (99.0%) · Line 2 Input 1,000 Good 900 (90.0%)\nค่าเฉลี่ยของ Yield = (99.0 + 90.0) ÷ 2 = 94.5%  ← ผิด\nYield รวม = (9,900 + 900) ÷ 11,000 = 98.18%  ← ถูก เพราะถ่วงตามปริมาณจริง',
    en: [['Measure', 'การคำนวณที่ตอบสนองตัวกรอง'], ['Calculated column', 'คอลัมน์คำนวณต่อแถว'], ['Row context', 'บริบทแถว'], ['Filter context', 'บริบทตัวกรอง'], ['Implicit measure', 'การรวมอัตโนมัติที่ไม่ได้เขียนสูตร'], ['Base measure', 'Measure พื้นฐานที่ใช้ซ้ำ']],
    observe: ['รายงานในโรงงานใช้ค่าเฉลี่ยของเปอร์เซ็นต์ (เช่น เฉลี่ย Yield รายวัน) หรือคำนวณจากผลรวม ลองเช็กว่าให้ผลต่างกันแค่ไหน'],
    apply: 'เขียน Measure "Scrap Rate %" จาก Production[Input] และ Production[Good] และบอกว่าทำไมใช้ DIVIDE',
    practice: 'ในไฟล์ฝึก สร้างตาราง _Measures แล้วเขียน Base measure 6 ตัวตามสูตร ตั้ง Format ให้ถูก ทำตารางแสดง Yield ตามไลน์และรวมทั้งหมด ตรวจยอดกับ Excel 1 จุด',
    sim: ['ผู้จัดการถามว่า "ทำไม Yield รวมใน Power BI ไม่เท่ากับที่ฉันเฉลี่ยใน Excel" อธิบายเรื่องถ่วงน้ำหนักให้เข้าใจใน 1 นาที', 'สัมภาษณ์: "Measure กับ Calculated column ต่างกันอย่างไร เลือกใช้เมื่อไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'Yield % ที่ถูกต้องในระดับรวมควรเขียนแบบใด', o: ['AVERAGE ( Production[Yield] )', 'DIVIDE ( SUM ( Production[Good] ), SUM ( Production[Input] ) )', 'SUM ( Production[Yield] )', 'MAX ( Production[Yield] )'], a: 1, why: 'อัตราส่วนต้องคำนวณจากผลรวมตัวเศษหารผลรวมตัวส่วน จึงถ่วงตามปริมาณจริง' },
      { t: 'mcq', lv: 2, q: 'ทำไมควรใช้ DIVIDE แทนเครื่องหมาย /', o: ['เร็วกว่าเสมอ 10 เท่า', 'จัดการกรณีหารด้วยศูนย์ คืนค่า BLANK หรือค่าที่กำหนดแทน Error', 'ใช้ได้กับข้อความ', 'จำเป็นตามกฎหมาย'], a: 1, why: 'DIVIDE(a, b, alt) คืน alt หรือ BLANK เมื่อ b = 0 ทำให้ Visual ไม่ขึ้น Error' },
      { t: 'mcq', lv: 3, q: 'Line 1 Input 10,000 Good 9,900 · Line 2 Input 1,000 Good 900 Yield รวมเท่าไร', o: ['94.5%', '98.18%', '99.0%', '90.0%'], a: 1, why: '(9,900 + 900) ÷ 11,000 = 98.18%' },
      { t: 'mcq', lv: 2, q: 'ต้องการนับจำนวนรุ่นสินค้าที่ผลิตจริงในเดือนนี้ ใช้ฟังก์ชันใด', o: ['COUNT', 'DISTINCTCOUNT', 'SUM', 'COUNTBLANK'], a: 1, why: 'DISTINCTCOUNT นับค่าไม่ซ้ำ COUNT นับทุกแถวที่มีค่า' },
      { t: 'short', lv: 4, q: 'อธิบาย Row context กับ Filter context พร้อมตัวอย่างในรายงาน Yield', model: 'Row context คือการคำนวณทีละแถว เช่น Calculated column Input − Good ของแต่ละแถว Filter context คือตัวกรองที่ใช้กับ Measure จาก Slicer แถว/คอลัมน์ของ Visual เช่น Yield % ในช่อง Line 2 เดือนพฤศจิกายน จะคำนวณเฉพาะข้อมูลที่ผ่านตัวกรองนั้น',
        keys: [['Row = ทีละแถว', 'แถว', 'row', 'column', 'คอลัมน์'], ['Filter = ตัวกรอง Slicer / Visual', 'ตัวกรอง', 'filter', 'slicer', 'visual'], ['ตัวอย่าง', 'yield', 'เช่น']] }
    ] });

  L({ id: 'pbi-04', title: 'Power BI 4 · CALCULATE และการควบคุม Filter context',
    guide: 'จะแสดง "ของเสียรหัสนี้คิดเป็นกี่ % ของของเสียทั้งหมด" ในตารางที่มีตัวกรองอยู่แล้วได้อย่างไร?',
    points: [
      'CALCULATE ( expression, filter1, filter2, … ) คำนวณ Expression ภายใต้ Filter context ที่ถูกแก้ไข เป็นฟังก์ชันสำคัญที่สุดของ DAX',
      'Filter แบบ Boolean เช่น Production[Shift] = "Night" จะแทนที่ตัวกรองเดิมของคอลัมน์นั้น ถ้าต้องการกรองเพิ่มโดยไม่ทับ ใช้ KEEPFILTERS',
      'ลบตัวกรอง: ALL ( table หรือ column ) / REMOVEFILTERS ลบทั้งหมด · ALLEXCEPT ( table, column ) ลบทุกตัวกรองยกเว้นคอลัมน์ที่ระบุ · ALLSELECTED เคารพ Slicer ของผู้ใช้แต่ลบตัวกรองจากแถวใน Visual',
      'FILTER ( table, condition ) คืนตารางที่ผ่านเงื่อนไข ใช้เมื่อเงื่อนไขซับซ้อนหรือเทียบกับ Measure เช่น วันที่ Yield ต่ำกว่าเป้า แต่ช้ากว่าการกรองคอลัมน์ตรง ๆ',
      'Context transition: เมื่อเรียก CALCULATE (หรือ Measure) ภายใน Row context แถวปัจจุบันจะถูกแปลงเป็นตัวกรอง เป็นเหตุผลที่ Measure ใน Iterator ให้ค่าต่อแถว',
      'รูปแบบที่ใช้บ่อย: % of total, % ของ Parent, ค่าเทียบกะ / ไลน์มาตรฐาน, นับวันที่ไม่ถึงเป้า',
      'VALUES ( column ) คืนค่าที่ไม่ซ้ำภายใต้ตัวกรองปัจจุบัน ใช้ร่วมกับ CALCULATE เพื่อคงหรือส่งต่อตัวกรอง'
    ],
    formula: 'Night Yield % = CALCULATE ( [Yield %], Production[Shift] = "Night" )\nDefect All = CALCULATE ( [Defect Qty], REMOVEFILTERS ( Defect ) )\nDefect Share % = DIVIDE ( [Defect Qty], [Defect All] )\nLine Share of Area = DIVIDE ( [Good Qty], CALCULATE ( [Good Qty], ALLEXCEPT ( Line, Line[Area] ) ) )\nDays Below Target = COUNTROWS ( FILTER ( VALUES ( \'Date\'[Date] ), [Yield %] < 0.97 ) )',
    example: 'ข้อมูลจำลองเดือนพฤศจิกายน: ของเสียรวม 1,200 ชิ้น\nรหัส Solder bridge 480 → Defect Share = 480 ÷ 1,200 = 40%\nรหัส Missing part 300 → 25% · Scratch 180 → 15%\nเมื่อผู้ใช้เลือก Slicer Line 2: [Defect All] ยังคงกรองตามไลน์ (เพราะลบเฉพาะตัวกรองตาราง Defect) จึงได้ % ภายในไลน์ 2',
    en: [['CALCULATE', 'คำนวณภายใต้ตัวกรองที่แก้ไข'], ['REMOVEFILTERS / ALL', 'ลบตัวกรอง'], ['ALLEXCEPT', 'ลบตัวกรองยกเว้นคอลัมน์ที่ระบุ'], ['ALLSELECTED', 'คงเฉพาะตัวกรองที่ผู้ใช้เลือก'], ['KEEPFILTERS', 'กรองเพิ่มโดยไม่ทับตัวกรองเดิม'], ['Context transition', 'การแปลงบริบทแถวเป็นตัวกรอง']],
    observe: ['รายงานของเสียในโรงงานแสดง % ของทั้งหมด หรือแสดงแค่จำนวน การแสดง % ช่วยจัดลำดับความสำคัญอย่างไร'],
    apply: 'เขียน Measure "Yield vs Factory" = Yield ของตัวกรองปัจจุบัน ลบด้วย Yield ทั้งโรงงานโดยไม่สนตัวกรองไลน์ และอธิบายว่าใช้ฟังก์ชันใดลบตัวกรอง',
    practice: 'ในไฟล์ฝึก สร้าง Night Yield %, Defect Share %, Days Below Target แล้วทำ Matrix ตามรหัสของเสีย ทดลองเปลี่ยน Slicer ไลน์และเขียนบันทึกว่าแต่ละ Measure เปลี่ยนตามอย่างไร',
    sim: ['หัวหน้าขอ "Pareto ของเสียที่เลือกไลน์ได้ และ % ต้องเป็นของไลน์ที่เลือก" อธิบายว่าคุณจะใช้ REMOVEFILTERS กับตารางใด และไม่ใช่ตารางใด', 'สัมภาษณ์: "CALCULATE ทำอะไร ยกตัวอย่างที่คุณเคยใช้"'],
    q: [
      { t: 'mcq', lv: 2, q: 'CALCULATE ( [Yield %], Production[Shift] = "Night" ) ทำอะไร', o: ['คำนวณ Yield เฉพาะกะกลางคืน แทนตัวกรองกะเดิม', 'ลบข้อมูลกะกลางวัน', 'เปลี่ยนชื่อกะ', 'คำนวณทุกกะเหมือนเดิม'], a: 0, why: 'Filter แบบ Boolean แทนที่ตัวกรองของคอลัมน์ Shift แล้วคำนวณ Yield' },
      { t: 'mcq', lv: 3, q: 'ต้องการ % ของเสียแต่ละรหัสเทียบรวมทุกรหัส แต่ยังเคารพ Slicer ไลน์ ควรใช้ตัวส่วนแบบใด', o: ['CALCULATE ( [Defect Qty], REMOVEFILTERS ( Defect ) )', 'CALCULATE ( [Defect Qty], ALL ( DefectLog ) )', 'SUM ( DefectLog[Qty] ) / 2', '[Defect Qty]'], a: 0, why: 'ลบเฉพาะตัวกรองจากตาราง Defect ทำให้ตัวกรองไลน์และวันที่ยังอยู่ ALL(DefectLog) ลบทุกตัวกรองบน Fact' },
      { t: 'mcq', lv: 2, q: 'ต้องการลบทุกตัวกรองบน Line ยกเว้น Area ใช้ฟังก์ชันใด', o: ['ALLEXCEPT ( Line, Line[Area] )', 'VALUES ( Line[Area] )', 'KEEPFILTERS', 'SELECTEDVALUE'], a: 0, why: 'ALLEXCEPT คงตัวกรองเฉพาะคอลัมน์ที่ระบุ' },
      { t: 'mcq', lv: 3, q: 'ถ้าใช้ Measure ภายใน SUMX ทีละวัน ทำไมได้ค่าแยกต่อวัน', o: ['เพราะ Context transition แปลงแถวปัจจุบันเป็นตัวกรอง', 'เพราะ SUMX ลบตัวกรอง', 'เพราะเป็น Calculated column', 'เป็น Bug'], a: 0, why: 'Measure มี CALCULATE ซ่อนอยู่ เมื่ออยู่ใน Row context แถวนั้นจะกลายเป็นตัวกรอง' },
      { t: 'short', lv: 4, q: 'เขียน Measure "Yield vs Factory" และอธิบายฟังก์ชันที่ใช้', model: 'Yield vs Factory = [Yield %] − CALCULATE ( [Yield %], REMOVEFILTERS ( Line ) ) ตัวแรกคือ Yield ตามตัวกรองปัจจุบัน ตัวหลังลบตัวกรองไลน์ออกเพื่อได้ Yield ทั้งโรงงาน (ยังเคารพตัวกรองวันที่) ผลต่างบอกว่าไลน์ดีกว่าหรือแย่กว่าค่ารวม',
        keys: [['CALCULATE', 'calculate'], ['ลบตัวกรองไลน์', 'removefilters', 'all', 'ลบ'], ['ลบกันหาผลต่าง', '-', '−', 'ผลต่าง', 'ลบด้วย']] }
    ] });

  L({ id: 'pbi-05', title: 'Power BI 5 · Iterators, VAR และฟังก์ชันตาราง (OEE ที่ถูกต้อง)',
    guide: 'OEE ของทั้งโรงงานควรเฉลี่ย OEE แต่ละไลน์ หรือคำนวณใหม่จากองค์ประกอบ?',
    points: [
      'Iterator (ฟังก์ชันที่ลงท้ายด้วย X) วนทีละแถวของตาราง คำนวณ Expression ในแต่ละแถว แล้วรวม: SUMX, AVERAGEX, MINX, MAXX, COUNTX, PRODUCTX, CONCATENATEX',
      'ใช้ SUMX เมื่อต้องคูณหรือคำนวณก่อนรวม เช่น เวลาผลิตตามทฤษฎี = Σ (Output × Ideal cycle time) ซึ่ง SUM เดียวทำไม่ได้',
      'VAR / RETURN เก็บผลกลางไว้ใช้ซ้ำ อ่านง่าย คำนวณครั้งเดียว และช่วย Debug โดยเปลี่ยน RETURN ไปที่ตัวแปรที่ต้องการตรวจ',
      'OEE ระดับรวมต้องคำนวณจากผลรวมขององค์ประกอบ: Availability = Run time ÷ Planned time, Performance = Σ(Output × Ideal CT) ÷ Run time, Quality = Good ÷ Output ห้ามเฉลี่ย OEE รายไลน์',
      'RANKX ( ALL ( Line ), [Measure] ) จัดอันดับไลน์ / รุ่น · TOPN ( n, table, [Measure] ) เลือก n อันดับแรก เช่น 5 ไลน์ที่ OEE ต่ำสุด',
      'ฟังก์ชันตาราง: SUMMARIZE / SUMMARIZECOLUMNS (จัดกลุ่ม), ADDCOLUMNS (เพิ่มคอลัมน์คำนวณ), SELECTCOLUMNS, VALUES, FILTER ใช้สร้างตารางชั่วคราวภายใน Measure',
      'ระวังประสิทธิภาพ: Iterator บนตาราง Fact ขนาดใหญ่ร่วมกับ Context transition อาจช้า ให้วนบนตาราง Dim หรือ VALUES ของคอลัมน์ที่จำเป็น'
    ],
    formula: 'OEE % =\nVAR Planned = SUM ( Production[PlannedMin] )\nVAR Down = SUM ( Production[DowntimeMin] )\nVAR RunMin = Planned - Down\nVAR IdealMin = SUMX ( Production, Production[Output] * Production[IdealCT_s] ) / 60\nVAR A = DIVIDE ( RunMin, Planned )\nVAR P = DIVIDE ( IdealMin, RunMin )\nVAR Q = DIVIDE ( SUM ( Production[Good] ), SUM ( Production[Output] ) )\nRETURN A * P * Q\n\nLine Rank = RANKX ( ALL ( Line[LineName] ), [OEE %], , ASC )',
    example: 'ข้อมูลจำลอง 1 กะ: Planned 480 นาที, Downtime 60 → Run 420 นาที (A = 87.5%)\nOutput 1,800 ชิ้น Ideal CT 12 วินาที → Ideal 360 นาที → P = 360 ÷ 420 = 85.7%\nGood 1,746 → Q = 97.0%\nOEE = 0.875 × 0.857 × 0.970 ≈ 72.7%',
    en: [['Iterator', 'ฟังก์ชันวนทีละแถว'], ['Variable (VAR)', 'ตัวแปรใน DAX'], ['RANKX', 'จัดอันดับ'], ['TOPN', 'เลือก n อันดับแรก'], ['SUMMARIZECOLUMNS', 'จัดกลุ่มสร้างตารางสรุป'], ['Weighted average', 'ค่าเฉลี่ยถ่วงน้ำหนัก']],
    observe: ['โรงงานรายงาน OEE รวมด้วยวิธีไหน เฉลี่ยจากแต่ละเครื่อง หรือคำนวณจากเวลารวม'],
    apply: 'เขียน Measure "Avg CT (weighted)" = ค่าเฉลี่ย Ideal CT ถ่วงด้วย Output โดยใช้ SUMX และ DIVIDE',
    practice: 'ในไฟล์ฝึก สร้าง OEE % ด้วย VAR, A %, P %, Q % แยก และ Line Rank ทำตาราง OEE ตามไลน์ เทียบผลรวมกับค่าเฉลี่ย OEE รายไลน์ แล้วเขียนอธิบาย 3 บรรทัดว่าทำไมต่างกัน',
    sim: ['หัวหน้าเห็น OEE รวม 72% แต่เฉลี่ยรายไลน์ได้ 78% และถามว่าตัวไหนถูก อธิบายพร้อมตัวเลข', 'สัมภาษณ์ Process Engineer: "จะทำ Dashboard OEE ที่แยก A / P / Q ได้อย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ต้องการผลรวมของ Output × IdealCT ทุกแถว ใช้ฟังก์ชันใด', o: ['SUM', 'SUMX', 'COUNTX', 'MAX'], a: 1, why: 'SUMX วนทีละแถว คูณ แล้วรวม SUM รวมได้แค่คอลัมน์เดียว' },
      { t: 'mcq', lv: 3, q: 'A = 87.5%, P = 85.7%, Q = 97% OEE ประมาณเท่าไร', o: ['90.1%', '72.7%', '87.5%', '270%'], a: 1, why: '0.875 × 0.857 × 0.97 ≈ 0.727' },
      { t: 'mcq', lv: 2, q: 'ประโยชน์หลักของ VAR / RETURN คือ', o: ['ทำให้กราฟสวยขึ้น', 'เก็บผลกลาง ใช้ซ้ำ อ่านง่าย และ Debug ได้', 'สร้างความสัมพันธ์', 'ลบตัวกรอง'], a: 1, why: 'ตัวแปรคำนวณครั้งเดียวต่อการประเมิน Measure และทำให้สูตรยาวอ่านเข้าใจได้' },
      { t: 'mcq', lv: 2, q: 'ต้องการ 5 รุ่นที่ของเสียมากที่สุด ใช้ฟังก์ชันใด', o: ['TOPN', 'DISTINCT', 'COUNTBLANK', 'TODAY'], a: 0, why: 'TOPN ( 5, VALUES ( Product[Model] ), [Defect Qty] ) คืน 5 แถวแรกตามค่า Measure' },
      { t: 'short', lv: 4, q: 'ทำไมไม่ควรเฉลี่ย OEE ของแต่ละไลน์เพื่อเป็น OEE โรงงาน', model: 'เพราะแต่ละไลน์มีเวลาวางแผนและปริมาณต่างกัน การเฉลี่ยทำให้ไลน์เล็กมีน้ำหนักเท่าไลน์ใหญ่ ควรรวมเวลา Planned, Downtime, เวลาผลิตตามทฤษฎี และชิ้นดีก่อน แล้วคำนวณ A × P × Q ใหม่จากผลรวม',
        keys: [['น้ำหนักต่างกัน', 'น้ำหนัก', 'ถ่วง', 'ปริมาณ', 'เวลา'], ['รวมองค์ประกอบก่อน', 'รวม', 'sum', 'องค์ประกอบ'], ['คำนวณ A × P × Q ใหม่', 'a × p', 'a*p', 'availability', 'performance', 'quality', 'คำนวณใหม่']] }
    ] });

  L({ id: 'pbi-06', title: 'Power BI 6 · Time Intelligence: YTD, เทียบช่วงก่อน และค่าเฉลี่ยเคลื่อนที่',
    guide: 'Yield เดือนนี้ดีขึ้นกว่าเดือนก่อนจริง หรือแค่ผันผวนรายวัน?',
    points: [
      'ต้องมีตาราง Date ที่วันที่ต่อเนื่องครบทั้งปีและ Mark as date table ใช้ CALENDAR ( start, end ) หรือ CALENDARAUTO หรือสร้างใน Power Query แล้วเพิ่มคอลัมน์ Year, Month, MonthNo, Week',
      'สะสมตั้งแต่ต้นงวด: TOTALYTD / TOTALMTD / TOTALQTD หรือ CALCULATE ( [m], DATESYTD ( \'Date\'[Date] ) ) ปีงบประมาณที่ไม่เริ่มมกราคมระบุวันสิ้นปีได้ เช่น "3-31"',
      'เทียบช่วงก่อน: SAMEPERIODLASTYEAR, DATEADD ( dates, −1, MONTH ), PREVIOUSMONTH, PARALLELPERIOD แล้วคำนวณ % เปลี่ยนแปลงด้วย DIVIDE',
      'ค่าเฉลี่ยเคลื่อนที่ (Rolling): DATESINPERIOD ( \'Date\'[Date], MAX ( \'Date\'[Date] ), −7, DAY ) ช่วยลดความผันผวนรายวันให้เห็นแนวโน้ม',
      'ระวังสัปดาห์: ฟังก์ชัน Time intelligence สำเร็จรูปรองรับวัน เดือน ไตรมาส ปี ส่วนสัปดาห์การผลิต (เช่น ISO week) ต้องเขียนเองด้วยคอลัมน์ในตาราง Date',
      'วันที่ยังไม่มีข้อมูล (อนาคต) ควรซ่อนผล YTD ด้วยเงื่อนไข เช่น ถ้าวันที่เกินวันสุดท้ายที่มีข้อมูลให้คืน BLANK',
      'อัตราส่วนแบบ YTD ต้องสะสมตัวเศษและตัวส่วนแยกก่อนหาร เช่น Yield YTD = Good YTD ÷ Input YTD'
    ],
    formula: 'Good YTD = TOTALYTD ( [Good Qty], \'Date\'[Date] )\nYield YTD % = CALCULATE ( [Yield %], DATESYTD ( \'Date\'[Date] ) )\nYield PM % = CALCULATE ( [Yield %], DATEADD ( \'Date\'[Date], -1, MONTH ) )\nYield MoM Δ = [Yield %] - [Yield PM %]\nDefect PY = CALCULATE ( [Defect Qty], SAMEPERIODLASTYEAR ( \'Date\'[Date] ) )\nYield 7D % = CALCULATE ( [Yield %], DATESINPERIOD ( \'Date\'[Date], MAX ( \'Date\'[Date] ), -7, DAY ) )',
    example: 'ข้อมูลจำลอง: Yield ต.ค. 96.8% · พ.ย. 97.3% → MoM Δ = +0.5 จุด\nYield รายวันของ พ.ย. แกว่ง 95.9% – 98.4% แต่ 7-day rolling อยู่ 97.0% – 97.6%\nกราฟ Rolling ช่วยให้เห็นแนวโน้มดีขึ้น ส่วนการพิสูจน์ว่าดีขึ้นจริงต้องดูช่วงยาวขึ้นหรือทดสอบทางสถิติ',
    en: [['Time intelligence', 'การคำนวณตามช่วงเวลา'], ['Year-to-date (YTD)', 'สะสมตั้งแต่ต้นปี'], ['Month-over-month (MoM)', 'เทียบเดือนก่อน'], ['Rolling average', 'ค่าเฉลี่ยเคลื่อนที่'], ['Mark as date table', 'กำหนดเป็นตารางวันที่'], ['Fiscal year', 'ปีงบประมาณ']],
    observe: ['รายงานในโรงงานเทียบผลกับเดือนก่อน ปีก่อน หรือเป้าหมาย และเริ่มนับปีงบประมาณเดือนอะไร'],
    apply: 'เขียน Measure "Downtime 30D (นาที)" ผลรวมเวลาหยุดเครื่อง 30 วันย้อนหลังจากวันล่าสุดที่เลือก',
    practice: 'ในไฟล์ฝึก สร้างตาราง Date ด้วย CALENDAR, Mark as date table แล้วทำ Good YTD, Yield PM %, Yield MoM Δ, Yield 7D % วางกราฟเส้น Yield รายวันกับ 7D เทียบกัน',
    sim: ['ผู้จัดการบอกว่า "เมื่อวาน Yield ตก 1.5% ต้องหยุดไลน์ไหม" ใช้กราฟ Rolling และข้อมูลย้อนหลังตอบอย่างมีเหตุผล', 'สัมภาษณ์: "จะทำรายงานเทียบ YTD กับปีที่แล้วใน Power BI อย่างไร"'],
    q: [
      { t: 'mcq', lv: 1, q: 'สิ่งที่ต้องมีก่อนใช้ Time intelligence ให้ถูกต้องคือ', o: ['Slicer สีสวย', 'ตาราง Date ต่อเนื่องและ Mark as date table', 'ข้อมูลอย่างน้อย 10 ปี', 'Calculated column ทุกคอลัมน์'], a: 1, why: 'ฟังก์ชันเวลาอาศัยวันที่ต่อเนื่องไม่ขาด และความสัมพันธ์กับตาราง Date' },
      { t: 'mcq', lv: 2, q: 'ต้องการค่าของเดือนก่อนหน้า ใช้ฟังก์ชันใดร่วมกับ CALCULATE', o: ['DATEADD ( \'Date\'[Date], -1, MONTH )', 'TODAY ()', 'RANKX', 'DISTINCT'], a: 0, why: 'DATEADD เลื่อนชุดวันที่ย้อนหลัง 1 เดือน' },
      { t: 'mcq', lv: 2, q: 'DATESINPERIOD ( \'Date\'[Date], MAX ( \'Date\'[Date] ), -7, DAY ) คืนอะไร', o: ['7 วันย้อนหลังนับจากวันล่าสุดในตัวกรอง', '7 เดือนข้างหน้า', 'วันที่ 7 ของเดือน', 'วันอาทิตย์ทั้งหมด'], a: 0, why: 'ได้ชุดวันที่ 7 วันสิ้นสุดที่วันล่าสุด ใช้ทำค่าเฉลี่ยเคลื่อนที่' },
      { t: 'mcq', lv: 3, q: 'Yield YTD ที่ถูกต้องควรคำนวณอย่างไร', o: ['เฉลี่ย Yield รายเดือน', 'Good YTD ÷ Input YTD', 'รวม Yield ทุกเดือน', 'ใช้ Yield เดือนล่าสุด'], a: 1, why: 'อัตราส่วนต้องสะสมตัวเศษและตัวส่วนแยกก่อนหาร' },
      { t: 'short', lv: 4, q: 'สัปดาห์การผลิตของโรงงานเริ่มวันจันทร์ จะทำรายงานเทียบสัปดาห์ก่อนอย่างไร', model: 'เพิ่มคอลัมน์ในตาราง Date เช่น WeekStart (วันจันทร์ของสัปดาห์) และ WeekIndex ลำดับต่อเนื่อง แล้วเขียน Measure ใช้ CALCULATE กรอง WeekIndex = สัปดาห์ปัจจุบัน − 1 ร่วมกับ REMOVEFILTERS ตาราง Date เพราะฟังก์ชันสำเร็จรูปไม่รองรับสัปดาห์',
        keys: [['คอลัมน์สัปดาห์ในตาราง Date', 'คอลัมน์', 'week', 'สัปดาห์', 'index'], ['CALCULATE เลื่อน − 1', 'calculate', '- 1', '−1', '-1', 'ก่อน'], ['สำเร็จรูปไม่รองรับ', 'ไม่รองรับ', 'เขียนเอง', 'removefilters', 'all']] }
    ] });

  L({ id: 'pbi-07', title: 'Power BI 7 · DAX ขั้นสูง: Logic, Relationships, RLS และประสิทธิภาพ',
    guide: 'จะทำการ์ด KPI ที่เปลี่ยนสีตามเป้า และให้แต่ละไลน์เห็นเฉพาะข้อมูลของตัวเองได้อย่างไร?',
    points: [
      'ตรรกะ: IF, SWITCH ( TRUE (), cond1, r1, cond2, r2, else ) แทน IF ซ้อนหลายชั้น, AND / && , OR / ||, NOT, ISBLANK, COALESCE ( a, b ) คืนค่าแรกที่ไม่ BLANK',
      'อ่านตัวกรอง: SELECTEDVALUE ( column, alt ) คืนค่าเดียวที่ถูกเลือก, HASONEVALUE, ISFILTERED, ISINSCOPE ( ใช้แยกแถวรวมกับแถวรายละเอียดใน Matrix )',
      'ความสัมพันธ์: RELATED (ดึงค่าจาก Dim ใน Row context ของ Fact), RELATEDTABLE, USERELATIONSHIP (ใช้เส้น Inactive), CROSSFILTER (เปลี่ยนทิศทางชั่วคราว), TREATAS (ใช้ค่าจากตารางหนึ่งเป็นตัวกรองอีกตารางโดยไม่มีความสัมพันธ์), LOOKUPVALUE',
      'Conditional formatting ด้วย Measure: เขียน Measure คืนชื่อสีหรือรหัสสี แล้วใช้ Format → Field value กับการ์ดหรือตาราง',
      'Row-level security (RLS): สร้าง Role ใน Manage roles กรองตาราง Dim เช่น Line[OwnerEmail] = USERPRINCIPALNAME () ทดสอบด้วย View as ก่อน Publish',
      'Field parameters ให้ผู้ใช้สลับ Measure หรือมิติในกราฟเดียว · Calculation groups (ผ่าน Tabular Editor หรือ Model view ในเวอร์ชันใหม่) ลดการเขียน Measure ซ้ำ เช่น YTD / PM / PY ของทุก KPI',
      'ประสิทธิภาพ: ใช้ Performance Analyzer ดูว่า Visual ไหนช้า, DAX Studio วิเคราะห์ Query, ลดคอลัมน์ที่ไม่ใช้, หลีกเลี่ยง FILTER บนตาราง Fact ทั้งตารางเมื่อกรองคอลัมน์ตรง ๆ ได้'
    ],
    formula: 'Yield Status = SWITCH ( TRUE (), ISBLANK ( [Yield %] ), "No data", [Yield %] >= 0.98, "On target", [Yield %] >= 0.96, "Watch", "Below target" )\nYield Color = SWITCH ( [Yield Status], "On target", "#8DA99A", "Watch", "#D8BFA3", "Below target", "#C0504D", "#9AA5B1" )\nSelected Line = SELECTEDVALUE ( Line[LineName], "ทุกไลน์" )\nShip Qty by ShipDate (สมมติ Production มีคอลัมน์ ShipDate) = CALCULATE ( [Good Qty], USERELATIONSHIP ( Production[ShipDate], \'Date\'[Date] ) )\nTarget Yield = CALCULATE ( MAX ( Target[Yield] ), TREATAS ( VALUES ( Line[LineID] ), Target[LineID] ) )\nRLS (ตาราง Line): [OwnerEmail] = USERPRINCIPALNAME ()',
    example: 'ข้อมูลจำลอง: เป้า Yield 98% และเฝ้าระวังที่ 96%\nLine 1 = 98.4% → On target (สีเขียว) · Line 2 = 96.9% → Watch (สีเบจ) · Line 3 = 95.2% → Below target (สีแดง)\nหัวหน้าไลน์ 2 เปิดรายงานด้วยบัญชีของตัวเอง RLS กรองให้เห็นเฉพาะ Line 2',
    en: [['SWITCH ( TRUE () )', 'เงื่อนไขหลายระดับ'], ['SELECTEDVALUE', 'ค่าที่ถูกเลือกค่าเดียว'], ['TREATAS', 'ใช้ค่าเป็นตัวกรองเสมือนมีความสัมพันธ์'], ['Row-level security (RLS)', 'สิทธิ์ระดับแถว'], ['Field parameter', 'พารามิเตอร์สลับฟิลด์'], ['Performance Analyzer', 'เครื่องมือวัดความเร็ว Visual']],
    observe: ['ข้อมูลไหนในรายงานโรงงานที่ไม่ควรให้ทุกคนเห็น เช่น ต้นทุน หรือข้อมูลรายบุคคล'],
    apply: 'เขียน Measure "OEE Status" ที่คืน World class (≥ 85%), Good (≥ 65%), Improve (ต่ำกว่านั้น) และ No data เมื่อไม่มีค่า',
    practice: 'ในไฟล์ฝึก ทำการ์ด Yield ที่เปลี่ยนสีด้วย Yield Color, ตาราง Target แล้วเชื่อมด้วย TREATAS, สร้าง Role "LineOwner" และทดสอบ View as (ใช้อีเมลสมมติ ไม่ใช้อีเมลจริงของใคร)',
    sim: ['ผู้จัดการฝ่ายผลิตอยากให้หัวหน้าไลน์เห็นข้อมูลเฉพาะไลน์ตัวเอง แต่ผู้จัดการเห็นทั้งหมด อธิบายการตั้ง RLS และการทดสอบก่อนใช้งานจริง', 'สัมภาษณ์: "รายงานของคุณช้า จะหาสาเหตุและแก้อย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ต้องการแสดงชื่อไลน์ที่ผู้ใช้เลือก ถ้าเลือกหลายไลน์ให้แสดง "ทุกไลน์" ใช้ฟังก์ชันใด', o: ['SELECTEDVALUE ( Line[LineName], "ทุกไลน์" )', 'VALUES ( Line[LineName] )', 'MAX ( Line[LineName] )', 'RELATED ( Line[LineName] )'], a: 0, why: 'SELECTEDVALUE คืนค่าเมื่อมีค่าเดียว ไม่เช่นนั้นคืนค่าทางเลือก' },
      { t: 'mcq', lv: 2, q: 'SWITCH ( TRUE (), … ) เหมาะกับงานแบบใด', o: ['เงื่อนไขหลายระดับแทน IF ซ้อนกันหลายชั้น', 'การรวมยอด', 'การสร้างความสัมพันธ์', 'การนำเข้าข้อมูล'], a: 0, why: 'ประเมินเงื่อนไขตามลำดับ คืนผลของเงื่อนไขแรกที่เป็นจริง อ่านง่ายกว่า IF ซ้อน' },
      { t: 'mcq', lv: 3, q: 'ตาราง Target ไม่ได้เชื่อมความสัมพันธ์กับ Line แต่ต้องการกรองตามไลน์ที่เลือก ใช้ฟังก์ชันใด', o: ['TREATAS', 'TODAY', 'COUNTBLANK', 'FORMAT'], a: 0, why: 'TREATAS นำค่าที่ไม่ซ้ำของคอลัมน์หนึ่งไปใช้เป็นตัวกรองของอีกคอลัมน์' },
      { t: 'mcq', lv: 2, q: 'ต้องการให้แต่ละหัวหน้าไลน์เห็นข้อมูลเฉพาะไลน์ตัวเอง ใช้คุณสมบัติใด', o: ['Bookmark', 'Row-level security', 'Drill-through', 'Tooltip'], a: 1, why: 'RLS กรองแถวตามผู้ใช้ เช่น เทียบกับ USERPRINCIPALNAME ()' },
      { t: 'short', lv: 4, q: 'รายงานเปิดช้า 15 วินาที เล่าขั้นตอนหาสาเหตุและแก้ 3 ขั้น', model: 'ใช้ Performance Analyzer ดูว่า Visual / Measure ไหนช้า, คัดลอก Query ไปวิเคราะห์ใน DAX Studio, แก้ Measure ที่ใช้ FILTER หรือ Iterator บนตาราง Fact ทั้งตารางให้กรองคอลัมน์ตรงหรือวนบน Dim, ลดคอลัมน์และจำนวน Visual ในหน้า แล้ววัดเวลาซ้ำ',
        keys: [['Performance Analyzer / วัด', 'performance', 'analyzer', 'วัด'], ['DAX Studio / ตรวจ Measure', 'dax studio', 'measure', 'filter', 'iterator'], ['ลดคอลัมน์ / Visual', 'ลด', 'คอลัมน์', 'visual']] }
    ] });

  L({ id: 'pbi-08', title: 'Power BI 8 · ออกแบบ Dashboard การผลิต: Yield, OEE, Pareto ของเสีย',
    guide: 'ถ้าผู้จัดการมีเวลาดู Dashboard 10 วินาที ต้องเห็นอะไรก่อน?',
    points: [
      'เริ่มจากผู้ใช้และคำถาม: ใครดู (ผู้จัดการ วิศวกร หัวหน้าไลน์) ต้องตัดสินใจอะไร ดูบ่อยแค่ไหน แล้วเลือก KPI 3–5 ตัวที่ตอบคำถามนั้น',
      'โครงหน้า: การ์ด KPI ด้านบน (Yield, OEE, Defect ppm, Output เทียบเป้า) → แนวโน้มตรงกลาง → รายละเอียด (Pareto, ตารางไลน์) ด้านล่าง อ่านจากซ้ายบนลงขวาล่าง',
      'เลือกกราฟให้ตรงงาน: แนวโน้มใช้ Line chart, เปรียบเทียบใช้ Bar, ส่วนประกอบใช้ Stacked bar, ลำดับความสำคัญใช้ Pareto (Bar + เส้น % สะสม), หลีกเลี่ยง Pie หลายชิ้นและ 3D',
      'บอกบริบทเสมอ: เส้นเป้าหมาย, เทียบช่วงก่อน, สีตามสถานะ (ใช้สีน้อยและมีความหมาย), หน่วยและช่วงเวลาที่ชัดเจน',
      'ปฏิสัมพันธ์: Slicer (วันที่ ไลน์ รุ่น), Drill-through ไปหน้ารายละเอียดของไลน์, Tooltip page แสดงข้อมูลเพิ่ม, Bookmark สลับมุมมอง และทำ Mobile layout สำหรับดูหน้าไลน์',
      'ความถูกต้อง: Reconcile ตัวเลขกับแหล่งข้อมูล (เช่น ระบบ MES หรือรายงานเดิม) อย่างน้อย 3 จุด, แสดงเวลาที่ Refresh ล่าสุด, ติดป้ายเมื่อเป็นข้อมูลจำลองหรือประมาณการ',
      'Publish ไป Power BI Service, ตั้ง Scheduled refresh (ต้องมี Gateway ถ้าข้อมูลอยู่ในองค์กร), แชร์ผ่าน Workspace / App และตั้ง Alert เมื่อ KPI ต่ำกว่าเกณฑ์'
    ],
    formula: 'Pareto: Defect Qty เรียงจากมากไปน้อย + เส้น Cum % \nCum Defect % =\nVAR cur = [Defect Qty]\nVAR tbl = ALLSELECTED ( Defect[DefectName] )\nVAR cum = SUMX ( FILTER ( tbl, CALCULATE ( [Defect Qty] ) >= cur ), CALCULATE ( [Defect Qty] ) )\nRETURN DIVIDE ( cum, CALCULATE ( [Defect Qty], tbl ) )\nLast Refresh = "ข้อมูลถึง " & FORMAT ( MAX ( Production[Date] ), "d mmm yyyy" )',
    example: 'Dashboard จำลอง "Daily Production Review"\nแถวบน: Yield 97.3% (เป้า 98%) · OEE 72.7% · Defect 2,700 ppm · Output 103% ของแผน\nกลาง: Yield รายวัน + 7D rolling + เส้นเป้า\nล่าง: Pareto ของเสีย 3 รหัสแรก = 80% และตาราง OEE ตามไลน์ (สีตามสถานะ)\nทุกหน้ามีป้าย "ข้อมูลจำลองสำหรับฝึก"',
    en: [['KPI card', 'การ์ดตัวชี้วัด'], ['Pareto chart', 'แผนภูมิพาเรโต'], ['Drill-through', 'เจาะลงรายละเอียด'], ['Tooltip page', 'หน้าข้อมูลเมื่อชี้'], ['Scheduled refresh', 'ตั้งเวลารีเฟรช'], ['Reconcile', 'กระทบยอดกับแหล่งข้อมูล']],
    observe: ['ในการประชุมเช้าที่ไลน์ ทุกคนดูตัวเลขอะไรก่อน และใช้เวลาตัดสินใจนานแค่ไหน'],
    apply: 'ร่างโครง Dashboard 1 หน้าสำหรับหัวหน้ากะ: KPI 4 ตัว กราฟ 2 รูป และ Slicer 2 ตัว พร้อมเหตุผลที่เลือก',
    practice: 'ทำ Dashboard 1 หน้าจากไฟล์ฝึกตามโครงตัวอย่าง พร้อม Pareto, การ์ดสีตามสถานะ, Slicer และ Mobile layout แคปภาพใส่ Portfolio พร้อมคำอธิบายว่าใช้ข้อมูลจำลอง',
    sim: ['นำเสนอ Dashboard ให้ผู้จัดการ 2 นาที: เริ่มจาก "ข้อสรุป 1 ประโยค" แล้วชี้กราฟที่เป็นหลักฐาน และข้อเสนอขั้นต่อไป', 'สัมภาษณ์ Celestica IE / CI หรือ Process Engineer: "ถ้าให้คุณทำรายงาน Yield ประจำวัน จะออกแบบอย่างไร"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ต้องการแสดงแนวโน้ม Yield รายวัน กราฟใดเหมาะที่สุด', o: ['Pie chart', 'Line chart', 'Donut 3D', 'Treemap'], a: 1, why: 'Line chart แสดงการเปลี่ยนแปลงตามเวลาได้ชัดที่สุด' },
      { t: 'mcq', lv: 2, q: 'Pareto chart ใช้ทำอะไร', o: ['แสดงสัดส่วนเป็นวงกลม', 'จัดลำดับสาเหตุจากมากไปน้อยพร้อม % สะสม เพื่อเลือกแก้ข้อสำคัญก่อน', 'แสดงแผนที่', 'แสดงข้อมูลรายวินาที'], a: 1, why: 'กฎ 80/20: สาเหตุส่วนน้อยมักทำให้เกิดปัญหาส่วนใหญ่' },
      { t: 'mcq', lv: 2, q: 'ก่อนส่ง Dashboard ให้ผู้จัดการใช้จริง ควรทำอะไร', o: ['เพิ่มสีให้มากที่สุด', 'Reconcile ตัวเลขกับแหล่งข้อมูลและแสดงวันที่ Refresh ล่าสุด', 'ซ่อนตัวเลขที่ไม่ดี', 'ใส่กราฟทุกแบบ'], a: 1, why: 'ความน่าเชื่อถือมาจากตัวเลขที่ตรวจแล้วและรู้ว่าข้อมูลใหม่แค่ไหน' },
      { t: 'mcq', lv: 3, q: 'ข้อมูลอยู่ในเซิร์ฟเวอร์ของโรงงาน ต้องการ Refresh อัตโนมัติใน Power BI Service ต้องมีอะไร', o: ['Gateway', 'Bookmark', 'Field parameter', 'Tooltip'], a: 0, why: 'On-premises data gateway เชื่อมข้อมูลในองค์กรกับ Service เพื่อ Scheduled refresh' },
      { t: 'short', lv: 4, q: 'ร่างโครง Dashboard หัวหน้ากะ: KPI 4 ตัว กราฟ 2 รูป Slicer 2 ตัว พร้อมเหตุผล', model: 'KPI: Output เทียบแผน, Yield %, OEE %, Downtime นาที · กราฟ: Output/Yield รายชั่วโมงเทียบเป้า และ Pareto Downtime หรือของเสีย · Slicer: วันที่/กะ และไลน์ เหตุผล: หัวหน้ากะต้องรู้ว่าทันแผนไหม คุณภาพเป็นอย่างไร และต้องแก้อะไรก่อนในกะนี้',
        keys: [['KPI การผลิต', 'yield', 'oee', 'output', 'downtime', 'แผน'], ['กราฟแนวโน้ม + Pareto', 'pareto', 'แนวโน้ม', 'รายชั่วโมง', 'line'], ['Slicer + เหตุผล', 'slicer', 'กะ', 'ไลน์', 'เพราะ', 'เหตุผล']] }
    ] });

  /* link into the IE map (06.2) */
  (C.ieMap || []).forEach((s) => s.subs.forEach((x) => { if (/Power BI/.test(x.t)) x.ls = ['pbi-01', 'pbi-02', 'pbi-03', 'pbi-04', 'pbi-05', 'pbi-06', 'pbi-07', 'pbi-08']; }));
})(window.IEC);
