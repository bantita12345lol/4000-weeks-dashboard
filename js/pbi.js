/* Power BI hub (#pbi): lessons with progress, practice dataset prompt, DAX library by category (every function has a copy-prompt button), project and interview prompts.
   No API keys: prompts are copied to use in any AI chat. Example data is simulated manufacturing data. */
(function () {
  const A = window.A; const D = A.D; const R = A.routes; const C = window.IEC; const { esc } = A;
  const F = (n, syn, th, ex) => ({ n, syn, th, ex });
  const DAX = [
    ['Aggregation · รวมค่า', [
      F('SUM', 'SUM ( column )', 'รวมค่าในคอลัมน์ตัวเลข', 'Good Qty = SUM ( Production[Good] )'),
      F('AVERAGE', 'AVERAGE ( column )', 'ค่าเฉลี่ยของคอลัมน์ (ระวัง: อย่าเฉลี่ยเปอร์เซ็นต์)', 'Avg Downtime = AVERAGE ( Production[DowntimeMin] )'),
      F('MIN / MAX', 'MIN ( column ) / MAX ( column )', 'ค่าน้อยสุด / มากสุด', 'Last Date = MAX ( Production[Date] )'),
      F('COUNT / COUNTA', 'COUNT ( column ) / COUNTA ( column )', 'นับแถวที่มีค่า (ตัวเลข / ทุกชนิด)', 'Records = COUNT ( Production[Good] )'),
      F('COUNTROWS', 'COUNTROWS ( table )', 'นับจำนวนแถวของตาราง', 'Defect Events = COUNTROWS ( DefectLog )'),
      F('COUNTBLANK', 'COUNTBLANK ( column )', 'นับช่องว่าง ใช้ตรวจคุณภาพข้อมูล', 'Missing Good = COUNTBLANK ( Production[Good] )'),
      F('DISTINCTCOUNT', 'DISTINCTCOUNT ( column )', 'นับค่าไม่ซ้ำ', 'Models Built = DISTINCTCOUNT ( Production[ProductID] )'),
      F('MEDIAN', 'MEDIAN ( column )', 'ค่ามัธยฐาน ทนต่อค่าผิดปกติ', 'Median Downtime = MEDIAN ( Production[DowntimeMin] )'),
      F('PERCENTILE.INC', 'PERCENTILE.INC ( column, k )', 'เปอร์เซ็นไทล์ เช่น 0.9', 'P90 Downtime = PERCENTILE.INC ( Production[DowntimeMin], 0.9 )'),
      F('STDEV.S / VAR.S', 'STDEV.S ( column ) / VAR.S ( column )', 'ส่วนเบี่ยงเบนมาตรฐาน / ความแปรปรวนของตัวอย่าง', 'SD Output = STDEV.S ( Production[Output] )')
    ]],
    ['Iterators · วนทีละแถว', [
      F('SUMX', 'SUMX ( table, expression )', 'คำนวณทีละแถวแล้วรวม', 'Ideal Min = SUMX ( Production, Production[Output] * Production[IdealCT_s] ) / 60'),
      F('AVERAGEX', 'AVERAGEX ( table, expression )', 'เฉลี่ยผลการคำนวณต่อแถว', 'Avg Daily Yield = AVERAGEX ( VALUES ( \'Date\'[Date] ), [Yield %] )'),
      F('MINX / MAXX', 'MINX ( table, expr ) / MAXX ( table, expr )', 'ค่าน้อยสุด / มากสุดของผลต่อแถว', 'Worst Line Yield = MINX ( VALUES ( Line[LineName] ), [Yield %] )'),
      F('COUNTX', 'COUNTX ( table, expression )', 'นับแถวที่ผลไม่ว่าง', 'Days With Defect = COUNTX ( VALUES ( \'Date\'[Date] ), [Defect Qty] )'),
      F('PRODUCTX', 'PRODUCTX ( table, expression )', 'คูณผลทุกแถว เช่น Rolled yield', 'Rolled Yield = PRODUCTX ( VALUES ( Station[StationID] ), [Station FPY] )'),
      F('RANKX', 'RANKX ( table, expression, [value], [order], [ties] )', 'จัดอันดับ', 'Line Rank = RANKX ( ALL ( Line[LineName] ), [OEE %], , DESC )'),
      F('CONCATENATEX', 'CONCATENATEX ( table, expr, delimiter )', 'ต่อข้อความหลายแถว', 'Lines Below = CONCATENATEX ( FILTER ( VALUES ( Line[LineName] ), [Yield %] < 0.97 ), Line[LineName], ", " )')
    ]],
    ['Filter · ควบคุมตัวกรอง', [
      F('CALCULATE', 'CALCULATE ( expression, filter1, … )', 'คำนวณภายใต้ตัวกรองที่แก้ไข (ฟังก์ชันสำคัญที่สุด)', 'Night Yield % = CALCULATE ( [Yield %], Production[Shift] = "Night" )'),
      F('CALCULATETABLE', 'CALCULATETABLE ( table, filter1, … )', 'เหมือน CALCULATE แต่คืนตาราง', 'Night Rows = COUNTROWS ( CALCULATETABLE ( Production, Production[Shift] = "Night" ) )'),
      F('FILTER', 'FILTER ( table, condition )', 'คืนแถวที่ผ่านเงื่อนไข', 'Days Below Target = COUNTROWS ( FILTER ( VALUES ( \'Date\'[Date] ), [Yield %] < 0.97 ) )'),
      F('ALL', 'ALL ( table | column )', 'ลบตัวกรอง หรือคืนทุกแถว', 'Factory Yield = CALCULATE ( [Yield %], ALL ( Line ) )'),
      F('REMOVEFILTERS', 'REMOVEFILTERS ( table | column )', 'ลบตัวกรองใน CALCULATE (อ่านง่ายกว่า ALL)', 'Defect All = CALCULATE ( [Defect Qty], REMOVEFILTERS ( Defect ) )'),
      F('ALLEXCEPT', 'ALLEXCEPT ( table, column, … )', 'ลบตัวกรองทั้งตารางยกเว้นคอลัมน์ที่ระบุ', 'Area Total = CALCULATE ( [Good Qty], ALLEXCEPT ( Line, Line[Area] ) )'),
      F('ALLSELECTED', 'ALLSELECTED ( table | column )', 'คงตัวกรองที่ผู้ใช้เลือกใน Slicer ลบตัวกรองจากแถว Visual', 'Share of Selected = DIVIDE ( [Good Qty], CALCULATE ( [Good Qty], ALLSELECTED ( Line ) ) )'),
      F('KEEPFILTERS', 'KEEPFILTERS ( filter )', 'กรองเพิ่มโดยไม่ทับตัวกรองเดิม', 'Line2 Only = CALCULATE ( [Good Qty], KEEPFILTERS ( Line[LineName] = "Line 2" ) )'),
      F('VALUES', 'VALUES ( column | table )', 'ค่าไม่ซ้ำภายใต้ตัวกรอง (รวมแถวว่างจากความสัมพันธ์ที่ไม่ตรง)', 'Lines Shown = COUNTROWS ( VALUES ( Line[LineName] ) )'),
      F('DISTINCT', 'DISTINCT ( column )', 'ค่าไม่ซ้ำ (ไม่รวมแถวว่างเพิ่ม)', 'Codes = COUNTROWS ( DISTINCT ( DefectLog[DefectCode] ) )'),
      F('SELECTEDVALUE', 'SELECTEDVALUE ( column, [alternate] )', 'ค่าที่ถูกเลือกเมื่อมีค่าเดียว', 'Selected Line = SELECTEDVALUE ( Line[LineName], "ทุกไลน์" )'),
      F('HASONEVALUE', 'HASONEVALUE ( column )', 'TRUE ถ้าถูกกรองเหลือค่าเดียว', 'Title = IF ( HASONEVALUE ( Line[LineName] ), "รายไลน์", "รวม" )'),
      F('ISFILTERED', 'ISFILTERED ( column )', 'TRUE ถ้าคอลัมน์ถูกกรองโดยตรง', 'Filter Note = IF ( ISFILTERED ( Product[Model] ), "กรองรุ่นอยู่", "ทุกรุ่น" )'),
      F('ISINSCOPE', 'ISINSCOPE ( column )', 'TRUE ถ้าเป็นระดับที่แสดงอยู่ใน Matrix ใช้แยกแถวรวม', 'Rank Show = IF ( ISINSCOPE ( Line[LineName] ), [Line Rank] )')
    ]],
    ['Relationships · ความสัมพันธ์', [
      F('RELATED', 'RELATED ( column )', 'ดึงค่าจากตารางฝั่ง 1 ในบริบทแถว', 'Column ใน Production: Area = RELATED ( Line[Area] )'),
      F('RELATEDTABLE', 'RELATEDTABLE ( table )', 'ดึงแถวที่เกี่ยวข้องจากฝั่ง *', 'Column ใน Line: Defect Events = COUNTROWS ( RELATEDTABLE ( DefectLog ) )'),
      F('USERELATIONSHIP', 'USERELATIONSHIP ( col1, col2 )', 'ใช้ความสัมพันธ์ Inactive ชั่วคราว', 'Ship Qty = CALCULATE ( [Good Qty], USERELATIONSHIP ( Production[ShipDate], \'Date\'[Date] ) )'),
      F('CROSSFILTER', 'CROSSFILTER ( col1, col2, direction )', 'เปลี่ยนทิศทางการกรองชั่วคราว', 'Lines With Defect = CALCULATE ( DISTINCTCOUNT ( Line[LineID] ), CROSSFILTER ( DefectLog[LineID], Line[LineID], BOTH ) )'),
      F('TREATAS', 'TREATAS ( table_expr, column, … )', 'ใช้ค่าเป็นตัวกรองของอีกตารางโดยไม่มีความสัมพันธ์', 'Target Yield = CALCULATE ( MAX ( Target[Yield] ), TREATAS ( VALUES ( Line[LineID] ), Target[LineID] ) )'),
      F('LOOKUPVALUE', 'LOOKUPVALUE ( result_col, search_col, value )', 'ค้นค่าแบบ VLOOKUP (ใช้เมื่อไม่มีความสัมพันธ์)', 'Column: Std CT = LOOKUPVALUE ( Standard[CT_s], Standard[ProductID], Production[ProductID] )')
    ]],
    ['Table · สร้างตาราง', [
      F('SUMMARIZECOLUMNS', 'SUMMARIZECOLUMNS ( groupBy, "Name", expr, … )', 'จัดกลุ่มและคำนวณ (ใช้ใน Calculated table / Query)', 'LineSummary = SUMMARIZECOLUMNS ( Line[LineName], "Yield", [Yield %], "OEE", [OEE %] )'),
      F('SUMMARIZE', 'SUMMARIZE ( table, groupBy, … )', 'จัดกลุ่มแถว (แนะนำให้ใช้คู่ ADDCOLUMNS สำหรับคอลัมน์คำนวณ)', 'ByModel = SUMMARIZE ( Production, Product[Model] )'),
      F('ADDCOLUMNS', 'ADDCOLUMNS ( table, "Name", expr, … )', 'เพิ่มคอลัมน์คำนวณให้ตาราง', 'T = ADDCOLUMNS ( VALUES ( Line[LineName] ), "Yield", [Yield %] )'),
      F('SELECTCOLUMNS', 'SELECTCOLUMNS ( table, "Name", expr, … )', 'เลือกหรือเปลี่ยนชื่อคอลัมน์', 'T = SELECTCOLUMNS ( Line, "Line", Line[LineName] )'),
      F('TOPN', 'TOPN ( n, table, orderBy, [order] )', 'n แถวแรกตามลำดับ', 'Top3 Defect Qty = CALCULATE ( [Defect Qty], TOPN ( 3, VALUES ( Defect[DefectName] ), [Defect Qty] ) )'),
      F('GENERATESERIES', 'GENERATESERIES ( start, end, step )', 'สร้างลำดับตัวเลข (ใช้ทำ What-if parameter)', 'TargetList = GENERATESERIES ( 0.90, 1.00, 0.005 )'),
      F('CALENDAR / CALENDARAUTO', 'CALENDAR ( start, end ) / CALENDARAUTO ()', 'สร้างตารางวันที่ต่อเนื่อง', 'Date = CALENDAR ( DATE ( 2026, 1, 1 ), DATE ( 2027, 12, 31 ) )'),
      F('UNION / EXCEPT / INTERSECT', 'UNION ( t1, t2 ) …', 'รวม / ผลต่าง / ส่วนร่วมของตาราง', 'NewCodes = EXCEPT ( VALUES ( DefectLog[DefectCode] ), VALUES ( Defect[DefectCode] ) )'),
      F('DATATABLE', 'DATATABLE ( "Col", TYPE, {{…}} )', 'สร้างตารางเล็กด้วยมือ', 'Status = DATATABLE ( "Status", STRING, "Order", INTEGER, {{ "On target", 1 }, { "Watch", 2 }, { "Below", 3 }} )'),
      F('CROSSJOIN', 'CROSSJOIN ( t1, t2 )', 'ทุกคู่ผสมของสองตาราง', 'LineModel = CROSSJOIN ( VALUES ( Line[LineName] ), VALUES ( Product[Model] ) )')
    ]],
    ['Logical & Info · เงื่อนไข', [
      F('IF', 'IF ( condition, then, [else] )', 'เงื่อนไขเดียว', 'Flag = IF ( [Yield %] < 0.97, "ต่ำกว่าเป้า", "ผ่าน" )'),
      F('SWITCH', 'SWITCH ( TRUE (), cond1, r1, …, else )', 'หลายเงื่อนไขตามลำดับ', 'OEE Status = SWITCH ( TRUE (), [OEE %] >= 0.85, "World class", [OEE %] >= 0.65, "Good", "Improve" )'),
      F('AND / OR / NOT', 'AND ( a, b ) หรือ a && b · OR ( a, b ) หรือ a || b', 'เชื่อมเงื่อนไข', 'Alert = IF ( [Yield %] < 0.97 && [Output vs Plan] < 1, 1, 0 )'),
      F('IFERROR', 'IFERROR ( value, value_if_error )', 'จัดการ Error (ใช้ DIVIDE ดีกว่าสำหรับการหาร)', 'Safe = IFERROR ( VALUE ( Production[Lot] ), BLANK () )'),
      F('ISBLANK / BLANK', 'ISBLANK ( value ) / BLANK ()', 'ตรวจหรือคืนค่าว่าง', 'Show = IF ( ISBLANK ( [Good Qty] ), BLANK (), [Yield %] )'),
      F('COALESCE', 'COALESCE ( v1, v2, … )', 'คืนค่าแรกที่ไม่ว่าง', 'Defect 0 = COALESCE ( [Defect Qty], 0 )'),
      F('USERPRINCIPALNAME', 'USERPRINCIPALNAME ()', 'อีเมลผู้ใช้ที่ล็อกอิน (ใช้ทำ RLS)', 'RLS: Line[OwnerEmail] = USERPRINCIPALNAME ()')
    ]],
    ['Math · คณิตศาสตร์', [
      F('DIVIDE', 'DIVIDE ( numerator, denominator, [alt] )', 'หารแบบปลอดภัยเมื่อตัวส่วนเป็น 0', 'Yield % = DIVIDE ( [Good Qty], [Input Qty] )'),
      F('ROUND / ROUNDUP / ROUNDDOWN', 'ROUND ( number, digits )', 'ปัดเศษ', 'Yield 1dp = ROUND ( [Yield %] * 100, 1 )'),
      F('ABS', 'ABS ( number )', 'ค่าสัมบูรณ์', 'Gap Abs = ABS ( [Yield %] - 0.98 )'),
      F('INT / MOD', 'INT ( number ) / MOD ( n, d )', 'ปัดลงเป็นจำนวนเต็ม / เศษจากการหาร', 'Full Boxes = INT ( [Good Qty] / 24 )'),
      F('SQRT / POWER', 'SQRT ( n ) / POWER ( n, p )', 'รากที่สอง / ยกกำลัง', 'p Chart Sigma = SQRT ( [p bar] * ( 1 - [p bar] ) / [Sample n] )')
    ]],
    ['Text · ข้อความ', [
      F('FORMAT', 'FORMAT ( value, format )', 'แปลงตัวเลข/วันที่เป็นข้อความตามรูปแบบ', 'Title = "Yield " & FORMAT ( [Yield %], "0.0%" )'),
      F('& / CONCATENATE', 'a & b / CONCATENATE ( a, b )', 'ต่อข้อความ', 'Label = Line[LineName] & " - " & Line[Area]'),
      F('LEFT / RIGHT / MID / LEN', 'LEFT ( text, n ) …', 'ตัดข้อความ / ความยาว', 'Family = LEFT ( Product[Model], 3 )'),
      F('SEARCH / FIND', 'SEARCH ( find, within, [start], [notFound] )', 'หาตำแหน่งข้อความ (SEARCH ไม่สนตัวพิมพ์)', 'Is Solder = IF ( SEARCH ( "solder", Defect[DefectName], 1, 0 ) > 0, 1, 0 )'),
      F('SUBSTITUTE / TRIM / UPPER', 'SUBSTITUTE ( text, old, new ) …', 'แทนที่ / ตัดช่องว่าง / ตัวพิมพ์ใหญ่', 'Code Clean = UPPER ( TRIM ( DefectLog[DefectCode] ) )')
    ]],
    ['Date · วันที่', [
      F('DATE / TODAY / NOW', 'DATE ( y, m, d ) / TODAY ()', 'สร้างวันที่ / วันนี้', 'Is Today = IF ( MAX ( \'Date\'[Date] ) = TODAY (), 1, 0 )'),
      F('YEAR / MONTH / DAY', 'YEAR ( date ) …', 'แยกส่วนของวันที่ (คอลัมน์ในตาราง Date)', 'MonthNo = MONTH ( \'Date\'[Date] )'),
      F('WEEKNUM / WEEKDAY', 'WEEKNUM ( date, 21 ) / WEEKDAY ( date, 2 )', 'สัปดาห์ (21 = ISO) / วันในสัปดาห์ (2 = จันทร์ = 1)', 'WeekStart = \'Date\'[Date] - WEEKDAY ( \'Date\'[Date], 2 ) + 1'),
      F('EOMONTH', 'EOMONTH ( date, months )', 'วันสิ้นเดือน', 'Month End = EOMONTH ( \'Date\'[Date], 0 )'),
      F('DATEDIFF', 'DATEDIFF ( d1, d2, interval )', 'ระยะห่างระหว่างวันที่', 'Days Open = DATEDIFF ( Issue[OpenDate], Issue[CloseDate], DAY )')
    ]],
    ['Time intelligence · ช่วงเวลา', [
      F('TOTALYTD / TOTALMTD / TOTALQTD', 'TOTALYTD ( expr, dates, [filter], [yearEnd] )', 'สะสมตั้งแต่ต้นปี / เดือน / ไตรมาส', 'Good YTD = TOTALYTD ( [Good Qty], \'Date\'[Date] )'),
      F('DATESYTD / DATESMTD', 'DATESYTD ( dates )', 'ชุดวันที่ต้นงวดถึงปัจจุบัน ใช้กับ CALCULATE', 'Yield YTD % = CALCULATE ( [Yield %], DATESYTD ( \'Date\'[Date] ) )'),
      F('SAMEPERIODLASTYEAR', 'SAMEPERIODLASTYEAR ( dates )', 'ช่วงเดียวกันปีก่อน', 'Defect PY = CALCULATE ( [Defect Qty], SAMEPERIODLASTYEAR ( \'Date\'[Date] ) )'),
      F('DATEADD', 'DATEADD ( dates, n, DAY|MONTH|QUARTER|YEAR )', 'เลื่อนช่วงวันที่', 'Yield PM % = CALCULATE ( [Yield %], DATEADD ( \'Date\'[Date], -1, MONTH ) )'),
      F('DATESINPERIOD', 'DATESINPERIOD ( dates, start, n, interval )', 'ช่วงวันที่ย้อนหลัง n หน่วย (Rolling)', 'Yield 7D % = CALCULATE ( [Yield %], DATESINPERIOD ( \'Date\'[Date], MAX ( \'Date\'[Date] ), -7, DAY ) )'),
      F('DATESBETWEEN', 'DATESBETWEEN ( dates, start, end )', 'ช่วงวันที่ระหว่างสองวัน', 'Since Kaizen = CALCULATE ( [Yield %], DATESBETWEEN ( \'Date\'[Date], DATE ( 2026, 11, 15 ), MAX ( \'Date\'[Date] ) ) )'),
      F('PREVIOUSMONTH / PARALLELPERIOD', 'PREVIOUSMONTH ( dates ) / PARALLELPERIOD ( dates, n, interval )', 'เดือนก่อนทั้งเดือน / งวดขนานทั้งงวด', 'Output LM = CALCULATE ( [Good Qty], PREVIOUSMONTH ( \'Date\'[Date] ) )'),
      F('FIRSTDATE / LASTDATE', 'FIRSTDATE ( dates ) / LASTDATE ( dates )', 'วันแรก / วันสุดท้ายในตัวกรอง (คืนตาราง)', 'Closing WIP = CALCULATE ( SUM ( WIP[Qty] ), LASTDATE ( \'Date\'[Date] ) )')
    ]],
    ['Variables · ตัวแปร', [
      F('VAR / RETURN', 'VAR name = expr … RETURN result', 'เก็บผลกลาง ใช้ซ้ำ อ่านง่าย และ Debug', 'Yield Gap = VAR y = [Yield %] VAR t = 0.98 RETURN y - t')
    ]]
  ];
  A.daxLib = DAX;
  const total = DAX.reduce((s, c) => s + c[1].length, 0);
  const fnPrompt = (f) => 'สอนฟังก์ชัน DAX "' + f.n + '" ให้ฉัน (นักศึกษา IE ที่กำลังเรียน Power BI) เป็นภาษาไทย ใส่ศัพท์อังกฤษกำกับ\nไวยากรณ์: ' + f.syn + '\nตัวอย่างของฉัน: ' + f.ex + '\n\nใช้โมเดลนี้:\n' + C.pbiModel + '\n\nขอ: 1) อธิบายว่าทำอะไร และทำงานกับ Filter context / Row context อย่างไร 2) ตัวอย่าง 3 แบบกับข้อมูลการผลิต (Yield, OEE, ของเสีย) 3) ข้อผิดพลาดที่พบบ่อย 4) โจทย์ฝึก 3 ข้อ ยังไม่เฉลยจนกว่าฉันตอบ 5) ฟังก์ชันที่ใช้แทนกันได้และควรเลือกเมื่อไร\nกติกา: ข้อมูลตัวอย่างเป็นข้อมูลจำลองและต้องระบุว่าจำลอง ถ้าไม่แน่ใจพฤติกรรมของฟังก์ชันในเวอร์ชันปัจจุบันให้บอกตรง ๆ';
  const P = (t, d, p) => ({ t, d, p });
  const RULE = '\nกติกา: ใช้ข้อมูลจำลองและระบุว่าจำลองทุกที่ ห้ามแต่งข้อมูลบริษัทจริง ตอบเป็นภาษาไทย ใส่ศัพท์อังกฤษกำกับ';
  const PROMPTS = [
    P('สร้างชุดข้อมูลฝึก (CSV)', 'ใช้ครั้งแรกก่อนเริ่มบทที่ 1', 'ช่วยเขียน Python (pandas) สร้างไฟล์ CSV ข้อมูลจำลองสำหรับฝึก Power BI ตามโมเดลนี้:\n' + C.pbiModel + '\nข้อกำหนด: 90 วัน, 3 ไลน์, 4 รุ่น, 2 กะ, Yield ส่วนใหญ่ 95–99%, Downtime 0–90 นาทีต่อกะ, IdealCT 10–15 วินาที, ของเสีย 8 รหัสที่กระจายแบบ Pareto, ใส่ข้อมูลผิดปกติ 2–3 จุดไว้ฝึกตรวจ, ใส่ seed ให้สร้างซ้ำได้ และใส่คอลัมน์หรือหมายเหตุว่าเป็นข้อมูลจำลอง ถ้าฉันไม่มี Python ให้บอกวิธีทำใน Excel แทน' + RULE),
    P('ตรวจโมเดลของฉัน', 'หลังบทที่ 2', 'นี่คือตารางและความสัมพันธ์ในโมเดล Power BI ของฉัน: [วางรายการตาราง คอลัมน์ ความสัมพันธ์ ทิศทาง] ช่วยตรวจว่าเป็น Star schema ไหม มีความสัมพันธ์ * : * หรือ Both ที่ไม่จำเป็นไหม ตาราง Date ถูกต้องไหม และควรซ่อนหรือลบคอลัมน์ใด เรียงตามความสำคัญ' + RULE),
    P('ชุด Measure มาตรฐานโรงงาน', 'หลังบทที่ 3–5', 'จากโมเดลนี้:\n' + C.pbiModel + '\nช่วยเขียนชุด Measure พร้อมคำอธิบายสั้น: Good Qty, Input Qty, Yield %, Scrap %, Defect ppm, FPY, Planned Min, Downtime Min, Availability %, Performance %, Quality %, OEE % (ใช้ VAR และคำนวณจากผลรวม), MTBF, MTTR (สมมติมีตาราง Breakdown) จัดเป็นโฟลเดอร์ และบอก Format ที่ควรตั้ง' + RULE),
    P('แก้ DAX ที่ผิด', 'ใช้เมื่อสูตรให้ผลแปลก', 'Measure นี้ให้ผลไม่ตรงกับที่คาด: [วาง DAX] ใน Visual: [อธิบายแถว คอลัมน์ Slicer] ผลที่ได้: [..] ผลที่คาด: [..] ช่วยอธิบายว่า Filter context ในจุดนั้นเป็นอย่างไร ทำไมผลออกมาแบบนี้ และเสนอสูตรที่ถูกพร้อมเหตุผล' + RULE),
    P('ออกแบบ Dashboard การผลิต', 'บทที่ 8', 'ช่วยออกแบบ Dashboard Power BI 2 หน้า สำหรับ (1) หัวหน้ากะ (2) ผู้จัดการฝ่ายผลิต โดยใช้ Measure: Yield %, OEE %, Defect ppm, Output vs Plan, Downtime ระบุ KPI cards, กราฟแต่ละจุด (ชนิดกราฟและเหตุผล), Slicer, Drill-through, Tooltip, สีตามสถานะ (พื้นหลัง #F7F8FA, หลัก #647A91, ดี #8DA99A, เฝ้าระวัง #D8BFA3) และ Mobile layout' + RULE),
    P('Dashboard ความเสี่ยงสินเชื่อ (สาย Financial Risk)', 'เชื่อมกับแผน Financial Risk สัปดาห์ 39', 'ช่วยออกแบบโมเดลและ Measure Power BI สำหรับ Credit Risk Dashboard จากข้อมูลสินเชื่อจำลอง: Fact Loans, Dim Date, Dim Grade, Dim Segment ต้องมี Exposure, NPL ratio, Default rate, PD ตามเกรด, EL = PD × LGD × EAD, Concentration ตาม Segment, แนวโน้มรายเดือน และ What-if ปรับ LGD' + RULE),
    P('ฝึกสัมภาษณ์ Power BI', 'ก่อนสมัครงาน IE / CI, Process, Data Analytics', 'เล่นบทผู้สัมภาษณ์ตำแหน่ง IE / CI Engineer ในโรงงานอิเล็กทรอนิกส์ที่ใช้ Power BI ทำรายงาน Yield และ KPI ถามทีละข้อ 6 ข้อ: Star schema, Measure vs Column, CALCULATE, Yield รวมที่ถูกต้อง, Time intelligence, การออกแบบ Dashboard ให้ผู้บริหาร รอฉันตอบ แล้วให้คะแนน 1–5 พร้อมคำตอบตัวอย่างที่ดีกว่า ห้ามสมมติว่าฉันเคยทำงานที่ไม่ได้บอก' + RULE)
  ];
  const ls = C.lessons.filter((l) => l.track === 'pbi');
  const learned = (id) => { const p = D().lessons[id]; return !!(p && p.status === 'learned'); };
  const fnRow = (f, ci, fi) => '<li class="daxfn" data-s="' + esc((f.n + ' ' + f.th).toLowerCase()) + '"><div class="card-h"><b>' + esc(f.n) + '</b><button class="btn sm ghost" data-act="daxPrompt" data-c="' + ci + '" data-f="' + fi + '">คัดลอก Prompt</button></div><code class="dsyn">' + esc(f.syn) + '</code><p class="small">' + esc(f.th) + '</p><pre class="dax">' + esc(f.ex) + '</pre></li>';
  R.pbi = () => {
    const done = ls.filter((l) => learned(l.id)).length;
    let h = '<header class="ph"><p class="eyebrow">Dashboard · Data Modeling · DAX</p><h1>Power BI</h1></header>';
    h += '<section class="card"><div class="card-h"><h2>บทเรียน Learning Loop</h2><span class="small">ผ่าน Recall ' + done + '/' + ls.length + '</span></div>' + A.L.pbar(done / ls.length) + '<ul class="rv">' + ls.map((l) => '<li><button class="li iel" data-go="lesson-' + l.id + '"><b>' + (learned(l.id) ? '✓ ' : '') + esc(l.title) + '</b><small>Learning Loop ' + A.loopCount(l.id) + '/6' + (learned(l.id) ? ' · ผ่าน Recall แล้ว' : '') + '</small></button></li>').join('') + '</ul><p class="small muted">ตัวอย่างทุกบทใช้โมเดลข้อมูลการผลิตจำลองเดียวกัน (Yield, OEE, ของเสีย) เพื่อให้ต่อยอดเป็นไฟล์เดียวได้ และตรงกับงานรายงาน Yield / KPI ที่ประกาศงาน IE / CI และ Process Engineer ต้องการ</p></section>';
    h += '<section class="card"><h2>โมเดลฝึก</h2><pre class="dax">' + esc(C.pbiModel) + '</pre><div class="row wrap"><button class="btn sm primary" data-act="pbiPrompt" data-i="0">คัดลอก Prompt สร้างชุดข้อมูลฝึก</button></div></section>';
    h += '<section class="card"><div class="card-h"><h2>คลัง DAX</h2><span class="small">' + total + ' รายการ</span></div><label class="sr" for="dax-q">ค้นหาฟังก์ชัน</label><input id="dax-q" type="search" placeholder="ค้นหา เช่น CALCULATE, วันที่, อันดับ" value="' + esc(A.state.daxQ || '') + '"><p class="small muted">ครอบคลุมฟังก์ชันที่ใช้บ่อยในงานรายงานทุกหมวด (DAX มีฟังก์ชันมากกว่า 250 ตัว ตัวที่ไม่อยู่ในคลังให้ใช้ Prompt "แก้ DAX" หรือดูเอกสาร Microsoft Learn) ทุกรายการมีปุ่มคัดลอก Prompt ให้ AI สอนพร้อมโจทย์</p>' + DAX.map((c, ci) => '<details class="daxcat" data-dc="' + ci + '"' + (openD()[ci] || A.state.daxQ ? ' open' : '') + '><summary>' + esc(c[0]) + ' <small class="muted">(' + c[1].length + ')</small></summary><ul class="rv">' + c[1].map((f, fi) => fnRow(f, ci, fi)).join('') + '</ul></details>').join('') + '<p class="small muted" id="dax-none" hidden>ไม่พบฟังก์ชันที่ค้นหา</p></section>';
    h += '<section class="card"><h2>Prompt ฝึกและโปรเจกต์</h2><ul class="rv">' + PROMPTS.map((p, i) => '<li><button class="li" data-act="pbiPrompt" data-i="' + i + '"><b>' + esc(p.t) + '</b><small>' + esc(p.d) + ' · แตะเพื่อคัดลอก</small></button></li>').join('') + '</ul><p class="small muted">แอปนี้ไม่เชื่อมต่อ AI และไม่ใช้ API key คัดลอก Prompt ไปวางในแอป AI ที่คุณใช้ ห้ามวางข้อมูลจริงของบริษัทที่เป็นความลับ</p></section>';
    return h;
  };
  function openD() { A.state.daxOpen = A.state.daxOpen || {}; return A.state.daxOpen; }
  const applyQ = () => { const q = (A.state.daxQ || '').trim().toLowerCase(); let shown = 0; document.querySelectorAll('.daxfn').forEach((li) => { const ok = !q || li.dataset.s.includes(q); li.hidden = !ok; if (ok) shown++; }); document.querySelectorAll('.daxcat').forEach((d) => { const any = [...d.querySelectorAll('.daxfn')].some((li) => !li.hidden); d.hidden = !any; if (q && any) d.open = true; }); const n = document.getElementById('dax-none'); if (n) n.hidden = shown > 0; };
  A.after.pbi = () => {
    document.querySelectorAll('details.daxcat').forEach((d) => d.addEventListener('toggle', () => { openD()[d.dataset.dc] = d.open; }));
    const q = document.getElementById('dax-q'); q.addEventListener('input', () => { A.state.daxQ = q.value; applyQ(); }); applyQ();
  };
  A.acts.daxPrompt = (el) => A.copy(fnPrompt(DAX[Number(el.dataset.c)][1][Number(el.dataset.f)]));
  A.acts.pbiPrompt = (el) => A.copy(PROMPTS[Number(el.dataset.i)].p);
  const learn = R.learn; R.learn = (a) => { const h = learn(a); const d = ls.filter((l) => learned(l.id)).length; const card = '<button class="tile alt aicard" data-go="pbi"><b>Power BI · Dashboard, Model, DAX</b><small>' + ls.length + ' บท · คลัง DAX ' + total + ' รายการ · ผ่านแล้ว ' + d + '/' + ls.length + '</small></button>'; const i = h.indexOf('<div class="cards">'); return i < 0 ? h + card : h.slice(0, i) + card + h.slice(i); };
})();
