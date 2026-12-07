# IE Career Lab · Life OS (v3.0.0)

แอปเดียวรวม: Life OS 2027–2028 (Vision Board, เป้าหมาย, Planner, นิสัย, Reflection, แผนออกกำลังกาย), Time Tracker แบบ 4,000 Weeks (จับเวลา, Time Blocks, Where did my hours go?, Year in Review), เรียนรู้ IE / PLC / Automotive / Compressor / ภาษาญี่ปุ่นและอังกฤษ, ฝึกสัมภาษณ์, Resume & ATS, Portfolio 4 โปรเจกต์

ทุกบทเรียนใช้ Learning Loop (Read → Recall → Explain → Practice → Simulate → Reflect) มีแผน AI Engineering 52 สัปดาห์ (`#aiweek`) และแผนที่การเรียนรู้ Industrial & Manufacturing Engineering 00–08 จำนวน 40 หัวข้อ สัปดาห์ละ 1 หัวข้อ (`#iemap`) และสายเปลี่ยนงาน IE → Financial Risk Analyst 48 สัปดาห์ (`#frm`) และฝึกใช้ Claude 28 วัน วันละ 15 นาที (`#claude28`) และ Power BI: Dashboard, Data modeling, DAX พร้อมคลัง DAX (`#pbi`) และ Power BI ทีละขั้นตั้งแต่ศูนย์ พร้อมกรณีศึกษา MTTR / MTBF (`#pbilab`)

หน้า 4,000 Weeks เดิมอยู่ที่ `legacy/` ข้อมูลเดิม (localStorage `four_thousand_weeks_dashboard_v1`) ถูกรวมเข้าแอปใหม่อัตโนมัติและไม่ถูกลบ

เว็บแอป (PWA) สำหรับนักศึกษา Industrial Engineering ที่กำลังฝึกงาน: บันทึกความรู้รายวัน, แผนอ่าน 15 นาที, Spaced Repetition, แบบทดสอบ, หลักสูตร IE / PLC / Automotive (APQP, PPAP, FMEA) / Compressor & HVAC, ศูนย์ฝึกสัมภาษณ์และประเมินความมั่นใจ, Personal KPI และ Backup JSON

ทำงานได้เองทั้งหมดในเบราว์เซอร์ ไม่ต้องใช้ Claude ไม่มี Backend ไม่มี API Key

## โครงสร้าง
```
index.html          จุดเริ่มต้นของแอป
manifest.json       ข้อมูลสำหรับติดตั้งลงหน้าจอโฮม
service-worker.js   แคชไฟล์แอปเพื่อใช้ออฟไลน์ (ไม่แคชข้อมูลผู้ใช้)
css/style.css
js/content-*.js     เนื้อหาหลักสูตรและคำถาม (แก้/เพิ่มบทเรียนได้ที่นี่)
js/store.js         ระบบเก็บข้อมูล IndexedDB + localStorage สำรอง
js/app-*.js         หน้าจอและตรรกะของแอป
js/plc-lab.js       ตัวจำลอง Ladder
js/life-*.js        Life OS, Time Tracker, Analytics, ย้ายข้อมูล 4,000 Weeks
js/career-resume.js Resume & ATS
js/portfolio.js     Portfolio + เครื่องมือ Line Balancing / OEE
js/ai-week.js       แผน AI Engineering 52 สัปดาห์
js/ie-map.js        แผนที่ IE & Manufacturing 00–08
js/frm-week.js      แผน Financial Risk Analyst 48 สัปดาห์
js/claude28.js      ฝึกใช้ Claude 28 วัน
js/pbi.js           Power BI + คลัง DAX
js/content-pbi2.js  Power BI ทีละขั้น: บท 0, 9–11, ทำทีละคลิก, กรณีศึกษา MTTR / MTBF
js/pbi-lab.js       หน้า Power BI ทีละขั้น (#pbilab)
js/tracker-seed.js  ข้อมูลตั้งต้นแผน 56 สัปดาห์ / 14 Phase (7 ธ.ค. 2569 – 2 ม.ค. 2571)
js/tracker-core.js  ปฏิทินสัปดาห์/Phase, ชั่วโมงจริงจาก Time Tracker, Pace Engine
js/subjects.js      ทะเบียนวิชา (#subjects)
js/priority.js      Priority Engine + Next Best Action
js/view-today.js    หน้าวันนี้ (#home) · Vision Board เดิมอยู่ที่ #vision
js/view-week.js     สัปดาห์ (#wk, #wk-1..56)
js/view-phase.js    14 Phase (#phase, #phase-1..14)
js/nav.js           เมนูย่อย
legacy/index.html   4,000 Weeks เวอร์ชันเดิม
icons/
```

## Deploy บน GitHub Pages
1. สร้าง Repository ใหม่บน GitHub (เช่น `ie-career-lab`) แบบ Public
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ไว้ที่ root ของ Repository (Add file → Upload files)
3. Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save
4. รอ 1–2 นาที เปิด `https://<username>.github.io/ie-career-lab/`
แอปใช้ Relative Path ทั้งหมด จึงทำงานได้ทั้งที่ root domain และใน sub-folder
ห้ามอัปโหลดไฟล์ Backup JSON ของคุณขึ้น Repository (ข้อมูลส่วนตัว)

## ติดตั้งบน iPhone
Safari → เปิดลิงก์ → ปุ่มแชร์ → "เพิ่มไปยังหน้าจอโฮม" → เปิดจากไอคอน
(Android: Chrome → ⋮ → ติดตั้งแอป)

## ข้อมูลและการย้ายเครื่อง
- ข้อมูลอยู่ใน IndexedDB ของเบราว์เซอร์นั้น บันทึกอัตโนมัติ ไม่ Sync ข้ามอุปกรณ์
- ย้ายข้อมูล: เมนู → ข้อมูลและสำรอง → ดาวน์โหลด JSON → ที่เครื่องใหม่ Import → Merge หรือ Replace All
- ก่อนอัปเดตโครงสร้างข้อมูล แอปสำรองข้อมูลทั้งหมดไว้ใน IndexedDB (store `backups`, 2 ชุดล่าสุด) กู้คืนได้ที่ ข้อมูลและสำรอง → Backup อัตโนมัติ
- ไฟล์ Backup เก็บ `schema` ไว้ เวอร์ชันใหม่จะ migrate ข้อมูลเก่าให้อัตโนมัติ (`Store.migrate` ใน js/store.js)
- ข้อมูลใน Claude Artifact และในเว็บ GitHub Pages แยกกันคนละที่ ใช้ Export/Import ย้าย

## อัปเดตแอปโดยข้อมูลไม่หาย
แก้ไฟล์ → เปลี่ยนเลข `V` ใน build.py (หรือ `VERSION` ใน service-worker.js และ `?v=` ใน index.html) → อัปโหลดทับ
ผู้ใช้จะเห็นแถบ "มีเวอร์ชันใหม่" กดอัปเดตแล้วรีโหลด ข้อมูลใน IndexedDB ไม่ถูกแตะ

## AI (ไม่บังคับ)
ฟังก์ชันหลักไม่ใช้ AI การตรวจคำตอบแบบพิมพ์และคะแนนสัมภาษณ์ใช้กฎในเครื่อง (คำสำคัญ, โครง STAR, ตัวเลข, เหตุผล) และระบุชัดว่าเป็นการประเมินเบื้องต้น
ปุ่ม "คัดลอกให้ AI ตรวจ" สร้าง Prompt ให้วางใน Claude หรือ AI อื่นเอง ไม่ต้องเก็บ API Key ในแอป
ถ้าต้องการ Cloud Sync ในอนาคต แนะนำ Supabase (Auth + Row Level Security) ใช้เฉพาะ anon key ฝั่งหน้าเว็บ ห้ามใส่ service role key
