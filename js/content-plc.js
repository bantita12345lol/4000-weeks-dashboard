/* PLC from zero to job-ready basics. Simulation first; never test on a live machine without permission. */
(function (C) {
  C.tracks.push({ id: 'plc', name: 'PLC จาก 0 ถึงเขียนได้', en: 'PLC Programming & Automation', desc: 'อุปกรณ์ I/O, Ladder, Timer, Counter, Sequence, ติดตั้งโปรแกรม, Download/Upload' });
  const L = (o) => C.lessons.push(o);
  const cat = 'Machine & Automation';

  L({ id: 'plc-01', track: 'plc', cat, kpi: 'machine', title: 'PLC คืออะไร และทำงานอย่างไร', min: 5,
    points: [
      'PLC (Programmable Logic Controller) คือคอมพิวเตอร์อุตสาหกรรมที่อ่านสัญญาณจากอุปกรณ์ (Input) ประมวลผลตามโปรแกรม แล้วสั่งอุปกรณ์ทำงาน (Output)',
      'ทนฝุ่น ความร้อน สัญญาณรบกวน และทำงานต่อเนื่องได้หลายปี ต่างจากคอมพิวเตอร์ทั่วไปและ Microcontroller (เช่น Arduino) ที่ไม่ได้ออกแบบมาสำหรับโรงงาน',
      'ส่วนประกอบ: Power Supply, CPU, Input Module, Output Module, Communication Port',
      'Scan Cycle: อ่าน Input ทั้งหมด → ทำโปรแกรมจากบนลงล่าง ซ้ายไปขวา → เขียน Output ทั้งหมด → วนซ้ำ (หลายมิลลิวินาทีต่อรอบ)',
      'ก่อน PLC โรงงานใช้ Relay ต่อสายจำนวนมาก PLC ทำให้แก้ Logic ได้ด้วยซอฟต์แวร์แทนการเดินสายใหม่'
    ],
    en: [['Input / Output (I/O)', 'สัญญาณเข้า / สัญญาณออก'], ['Scan Cycle', 'รอบการทำงานของ PLC'], ['CPU', 'หน่วยประมวลผล'], ['Field Device', 'อุปกรณ์หน้างาน']],
    observe: ['เครื่องในไลน์ใช้ PLC ยี่ห้ออะไร (ดูจากตู้คอนโทรลเมื่อได้รับอนุญาต อย่าเปิดตู้เอง)', 'ไฟสถานะ RUN / ERR บน PLC เป็นสีอะไร'],
    apply: 'เลือกเครื่อง 1 เครื่อง เขียนว่า Input น่าจะมีอะไร และ Output น่าจะมีอะไร',
    q: [
      { t: 'mcq', lv: 1, q: 'ลำดับ Scan Cycle ของ PLC ข้อใดถูกต้อง', o: ['เขียน Output → อ่าน Input → ทำโปรแกรม', 'อ่าน Input → ทำโปรแกรม → เขียน Output', 'ทำโปรแกรม → อ่าน Input → เขียน Output', 'อ่าน Input อย่างเดียว'], a: 1, why: 'PLC อ่านสถานะ Input ทั้งหมดก่อน ประมวลผล แล้วอัปเดต Output ในตอนท้ายรอบ', wrong: ['ลำดับผิด', '', 'ต้องอ่าน Input ก่อนประมวลผล', 'ไม่ครบรอบ'] },
      { t: 'short', lv: 2, q: 'ทำไมโรงงานใช้ PLC แทนวงจร Relay', model: 'เพราะเปลี่ยน Logic ได้ด้วยการแก้โปรแกรม ไม่ต้องเดินสายใหม่ ตรวจสอบสถานะและหาสาเหตุเสียได้ง่ายผ่าน Monitor ทนทานต่อสภาพโรงงาน และเชื่อมต่อ HMI หรือระบบเก็บข้อมูลได้',
        keys: [['แก้ Logic ด้วยโปรแกรม', 'โปรแกรม', 'แก้', 'ยืดหยุ่น'], ['ลดการเดินสาย', 'สาย', 'relay', 'wiring'], ['Troubleshoot/Monitor ง่าย', 'monitor', 'ตรวจ', 'troubleshoot', 'หาสาเหตุ'], ['ทนทาน/เชื่อมต่อ', 'ทน', 'hmi', 'เชื่อมต่อ', 'สื่อสาร']] }
    ] });

  L({ id: 'plc-02', track: 'plc', cat, kpi: 'machine', title: 'อุปกรณ์ Input/Output: Sensor, Switch, Valve, Cylinder', min: 6,
    points: [
      'Input แบบ Digital (เปิด/ปิด): Push Button, Limit Switch, Proximity Sensor (จับโลหะ/วัตถุใกล้), Photoelectric Sensor (จับด้วยแสง), Emergency Stop',
      'Input แบบ Analog (ค่าต่อเนื่อง): Pressure Transmitter, Temperature (เช่น 4–20 mA หรือ 0–10 V)',
      'Output: Lamp, Buzzer, Relay, Contactor (สั่งมอเตอร์กำลังสูง), Solenoid Valve (สั่งลมให้ Cylinder เคลื่อนที่)',
      'Sensor แบบ NPN / PNP ต้องเลือกให้ตรงกับการต่อ Input ของ PLC (Sink/Source)',
      'Emergency Stop ต้องตัดพลังงานด้วยวงจรความปลอดภัย (Safety Relay/Safety PLC) ไม่ควรพึ่งโปรแกรม PLC ธรรมดาอย่างเดียว'
    ],
    en: [['Proximity Sensor', 'เซนเซอร์ตรวจจับระยะใกล้'], ['Photoelectric Sensor', 'เซนเซอร์แสง'], ['Solenoid Valve', 'วาล์วไฟฟ้าควบคุมลม/ของเหลว'], ['Contactor', 'คอนแทคเตอร์'], ['Actuator', 'อุปกรณ์ขับเคลื่อน']],
    observe: ['Cylinder ในเครื่องมี Sensor บอกตำแหน่งหน้า/หลังหรือไม่', 'ปุ่ม Emergency Stop อยู่ตรงไหนบ้าง'],
    apply: 'ทำตาราง I/O ของเครื่องง่าย ๆ 1 เครื่อง: ชื่ออุปกรณ์ | Input/Output | หน้าที่',
    q: [
      { t: 'mcq', lv: 2, q: 'อุปกรณ์ใดเป็น Output ของ PLC', o: ['Limit Switch', 'Photoelectric Sensor', 'Solenoid Valve', 'Push Button'], a: 2, why: 'Solenoid Valve รับคำสั่งจาก PLC เพื่อเปิดลมให้ Cylinder ทำงาน', wrong: ['เป็น Input', 'เป็น Input', '', 'เป็น Input'] },
      { t: 'mcq', lv: 6, q: 'ทำไม Emergency Stop ไม่ควรพึ่งโปรแกรม PLC ธรรมดาเพียงอย่างเดียว', o: ['เพราะโปรแกรมเขียนยาก', 'เพราะถ้า PLC หรือโปรแกรมผิดพลาด เครื่องอาจไม่หยุด ต้องมีวงจรความปลอดภัยตัดพลังงานโดยตรง', 'เพราะปุ่มแพง', 'เพราะกฎหมายห้ามใช้ PLC'], a: 1, why: 'ความปลอดภัยต้องไม่ขึ้นกับซอฟต์แวร์ที่อาจล้มเหลว จึงใช้ Safety Circuit ที่ออกแบบตามมาตรฐาน', wrong: ['ไม่ใช่เหตุผล', '', 'ไม่ใช่เหตุผล', 'ไม่ได้ห้ามใช้ PLC แต่ต้องใช้ Safety ที่เหมาะสม'] }
    ] });

  L({ id: 'plc-03', track: 'plc', cat, kpi: 'machine', title: 'Ladder พื้นฐาน: NO, NC, Coil และ Address', min: 6,
    points: [
      'Ladder Diagram เหมือนบันได: รางซ้ายคือไฟเข้า รางขวาคือกลับ แต่ละขั้นเรียก Rung',
      'Normally Open Contact (NO) ─| |─ : ผ่านเมื่อบิตเป็น 1 (ON)',
      'Normally Closed Contact (NC) ─|/|─ : ผ่านเมื่อบิตเป็น 0 (OFF)',
      'Coil ─( )─ : ถ้า Rung มีทางผ่าน บิตนั้นเป็น 1',
      'ต่ออนุกรม = AND, ต่อขนาน = OR',
      'Address ต่างกันตามยี่ห้อ: Mitsubishi X0 (Input) Y0 (Output) M0 (บิตภายใน), Omron 0.00 / 100.00, Siemens I0.0 / Q0.0 / M0.0',
      'Bit = 0/1, Byte = 8 bit, Word = 16 bit (ใช้เก็บตัวเลข เช่น D0 ใน Mitsubishi)'
    ],
    en: [['Rung', 'ขั้นของ Ladder'], ['Contact', 'หน้าสัมผัส'], ['Coil', 'คอยล์/เอาต์พุต'], ['Series / Parallel', 'อนุกรม / ขนาน']],
    observe: ['ถ้าได้เห็นหน้าจอ PLC ของช่าง ลองสังเกตว่า Contact ที่ทำงานเป็นสีอะไรใน Monitor'],
    apply: 'ไปที่ PLC Lab ลองแบบฝึก "ไฟติดเมื่อกดปุ่ม" และ "AND/OR"',
    q: [
      { t: 'mcq', lv: 2, q: 'Contact NO สอง Contact ต่ออนุกรมกันแล้วต่อ Coil ทำงานแบบใด', o: ['OR', 'AND', 'NOT', 'Timer'], a: 1, why: 'อนุกรมต้องผ่านทุกตัว จึงเป็น AND', wrong: ['OR คือขนาน', '', 'NOT คือ NC', 'ไม่ใช่ Timer'] },
      { t: 'mcq', lv: 2, q: 'Contact NC ของ X1 ผ่านกระแสเมื่อใด', o: ['เมื่อ X1 = 1', 'เมื่อ X1 = 0', 'ตลอดเวลา', 'ไม่เคยผ่าน'], a: 1, why: 'NC ผ่านเมื่อบิตเป็น 0 และตัดเมื่อบิตเป็น 1', wrong: ['นั่นคือ NO', '', 'ขึ้นกับสถานะบิต', 'ผ่านเมื่อบิตเป็น 0'] }
    ] });

  L({ id: 'plc-04', track: 'plc', cat, kpi: 'machine', title: 'Self-Holding (วงจรล็อกตัวเอง) Start/Stop มอเตอร์', min: 6,
    points: [
      'ปุ่ม Start เป็นแบบกดติดปล่อยดับ (Momentary) ถ้าต่อ Coil ตรง ๆ มอเตอร์จะหยุดทันทีที่ปล่อยปุ่ม',
      'Self-Holding: ต่อ Contact ของ Output (Y0) ขนานกับปุ่ม Start เพื่อ "จำ" สถานะ',
      'ปุ่ม Stop ต่ออนุกรมเป็นเงื่อนไขตัด',
      'Rung: (X0 Start OR Y0) AND NOT X1 Stop → Y0 Motor',
      'ในงานจริง ปุ่ม Stop มักเป็นหน้าสัมผัส NC ทางไฟฟ้า (Fail-safe: สายขาดแล้วเครื่องหยุด) ทำให้ในโปรแกรมใช้ NO ของ Input นั้น ต้องดูแบบวงจรไฟฟ้าก่อนเสมอ',
      'ทางเลือก: คำสั่ง SET/RST (Mitsubishi) หรือ S/R ใช้แทนได้ แต่ต้องระวังการค้างสถานะ'
    ],
    formula: 'Y0 = (X0 + Y0) · X1̅',
    example: 'กด X0 → Y0 ON และค้าง\nปล่อย X0 → Y0 ยัง ON เพราะ Contact Y0 ขนานอยู่\nกด X1 → Y0 OFF',
    en: [['Self-Holding / Latching', 'วงจรล็อกตัวเอง'], ['Momentary Push Button', 'ปุ่มกดแบบไม่ค้าง'], ['Fail-safe', 'ออกแบบให้ปลอดภัยเมื่อเกิดความผิดพลาด']],
    observe: ['ปุ่ม Start/Stop บนเครื่องเป็นสีอะไร (มาตรฐานทั่วไป Stop สีแดง Start สีเขียว)'],
    apply: 'ทำแบบฝึก Self-Holding ใน PLC Lab แล้วทำนายผลก่อนกดทุกครั้ง',
    q: [
      { t: 'mcq', lv: 2, q: 'ในวงจร Self-Holding Contact ใดต่อขนานกับปุ่ม Start', o: ['Contact ของปุ่ม Stop', 'Contact ของ Output (Y0) เอง', 'Timer', 'Emergency Stop'], a: 1, why: 'Contact ของ Y0 ทำให้ Rung ยังมีทางผ่านหลังปล่อยปุ่ม Start', wrong: ['Stop ต่ออนุกรม', '', 'ไม่เกี่ยวข้อง', 'E-Stop ต้องตัดวงจร'] },
      { t: 'short', lv: 4, q: 'ถ้ากด Start และ Stop พร้อมกันในวงจร (X0 OR Y0) AND NOT X1 ผลเป็นอย่างไร เพราะอะไร', model: 'Y0 จะ OFF เพราะ Stop (NOT X1) ต่ออนุกรมอยู่ เมื่อ X1 = 1 Rung ถูกตัดไม่ว่าจะกด Start หรือไม่ เรียกว่า Stop มีลำดับความสำคัญสูงกว่า (Stop priority) ซึ่งปลอดภัยกว่า',
        keys: [['ผลคือ OFF', 'off', 'ดับ', 'หยุด', 'ไม่ทำงาน'], ['Stop อนุกรมตัดวงจร', 'อนุกรม', 'ตัด', 'stop'], ['Stop priority/ปลอดภัย', 'ปลอดภัย', 'priority', 'สำคัญกว่า']] }
    ] });

  L({ id: 'plc-05', track: 'plc', cat, kpi: 'machine', title: 'Interlock: ป้องกันสองคำสั่งชนกัน', min: 5,
    points: [
      'Interlock คือเงื่อนไขที่ห้ามสองการทำงานเกิดพร้อมกัน เช่น มอเตอร์เดินหน้าและถอยหลัง หรือ Cylinder ยื่นและหดพร้อมกัน',
      'ใส่ NC Contact ของ Output อีกตัวไว้ใน Rung: Forward = (X0 OR Y0) AND NOT X2 AND NOT Y1',
      'งานจริงต้องมี Interlock ทางไฟฟ้า (Contactor Interlock) ด้วย ไม่พึ่งโปรแกรมอย่างเดียว',
      'Interlock ยังใช้กับเงื่อนไขความปลอดภัย เช่น ประตูเครื่องปิด (Door Switch) จึงให้เดินได้'
    ],
    en: [['Interlock', 'การล็อกเงื่อนไขร่วม'], ['Forward / Reverse', 'เดินหน้า / ถอยหลัง'], ['Door Switch', 'สวิตช์ประตูนิรภัย']],
    observe: ['เครื่องที่มีประตู ถ้าเปิดประตูแล้วเครื่องหยุดหรือไม่'],
    apply: 'ทำแบบฝึก Forward/Reverse ใน PLC Lab แล้วลองกดสองปุ่มพร้อมกัน',
    q: [
      { t: 'mcq', lv: 4, q: 'ใน Rung Forward ควรใส่ Contact ใดเพื่อป้องกันการเดินพร้อม Reverse', o: ['NO ของ Y1 (Reverse)', 'NC ของ Y1 (Reverse)', 'NO ของ X0', 'ไม่ต้องใส่'], a: 1, why: 'NC ของ Y1 จะตัด Forward เมื่อ Reverse ทำงานอยู่', wrong: ['NO จะทำให้ Forward ทำงานเฉพาะตอน Reverse ทำงาน ซึ่งผิด', '', 'X0 คือ Start ของ Forward เอง', 'อันตรายต่อมอเตอร์'] }
    ] });

  L({ id: 'plc-06', track: 'plc', cat, kpi: 'machine', title: 'Timer (TON) และ Counter (CTU)', min: 6,
    points: [
      'TON (On-Delay Timer): เมื่อเงื่อนไข ON ครบเวลาที่ตั้ง (Preset) Contact ของ Timer จึง ON ถ้าเงื่อนไขหลุดก่อนครบ เวลาจะรีเซ็ต',
      'TOF (Off-Delay): หน่วงเวลาหลังเงื่อนไข OFF ใช้กับพัดลมระบายความร้อนหลังเครื่องหยุด',
      'Mitsubishi: T0 K50 = 5.0 วินาที (หน่วย 100 ms สำหรับ Timer ทั่วไป) ต้องตรวจหน่วยของรุ่นที่ใช้',
      'Counter (CTU): นับขอบขาขึ้นของสัญญาณ เมื่อครบค่า Preset Contact ของ Counter ON ต้องมีคำสั่ง Reset (RST C0)',
      'การนับชิ้นงานจาก Sensor ต้องนับตอนขอบขาขึ้น (Rising Edge) ไม่เช่นนั้นชิ้นเดียวอาจนับหลายครั้ง'
    ],
    example: 'กดปุ่ม X0 ค้าง 5 วินาที → T0 ครบ → ไฟ Y0 ติด\nSensor X0 เห็นชิ้นงาน 5 ครั้ง → C0 ครบ → Y0 ไฟเต็มกล่อง กด X1 เพื่อ Reset',
    en: [['Preset', 'ค่าตั้ง'], ['Elapsed / Current Value', 'ค่าปัจจุบัน'], ['Rising Edge', 'ขอบขาขึ้น'], ['Reset', 'รีเซ็ต']],
    observe: ['เครื่องมีการหน่วงเวลาตรงไหน เช่น กดแล้วรอ 2 วินาทีจึงเริ่ม'],
    apply: 'ทำแบบฝึก Timer และ Counter ใน PLC Lab',
    q: [
      { t: 'mcq', lv: 2, q: 'TON ตั้ง 3 วินาที เงื่อนไข ON 2 วินาทีแล้ว OFF ผลเป็นอย่างไร', o: ['Timer ON', 'Timer ไม่ ON และค่าเวลารีเซ็ต', 'Timer ค้างที่ 2 วินาทีตลอดไป', 'Timer นับถอยหลัง'], a: 1, why: 'TON ต้องได้เงื่อนไขต่อเนื่องครบเวลา หลุดเมื่อไรรีเซ็ต (ถ้าต้องการสะสมใช้ Retentive Timer)', wrong: ['ยังไม่ครบเวลา', '', 'นั่นคือ Retentive Timer', 'ไม่ใช่การทำงานของ TON'] },
      { t: 'mcq', lv: 4, q: 'นับชิ้นงานด้วย Sensor แล้วได้ค่ามากกว่าจริงหลายเท่า สาเหตุที่น่าเป็นไปได้มากที่สุดคือ', o: ['Counter เสีย', 'นับจากสถานะ ON ทุกรอบ Scan แทนการนับขอบขาขึ้น หรือ Sensor สั่น', 'Timer ตั้งผิด', 'PLC ไม่มีไฟ'], a: 1, why: 'ถ้าใช้ Logic ที่นับทุกรอบ Scan ขณะ Sensor ON หรือสัญญาณกระเด้ง (Bounce) จะได้ค่าเกิน ต้องใช้ Edge และ Filter', wrong: ['ไม่ใช่สาเหตุแรกที่ควรสงสัย', '', 'ไม่เกี่ยวกับการนับ', 'ถ้าไม่มีไฟจะไม่นับเลย'] }
    ] });

  L({ id: 'plc-07', track: 'plc', cat, kpi: 'machine', title: 'Sequence Control: Cylinder A+ B+ A− B−', min: 7,
    points: [
      'เครื่องจริงทำงานเป็นขั้นตอน (Step) แต่ละขั้นมีเงื่อนไขเริ่มและเงื่อนไขจบ',
      'วิธีเขียน: ใช้บิตภายใน M แทน Step (M10 = Step 1, M11 = Step 2...) เมื่อเงื่อนไขของ Step ปัจจุบันครบ → SET Step ถัดไป RST Step ปัจจุบัน',
      'ตัวอย่าง A+ B+ A− B−: Start → A ยื่น → Sensor A หน้า ON → B ยื่น → Sensor B หน้า ON → A หด → Sensor A หลัง ON → B หด → จบ',
      'ต้องมี Timeout Alarm: ถ้า Step ค้างนานเกินกำหนด (เช่น Sensor ไม่ ON ใน 3 วินาที) ให้แจ้ง Alarm และหยุดอย่างปลอดภัย',
      'Manual/Auto Mode: โหมด Manual ให้กดสั่งทีละตัวเพื่อซ่อม โหมด Auto เดินตาม Sequence ห้ามทำงานพร้อมกัน',
      'วาด Timing Chart หรือ Flowchart ก่อนเขียน Ladder เสมอ'
    ],
    en: [['Sequence', 'ลำดับการทำงาน'], ['Step', 'ขั้นตอน'], ['Timeout Alarm', 'แจ้งเตือนเมื่อเกินเวลา'], ['Manual / Auto Mode', 'โหมดมือ / อัตโนมัติ']],
    observe: ['เครื่องที่ใช้ลมทำงานกี่ขั้นตอนต่อรอบ ลองนับจากการมอง'],
    apply: 'เขียน Flowchart ของเครื่องที่สังเกตได้ 1 เครื่อง (Step + เงื่อนไขจบแต่ละ Step)',
    q: [
      { t: 'short', lv: 5, q: 'Sequence ค้างที่ Step "รอ Sensor B หน้า" บ่อยครั้ง คุณจะตรวจสอบอะไรบ้าง (ไม่แก้เครื่องเอง)', model: 'ดูสถานะ Input ของ Sensor B ใน Monitor ว่า ON หรือไม่ ตรวจว่า Cylinder B ยื่นสุดจริงหรือติดขัด ดูแรงดันลม ตำแหน่งและความสะอาดของ Sensor ดูประวัติ Alarm ว่าเกิดช่วงไหน แล้วแจ้งช่างหรือพี่เลี้ยงพร้อมข้อมูล',
        keys: [['ดู Monitor/Input', 'monitor', 'input', 'สถานะ'], ['ตรวจกลไก Cylinder/ลม', 'cylinder', 'ลม', 'ติดขัด', 'แรงดัน'], ['ตรวจ Sensor', 'sensor', 'เซนเซอร์', 'ตำแหน่ง', 'สกปรก'], ['ข้อมูล Alarm/แจ้งช่าง', 'alarm', 'ประวัติ', 'แจ้ง', 'ช่าง']] }
    ] });

  L({ id: 'plc-08', track: 'plc', cat, kpi: 'machine', title: 'ดาวน์โหลดและติดตั้งซอฟต์แวร์ PLC (ฝึกด้วย Simulator)', min: 8,
    points: [
      'เริ่มจาก Simulator ก่อนเสมอ ไม่ต้องมี PLC จริงก็ฝึกได้',
      'ทางเลือกฟรีที่เริ่มได้ทันที: OpenPLC Editor (โอเพนซอร์ส มี Simulation เขียน Ladder ตามมาตรฐาน IEC 61131-3) และ CODESYS (ดาวน์โหลดฟรีหลังสมัครบัญชี มี Soft PLC จำลอง)',
      'ซอฟต์แวร์แบรนด์ที่พบในโรงงานไทย: Mitsubishi GX Works2/GX Works3 (มี Simulator ในตัว), Omron CX-Programmer/Sysmac Studio, Siemens TIA Portal + PLCSIM, Keyence KV Studio — มักต้องสมัครบัญชีกับผู้ผลิต และบางตัวมีรุ่นทดลองใช้จำกัดเวลา ตรวจเงื่อนไขล่าสุดที่เว็บผู้ผลิต',
      'ขั้นตอนทั่วไปบน Windows 11: 1) ค้นหาชื่อซอฟต์แวร์ + official download 2) สมัครบัญชีกับผู้ผลิต 3) ตรวจ System Requirements 4) ดาวน์โหลดไฟล์ติดตั้ง 5) คลิกขวา Run as administrator 6) ใส่ License/เลือกโหมดทดลอง 7) รีสตาร์ท 8) สร้างโปรเจกต์ใหม่ เลือกรุ่น CPU 9) เปิด Simulator',
      'ห้ามดาวน์โหลดจากเว็บแจกโปรแกรมเถื่อน เสี่ยงไวรัสและผิดลิขสิทธิ์',
      'ถ้าติดตั้งไม่ผ่าน: ตรวจสิทธิ์ Admin, ปิดโปรแกรมอื่น, ติดตั้ง .NET/Visual C++ Runtime ตามที่ตัวติดตั้งแจ้ง, ดูพื้นที่ดิสก์'
    ],
    en: [['Simulator', 'โปรแกรมจำลอง'], ['License', 'สิทธิ์ใช้งาน'], ['Trial Version', 'รุ่นทดลอง'], ['IEC 61131-3', 'มาตรฐานภาษาโปรแกรม PLC']],
    observe: ['ถามพี่เลี้ยงว่าโรงงานใช้ซอฟต์แวร์ PLC ตัวไหน และใครมีสิทธิ์แก้โปรแกรม'],
    apply: 'ติดตั้ง OpenPLC Editor หรือ CODESYS แล้วเขียน Self-Holding ให้รันใน Simulation ได้ จดผลลงบันทึก',
    q: [
      { t: 'mcq', lv: 2, q: 'ถ้ายังไม่มี PLC จริง ควรฝึกเขียนโปรแกรมอย่างไร', o: ['ไปลองกับเครื่องในไลน์ผลิต', 'ใช้ Simulator เช่น OpenPLC หรือ CODESYS หรือ Simulator ของผู้ผลิต', 'รอจนกว่าจะได้งาน', 'ดาวน์โหลดโปรแกรม Crack'], a: 1, why: 'Simulator ปลอดภัย ไม่กระทบการผลิต และฝึกได้ทันที', wrong: ['อันตรายและไม่ได้รับอนุญาต', '', 'เสียโอกาสฝึก', 'ผิดกฎหมายและเสี่ยงไวรัส'] }
    ] });

  L({ id: 'plc-09', track: 'plc', cat, kpi: 'machine', title: 'Download / Upload โปรแกรมกับ PLC จริงอย่างปลอดภัย', min: 7,
    points: [
      'ศัพท์ (Mitsubishi): Write to PLC = ส่งโปรแกรมจากคอมไป PLC, Read from PLC = ดึงโปรแกรมจาก PLC มาที่คอม (Siemens/Omron ใช้คำ Download/Upload ทิศทางเดียวกันนี้)',
      'ก่อนเชื่อมต่อ: ได้รับอนุญาตจากหัวหน้า/ผู้ดูแลเครื่อง, เครื่องอยู่ในสภาพปลอดภัย ไม่มีคนในพื้นที่อันตราย, ทราบขั้นตอน Lockout/Tagout ของโรงงาน',
      'ขั้นตอน: 1) ต่อสาย USB/Ethernet/RS-232 ตามรุ่น 2) ตั้งค่า Connection Target (Port, IP) 3) Test Connection 4) Read from PLC เพื่อสำรองโปรแกรมเดิมก่อนเสมอ 5) Verify/Compare โปรแกรมใหม่กับของเดิม 6) เปลี่ยน PLC เป็น STOP เมื่อได้รับอนุญาต 7) Write 8) RUN 9) Monitor และทดสอบทีละฟังก์ชัน',
      'บางระบบรองรับ Online Edit (แก้ขณะ RUN) เป็นงานความเสี่ยงสูง ใช้เฉพาะผู้มีสิทธิ์',
      'เก็บไฟล์ Backup ตั้งชื่อด้วยชื่อเครื่อง + วันที่ + เวอร์ชัน และบันทึกการเปลี่ยนแปลง (Change Log)',
      'นักศึกษาฝึกงาน: ดูและเรียนรู้ได้ แต่ไม่ Write โปรแกรมลงเครื่องผลิตเอง'
    ],
    en: [['Write to PLC / Download', 'ส่งโปรแกรมลง PLC'], ['Read from PLC / Upload', 'ดึงโปรแกรมจาก PLC'], ['Verify / Compare', 'ตรวจเทียบโปรแกรม'], ['Lockout/Tagout (LOTO)', 'การตัดพลังงานและติดป้ายล็อก']],
    observe: ['โรงงานเก็บ Backup โปรแกรม PLC ไว้ที่ไหน ใครดูแล'],
    apply: 'เขียน Checklist ก่อน Download โปรแกรม 6 ข้อ ด้วยภาษาของตัวเอง',
    q: [
      { t: 'mcq', lv: 4, q: 'ก่อน Write โปรแกรมใหม่ลง PLC สิ่งแรกที่ต้องทำหลังเชื่อมต่อได้คืออะไร', o: ['Write ทันที', 'Read from PLC เพื่อสำรองโปรแกรมเดิม', 'ลบโปรแกรมเดิม', 'ปิดไฟ PLC'], a: 1, why: 'ถ้าโปรแกรมใหม่มีปัญหา ต้องย้อนกลับไปโปรแกรมเดิมได้ทันที', wrong: ['เสี่ยงมาก', '', 'ทำให้ไม่มีทางย้อนกลับ', 'จะเชื่อมต่อไม่ได้'] },
      { t: 'short', lv: 6, q: 'ทำไมนักศึกษาฝึกงานไม่ควร Write โปรแกรมลงเครื่องผลิตเอง แม้จะเขียนเป็นแล้ว', model: 'เพราะการเปลี่ยนโปรแกรมกระทบความปลอดภัยของคนและการผลิต ต้องผ่านการอนุมัติ การประเมินความเสี่ยง และการทดสอบตามขั้นตอนของโรงงาน ผู้ที่ทำต้องมีสิทธิ์และรับผิดชอบได้ หากผิดพลาดอาจเกิดอุบัติเหตุหรือของเสียจำนวนมาก',
        keys: [['ความปลอดภัย', 'ปลอดภัย', 'อุบัติเหตุ', 'safety'], ['ต้องได้รับอนุมัติ/สิทธิ์', 'อนุมัติ', 'สิทธิ์', 'อนุญาต'], ['กระทบการผลิต', 'การผลิต', 'ของเสีย', 'หยุด'], ['ขั้นตอน/ทดสอบ', 'ขั้นตอน', 'ทดสอบ', 'ประเมินความเสี่ยง']] }
    ] });

  L({ id: 'plc-10', track: 'plc', cat, kpi: 'problem', title: 'Troubleshooting PLC เบื้องต้น และโปรเจกต์ Portfolio', min: 6,
    points: [
      'ลำดับคิดเมื่อเครื่องไม่ทำงาน: ไฟเลี้ยงมาไหม → PLC อยู่ RUN ไหม มี ERR ไหม → Input ที่ควร ON ติดไฟหรือไม่ → Rung ไหนไม่ผ่าน (ดูใน Monitor) → Output สั่งแล้ว อุปกรณ์ทำงานไหม',
      'ไฟ LED ที่ Input Module บอกว่า PLC เห็นสัญญาณหรือไม่ ถ้า Sensor ทำงานแต่ LED ไม่ติด ปัญหาอยู่ที่สายหรือ Sensor',
      'ถ้า Output LED ติดแต่ Valve ไม่ทำงาน ตรวจฟิวส์ สาย Coil Valve และลม',
      'โปรเจกต์ Portfolio ที่ทำได้ด้วย Simulator: 1) Conveyor นับชิ้นงานและคัดแยก 2) Cylinder Sequence พร้อม Timeout Alarm 3) Traffic Light 4) ระบบ Manual/Auto ต้องมี I/O List, Flowchart, Ladder, วิดีโอจำลอง และอธิบายบทเรียน'
    ],
    en: [['Troubleshooting', 'การหาสาเหตุและแก้ไข'], ['I/O List', 'ตารางรายการ I/O'], ['Alarm History', 'ประวัติแจ้งเตือน']],
    observe: ['เมื่อช่างแก้เครื่อง เขาดูอะไรเป็นอย่างแรก'],
    apply: 'เลือก 1 โปรเจกต์ Portfolio แล้วเพิ่มในคลังไอเดีย (Kaizen/Project)',
    q: [
      { t: 'mcq', lv: 5, q: 'Sensor ทำงาน (ไฟที่ตัว Sensor ติด) แต่ LED Input ที่ PLC ไม่ติด ควรสงสัยอะไรก่อน', o: ['โปรแกรม Ladder ผิด', 'สายสัญญาณ ขั้วต่อ หรือชนิด NPN/PNP ไม่ตรงกับการต่อ Input', 'Output Module เสีย', 'Timer ตั้งผิด'], a: 1, why: 'LED Input ไม่ติดแปลว่าสัญญาณไม่มาถึง PLC จึงยังไม่เกี่ยวกับโปรแกรม', wrong: ['โปรแกรมทำงานหลังจาก PLC เห็น Input แล้ว', '', 'ไม่เกี่ยวกับ Input', 'ไม่เกี่ยวกับ Input'] }
    ] });

  /* PLC Lab exercise descriptors (logic lives in plc-lab.js) */
  C.plcLab = [
    { id: 'and-or', title: 'AND / OR', goal: 'Y0 ติดเมื่อกด X0 และ X1 พร้อมกัน, Y1 ติดเมื่อกด X0 หรือ X1', predict: 'กด X0 อย่างเดียว ไฟไหนติด' },
    { id: 'self-hold', title: 'Self-Holding Start/Stop', goal: 'กด X0 (Start) มอเตอร์ Y0 เดินค้าง กด X1 (Stop) แล้วหยุด', predict: 'กด Start แล้วปล่อย Y0 ยังติดอยู่ไหม เพราะอะไร' },
    { id: 'interlock', title: 'Forward / Reverse Interlock', goal: 'X0 เดินหน้า (Y0), X1 ถอยหลัง (Y1), X2 Stop ห้ามเดินพร้อมกัน', predict: 'ขณะ Y0 ทำงาน กด X1 จะเกิดอะไรขึ้น' },
    { id: 'timer', title: 'On-Delay Timer (TON)', goal: 'กด X0 ค้าง 3 วินาที → T0 ครบ → Y0 ติด', predict: 'ถ้าปล่อย X0 ที่ 2 วินาที แล้วกดใหม่ จะเริ่มนับจากเท่าไร' },
    { id: 'counter', title: 'Counter นับชิ้นงาน (CTU)', goal: 'X0 คือ Sensor ชิ้นงาน นับครบ 5 → Y0 ไฟเต็มกล่อง, X1 Reset', predict: 'ถ้ากด X0 ค้างไว้ จะนับกี่ครั้ง' }
  ];
})(window.IEC);
