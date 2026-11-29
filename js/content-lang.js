/* Master Module (starter): Japanese N5→N2 path + workplace Japanese, English for work + TOEIC. Same lesson format. */
(function (C) {
  C.tracks.push({ id: 'lang', name: 'ภาษาญี่ปุ่นและอังกฤษเพื่อการทำงาน', en: 'Japanese & English for Engineers', desc: 'JLPT N5→N2, ภาษาญี่ปุ่นในโรงงาน, Horenso, English at work, TOEIC 750→850' });
  C.categories.splice(C.categories.indexOf('Other Skills'), 0, 'Japanese Language', 'English for Work');
  const L = (o) => C.lessons.push(o);

  L({ id: 'jp-path', track: 'lang', cat: 'Japanese Language', kpi: 'comm', title: 'เส้นทาง JLPT N5 → N2 และวิธีเรียนรายวัน', min: 5,
    points: [
      'JLPT มี 5 ระดับ N5 (ง่ายสุด) ถึง N1 บริษัทญี่ปุ่นในไทยมักเห็น N3 เป็นระดับเริ่มสื่อสารงานได้ และ N2 เป็นระดับที่ใช้ทำงานกับคนญี่ปุ่นได้ดีขึ้นมาก',
      'N5: Hiragana, Katakana, คันจิพื้นฐาน, ประโยค です/ます, แนะนำตัว · N4: ไวยากรณ์พื้นฐานต่อเนื่อง อ่านข้อความสั้น · N3: ไวยากรณ์กลาง ภาษาที่ทำงาน รายงานปัญหา · N2: ภาษาธุรกิจ ประชุม เอกสาร',
      'JLPT สอบ 3 ส่วน: ความรู้ภาษา (คำศัพท์/คันจิ/ไวยากรณ์), การอ่าน, การฟัง โดยทั่วไปจัดปีละ 2 ครั้ง (ก.ค. และ ธ.ค.) ตรวจกำหนดการจริงกับผู้จัดสอบก่อนวางแผน',
      'JLPT ไม่ได้ประกาศรายการคำศัพท์ทางการ ตัวเลขจำนวนคำ/คันจิที่เห็นทั่วไปเป็นการประมาณ ใช้เป็นแนวทางเท่านั้น',
      'รายวัน 30–60 นาที: คำศัพท์ 10–20 คำ (ทบทวนด้วย SRS), คันจิ 5–10 ตัว, ไวยากรณ์ 1 หัวข้อ, ฟัง 10 นาที, พูด/เขียนประโยคของตัวเอง 5 ประโยค',
      'ผูกเวลาเรียนกับเป้าหมาย JLPT N2 ใน Time Tracker เพื่อดูชั่วโมงสะสมจริงเทียบกับเป้าในหน้า Dashboard'
    ],
    en: [['JLPT', 'Japanese-Language Proficiency Test'], ['Spaced Repetition', 'ทบทวนแบบเว้นระยะ']],
    jp: [['Benkyou', '勉強', 'การเรียน'], ['Mainichi', '毎日', 'ทุกวัน'], ['Fukushuu', '復習', 'การทบทวน']],
    observe: ['ในที่ฝึกงานมีคำญี่ปุ่นอะไรที่ได้ยินบ่อย (เช่น 改善, 段取り, 5S)', 'เอกสารหรือป้ายหน้างานมีภาษาญี่ปุ่นไหม'],
    apply: 'ตั้งนิสัย "ภาษาญี่ปุ่น 30 นาที" ในหน้า นิสัย ผูกกับเป้าหมาย JLPT N2 และจับเวลาจริงทุกครั้งที่เรียน',
    q: [
      { t: 'mcq', lv: 1, q: 'ระดับ JLPT ใดง่ายที่สุด', o: ['N1', 'N2', 'N5', 'N3'], a: 2, why: 'N5 เป็นระดับเริ่มต้น ตัวเลขยิ่งน้อยยิ่งยาก' },
      { t: 'mcq', lv: 2, q: 'การสอบ JLPT ไม่มีส่วนใด', o: ['การฟัง', 'การอ่าน', 'การพูด', 'ความรู้ภาษา (คำศัพท์/ไวยากรณ์)'], a: 2, why: 'JLPT วัดการฟังและการอ่าน ไม่มีสอบพูดหรือเขียน จึงต้องฝึกพูดเองเพิ่มสำหรับการทำงาน' }
    ] });

  L({ id: 'jp-kana', track: 'lang', cat: 'Japanese Language', kpi: 'comm', title: 'N5: Hiragana, Katakana และการอ่านออกเสียง', min: 5,
    points: [
      'ภาษาญี่ปุ่นใช้ 3 ระบบ: Hiragana (ひらがな) สำหรับคำญี่ปุ่นและคำช่วย, Katakana (カタカナ) สำหรับคำยืมต่างประเทศ เช่น コンプレッサー, และ Kanji (漢字)',
      'Hiragana และ Katakana มีตัวพื้นฐานชุดละ 46 ตัว เรียงตามแถว あ か さ た な は ま や ら わ + ん',
      'เครื่องหมาย ゛(dakuten) เปลี่ยนเสียงเป็นเสียงก้อง: か ka → が ga, さ sa → ざ za; ゜(handakuten) は ha → ぱ pa',
      'っ ตัวเล็ก = เสียงสะกดซ้ำ เช่น きって kitte · ー ใน Katakana = เสียงยาว เช่น ライン rain (line)',
      'เรียน Hiragana ให้ครบก่อน (ประมาณ 1–2 สัปดาห์ถ้าฝึกทุกวัน) แล้วตามด้วย Katakana เพราะคำศัพท์โรงงานจำนวนมากเป็นคำยืม'
    ],
    en: [['Loanword', 'คำยืม (มักเขียนด้วย Katakana)']],
    jp: [['Rain', 'ライン', 'ไลน์ผลิต (line)'], ['Konpuressaa', 'コンプレッサー', 'คอมเพรสเซอร์'], ['Meeru', 'メール', 'อีเมล']],
    observe: ['หาคำ Katakana 3 คำบนป้ายหรือเอกสารในโรงงาน แล้วลองอ่านออกเสียง'],
    apply: 'เขียน Hiragana แถว あ ถึง な วันละ 2 รอบ แล้วอ่านชื่อตัวเองเป็น Katakana',
    q: [
      { t: 'mcq', lv: 1, q: 'คำว่า "コンプレッサー" เขียนด้วยตัวอักษรชนิดใด', o: ['Hiragana', 'Katakana', 'Kanji', 'Romaji'], a: 1, why: 'เป็นคำยืมจากภาษาอังกฤษ (compressor) จึงเขียนด้วย Katakana' },
      { t: 'mcq', lv: 2, q: 'か เติม ゛ จะอ่านว่าอะไร', o: ['ka', 'ga', 'pa', 'ha'], a: 1, why: 'dakuten ทำให้เสียง k เป็นเสียงก้อง g → が ga' }
    ] });

  L({ id: 'jp-factory', track: 'lang', cat: 'Japanese Language', kpi: 'comm', title: 'คำศัพท์ภาษาญี่ปุ่นในโรงงาน 15 คำ', min: 6,
    points: [
      '生産 せいさん seisan = การผลิต (Production) · 生産性 せいさんせい seisansei = ผลิตภาพ (Productivity)',
      '品質 ひんしつ hinshitsu = คุณภาพ (Quality) · 不良 ふりょう furyou = ของเสีย (Defect)',
      '原因 げんいん gen\'in = สาเหตุ (Cause) · 対策 たいさく taisaku = มาตรการแก้ไข (Countermeasure)',
      '改善 かいぜん kaizen = การปรับปรุง (Improvement) · 工程 こうてい koutei = กระบวนการ/ขั้นตอนการผลิต (Process)',
      '設備 せつび setsubi = เครื่องจักรอุปกรณ์ (Equipment) · 作業標準 さぎょうひょうじゅん sagyou hyoujun = มาตรฐานการทำงาน (Work Standard)',
      '安全 あんぜん anzen = ความปลอดภัย · 納期 のうき nouki = กำหนดส่งมอบ · 在庫 ざいこ zaiko = สต็อก · 段取り だんどり dandori = การเตรียมงาน/Setup · 確認 かくにん kakunin = การตรวจยืนยัน'
    ],
    example: '不良が出ました。 Furyou ga demashita. = เกิดของเสียขึ้นแล้ว (Defects occurred.)\n原因を調べます。 Gen\'in o shirabemasu. = จะตรวจสอบสาเหตุ (I will investigate the cause.)\n対策を考えました。 Taisaku o kangaemashita. = คิดมาตรการแก้ไขแล้ว (I have prepared a countermeasure.)\n安全第一 Anzen daiichi = ความปลอดภัยต้องมาก่อน (Safety first)',
    en: [['Countermeasure', 'มาตรการแก้ไข = 対策'], ['Equipment', 'เครื่องจักรอุปกรณ์ = 設備'], ['Delivery date', 'กำหนดส่งมอบ = 納期']],
    jp: [['Seisan', '生産', 'การผลิต'], ['Hinshitsu', '品質', 'คุณภาพ'], ['Kaizen', '改善', 'การปรับปรุง'], ['Furyou', '不良', 'ของเสีย'], ['Gen\'in', '原因', 'สาเหตุ'], ['Taisaku', '対策', 'มาตรการแก้ไข'], ['Koutei', '工程', 'กระบวนการ'], ['Setsubi', '設備', 'เครื่องจักรอุปกรณ์'], ['Sagyou hyoujun', '作業標準', 'มาตรฐานการทำงาน'], ['Seisansei', '生産性', 'ผลิตภาพ']],
    observe: ['คำไหนใน 15 คำนี้ที่ได้ยินในที่ฝึกงานบ้าง'],
    apply: 'แต่งประโยค 3 ประโยคเกี่ยวกับงานวันนี้ โดยใช้ 不良, 原因, 対策 อย่างน้อยอย่างละครั้ง',
    q: [
      { t: 'mcq', lv: 1, q: '"対策" หมายถึงอะไร', o: ['สาเหตุ', 'มาตรการแก้ไข', 'คุณภาพ', 'กระบวนการ'], a: 1, why: '対策 (taisaku) = countermeasure ส่วนสาเหตุคือ 原因 (gen\'in)' },
      { t: 'mcq', lv: 1, q: 'คำใดแปลว่า "ของเสีย / Defect"', o: ['品質', '不良', '設備', '在庫'], a: 1, why: '不良 (furyou) = defect, 品質 = quality, 設備 = equipment, 在庫 = inventory' },
      { t: 'mcq', lv: 2, q: '"原因を調べます" แปลว่าอะไร', o: ['จะตรวจสอบสาเหตุ', 'เกิดของเสียแล้ว', 'เครื่องหยุด', 'ส่งของตรงเวลา'], a: 0, why: '原因 = สาเหตุ, 調べます = ตรวจสอบ/สืบหา' }
    ] });

  L({ id: 'jp-horenso', track: 'lang', cat: 'Japanese Language', kpi: 'comm', title: 'ภาษาญี่ปุ่นที่ทำงาน: แนะนำตัว, 報連相 และรายงานปัญหา', min: 6,
    points: [
      'แนะนำตัวแบบสุภาพ: はじめまして。[ชื่อ]と申します。タイの[มหาวิทยาลัย]で産業工学を勉強しています。どうぞよろしくお願いいたします。',
      'ทักทายเพื่อนร่วมงาน: おはようございます (เช้า) · お疲れ様です otsukaresama desu (ใช้ทักทาย/ขอบคุณระหว่างวันในที่ทำงาน)',
      '報告 Houkoku (รายงาน): ご報告があります。Go-houkoku ga arimasu. = มีเรื่องจะรายงานค่ะ/ครับ',
      '連絡 Renraku (แจ้ง): [เครื่อง]が止まりました。 [ga] tomarimashita. = เครื่อง... หยุดแล้ว',
      '相談 Soudan (ปรึกษา): ご相談したいことがあるのですが、今よろしいでしょうか。= มีเรื่องอยากปรึกษา ตอนนี้สะดวกไหม',
      'รายงานแบบสรุปก่อน: บอกผล/ปัญหาก่อน แล้วตามด้วยสาเหตุ ตัวเลข และสิ่งที่ทำไปแล้ว (結論から話す = พูดข้อสรุปก่อน)'
    ],
    example: '3号機が10分止まりました。原因は今確認しています。\nSan-gouki ga juppun tomarimashita. Gen\'in wa ima kakunin shite imasu.\n= เครื่องหมายเลข 3 หยุดไป 10 นาที กำลังตรวจสอบสาเหตุอยู่\n(สถานการณ์สมมติสำหรับฝึกพูด)',
    en: [['Report / Inform / Consult', 'Houkoku / Renraku / Soudan']],
    jp: [['Moushimasu', '申します', 'ชื่อว่า (ถ่อมตัว)'], ['Otsukaresama desu', 'お疲れ様です', 'คำทักทาย/ขอบคุณในที่ทำงาน'], ['Kakunin', '確認', 'ตรวจยืนยัน'], ['Ketsuron kara', '結論から', 'เริ่มจากข้อสรุป']],
    observe: ['หัวหน้าชอบให้รายงานเรื่องไหนทันที และเรื่องไหนรายงานตอนประชุม'],
    apply: 'อัดเสียงตัวเองแนะนำตัวเป็นภาษาญี่ปุ่น 30 วินาที แล้วใช้ปุ่ม Prompt ใน AI ช่วยตรวจการออกเสียงและความสุภาพ',
    q: [
      { t: 'mcq', lv: 2, q: 'ถ้าต้องการขอปรึกษาหัวหน้า ควรใช้ประโยคใด', o: ['ご報告があります。', 'ご相談したいことがあるのですが、今よろしいでしょうか。', 'お疲れ様です。', '止まりました。'], a: 1, why: '相談 (soudan) = ปรึกษา และควรถามก่อนว่าตอนนี้สะดวกหรือไม่' },
      { t: 'short', lv: 4, q: 'เครื่องจักรหยุด 15 นาที ยังไม่รู้สาเหตุ จะรายงานหัวหน้าอย่างไร (ไทยหรือญี่ปุ่นก็ได้) ตามหลัก 報連相', model: 'รายงานทันทีโดยพูดข้อเท็จจริงก่อน: เครื่องไหน หยุดกี่นาที ผลกระทบต่อแผน แล้วบอกว่ากำลังตรวจสอบสาเหตุและจะรายงานอีกครั้งเมื่อไร เช่น ○号機が15分止まりました。原因は今確認しています。',
        keys: [['รายงานทันที', 'ทันที', 'เร็ว', 'ทันที'], ['ข้อเท็จจริง/ตัวเลข', 'นาที', 'เครื่อง', '分'], ['กำลังตรวจสาเหตุ/นัดรายงานต่อ', 'สาเหตุ', '原因', 'ตรวจสอบ', '確認']] }
    ] });

  L({ id: 'en-work', track: 'lang', cat: 'English for Work', kpi: 'comm', title: 'English at Work: รายงานผลผลิต ปัญหา และเขียนอีเมล', min: 6,
    points: [
      'Reporting results: "Today\'s output was 820 units against a target of 900 (91%)." ตัวเลขเป็นตัวอย่าง ใช้ตัวเลขจริงของงาน',
      'Explaining a problem: "Line 2 stopped for 25 minutes due to a sensor fault at Station 4." → ใช้โครง What + Where + How long + Why',
      'Root cause & countermeasure: "The root cause was ... As a countermeasure, we have ... We will monitor the result until [date]."',
      'Asking questions politely: "Could you clarify the target cycle time?" · "Would it be possible to ...?"',
      'Giving opinions: "Based on the data, I suggest ..." · "One option is ..., but the risk is ..."',
      'Email: Subject ชัดเจน → Greeting → Purpose 1 ประโยค → Details (bullet) → Action/Deadline → Closing ("Best regards,")'
    ],
    example: 'Subject: Line 2 downtime report – 12 Mar\nDear Mr. Tanaka,\nLine 2 stopped for 25 minutes today due to a sensor fault at Station 4.\n- Impact: 60 units behind plan\n- Temporary action: sensor replaced, line restarted at 10:40\n- Next step: root cause check with Maintenance by 14 Mar\nBest regards,\n[Your name]\n(ชื่อและตัวเลขทั้งหมดเป็นสถานการณ์สมมติ)',
    en: [['against a target of', 'เทียบกับเป้า'], ['due to', 'เนื่องจาก'], ['countermeasure', 'มาตรการแก้ไข'], ['behind plan / ahead of plan', 'ช้ากว่าแผน / เร็วกว่าแผน'], ['root cause', 'สาเหตุราก']],
    jp: [],
    observe: ['อีเมลภาษาอังกฤษในที่ฝึกงานมีโครงสร้างอย่างไร หัวหน้าเขียน Subject แบบไหน'],
    apply: 'เขียนอีเมลรายงานปัญหา 1 ฉบับจากสถานการณ์จำลอง แล้วใช้ AI ตรวจไวยากรณ์พร้อมอธิบายเหตุผลที่แก้',
    q: [
      { t: 'mcq', lv: 2, q: 'ประโยคใดรายงานปัญหาได้ชัดเจนที่สุด', o: ['The machine has some problem.', 'Line 2 stopped for 25 minutes due to a sensor fault at Station 4.', 'There was a big trouble today.', 'Machine is not good.'], a: 1, why: 'บอกครบ อะไร ที่ไหน นานเท่าไร เพราะอะไร' },
      { t: 'mcq', lv: 2, q: '"We are 60 units behind plan." หมายถึงอะไร', o: ['ผลิตเกินแผน 60 ชิ้น', 'ผลิตช้ากว่าแผน 60 ชิ้น', 'แผนผลิต 60 ชิ้น', 'ของเสีย 60 ชิ้น'], a: 1, why: 'behind plan = ช้ากว่าแผน' }
    ] });

  L({ id: 'en-toeic', track: 'lang', cat: 'English for Work', kpi: 'comm', title: 'TOEIC 750 → 850: โครงสร้างข้อสอบและกลยุทธ์', min: 6,
    points: [
      'TOEIC Listening & Reading: 200 ข้อ คะแนนเต็ม 990 (ฟัง 495 + อ่าน 495) เวลาประมาณ 2 ชั่วโมง (ฟัง ~45 นาที, อ่าน 75 นาที)',
      'Listening: Part 1 รูปภาพ (6) · Part 2 ถาม-ตอบ (25) · Part 3 บทสนทนา (39) · Part 4 พูดคนเดียว (30)',
      'Reading: Part 5 เติมประโยค (30) · Part 6 เติมข้อความ (16) · Part 7 อ่านจับใจความ (54)',
      'Part 5 ทำให้เร็ว (ประมาณ 20 วินาที/ข้อ) เพื่อเหลือเวลาให้ Part 7 ซึ่งเป็นส่วนที่คนมักทำไม่ทัน',
      'ไวยากรณ์ที่ออกบ่อย: ชนิดของคำ (Noun/Verb/Adj/Adv), Tense, Preposition, Conjunction, Relative pronoun, Passive voice',
      'TOEIC 750 เป็น Milestone ระหว่างทางไปสู่ 850: ทำข้อสอบเต็มฉบับจับเวลาเดือนละครั้ง แล้วบันทึกคะแนนจริงในเป้าหมายเพื่อดูแนวโน้ม'
    ],
    en: [['Incomplete sentences', 'Part 5'], ['Text completion', 'Part 6'], ['Reading comprehension', 'Part 7'], ['Paraphrase', 'การเรียบเรียงความหมายเดิมด้วยคำใหม่ (ข้อสอบชอบใช้)']],
    jp: [],
    observe: ['ประกาศงานที่สนใจกำหนดคะแนน TOEIC ขั้นต่ำเท่าไร'],
    apply: 'ทำ Part 5 จับเวลา 30 ข้อ 10 นาที แล้วจดเฉพาะข้อที่ผิดเป็นบันทึกความรู้พร้อมเหตุผล',
    q: [
      { t: 'mcq', lv: 1, q: 'TOEIC Listening & Reading คะแนนเต็มเท่าไร', o: ['800', '900', '990', '1,000'], a: 2, why: 'ฟัง 495 + อ่าน 495 = 990' },
      { t: 'mcq', lv: 3, q: 'The new procedure reduced setup time ___ . (เลือกคำที่ถูก)', o: ['significant', 'significance', 'significantly', 'signify'], a: 2, why: 'ขยายกริยา reduced ต้องใช้ Adverb → significantly' },
      { t: 'mcq', lv: 3, q: 'All operators must wear safety glasses ___ entering the production area.', o: ['when', 'during', 'because', 'although'], a: 0, why: 'when + V-ing (when entering) = เมื่อเข้า; during ต้องตามด้วยคำนาม' }
    ] });
})(window.IEC);
