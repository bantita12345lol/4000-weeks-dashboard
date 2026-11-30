/* AI Engineering roadmap (18 sections) taught one lesson per week: 52-week plan.
   Weeks with a written lesson link to it (lesson: id); later weeks are outlined and get full lessons before they arrive. */
(function (C) {
  C.tracks.push({ id: 'ai', name: 'AI Engineering สัปดาห์ละบท', en: 'AI Engineering Roadmap · 52 weeks', desc: 'คณิตศาสตร์ → Python → Data → ML → Deep Learning → LLM → RAG → Agents → MLOps เชื่อมกับงานโรงงาน' });
  C.categories.splice(C.categories.indexOf('Other Skills'), 0, 'AI Engineering');
  const S = ['คณิตศาสตร์และพื้นฐาน', 'พื้นฐานการเขียนโปรแกรม', 'Python สำหรับ AI', 'วิศวกรรมข้อมูล', 'การเรียนรู้ของเครื่อง (ML)', 'การเรียนรู้เชิงลึก (Deep Learning)', 'การประมวลผลภาษาธรรมชาติ (NLP)', 'โมเดลภาษาขนาดใหญ่ (LLM)', 'AI เชิงสร้างสรรค์ (Generative AI)', 'ระบบ RAG', 'เอเจนต์ AI', 'เฟรมเวิร์กและไลบรารี AI', 'ฐานข้อมูลเวกเตอร์', 'Backend และ API สำหรับ AI', 'MLOps และ LLMOps', 'โครงสร้างพื้นฐานและการ Deploy', 'ความปลอดภัยและการกำกับดูแล AI', 'โปรเจกต์ AI ในโลกจริง'];
  const W = (sec, title, topics, lesson) => ({ sec, title, topics, lesson });
  C.aiSections = S;
  C.aiPlan = [
    W(1, 'พีชคณิตเชิงเส้น: เวกเตอร์ เมทริกซ์ และ Cosine Similarity', ['Vector', 'Dot product', 'Matrix', 'Matrix multiplication'], 'ai-w01'),
    W(1, 'แคลคูลัส: อนุพันธ์ ความชัน และ Gradient', ['Derivative', 'Chain rule', 'Partial derivative', 'Gradient'], 'ai-w02'),
    W(1, 'ความน่าจะเป็นและสถิติสำหรับ AI', ['Mean / SD', 'Normal distribution', 'Conditional probability', 'Bayes'], 'ai-w03'),
    W(1, 'การหาค่าเหมาะที่สุด และคณิตศาสตร์ไม่ต่อเนื่อง', ['Loss function', 'Gradient descent', 'Linear programming', 'Sets / Graphs'], 'ai-w04'),
    W(2, 'Python พื้นฐาน', ['Variables', 'List / Dict', 'Loop / If', 'Function']),
    W(2, 'SQL สำหรับข้อมูลการผลิต', ['SELECT / WHERE', 'GROUP BY', 'JOIN']),
    W(2, 'โครงสร้างข้อมูลและอัลกอริทึม', ['Array / Hash map', 'Sorting / Searching', 'Big-O']),
    W(2, 'การเขียนโปรแกรมเชิงวัตถุ (OOP)', ['Class / Object', 'Method', 'Inheritance']),
    W(2, 'Git และ GitHub', ['Commit / Branch', 'Pull request', 'README']),
    W(2, 'Linux และ Command line', ['File system', 'Shell commands', 'Permissions']),
    W(3, 'NumPy', ['ndarray', 'Vectorization', 'Broadcasting']),
    W(3, 'Pandas', ['DataFrame', 'groupby', 'merge / pivot']),
    W(3, 'Matplotlib และ Jupyter Notebook', ['Line / Bar / Scatter', 'Notebook workflow']),
    W(3, 'Scikit-learn เบื้องต้น', ['fit / predict', 'train_test_split', 'Pipeline']),
    W(3, 'Python กับ API', ['requests', 'JSON', 'API key อย่างปลอดภัย']),
    W(4, 'การเก็บและทำความสะอาดข้อมูล', ['Missing values', 'Outliers', 'Data types']),
    W(4, 'การเตรียมข้อมูลและสร้างฟีเจอร์', ['Scaling', 'Encoding', 'Feature engineering']),
    W(4, 'ETL / ELT และคลังข้อมูล', ['Pipeline', 'Data warehouse', 'Schedule']),
    W(5, 'Supervised Learning: Regression', ['Linear regression', 'MAE / RMSE']),
    W(5, 'Classification', ['Logistic regression', 'Decision tree', 'Confusion matrix']),
    W(5, 'Unsupervised Learning และ Clustering', ['K-means', 'Anomaly detection']),
    W(5, 'การประเมินโมเดล', ['Train / Test / Validation', 'Precision / Recall', 'Overfitting']),
    W(5, 'การปรับ Hyperparameter', ['Grid / Random search', 'Cross-validation']),
    W(5, 'Reinforcement Learning เบื้องต้น', ['Agent / Reward', 'Policy']),
    W(6, 'โครงข่ายประสาทเทียม', ['Neuron', 'Activation', 'Backpropagation']),
    W(6, 'CNN สำหรับภาพ (ตรวจของเสียด้วยภาพ)', ['Convolution', 'Pooling']),
    W(6, 'RNN และ LSTM สำหรับข้อมูลลำดับเวลา', ['Sequence', 'Time series']),
    W(6, 'ภาพรวม Transformer', ['Self-attention', 'Encoder / Decoder']),
    W(6, 'PyTorch และ TensorFlow', ['Tensor', 'Training loop']),
    W(6, 'การประมวลผลด้วย GPU', ['CUDA', 'Batch size', 'Memory']),
    W(7, 'Tokenization และ Word Embedding', ['Token', 'Embedding']),
    W(7, 'Attention และสถาปัตยกรรม Transformer', ['Q / K / V', 'Multi-head']),
    W(7, 'จำแนกข้อความและ Named Entity Recognition', ['Text classification', 'NER']),
    W(7, 'Semantic Search', ['Similarity search', 'Embedding index']),
    W(8, 'พื้นฐาน LLM และสถาปัตยกรรม GPT', ['Next-token prediction', 'Pre-training']),
    W(8, 'LLM โอเพนซอร์ส, Context window และ Token', ['Open-weight models', 'Context limit']),
    W(8, 'การออกแบบ Prompt', ['Instruction', 'Examples', 'Output format']),
    W(8, 'Fine-tuning และ Quantization', ['LoRA', 'Quantization']),
    W(9, 'การสร้างข้อความ ภาพ เสียง วิดีโอ และ Diffusion', ['Diffusion models', 'Generation']),
    W(9, 'Multimodal AI และ Vision-Language Models', ['VLM', 'Image + Text']),
    W(10, 'RAG 1: เอกสาร Embedding ฐานข้อมูลเวกเตอร์ Chunking', ['Document processing', 'Chunking']),
    W(10, 'RAG 2: Retrieval, Re-ranking, Hybrid search และการประเมิน', ['Re-ranking', 'Hybrid search', 'RAG evaluation']),
    W(11, 'Agent 1: สถาปัตยกรรมและ Tool / Function calling', ['Agent loop', 'Tool calling']),
    W(11, 'Agent 2: Memory, Planning, Multi-agent และ MCP', ['Memory', 'Planning', 'MCP']),
    W(12, 'LangChain, LangGraph และ LlamaIndex', ['Chains', 'Graphs', 'Indexes']),
    W(12, 'Hugging Face, Transformers, vLLM และ Ollama', ['Model hub', 'Local inference']),
    W(13, 'ฐานข้อมูลเวกเตอร์: Pinecone, Weaviate, Milvus, Chroma, Qdrant, pgvector', ['Index', 'Metadata filter']),
    W(14, 'FastAPI / Flask, REST, WebSocket, Auth และ Streaming', ['API design', 'Authentication', 'Streaming']),
    W(15, 'MLOps: MLflow, DVC, Versioning, Monitoring, CI/CD', ['Experiment tracking', 'Model monitoring']),
    W(16, 'Docker, Kubernetes, Cloud, GPU และ Model serving', ['Container', 'Serving', 'Ray']),
    W(17, 'ความปลอดภัย AI: Prompt injection, Privacy, Guardrails, Governance', ['Prompt injection', 'Responsible AI']),
    W(18, 'Capstone: ผู้ช่วยความรู้โรงงานแบบ RAG (Chatbot, RAG, Agent)', ['RAG assistant', 'Evaluation', 'Portfolio'])
  ];
  const L = (o) => C.lessons.push(Object.assign({ track: 'ai', cat: 'AI Engineering', kpi: 'data', min: 15 }, o));

  L({ id: 'ai-w01', title: 'สัปดาห์ 1 · พีชคณิตเชิงเส้น: เวกเตอร์ เมทริกซ์ และ Cosine Similarity',
    guide: 'ทำไม AI ต้องแปลงทุกอย่าง (ข้อมูลเครื่องจักร ข้อความ ภาพ) ให้เป็นเวกเตอร์ และจะวัดว่าสองสิ่ง "คล้ายกัน" ได้อย่างไร?',
    points: [
      'เวกเตอร์ (Vector) คือรายการตัวเลขที่อธิบายสิ่งหนึ่ง เช่น ข้อมูลกะหนึ่งของเครื่องจักร = [Cycle Time 42, Downtime 15, Defect 2] แต่ละตัวเลขคือ 1 ฟีเจอร์ (มิติ)',
      'Dot product: a · b = a₁b₁ + a₂b₂ + … ใช้วัดว่าเวกเตอร์ไปทางเดียวกันแค่ไหน และเป็นการคำนวณพื้นฐานที่สุดใน Neural network',
      'ความยาวเวกเตอร์ (Norm) ‖a‖ = √(a₁² + a₂² + …) · Cosine similarity = (a · b) ÷ (‖a‖‖b‖) มีค่า −1 ถึง 1 ยิ่งใกล้ 1 ยิ่งคล้าย ใช้ในการค้นหาเอกสารที่ความหมายใกล้กัน (RAG)',
      'เมทริกซ์ (Matrix) คือตารางตัวเลข: ข้อมูลการผลิต 100 กะ × 5 ฟีเจอร์ = เมทริกซ์ขนาด 100 × 5 (แถว = ตัวอย่าง, คอลัมน์ = ฟีเจอร์)',
      'คูณเมทริกซ์ได้เมื่อจำนวนคอลัมน์ของตัวหน้าเท่ากับจำนวนแถวของตัวหลัง: (m × n)(n × p) = (m × p) ข้อผิดพลาด "shape mismatch" ในโค้ด AI มักมาจากข้อนี้',
      'โมเดลเชิงเส้นพื้นฐาน: ŷ = Xw + b คือเมทริกซ์ข้อมูล X คูณเวกเตอร์น้ำหนัก w เพื่อทำนายผล เช่น ทำนายของเสียจากพารามิเตอร์เครื่อง'
    ],
    formula: 'a · b = Σ aᵢbᵢ\n‖a‖ = √(Σ aᵢ²)\ncos θ = (a · b) ÷ (‖a‖ × ‖b‖)\n(m × n) × (n × p) → (m × p)',
    example: 'a = [1, 2, 3], b = [4, 5, 6] → a · b = 4 + 10 + 18 = 32\na = [3, 4] → ‖a‖ = √(9 + 16) = 5\nข้อมูล 100 กะ × 5 ฟีเจอร์ คูณน้ำหนัก 5 × 1 → ได้ผลทำนาย 100 × 1 (หนึ่งค่าต่อกะ)\n(ตัวเลขสมมติเพื่อฝึกคำนวณ)',
    en: [['Vector', 'เวกเตอร์ รายการตัวเลข'], ['Matrix', 'เมทริกซ์ ตารางตัวเลข'], ['Dot product', 'ผลคูณจุด'], ['Cosine similarity', 'ความคล้ายเชิงมุม'], ['Feature', 'ลักษณะที่ใช้อธิบายข้อมูล'], ['Shape', 'ขนาดมิติของข้อมูล']],
    observe: ['ข้อมูลอะไรในไลน์ที่บันทึกเป็นตัวเลขทุกกะ และจะรวมเป็นเวกเตอร์ 1 แถวได้อย่างไร'],
    apply: 'เขียนข้อมูลจำลองของเครื่องจักร 3 กะเป็นเวกเตอร์ แล้วคำนวณ Cosine similarity ระหว่างกะที่ 1 กับกะที่ 2 และ 3 ด้วยมือหรือ Excel (SUMPRODUCT, SQRT)',
    practice: 'ใน Excel: ใส่ข้อมูลจำลอง 3 กะ × 3 ฟีเจอร์ ใช้ =SUMPRODUCT() หา Dot product และ =SQRT(SUMSQ()) หา Norm แล้วหา Cosine similarity ว่ากะไหนคล้ายกะ 1 มากที่สุด ติดป้ายว่าเป็นข้อมูลจำลอง',
    sim: ['หัวหน้าถามว่า "ระบบค้นหาเอกสารแบบ AI รู้ได้อย่างไรว่าเอกสาร 8D ฉบับเก่าเรื่องไหนคล้ายปัญหาวันนี้" อธิบายด้วยเวกเตอร์และ Cosine similarity ใน 1 นาที', 'สัมภาษณ์งาน: "Dot product คืออะไร และใช้ทำอะไรใน Machine Learning"'],
    q: [
      { t: 'mcq', lv: 3, q: 'a = [2, 0, 1], b = [1, 3, 4] ค่า a · b เท่ากับเท่าไร', o: ['6', '7', '9', '5'], a: 0, why: '2×1 + 0×3 + 1×4 = 2 + 0 + 4 = 6' },
      { t: 'mcq', lv: 3, q: 'เมทริกซ์ขนาด (200 × 8) คูณกับ (8 × 1) ได้ผลขนาดเท่าไร', o: ['8 × 1', '200 × 1', '200 × 8', 'คูณไม่ได้'], a: 1, why: 'คอลัมน์ตัวหน้า (8) เท่ากับแถวตัวหลัง (8) ผลลัพธ์คือ แถวตัวหน้า × คอลัมน์ตัวหลัง = 200 × 1' },
      { t: 'mcq', lv: 2, q: 'Cosine similarity เท่ากับ 1 หมายความว่าอะไร', o: ['สองเวกเตอร์ตั้งฉากกัน', 'สองเวกเตอร์ชี้ไปทิศเดียวกัน', 'สองเวกเตอร์ยาวเท่ากันเสมอ', 'ไม่มีความสัมพันธ์'], a: 1, why: 'cos 0° = 1 คือทิศเดียวกัน (ความยาวต่างกันได้) ส่วนตั้งฉากได้ 0' },
      { t: 'short', lv: 4, q: 'ทำไมข้อมูลการผลิต 1 กะ จึงมองเป็นเวกเตอร์ได้ และมีประโยชน์อย่างไรกับ AI', model: 'เพราะแต่ละกะมีตัวเลขหลายค่า เช่น Cycle time, Downtime, Defect เรียงเป็นรายการตัวเลขได้ เมื่อเป็นเวกเตอร์ AI จึงคำนวณได้ เช่น เทียบความคล้ายระหว่างกะ หาความผิดปกติ หรือนำไปคูณน้ำหนักเพื่อทำนายผล',
        keys: [['ตัวเลขหลายฟีเจอร์', 'ฟีเจอร์', 'ตัวเลข', 'cycle', 'downtime'], ['คำนวณ/เปรียบเทียบได้', 'คำนวณ', 'เทียบ', 'คล้าย', 'similar'], ['ประโยชน์ AI', 'ทำนาย', 'ผิดปกติ', 'โมเดล', 'predict']] }
    ] });

  L({ id: 'ai-w02', title: 'สัปดาห์ 2 · แคลคูลัส: อนุพันธ์ ความชัน และ Gradient',
    guide: 'โมเดล AI "เรียนรู้" ได้อย่างไร ถ้ามันรู้แค่ว่าตอนนี้ทายผิดไปมากแค่ไหน?',
    points: [
      'อนุพันธ์ (Derivative) คืออัตราการเปลี่ยนแปลงหรือความชัน: ถ้าเปลี่ยน x นิดเดียว y เปลี่ยนเท่าไร เช่น เพิ่มความเร็วรอบเครื่อง 1 หน่วย ของเสียเพิ่มขึ้นเท่าไร',
      'กฎพื้นฐาน: d/dx (xⁿ) = n·xⁿ⁻¹ · ค่าคงที่มีอนุพันธ์เป็น 0 · d/dx (c·f) = c·f′',
      'Chain rule: ถ้า y = f(g(x)) แล้ว dy/dx = f′(g(x)) · g′(x) เป็นหัวใจของ Backpropagation ที่ส่งค่าความผิดพลาดย้อนผ่านหลายชั้นของ Neural network',
      'Partial derivative ∂f/∂x คืออนุพันธ์เทียบตัวแปรเดียว ขณะที่ตัวแปรอื่นคงที่ ใช้เมื่อโมเดลมีน้ำหนักหลายตัว',
      'Gradient ∇f คือเวกเตอร์ของ Partial derivative ทุกตัว ชี้ทิศที่ค่าฟังก์ชันเพิ่มเร็วที่สุด การเรียนรู้ของโมเดลจึงเดินสวนทาง Gradient เพื่อลดค่าความผิดพลาด (Loss)',
      'ไม่ต้องคำนวณมือในงานจริง ไลบรารีอย่าง PyTorch คำนวณให้อัตโนมัติ (Autograd) แต่ต้องเข้าใจความหมายเพื่อแก้ปัญหาเวลาโมเดลไม่เรียนรู้'
    ],
    formula: 'd/dx (xⁿ) = n·xⁿ⁻¹\nChain rule: dy/dx = f′(g(x)) · g′(x)\n∇L(w₁, w₂) = [∂L/∂w₁, ∂L/∂w₂]',
    example: 'Loss L(w) = (w − 3)² → dL/dw = 2(w − 3)\nที่ w = 5 → ความชัน = 2 × 2 = 4 (เป็นบวก แปลว่าควรลด w)\nที่ w = 3 → ความชัน = 0 (จุดต่ำสุด)\nL(w₁, w₂) = w₁² + 3w₂ → ∇L = [2w₁, 3]',
    en: [['Derivative', 'อนุพันธ์'], ['Slope', 'ความชัน'], ['Gradient', 'เวกเตอร์ความชัน'], ['Loss function', 'ฟังก์ชันวัดความผิดพลาด'], ['Backpropagation', 'การส่งค่าความผิดพลาดย้อนกลับ']],
    observe: ['พารามิเตอร์เครื่องตัวไหนที่ปรับนิดเดียวแล้วคุณภาพเปลี่ยนมาก (ความชันสูง)'],
    apply: 'หาอนุพันธ์ของ L(w) = (w − 10)² แล้วบอกว่าที่ w = 4 ควรเพิ่มหรือลด w เพื่อให้ Loss ลดลง',
    practice: 'วาดกราฟ L(w) = (w − 3)² ใน Excel ช่วง w = 0 ถึง 6 แล้วคำนวณความชันด้วยสูตร 2(w − 3) ทุกจุด สังเกตว่าความชันเป็น 0 ตรงไหน',
    sim: ['เพื่อนในทีมถามว่า "ทำไมโมเดลถึงรู้ว่าต้องปรับน้ำหนักไปทางไหน" อธิบายเรื่อง Gradient ด้วยตัวอย่างการเดินลงเขาในหมอก', 'สัมภาษณ์งาน: "Chain rule เกี่ยวกับ Backpropagation อย่างไร"'],
    q: [
      { t: 'mcq', lv: 3, q: 'อนุพันธ์ของ f(x) = 4x³ คือข้อใด', o: ['12x²', '4x²', '12x³', '3x²'], a: 0, why: 'd/dx (4x³) = 4 × 3x² = 12x²' },
      { t: 'mcq', lv: 3, q: 'L(w) = (w − 3)² ที่ w = 1 ความชันเท่าไร และควรปรับ w อย่างไร', o: ['−4 ควรเพิ่ม w', '4 ควรลด w', '−4 ควรลด w', '0 หยุดได้'], a: 0, why: 'dL/dw = 2(1 − 3) = −4 ความชันติดลบแปลว่าเพิ่ม w แล้ว Loss ลดลง' },
      { t: 'mcq', lv: 2, q: 'Gradient ชี้ไปทิศใด', o: ['ทิศที่ฟังก์ชันลดเร็วที่สุด', 'ทิศที่ฟังก์ชันเพิ่มเร็วที่สุด', 'ทิศสุ่ม', 'ทิศแกน x เสมอ'], a: 1, why: 'Gradient ชี้ทิศเพิ่มเร็วที่สุด การลด Loss จึงเดินสวนทาง Gradient' }
    ] });

  L({ id: 'ai-w03', title: 'สัปดาห์ 3 · ความน่าจะเป็นและสถิติสำหรับ AI',
    guide: 'ถ้าเซนเซอร์ AI แจ้งเตือนว่าชิ้นงานเสีย ชิ้นนั้นเสียจริงกี่เปอร์เซ็นต์?',
    points: [
      'Mean บอกค่ากลาง, Standard Deviation (SD) บอกการกระจาย ข้อมูลการผลิตที่ค่าเฉลี่ยดีแต่ SD สูงคือกระบวนการไม่เสถียร',
      'Normal distribution: ประมาณ 68% ของข้อมูลอยู่ในช่วง ±1 SD, 95% ในช่วง ±2 SD, 99.7% ในช่วง ±3 SD เป็นพื้นฐานของ SPC และการตรวจจับความผิดปกติ',
      'Conditional probability P(A|B) = ความน่าจะเป็นของ A เมื่อรู้ว่า B เกิดแล้ว',
      'Bayes’ theorem: P(A|B) = P(B|A)·P(A) ÷ P(B) ใช้แปลผลการแจ้งเตือนจาก AI หรือเครื่องตรวจ เมื่อของเสียมีน้อยมาก (Base rate ต่ำ) การแจ้งเตือนส่วนใหญ่อาจเป็น False alarm',
      'Correlation ไม่ใช่ Causation: สองค่าขึ้นลงพร้อมกันไม่ได้แปลว่าตัวหนึ่งเป็นสาเหตุ ต้องพิสูจน์ด้วยการทดลองหรือดูหน้างาน (Genchi Genbutsu)',
      'ใน ML ผลลัพธ์ของโมเดลจำแนกมักเป็นความน่าจะเป็น เช่น "ของเสีย 0.82" แล้วเราเลือก Threshold เองว่าเกินเท่าไรถึงจะหยุดไลน์'
    ],
    formula: 'P(A|B) = P(B|A) × P(A) ÷ P(B)\nP(B) = P(B|A)P(A) + P(B|ไม่ใช่ A)P(ไม่ใช่ A)\nz = (x − mean) ÷ SD',
    example: 'ของเสียจริง 2% · เครื่องตรวจจับของเสียได้ 95% · แจ้งเตือนผิดกับของดี 5%\nP(เสีย | แจ้งเตือน) = 0.95 × 0.02 ÷ (0.95 × 0.02 + 0.05 × 0.98) = 0.019 ÷ 0.068 ≈ 28%\nแปลว่าแจ้งเตือน 100 ครั้ง เสียจริงประมาณ 28 ครั้ง (ตัวเลขสมมติเพื่อฝึกคิด)',
    en: [['Mean / Standard deviation', 'ค่าเฉลี่ย / ส่วนเบี่ยงเบนมาตรฐาน'], ['Conditional probability', 'ความน่าจะเป็นแบบมีเงื่อนไข'], ['Base rate', 'อัตราพื้นฐาน'], ['False alarm (False positive)', 'แจ้งเตือนผิด'], ['Correlation vs Causation', 'สหสัมพันธ์ vs เหตุและผล']],
    observe: ['เครื่องตรวจหรือ Vision camera ในไลน์แจ้งเตือนบ่อยไหม และแจ้งผิดบ่อยแค่ไหน'],
    apply: 'คำนวณ P(เสีย | แจ้งเตือน) ใหม่ เมื่อของเสียจริงเพิ่มเป็น 10% (ค่าอื่นเท่าเดิม) แล้วเปรียบเทียบว่าผลเปลี่ยนไปอย่างไร',
    practice: 'ใน Excel สร้างข้อมูลจำลอง Cycle time 30 ค่า หา AVERAGE, STDEV.S แล้วนับว่ามีกี่ค่าอยู่นอก mean ± 2SD (ติดป้ายว่าเป็นข้อมูลจำลอง)',
    sim: ['หัวหน้าบอกว่า "กล้อง AI แจ้งของเสียวันละ 50 ครั้ง แต่ QC บอกว่าเสียจริงไม่กี่ชิ้น ระบบเสียหรือเปล่า" อธิบายด้วย Bayes และ Base rate', 'สัมภาษณ์งาน: "Correlation กับ Causation ต่างกันอย่างไร ยกตัวอย่างในโรงงาน"'],
    q: [
      { t: 'mcq', lv: 2, q: 'ใน Normal distribution ข้อมูลประมาณกี่เปอร์เซ็นต์อยู่ในช่วง mean ± 2 SD', o: ['68%', '95%', '99.7%', '50%'], a: 1, why: 'กฎ 68–95–99.7: ±2 SD ครอบคลุมประมาณ 95%' },
      { t: 'mcq', lv: 4, q: 'ของเสียจริง 1% เครื่องตรวจจับได้ 99% แต่แจ้งผิดกับของดี 1% ข้อใดถูก', o: ['แจ้งเตือนแล้วเสียจริงเกือบ 100%', 'แจ้งเตือนแล้วเสียจริงประมาณ 50%', 'แจ้งเตือนแล้วเสียจริง 1%', 'คำนวณไม่ได้'], a: 1, why: '0.99×0.01 ÷ (0.99×0.01 + 0.01×0.99) = 0.0099 ÷ 0.0198 = 50% เพราะของดีมีมาก การแจ้งผิดจึงมีจำนวนเท่ากับของเสียจริง' },
      { t: 'mcq', lv: 2, q: 'พบว่าวันที่อากาศร้อน ของเสียสูงขึ้น ข้อสรุปใดเหมาะสมที่สุด', o: ['ความร้อนเป็นสาเหตุแน่นอน', 'มีความสัมพันธ์ ต้องตรวจสอบเพิ่มว่าเป็นสาเหตุจริงหรือไม่', 'ไม่มีความสัมพันธ์', 'ให้ปิดแอร์'], a: 1, why: 'Correlation ไม่ใช่ Causation อาจมีปัจจัยอื่น เช่น กะที่ทำงาน ล็อตวัตถุดิบ ต้องพิสูจน์ต่อ' }
    ] });

  L({ id: 'ai-w04', title: 'สัปดาห์ 4 · การหาค่าเหมาะที่สุด (Optimization) และคณิตศาสตร์ไม่ต่อเนื่อง',
    guide: 'การ "เทรนโมเดล" กับการ "จัดแผนการผลิตให้กำไรสูงสุด" เป็นปัญหาแบบเดียวกันอย่างไร?',
    points: [
      'Optimization คือการหาค่าตัวแปรที่ทำให้ Objective ดีที่สุด เช่น Loss ต่ำสุด ต้นทุนต่ำสุด หรือ Output สูงสุด ภายใต้ข้อจำกัด (Constraints)',
      'Gradient descent: w ← w − η · dL/dw เดินสวนทาง Gradient ทีละก้าว η (Learning rate) คือขนาดก้าว',
      'Learning rate ใหญ่เกินไป → กระโดดข้ามจุดต่ำสุดหรือ Loss ระเบิด; เล็กเกินไป → เรียนช้ามาก ต้องลองปรับและดูกราฟ Loss',
      'ปัญหาที่ไม่ใช่รูปถ้วยเดียว (Non-convex) อาจติด Local minimum ซึ่ง Neural network ส่วนใหญ่เป็นแบบนี้ แต่ในทางปฏิบัติยังได้ผลดี',
      'Linear Programming (LP) เป็น Optimization ที่ IE ใช้บ่อย เช่น Product mix, การจัดคนเข้าสถานี แก้ได้ด้วย Excel Solver หรือ OR-Tools',
      'คณิตศาสตร์ไม่ต่อเนื่อง: Set (กลุ่มข้อมูล), Logic (AND/OR/NOT ใน PLC และโค้ด), Graph (Node + Edge) ใช้แทนเส้นทางขนส่ง ลำดับกระบวนการ และความสัมพันธ์ในระบบ Agent'
    ],
    formula: 'Gradient descent: w_new = w_old − η × dL/dw\nLP: Maximize กำไร = Σ cᵢxᵢ ภายใต้ Σ aᵢⱼxⱼ ≤ bᵢ, xᵢ ≥ 0',
    example: 'L(w) = (w − 3)², เริ่ม w = 5, η = 0.1\nรอบ 1: dL/dw = 4 → w = 5 − 0.1 × 4 = 4.6\nรอบ 2: dL/dw = 3.2 → w = 4.6 − 0.32 = 4.28\nค่อย ๆ เข้าใกล้ 3 (จุดต่ำสุด)\nถ้า η = 1.1: รอบ 1 → w = 5 − 4.4 = 0.6 ข้ามไปอีกฝั่งและไกลขึ้น (Diverge)',
    en: [['Objective function', 'ฟังก์ชันเป้าหมาย'], ['Constraint', 'ข้อจำกัด'], ['Learning rate', 'ขนาดก้าวการเรียนรู้'], ['Local minimum', 'จุดต่ำสุดเฉพาะที่'], ['Linear programming', 'กำหนดการเชิงเส้น'], ['Graph', 'กราฟ Node และ Edge']],
    observe: ['ในการวางแผนการผลิตมีข้อจำกัดอะไรบ้าง (กำลังเครื่อง คน วัตถุดิบ เวลา)'],
    apply: 'ทำ Gradient descent ด้วยมือ 3 รอบ กับ L(w) = (w − 10)² เริ่มที่ w = 0 และ η = 0.25',
    practice: 'ใช้ Excel Solver แก้ Product mix จำลอง: สินค้า A กำไร 30 บาท ใช้เครื่อง 2 นาที, B กำไร 50 บาท ใช้เครื่อง 4 นาที เครื่องมี 480 นาที/วัน ขาย A ได้ไม่เกิน 150 ชิ้น หาจำนวนที่ให้กำไรสูงสุด (ข้อมูลจำลอง)',
    sim: ['Planner ถามว่า "ควรผลิตรุ่นไหนกี่ชิ้นเมื่อเครื่องมีเวลาจำกัด" อธิบายวิธีตั้งปัญหาเป็น Objective + Constraints', 'สัมภาษณ์งาน: "Learning rate คืออะไร ถ้าตั้งผิดจะเกิดอะไรขึ้น"'],
    q: [
      { t: 'mcq', lv: 3, q: 'L(w) = (w − 3)², w = 7, η = 0.25 หลัง Gradient descent 1 รอบ w เป็นเท่าไร', o: ['5', '6', '3', '9'], a: 0, why: 'dL/dw = 2(7 − 3) = 8 → w = 7 − 0.25 × 8 = 5' },
      { t: 'mcq', lv: 2, q: 'ถ้ากราฟ Loss ขึ้นลงแรงและสูงขึ้นเรื่อย ๆ สาเหตุที่น่าจะเป็นที่สุดคืออะไร', o: ['Learning rate ใหญ่เกินไป', 'Learning rate เล็กเกินไป', 'ข้อมูลมากเกินไป', 'โมเดลเรียนเสร็จแล้ว'], a: 0, why: 'ก้าวใหญ่เกินไปทำให้กระโดดข้ามจุดต่ำสุดจน Diverge' },
      { t: 'mcq', lv: 4, q: 'ข้อใดเป็น Constraint ในปัญหาวางแผนการผลิต', o: ['กำไรรวมสูงสุด', 'เวลาเครื่องจักรไม่เกิน 480 นาที/วัน', 'จำนวนที่ผลิต', 'ราคาขาย'], a: 1, why: 'Constraint คือข้อจำกัดที่คำตอบต้องไม่ละเมิด ส่วนกำไรสูงสุดคือ Objective' }
    ] });
})(window.IEC);
