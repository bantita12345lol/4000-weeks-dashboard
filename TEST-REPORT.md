# Test Report: IE Career Lab v2.5.0 (2026-12-03)

ทดสอบอัตโนมัติด้วย Playwright + Chromium บนเซิร์ฟเวอร์ local (ยังไม่ได้ทดสอบบนเครื่องมือถือจริง)

| # | รายการ | ผล |
|---|---|---|
| 1 | เปิด 86 หน้า ที่ความกว้าง 320 / 375 / 390 / 430 / 768 / 1024 / 1440 px ไม่มี horizontal overflow | PASS |
| 2 | ทุกหน้าไม่มี JavaScript error | PASS |
| 3 | ย้ายข้อมูลจาก localStorage 4,000 Weeks เดิม (รวมรายการข้ามเที่ยงคืน = 2 ชม.) และไม่ลบ key เดิม | PASS |
| 4 | ปีอธิกสุรทิน 8,784 ชม. / ปีปกติ 8,760 ชม. | PASS |
| 5 | Timer: Start (Quick Start), Pause ไม่นับเวลา, Resume, Stop & Save สร้างรายการตามช่วงที่เดินจริง | PASS |
| 6 | Timer เดินต่อหลัง Refresh และแสดงชิปตัวจับเวลา | PASS |
| 7 | บันทึกเวลาเองข้ามเที่ยงคืน 22:30–06:30 = 8 ชม. | PASS |
| 8 | ข้อมูลยังอยู่หลัง Refresh (IndexedDB) | PASS |
| 9 | Line Balancing: Takt 45 วินาที, Line Efficiency 84.8% และติดป้ายข้อมูลจำลอง | PASS |
| 10 | ATS: แสดงข้อความ "ไม่ใช่คะแนนจากระบบ ATS จริง" และนับคำสำคัญตรง/ขาดถูกต้อง | PASS |
| 11 | Export รวม collection ใหม่ (time, resume ฯลฯ) schema 3 | PASS |
| 12 | ฟังก์ชัน v1 (บันทึกความรู้, ถังขยะ, Import Merge/Replace, Quiz, PLC Lab) | PASS ใน v1 ยังไม่ได้ทดสอบซ้ำทุกข้อใน v2 (หน้าเปิดได้ไม่มี error) |
| 13 | iPhone Safari / Android Chrome เครื่องจริง, เพิ่มลง Home Screen | NOT TESTED |
| 14 | Offline หลังโหลดครั้งแรก | NOT TESTED ใน v2 (Service Worker แคชเฉพาะไฟล์แอป ไม่แคชข้อมูลผู้ใช้) |
| 15 | GitHub Pages ออนไลน์จริง | NOT TESTED จากเครื่องนี้ (เครือข่ายไม่อนุญาตให้เปิด github.io) |
| 16 | v2.1 Learning Loop: Read → Recall (flashcard, ติ๊กประเมินตนเอง, quiz) → Explain → Practice → Simulate → Reflect บันทึกครบ 6/6 และอยู่หลัง Refresh | PASS |
| 17 | ผ่าน Recall แล้วระบบนัดทบทวนแบบเว้นระยะอัตโนมัติ | PASS |
| 18 | หน้า AI สัปดาห์นี้: สัปดาห์ 1/52 และนับบทที่เรียนแล้ว, รายการบทแสดง Loop x/6 | PASS |
| 19 | ทุกระดับของ Learning Loop ไม่ล้นจอที่ 320 px และหน้า AI ใหม่ไม่ล้นจอที่ 320–1440 px | PASS |
| 20 | v2.2 แผนที่ IE 00–08: 40 หัวข้อ สัปดาห์ละ 1 หัวข้อ เริ่มที่ 0/40, ติ๊กหัวข้อที่ยังไม่มีบทเต็มนับได้, คัดลอก Prompt ให้ AI สอนได้ | PASS |
| 21 | บทใหม่ 10 บท (ie-4m-kpi, stats-basic, stats-hypo, productivity, or-queuing, maint-mtbf, spc-charts, coq-8d, mfg-tech, proj-charter) เปิดได้ทุกระดับ ผ่าน Recall แล้วหัวข้อในแผนที่นับเป็นเรียนแล้ว | PASS |
| 22 | เปลี่ยนวันเริ่ม → หัวข้อสัปดาห์นี้เปลี่ยนตาม, ความคืบหน้าและวันเริ่มอยู่หลัง Refresh, หน้าเรียนรู้แสดงการ์ดแผนที่ IE | PASS |
| 23 | v2.3 Financial Risk 48 สัปดาห์: เริ่ม 0/48, สัปดาห์ 1 = Introduction to Finance, คัดลอกสรุป Notion และ Prompt ให้ AI สอนได้ | PASS |
| 24 | เกณฑ์ผ่าน 80%: ยังไม่ตอบหรือได้ต่ำกว่า 80% กดผ่าน Recall ไม่ได้ (มีข้อความบอก) ได้ 90% ผ่านและนัดทบทวน | PASS |
| 25 | Job Readiness 28 ข้อ และขั้นตอนโปรเจกต์ 3 ชิ้น บันทึกได้และอยู่หลัง Refresh, เปิดทุกหัวข้อแล้วไม่ล้นจอที่ 320 px | PASS |
| 26 | v2.4 Claude 28 วัน: วันที่ 1/28 เริ่ม 0/28, คัดลอก Prompt (มีกติกาห้ามแต่งข้อมูล), จดผลลัพธ์รายวันและติ๊กทำแล้วอยู่หลัง Refresh, เปลี่ยนวันเริ่มแล้ววันปัจจุบันเปลี่ยนตาม, ไม่ล้นจอที่ 320 px และไม่มี id ซ้ำ | PASS |
| 27 | v2.5 Power BI: 8 บท Learning Loop, คลัง DAX 78 รายการ 11 หมวด ค้นหาได้ คัดลอก Prompt ได้ทุกรายการ, Prompt ฝึก 7 ชุด, แผนที่ IE หัวข้อ 06.2 ลิงก์บท Power BI, ไม่ล้นจอที่ 320 px เมื่อเปิดทุกหมวด | PASS |
