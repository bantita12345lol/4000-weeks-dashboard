/* Career-switch track: IE → Financial Risk Analyst → Risk Manager. 48 weeks, one lesson per week, 12 parts.
   Weeks with a written lesson link to it (lesson id); later weeks are outlined and get full lessons before they arrive.
   This is a preparation roadmap, not an official FRM course. All bank/company numbers in examples are simulated. */
(function (C) {
  C.tracks.push({ id: 'frm', name: 'Financial Risk Analyst สัปดาห์ละบท', en: 'IE → Financial Risk Analyst · 48 weeks', desc: 'การเงิน บัญชี ธนาคาร สถิติ ตลาดการเงิน Credit / Market / Operational Risk, Excel SQL Python Power BI และเตรียม FRM Part I' });
  C.categories.splice(C.categories.indexOf('Other Skills'), 0, 'Financial Risk');
  const P = (n, name, th, w1, w2, goal) => ({ n, name, th, w1, w2, goal });
  C.frmParts = [
    P(1, 'Financial Foundation', 'พื้นฐานการเงินและบัญชี', 1, 4, 'เข้าใจภาษาทางการเงินและอ่านข้อมูลทางการเงินได้'),
    P(2, 'Banking Fundamentals', 'ระบบธนาคารและธุรกิจการเงิน', 5, 7, 'เข้าใจว่าธนาคารทำธุรกิจอย่างไร และความเสี่ยงเกิดขึ้นตรงไหน'),
    P(3, 'Mathematics & Statistics', 'คณิตศาสตร์และสถิติ', 8, 12, 'ใช้คณิตศาสตร์และสถิติวิเคราะห์ความไม่แน่นอนและความเสี่ยงได้'),
    P(4, 'Financial Markets', 'ตลาดและผลิตภัณฑ์ทางการเงิน', 13, 16, 'เข้าใจตลาดการเงินและผลิตภัณฑ์ที่สร้างความเสี่ยงให้สถาบันการเงิน'),
    P(5, 'Risk Management Foundation', 'หลักการบริหารความเสี่ยง', 17, 20, 'เข้าใจระบบบริหารความเสี่ยงตั้งแต่ระบุจนถึงติดตามและรายงาน'),
    P(6, 'Credit Risk', 'ความเสี่ยงด้านสินเชื่อ', 21, 25, 'วิเคราะห์ความเสี่ยงที่ลูกหนี้ไม่สามารถชำระหนี้ได้'),
    P(7, 'Market & Liquidity Risk', 'ความเสี่ยงตลาดและสภาพคล่อง', 26, 30, 'วัดความเสี่ยงตลาดด้วย VaR / ES และเข้าใจความเสี่ยงสภาพคล่อง'),
    P(8, 'Operational & Model Risk', 'ความเสี่ยงปฏิบัติการและแบบจำลอง', 31, 34, 'วิเคราะห์ความเสี่ยงจากคน กระบวนการ ระบบ และแบบจำลอง'),
    P(9, 'Data Analytics', 'Excel, SQL, Python, Power BI', 35, 39, 'ใช้เครื่องมือวิเคราะห์ข้อมูลความเสี่ยงตั้งแต่ดึงข้อมูลจนถึง Dashboard'),
    P(10, 'Risk Modeling', 'แบบจำลองวิเคราะห์ความเสี่ยง', 40, 42, 'สร้างและตรวจสอบแบบจำลองความเสี่ยง พร้อมรายงานข้อจำกัด'),
    P(11, 'FRM Preparation', 'เตรียมความรู้ FRM Part I', 43, 46, 'จัดระบบความรู้ตามขอบเขต FRM Part I (ตรวจ Learning Objectives ของปีที่สมัครกับ GARP อีกครั้ง)'),
    P(12, 'Portfolio & Career', 'ผลงานและเตรียมสมัครงาน', 47, 48, 'เปลี่ยนความรู้ให้เป็นผลงานที่นายจ้างตรวจสอบได้')
  ];
  const W = (part, mod, title, topics, lesson) => ({ part, mod, title, topics, lesson });
  C.frmPlan = [
    W(1, '1.1', 'Introduction to Finance และ Financial Risk Management', ['Financial system', 'ธนาคารทำธุรกิจอย่างไร', 'ประเภทความเสี่ยงของธนาคาร', 'Risk vs Return', 'Time value of money', 'งานของ Risk Analyst'], 'frm-w01'),
    W(1, '1.2', 'Accounting Fundamentals', ['Accounting equation', 'Assets / Liabilities / Equity', 'Debit / Credit', 'Accrual vs Cash basis', 'Journal entry'], 'frm-w02'),
    W(1, '1.3', 'Financial Statements', ['Balance sheet', 'Income statement', 'Cash flow statement', 'EBITDA', 'Free cash flow', 'ความเชื่อมโยง 3 งบ'], 'frm-w03'),
    W(1, '1.4', 'Financial Ratio Analysis', ['Liquidity ratios', 'Profitability ratios', 'Leverage ratios', 'Efficiency ratios', 'DuPont', 'Common-size'], 'frm-w04'),
    W(2, '1.5 + 2.1', 'Economics และ Banking System', ['Inflation / GDP / Interest rate', 'Monetary & Fiscal policy', 'Business cycle', 'Bank balance sheet', 'NII / NIM']),
    W(2, '2.2', 'Banking Products', ['Deposits', 'Personal / Home / Auto loans', 'Credit card', 'Corporate & Working capital loans', 'Trade finance / L/C / Guarantee', 'Secured vs Unsecured', 'NPL']),
    W(2, '2.3 + 2.4', 'Banking Risk Overview และสถาบันการเงินไทย', ['Risk categories', 'Counterparty / Concentration / Systemic risk', 'ธนาคารแห่งประเทศไทย', 'สำนักงาน ก.ล.ต.', 'กรณีศึกษาธนาคารประสบปัญหา']),
    W(3, '3.1 + 3.2', 'Financial Mathematics', ['Compound interest', 'PV / FV', 'Annuity / Perpetuity', 'EAR', 'NPV / IRR', 'Loan amortization']),
    W(3, '3.3', 'Probability Theory', ['Conditional probability', 'Bayes’ theorem', 'Expected value / Variance', 'Covariance / Correlation', 'Probability tree']),
    W(3, '3.4 + 3.5', 'Descriptive Statistics และ Probability Distributions', ['Percentiles / IQR', 'Skewness / Kurtosis', 'Binomial / Poisson', 'Normal / Lognormal', 'Central Limit Theorem']),
    W(3, '3.6', 'Statistical Inference', ['Standard error', 'Confidence interval', 'Hypothesis testing', 'p-value', 'Type I / II error', 'z / t / Chi-square test']),
    W(3, '3.7', 'Regression และ Time Series', ['Multiple regression', 'R² / Adjusted R²', 'Residuals / Multicollinearity', 'Stationarity', 'Moving average / Exponential smoothing', 'ARIMA เบื้องต้น']),
    W(4, '4.1', 'Financial Markets และ Money Market', ['Primary / Secondary market', 'Money vs Capital market', 'Exchange vs OTC', 'Market liquidity', 'Volatility']),
    W(4, '4.2', 'Fixed Income และ Bonds', ['Coupon / YTM', 'Bond price vs Interest rate', 'Credit rating / Spread', 'Duration / Modified duration', 'Convexity']),
    W(4, '4.3 + 4.4', 'Equity Market และ Foreign Exchange', ['EPS / P/E', 'Beta / Systematic risk', 'Diversification', 'Spot / Forward rate', 'FX exposure / Hedging']),
    W(4, '4.5', 'Derivatives', ['Forward / Futures', 'Call / Put options', 'Swaps', 'Hedging / Arbitrage', 'Greeks: Delta Gamma Vega Theta Rho']),
    W(5, '5.1 + 5.2', 'Introduction to Risk Management และ Risk Identification', ['Risk appetite / tolerance / capacity', 'Risk owner', 'Risk register', 'Risk taxonomy', 'Scenario / Root cause analysis']),
    W(5, '5.3 + 5.4', 'Risk Assessment และ Risk Monitoring', ['Likelihood × Impact', 'Inherent vs Residual risk', 'Risk matrix', 'Risk treatment', 'KRI / KCI', 'Limits & escalation']),
    W(5, '5.5', 'Risk Governance และ ERM', ['COSO ERM', 'ISO 31000', 'Three Lines Model', 'Risk culture', 'Internal control / Audit / Compliance']),
    W(5, '5.6', 'Banking Regulation และ Basel Framework', ['Basel I / II / III', 'CET1 / Tier 1 / Tier 2', 'RWA / CAR', 'Leverage ratio', 'LCR / NSFR', 'Pillar 1 / 2 / 3']),
    W(6, '6.1 + 6.2', 'Credit Risk Fundamentals และ Credit Analysis', ['Default / Delinquency / NPL', 'Five Cs of Credit', 'DSCR / LTV / DTI', 'Credit scoring / rating', 'Credit approval process']),
    W(6, '6.3', 'Probability of Default (PD)', ['Default definition', 'PIT vs TTC PD', 'Logistic regression', 'Scorecard', 'ROC / AUC / Gini / KS']),
    W(6, '6.4 + 6.5', 'Loss Given Default (LGD) และ Exposure at Default (EAD)', ['Recovery rate', 'Collateral', 'Downturn LGD', 'Undrawn commitment', 'Credit conversion factor (CCF)']),
    W(6, '6.6 + 6.7', 'Expected / Unexpected Loss และ IFRS 9 ECL', ['EL = PD × LGD × EAD', 'Unexpected loss / Economic capital', 'Stage 1 / 2 / 3', 'SICR', 'Probability-weighted ECL']),
    W(6, '6.8', 'Credit Portfolio Management + เริ่ม Project 1', ['Concentration risk', 'Vintage / Delinquency analysis', 'NPL ratio', 'Early warning system', 'Credit risk dashboard']),
    W(7, '7.1', 'Market Risk Fundamentals และ Return / Volatility', ['Risk factors', 'Return calculation', 'Historical volatility', 'Covariance / Correlation matrix', 'Portfolio variance']),
    W(7, '7.2', 'Value at Risk และ Expected Shortfall', ['Historical simulation', 'Parametric VaR', 'Monte Carlo VaR', 'Expected shortfall', 'Backtesting']),
    W(7, '7.3', 'Interest Rate Risk', ['Yield curve shifts', 'Duration / Convexity', 'Repricing gap', 'NII sensitivity / EVE', 'IRRBB']),
    W(7, '7.4', 'Liquidity Risk', ['Funding vs Market liquidity', 'Maturity mismatch', 'LCR / NSFR', 'Liquidity stress test', 'Contingency funding plan']),
    W(7, '7.5', 'Portfolio Risk Management + เริ่ม Project 2', ['Efficient frontier', 'Sharpe / Treynor ratio', 'Beta', 'Correlation breakdown', 'Market risk dashboard']),
    W(8, '8.1', 'Operational Risk', ['People / Process / System / External', 'Fraud / Cyber risk', 'RCSA', 'Risk & control matrix', 'BCP / DRP']),
    W(8, '8.2', 'Operational Risk Measurement + เริ่ม Project 3', ['Loss data', 'Frequency / Severity', 'Loss distribution approach', 'Scenario analysis', 'Risk heat map']),
    W(8, '8.3', 'Model Risk Management', ['Model lifecycle', 'Validation / Backtesting', 'Model drift', 'Data leakage / Overfitting', 'Explainability']),
    W(8, '8.4', 'Risk Case Studies', ['Bank failure', 'Liquidity crisis', 'Rogue trading', 'Fraud / Cyberattack', 'Model failure', 'Root cause & controls']),
    W(9, '9.1', 'Excel for Financial Risk Analysis', ['SUMIFS / COUNTIFS', 'XLOOKUP / INDEX-MATCH', 'PivotTable', 'Power Query', 'What-if / Goal Seek / Data table', 'Excel dashboard']),
    W(9, '9.2', 'SQL for Risk Analyst', ['SELECT / WHERE / GROUP BY', 'JOIN', 'CASE WHEN', 'CTE', 'Window functions', 'Credit portfolio queries']),
    W(9, '9.3 + 9.4', 'Python Fundamentals และ Data Analysis', ['Data types / Functions', 'NumPy / Pandas', 'Cleaning / GroupBy / Merge', 'Matplotlib / Seaborn', 'EDA']),
    W(9, '9.5', 'Python for Financial Risk', ['Returns / Rolling volatility', 'Historical & Parametric VaR', 'Monte Carlo', 'PD with logistic regression', 'Backtesting']),
    W(9, '9.6', 'Power BI for Risk Reporting', ['Power Query', 'Star schema', 'DAX: CALCULATE / DIVIDE', 'Time intelligence', 'Dashboard design / Validation']),
    W(10, '10.1', 'Credit Risk Modeling', ['Feature engineering', 'Logistic regression PD', 'Train / Test / Cross-validation', 'ROC-AUC / Gini / KS', 'Calibration']),
    W(10, '10.2 + 10.3', 'Market Risk Modeling และ Stress Testing', ['Variance-covariance', 'Monte Carlo', 'Scenario design', 'Severe but plausible', 'Capital / Liquidity impact']),
    W(10, '10.4', 'Model Validation', ['Independent validation', 'Conceptual / Data / Implementation review', 'Outcome analysis', 'Validation report', 'Remediation plan']),
    W(11, '11.1', 'FRM: Foundations of Risk Management', ['Risk governance', 'ERM', 'Financial disasters', 'Risk-adjusted performance', 'Ethics']),
    W(11, '11.2', 'FRM: Quantitative Analysis', ['Probability & distributions', 'Inference / Regression', 'Time series', 'Simulation / Monte Carlo']),
    W(11, '11.3', 'FRM: Financial Markets and Products', ['Money market / Bonds / Equity / FX', 'Forwards / Futures / Options / Swaps', 'Payoffs / Hedging', 'Market mechanics']),
    W(11, '11.4 + 11.5', 'FRM: Valuation and Risk Models + Practice', ['Bond / Option / Swap valuation', 'Duration / Convexity', 'VaR / ES / Stress test', 'Timed practice', 'Mock exam / Error analysis']),
    W(12, '12.1 + 12.2', 'Portfolio 3 โปรเจกต์ และ Professional Documentation', ['Credit risk dashboard', 'Market risk simulation', 'Operational risk dashboard', 'Executive summary', 'Risk report']),
    W(12, '12.3', 'Career Preparation', ['วิเคราะห์ Job description', 'Resume ภาษาอังกฤษ / LinkedIn', 'สัมภาษณ์ HR / Technical', 'Case study', 'อธิบายโปรเจกต์'])
  ];
  /* Parts 13 (side skills, studied alongside) */
  C.frmSide = [
    ['Business English for Finance', ['Financial / Banking / Accounting / Risk vocabulary', 'อ่าน Annual report และ Risk report', 'เขียน Email และ Executive summary', 'อธิบายกราฟและนำเสนอผลความเสี่ยง', 'ภาษาอังกฤษในการประชุมและสัมภาษณ์']],
    ['Data Governance & Professional Practice', ['Data privacy / security / quality', 'Data lineage / Data dictionary', 'Reproducible analysis และ Git', 'ข้อจำกัดของข้อมูลการเงิน', 'การใช้ AI อย่างรับผิดชอบ']],
    ['Financial Regulation & Ethics', ['Banking supervision', 'IFRS 9 / Basel', 'AML / KYC', 'Fraud prevention', 'Conflicts of interest / Confidentiality / Professional ethics']]
  ];
  C.frmReady = [
    ['Financial Knowledge', ['อ่าน Balance Sheet ได้', 'อ่าน Income Statement ได้', 'อ่าน Cash Flow Statement ได้', 'คำนวณ Financial Ratios ได้', 'อธิบายธุรกิจธนาคารได้', 'อธิบาย Credit Risk และ Market Risk ได้']],
    ['Quantitative Skills', ['คำนวณ Probability ได้', 'อธิบาย Normal Distribution ได้', 'คำนวณ Mean, Variance และ Standard Deviation ได้', 'ทำ Regression Analysis ได้', 'อธิบาย VaR และ Expected Loss ได้']],
    ['Technical Skills', ['ใช้ Excel วิเคราะห์ข้อมูลได้', 'เขียน SQL Query ได้', 'ใช้ Python ทำ Data Analysis ได้', 'สร้าง Risk Dashboard ด้วย Power BI ได้', 'ตรวจสอบความถูกต้องของข้อมูลได้']],
    ['Risk Management', ['จัดทำ Risk Register ได้', 'ประเมิน Likelihood และ Impact ได้', 'คำนวณ PD, LGD และ EAD ได้', 'ทำ Credit Risk Analysis ได้', 'ทำ Market Risk Simulation ได้', 'อธิบาย Model Validation ได้']],
    ['Portfolio & Career', ['มี Credit Risk Project', 'มี Market Risk Project', 'มี Operational Risk Project', 'มีรายงานวิเคราะห์ภาษาอังกฤษ', 'มี Resume ภาษาอังกฤษ', 'อธิบายผลงานในการสัมภาษณ์ได้']]
  ];
  C.frmProjects = [
    { id: 'p1', name: 'Project 1 · Credit Risk Analysis Dashboard', week: 25, steps: ['สร้างหรือหา Dataset สินเชื่อ (ระบุแหล่งและว่าเป็นข้อมูลจำลองหรือสาธารณะ)', 'ตรวจสอบ Data Quality', 'วิเคราะห์ Borrower Profile', 'วิเคราะห์ Loan Portfolio', 'คำนวณ PD', 'คำนวณ LGD', 'คำนวณ EAD', 'คำนวณ Expected Loss', 'วิเคราะห์ Default Rate และ NPL', 'วิเคราะห์ Concentration Risk', 'สร้าง Credit Risk Dashboard', 'เขียน Executive Summary และแนวทางลดความเสี่ยง'] },
    { id: 'p2', name: 'Project 2 · Market Risk Simulation', week: 30, steps: ['เตรียมข้อมูลราคาสินทรัพย์ (ระบุแหล่งข้อมูล)', 'คำนวณ Daily Return', 'คำนวณ Volatility', 'สร้าง Correlation Matrix', 'คำนวณ Portfolio Risk', 'คำนวณ Historical VaR', 'คำนวณ Parametric VaR', 'ทำ Monte Carlo Simulation', 'คำนวณ Expected Shortfall', 'ทำ Stress Testing และเปรียบเทียบผล', 'สร้าง Market Risk Dashboard', 'เขียน Risk Analysis Report'] },
    { id: 'p3', name: 'Project 3 · Operational Risk Dashboard', week: 32, steps: ['สร้าง Risk Register และจำแนกประเภทความเสี่ยง', 'ประเมิน Likelihood และ Impact', 'คำนวณ Risk Score และทำ Risk Matrix', 'วิเคราะห์ Root Cause', 'ประเมิน Control Effectiveness', 'กำหนด KRI และ Risk Threshold', 'ติดตาม Risk Incident', 'สร้าง Operational Risk Dashboard', 'เขียน Risk Mitigation Plan'] }
  ];
  C.frmIEMap = [['Statistics', 'Probability of Default, VaR'], ['Mathematics', 'Financial Modeling'], ['Data Analysis', 'Credit Portfolio Analysis'], ['Optimization', 'Portfolio Optimization'], ['Process Improvement', 'Operational Risk'], ['Quality Control', 'Data Quality & Model Validation'], ['Regression', 'Credit Scoring'], ['Simulation', 'Monte Carlo Simulation'], ['KPI Dashboard', 'Risk Dashboard'], ['Root Cause Analysis', 'Operational Loss Analysis'], ['Forecasting', 'Financial Risk Forecasting'], ['Pareto Analysis', 'สาเหตุหลักของ Credit Default'], ['Process Mapping', 'จุดเสี่ยงในกระบวนการอนุมัติสินเชื่อ'], ['SPC', 'ติดตามความผิดปกติของ Risk Indicators']];
  C.frmJobs = [['Junior Financial Risk Analyst', 'Finance, Statistics, Excel, SQL'], ['Credit Risk Analyst', 'Credit Analysis, PD, LGD, EAD'], ['Risk Management Analyst', 'Risk Framework, KRI, Risk Reporting'], ['Credit Portfolio Analyst', 'SQL, Python, Portfolio Analysis'], ['Market Risk Analyst', 'Statistics, VaR, Financial Markets'], ['Risk Data Analyst', 'SQL, Python, Power BI'], ['Operational Risk Analyst', 'RCSA, Risk Register, KRI'], ['Model Risk Analyst', 'Statistics, Regression, Model Validation']];
  C.frmPath = ['Junior Financial Risk Analyst', 'Financial Risk Analyst', 'Senior Risk Analyst / Risk Specialist', 'Risk Manager', 'Head of Risk / Chief Risk Officer'];
  C.frmRes = [['GARP', 'https://www.garp.org/frm', 'FRM และ Risk Management'], ['CFA Institute', 'https://www.cfainstitute.org/', 'Finance, Investment, Ethics'], ['ธนาคารแห่งประเทศไทย', 'https://www.bot.or.th/', 'ธนาคารและระบบการเงินไทย'], ['สำนักงาน ก.ล.ต.', 'https://www.sec.or.th/', 'ตลาดทุนและกฎเกณฑ์'], ['Khan Academy', 'https://www.khanacademy.org/economics-finance-domain', 'Finance และ Economics'], ['Investopedia', 'https://www.investopedia.com/', 'คำศัพท์และแนวคิดการเงิน'], ['Microsoft Learn', 'https://learn.microsoft.com/training/', 'Excel, SQL, Power BI'], ['Python', 'https://docs.python.org/3/tutorial/', 'Programming']];
  C.frmHours = [['เรียนทฤษฎีและอ่านเนื้อหา', 4], ['คณิตศาสตร์และแบบฝึกหัด', 3], ['Excel / SQL / Python / Power BI', 3], ['ทำ Project', 3], ['ภาษาอังกฤษด้านการเงิน', 1], ['ทบทวนและทดสอบ', 1]];
  C.frmWeights = [['ความเข้าใจทฤษฎี', 20], ['การคำนวณและสูตร', 20], ['การวิเคราะห์กรณีศึกษา', 20], ['การใช้เครื่องมือ', 20], ['แบบทดสอบและโปรเจกต์', 20]];

  const L = (o) => C.lessons.push(Object.assign({ track: 'frm', cat: 'Financial Risk', kpi: 'data', min: 20 }, o));

  L({ id: 'frm-w01', title: 'สัปดาห์ 1 · Introduction to Finance และ Financial Risk Management',
    guide: 'ธนาคารรับฝากเงินดอกเบี้ย 1% แล้วปล่อยกู้ 6% ได้กำไรแน่นอนไหม ถ้าไม่แน่นอน จะเสียเงินจากอะไรได้บ้าง?',
    points: [
      'Finance คือการจัดหาและจัดสรรเงินทุนภายใต้เวลาและความเสี่ยง · Accounting บันทึกและรายงานสิ่งที่เกิดขึ้นแล้ว · Economics ศึกษาภาพรวมการผลิต การบริโภค ราคา และดอกเบี้ย',
      'ระบบการเงิน: ผู้ออม (มีเงินเหลือ) → ตัวกลางทางการเงิน (ธนาคาร ประกัน กองทุน บริษัทหลักทรัพย์) หรือตลาดการเงิน → ผู้ต้องการเงินทุน (บุคคล บริษัท รัฐ) ทำให้เงินไปถึงการใช้ที่ให้ผลตอบแทน',
      'ธนาคารรับเงินฝาก (เป็นหนี้สินของธนาคาร) แล้วนำไปปล่อยกู้และลงทุน (เป็นสินทรัพย์) รายได้หลักคือส่วนต่างดอกเบี้ย (NII) และค่าธรรมเนียม ธนาคารใช้ทุนของตัวเองเพียงส่วนน้อย (Leverage สูง) ขาดทุนไม่มากก็กระทบทุนได้แรง',
      'ความเสี่ยงหลักของธนาคาร: Credit (ลูกหนี้ไม่จ่าย), Market (ราคา ดอกเบี้ย ค่าเงินเปลี่ยน), Liquidity (เงินสดไม่พอเมื่อผู้ฝากถอน), Operational (คน กระบวนการ ระบบ เหตุภายนอก รวมทุจริตและไซเบอร์) และอื่น ๆ เช่น Model, Reputational, Strategic, Systemic',
      'Risk กับ Return: ผลตอบแทนที่สูงขึ้นมักมาพร้อมความเสี่ยงที่สูงขึ้น · Time value of money: เงิน 1 บาทวันนี้มีค่ามากกว่า 1 บาทในอนาคต เพราะนำไปหาผลตอบแทนได้',
      'Financial Risk Management = ระบุ → วัด → ควบคุมหรือลด → ติดตามและรายงาน ให้ความเสี่ยงอยู่ใน Risk appetite ไม่ใช่การกำจัดความเสี่ยงทั้งหมด เพราะธนาคารหากำไรจากการรับความเสี่ยงอย่างมีระบบ',
      'Financial Risk Analyst: เก็บและตรวจข้อมูล คำนวณตัวชี้วัด (NPL, PD, VaR, KRI) เทียบกับ Limit ทำรายงานและ Dashboard ให้ผู้บริหาร · Financial / Investment Analyst มุ่งประเมินมูลค่าและโอกาสสร้างผลตอบแทน',
      'IE ใช้ได้จริงในงาน Risk: สถิติและ Regression → PD, VaR · Simulation → Monte Carlo · Process mapping และ Root cause → Operational risk · SPC → ติดตาม KRI · KPI dashboard → Risk dashboard'
    ],
    formula: 'Net Interest Income (NII) = Interest income − Interest expense\nFV = PV × (1 + r)ⁿ และ PV = FV ÷ (1 + r)ⁿ\nExpected Loss (EL) = PD × LGD × EAD (เรียนละเอียดในสัปดาห์ 21–24)',
    example: 'ธนาคารจำลอง: รับฝาก 100 ล้านบาท จ่ายดอกเบี้ย 1% = 1.0 ล้าน · ปล่อยกู้ 90 ล้าน ได้ดอกเบี้ย 6% = 5.4 ล้าน\nNII = 5.4 − 1.0 = 4.4 ล้านบาท\nถ้าลูกหนี้ 5% ของยอดกู้ (4.5 ล้าน) ผิดนัด และเก็บคืนได้ 40% → เสียหาย 4.5 × 60% = 2.7 ล้าน\nกำไรจากดอกเบี้ยหายไปประมาณ 61% (ตัวเลขจำลอง ยังไม่รวมค่าใช้จ่ายดำเนินงาน)',
    en: [['Financial intermediary', 'ตัวกลางทางการเงิน'], ['Net interest income (NII)', 'รายได้ดอกเบี้ยสุทธิ'], ['Leverage', 'การใช้หนี้/เงินคนอื่นเพิ่มขนาดธุรกิจ'], ['Default', 'การผิดนัดชำระหนี้'], ['Liquidity', 'สภาพคล่อง'], ['Risk appetite', 'ระดับความเสี่ยงที่องค์กรยอมรับได้'], ['Time value of money', 'มูลค่าของเงินตามเวลา']],
    observe: ['อ่านข่าวธนาคารไทย 1 ข่าว (เช่น NPL หรือดอกเบี้ยนโยบาย) แล้วระบุว่าเกี่ยวกับความเสี่ยงประเภทใด', 'โรงงานที่ฝึกงานมีความเสี่ยงทางการเงินอะไร เช่น ค่าเงินกับวัตถุดิบนำเข้า หรือลูกค้าจ่ายเงินช้า'],
    apply: 'ธนาคารจำลองรับฝาก 200 ล้าน ดอกเบี้ย 1.5% ปล่อยกู้ 170 ล้าน ดอกเบี้ย 5% หา NII แล้วบอกความเสี่ยง 3 อย่างที่อาจทำให้กำไรนี้หายไป',
    practice: 'สรุปบทนี้ลง Notion เป็นตาราง "ประเภทความเสี่ยง | ความหมาย | ตัวอย่างในธนาคาร | ตัวอย่างในโรงงาน" อย่างน้อย 5 แถว (ปุ่ม "คัดลอกสรุปสำหรับ Notion" ในหน้า Financial Risk ช่วยเริ่มได้)',
    sim: ['สัมภาษณ์งาน Junior Risk Analyst: "ทำไมคนเรียน IE ถึงอยากทำงาน Risk และทักษะ IE อะไรใช้ได้" ตอบใน 90 วินาที โดยใช้เฉพาะประสบการณ์จริงของคุณ', 'หัวหน้าทีม Risk ถามว่า "ทำไมธนาคารที่มีกำไรก็อาจล้มได้ถ้าผู้ฝากแห่ถอนเงิน" อธิบายความต่างระหว่างกำไรกับสภาพคล่อง'],
    q: [
      { t: 'mcq', lv: 1, q: 'ตัวกลางทางการเงิน (Financial intermediary) ทำหน้าที่อะไร', o: ['พิมพ์ธนบัตร', 'รับเงินจากผู้ออมแล้วส่งต่อให้ผู้ต้องการเงินทุน', 'กำหนดอัตราภาษี', 'ตรวจสอบบัญชีบริษัท'], a: 1, why: 'ธนาคาร ประกัน กองทุน รวบรวมเงินออมและจัดสรรไปยังผู้ต้องการเงินทุน' },
      { t: 'mcq', lv: 1, q: 'ลูกหนี้ไม่ชำระหนี้ตามสัญญา เป็นความเสี่ยงประเภทใด', o: ['Market risk', 'Credit risk', 'Liquidity risk', 'Operational risk'], a: 1, why: 'Credit risk คือความเสี่ยงที่คู่สัญญาหรือลูกหนี้ไม่ชำระตามสัญญา' },
      { t: 'mcq', lv: 2, q: 'เงินฝากของลูกค้าอยู่ในงบของธนาคารเป็นอะไร', o: ['สินทรัพย์', 'หนี้สิน', 'รายได้', 'ส่วนของผู้ถือหุ้น'], a: 1, why: 'ธนาคารมีภาระต้องคืนเงินฝากให้ลูกค้า จึงเป็นหนี้สิน ส่วนเงินกู้ที่ปล่อยออกไปเป็นสินทรัพย์' },
      { t: 'mcq', lv: 2, q: 'ระบบคอมพิวเตอร์ของธนาคารล่ม 6 ชั่วโมง ลูกค้าโอนเงินไม่ได้ เป็นความเสี่ยงประเภทใด', o: ['Credit risk', 'Market risk', 'Operational risk', 'Systemic risk'], a: 2, why: 'ความเสียหายจากระบบ กระบวนการ คน หรือเหตุภายนอก คือ Operational risk' },
      { t: 'mcq', lv: 2, q: 'ผู้ฝากแห่ถอนเงินพร้อมกันจนธนาคารมีเงินสดไม่พอจ่าย เป็นความเสี่ยงประเภทใด', o: ['Liquidity risk', 'Credit risk', 'Model risk', 'Strategic risk'], a: 0, why: 'ไม่มีเงินสดพอจ่ายภาระเมื่อถึงกำหนด คือ Funding liquidity risk แม้ธนาคารยังมีกำไรก็ตาม' },
      { t: 'mcq', lv: 3, q: 'ธนาคารมีดอกเบี้ยรับ 8 ล้านบาท ดอกเบี้ยจ่าย 3 ล้านบาท NII เท่าไร', o: ['11 ล้าน', '5 ล้าน', '2.67 ล้าน', '3 ล้าน'], a: 1, why: 'NII = 8 − 3 = 5 ล้านบาท' },
      { t: 'mcq', lv: 3, q: 'ฝากเงิน 10,000 บาท ดอกเบี้ยทบต้น 5% ต่อปี 2 ปี ได้เงินรวมเท่าไร', o: ['11,000', '11,025', '10,500', '11,500'], a: 1, why: 'FV = 10,000 × 1.05² = 10,000 × 1.1025 = 11,025 บาท' },
      { t: 'mcq', lv: 2, q: 'เป้าหมายของ Financial Risk Management คือข้อใด', o: ['ทำให้ความเสี่ยงเป็นศูนย์', 'ให้ความเสี่ยงอยู่ในระดับที่องค์กรยอมรับได้ (Risk appetite) และคุ้มกับผลตอบแทน', 'หลีกเลี่ยงการปล่อยกู้ทั้งหมด', 'เพิ่มกำไรให้สูงสุดโดยไม่สนใจความเสี่ยง'], a: 1, why: 'ธนาคารต้องรับความเสี่ยงเพื่อหากำไร จึงบริหารให้อยู่ใน Appetite ไม่ใช่กำจัดทั้งหมด' },
      { t: 'mcq', lv: 2, q: 'ข้อใดอธิบายงานของ Financial Risk Analyst ได้ใกล้ที่สุด', o: ['เลือกหุ้นที่จะได้กำไรสูงสุด', 'วัด ติดตาม และรายงานความเสี่ยงเทียบกับ Limit ให้ผู้บริหารตัดสินใจ', 'ขายผลิตภัณฑ์ธนาคาร', 'ทำบัญชีเงินเดือน'], a: 1, why: 'Risk analyst เน้นวัดและติดตามความเสี่ยง ส่วน Investment analyst เน้นหาโอกาสผลตอบแทน' },
      { t: 'short', lv: 4, q: 'ยกตัวอย่างทักษะ IE 2 อย่างที่นำไปใช้ในงาน Financial Risk ได้ และบอกว่าใช้ทำอะไร', model: 'เช่น Regression/สถิติ ใช้สร้างแบบจำลอง PD และวิเคราะห์ VaR, Simulation ใช้ทำ Monte Carlo, Process mapping และ Root cause analysis ใช้หาจุดเสี่ยงใน Operational risk, SPC ใช้เฝ้าระวัง KRI, KPI dashboard ใช้ทำ Risk dashboard',
        keys: [['สถิติ / Regression → PD / VaR', 'สถิติ', 'regression', 'pd', 'var'], ['Simulation / Monte Carlo', 'simulation', 'จำลอง', 'monte'], ['Process / RCA / SPC / Dashboard', 'process', 'กระบวนการ', 'root', 'spc', 'dashboard', 'kpi', 'kri']] }
    ] });

  L({ id: 'frm-w02', title: 'สัปดาห์ 2 · Accounting Fundamentals',
    guide: 'ถ้าบริษัทกู้ธนาคาร 1 ล้านบาทมาซื้อเครื่องจักร บริษัท "รวยขึ้น" หรือไม่?',
    points: [
      'Accounting บันทึก จัดหมวด และรายงานรายการทางการเงิน เพื่อให้ผู้บริหาร ผู้ให้กู้ และผู้ลงทุนตัดสินใจ งานวิเคราะห์สินเชื่อเริ่มจากการอ่านงบการเงินที่มาจากบัญชี',
      'สมการบัญชี: Assets = Liabilities + Equity ทุกรายการที่บันทึกต้องทำให้สมการยังเท่ากัน',
      '5 หมวดหลัก: Assets (ทรัพยากรที่ควบคุมและให้ประโยชน์ในอนาคต), Liabilities (ภาระที่ต้องจ่าย), Equity (ส่วนของเจ้าของ), Revenue (รายได้), Expenses (ค่าใช้จ่าย) · Profit = Revenue − Expenses และสะสมเข้า Equity เป็นกำไรสะสม',
      'Double-entry: ทุกรายการบันทึก 2 ด้าน ยอด Debit = Credit เสมอ · Debit เพิ่ม Assets และ Expenses · Credit เพิ่ม Liabilities, Equity และ Revenue',
      'Accrual basis: รับรู้รายได้เมื่อส่งมอบสินค้าหรือบริการ และรับรู้ค่าใช้จ่ายเมื่อเกิด ไม่ใช่เมื่อเงินเข้าออก (Cash basis) จึงทำให้บริษัทมีกำไรแต่เงินสดหมดได้',
      'Chart of accounts คือรายการบัญชีพร้อมรหัส · วงจรบัญชี: บันทึกสมุดรายวัน → ผ่านบัญชีแยกประเภท → งบทดลอง → รายการปรับปรุง → ปิดบัญชี → งบการเงิน'
    ],
    formula: 'Assets = Liabilities + Equity\nProfit = Revenue − Expenses\nEquity ปลายงวด = Equity ต้นงวด + กำไรสุทธิ − เงินปันผล + เงินเพิ่มทุน',
    example: 'บริษัทจำลอง (บาท)\n1) เจ้าของลงทุน 500,000 → Dr เงินสด 500,000 / Cr ทุน 500,000\n2) กู้ธนาคาร 1,000,000 ซื้อเครื่องจักร → Dr เครื่องจักร / Cr เงินกู้ 1,000,000 (ไม่ได้รวยขึ้น: สินทรัพย์และหนี้สินเพิ่มเท่ากัน)\n3) ขายเชื่อ 300,000 → Dr ลูกหนี้ / Cr รายได้ 300,000 · จ่ายต้นทุนสินค้าเป็นเงินสด 180,000 → Dr ต้นทุนขาย / Cr เงินสด 180,000\nสรุป: Assets 1,620,000 (เงินสด 320,000 + เครื่องจักร 1,000,000 + ลูกหนี้ 300,000) = Liabilities 1,000,000 + Equity 620,000 (ทุน 500,000 + กำไร 120,000)',
    en: [['Accounting equation', 'สมการบัญชี'], ['Debit / Credit', 'เดบิต / เครดิต'], ['Accrual basis', 'เกณฑ์คงค้าง'], ['Accounts receivable', 'ลูกหนี้การค้า'], ['Accounts payable', 'เจ้าหนี้การค้า'], ['Retained earnings', 'กำไรสะสม'], ['Journal entry', 'รายการบันทึกบัญชี']],
    observe: ['ใบสั่งซื้อหรือใบแจ้งหนี้ในโรงงานที่ฝึกงาน จะกลายเป็นรายการบัญชีอะไร (ลูกหนี้ เจ้าหนี้ สินค้าคงเหลือ)'],
    apply: 'บันทึก Debit / Credit ของ (ก) ซื้อวัตถุดิบเงินเชื่อ 50,000 บาท และ (ข) จ่ายค่าไฟเป็นเงินสด 8,000 บาท พร้อมบอกผลต่อสมการบัญชี',
    practice: 'ใน Excel ทำตาราง T-account ของรายการจำลอง 5 รายการ ตรวจว่า Total Debit = Total Credit และ Assets = Liabilities + Equity',
    sim: ['เจ้าหน้าที่สินเชื่อถามว่า "บริษัทนี้มีกำไรทุกปี ทำไมยังต้องขอกู้เงินทุนหมุนเวียนบ่อย" อธิบายด้วย Accrual กับ Cash', 'สัมภาษณ์งาน: "Debit กับ Credit คืออะไร อธิบายให้คนที่ไม่ใช่นักบัญชีเข้าใจ"'],
    q: [
      { t: 'mcq', lv: 1, q: 'สมการบัญชีที่ถูกต้องคือข้อใด', o: ['Assets = Revenue − Expenses', 'Assets = Liabilities + Equity', 'Equity = Assets + Liabilities', 'Liabilities = Assets + Equity'], a: 1, why: 'สินทรัพย์ทั้งหมดมาจากเงินของเจ้าหนี้ (หนี้สิน) และของเจ้าของ (ส่วนของผู้ถือหุ้น)' },
      { t: 'mcq', lv: 2, q: 'กู้เงินมาซื้อเครื่องจักร มีผลต่องบอย่างไร', o: ['สินทรัพย์เพิ่ม หนี้สินเพิ่ม เท่ากัน', 'สินทรัพย์เพิ่ม ส่วนของเจ้าของเพิ่ม', 'กำไรเพิ่ม', 'ไม่มีผล'], a: 0, why: 'ได้เครื่องจักร (สินทรัพย์) และมีภาระเงินกู้ (หนี้สิน) เพิ่มเท่ากัน ส่วนของเจ้าของไม่เปลี่ยน' },
      { t: 'mcq', lv: 2, q: 'การบันทึกด้านใดทำให้บัญชีรายได้ (Revenue) เพิ่ม', o: ['Debit', 'Credit', 'ทั้งสองด้าน', 'ไม่บันทึก'], a: 1, why: 'Revenue, Liabilities และ Equity เพิ่มด้วย Credit ส่วน Assets และ Expenses เพิ่มด้วย Debit' },
      { t: 'mcq', lv: 2, q: 'ส่งสินค้าในเดือนมีนาคม ลูกค้าจ่ายเงินเดือนพฤษภาคม ตาม Accrual basis รับรู้รายได้เมื่อใด', o: ['มีนาคม', 'พฤษภาคม', 'สิ้นปี', 'เมื่อลูกค้าสั่งซื้อ'], a: 0, why: 'รับรู้รายได้เมื่อส่งมอบสินค้า แล้วบันทึกเป็นลูกหนี้จนกว่าจะได้รับเงิน' },
      { t: 'mcq', lv: 3, q: 'บริษัทมีสินทรัพย์ 800 ล้าน หนี้สิน 500 ล้าน ส่วนของผู้ถือหุ้นเท่าไร', o: ['1,300 ล้าน', '300 ล้าน', '1.6 ล้าน', '500 ล้าน'], a: 1, why: 'Equity = Assets − Liabilities = 800 − 500 = 300 ล้าน' },
      { t: 'short', lv: 4, q: 'บันทึก Debit / Credit: ซื้อวัตถุดิบเงินเชื่อ 50,000 และจ่ายค่าไฟเงินสด 8,000 พร้อมผลต่อสมการบัญชี', model: '(ก) Dr สินค้าคงเหลือ/วัตถุดิบ 50,000 / Cr เจ้าหนี้การค้า 50,000 → สินทรัพย์ +50,000 หนี้สิน +50,000 (ข) Dr ค่าไฟ (ค่าใช้จ่าย) 8,000 / Cr เงินสด 8,000 → สินทรัพย์ −8,000 ส่วนของเจ้าของ (กำไร) −8,000',
        keys: [['วัตถุดิบ / เจ้าหนี้', 'เจ้าหนี้', 'payable', 'วัตถุดิบ', 'สินค้าคงเหลือ', 'inventory'], ['ค่าไฟ / เงินสด', 'ค่าไฟ', 'ค่าใช้จ่าย', 'expense', 'เงินสด', 'cash'], ['ผลต่อสมการ', 'สินทรัพย์', 'หนี้สิน', 'ส่วนของ', 'equity', 'กำไร']] }
    ] });

  L({ id: 'frm-w03', title: 'สัปดาห์ 3 · Financial Statements: 3 งบและความเชื่อมโยง',
    guide: 'บริษัทมีกำไรสุทธิ 10 ล้าน แต่เงินสดจากการดำเนินงานติดลบ ผู้ให้กู้ควรกังวลไหม?',
    points: [
      'Balance sheet (งบแสดงฐานะการเงิน) คือภาพ ณ วันหนึ่ง: สินทรัพย์หมุนเวียน / ไม่หมุนเวียน, หนี้สินหมุนเวียน / ไม่หมุนเวียน (แบ่งที่ 12 เดือน) และส่วนของผู้ถือหุ้น',
      'Income statement (งบกำไรขาดทุน) คือผลงานตลอดช่วงเวลา: Revenue → Gross profit → Operating profit (EBIT) → Net income · EBITDA = EBIT + ค่าเสื่อมราคาและค่าตัดจำหน่าย ใช้ประมาณความสามารถสร้างเงินสดของธุรกิจหลัก',
      'Cash flow statement แบ่ง 3 กิจกรรม: Operating (CFO), Investing (CFI เช่น ซื้อเครื่องจักร), Financing (CFF เช่น กู้ ชำระหนี้ จ่ายปันผล) ผลรวมคือเงินสดที่เปลี่ยนไป',
      'Statement of changes in equity แสดงการเปลี่ยนแปลงของทุน กำไรสะสม และปันผล',
      'ความเชื่อมโยง: Net income ไปเพิ่มกำไรสะสมใน Balance sheet และเป็นจุดเริ่มของ CFO (วิธีทางอ้อม) ที่ปรับด้วยค่าเสื่อม และการเปลี่ยนแปลงของลูกหนี้ สต็อก เจ้าหนี้ · เงินสดปลายงวดในงบกระแสเงินสด = เงินสดใน Balance sheet',
      'Free cash flow ≈ CFO − Capex คือเงินสดที่เหลือไว้ชำระหนี้หรือจ่ายปันผล · สัญญาณเตือนสำหรับ Credit analyst: กำไรโตแต่ CFO ติดลบต่อเนื่อง หรือลูกหนี้และสต็อกโตเร็วกว่ายอดขาย',
      'ตรวจความสอดคล้องเสมอ: Assets = Liabilities + Equity และเงินสดในงบต้องตรงกัน ถ้าไม่ตรงแปลว่าข้อมูลหรือการคำนวณผิด'
    ],
    formula: 'Gross profit = Revenue − COGS\nEBIT = Gross profit − Operating expenses\nEBITDA = EBIT + Depreciation & Amortization\nNet income = (EBIT − Interest) × (1 − Tax rate)\nCFO (ทางอ้อม) ≈ Net income + Depreciation − ΔReceivables − ΔInventory + ΔPayables\nFCF = CFO − Capex',
    example: 'บริษัทจำลอง (ล้านบาท): Revenue 100, COGS 70, OPEX 15 (รวมค่าเสื่อม 5), ดอกเบี้ย 3, ภาษี 20%\nGross profit 30 → EBIT 15 → EBITDA 20 → กำไรก่อนภาษี 12 → Net income 9.6\nลูกหนี้เพิ่ม 12, สต็อกเพิ่ม 6, เจ้าหนี้เพิ่ม 2\nCFO = 9.6 + 5 − 12 − 6 + 2 = −1.4 ล้าน → มีกำไรแต่เงินสดจากการดำเนินงานติดลบ เพราะเงินไปจมในลูกหนี้และสต็อก',
    en: [['Balance sheet', 'งบแสดงฐานะการเงิน'], ['Income statement', 'งบกำไรขาดทุน'], ['Cash flow from operations (CFO)', 'กระแสเงินสดจากการดำเนินงาน'], ['EBITDA', 'กำไรก่อนดอกเบี้ย ภาษี ค่าเสื่อมราคาและค่าตัดจำหน่าย'], ['Free cash flow', 'กระแสเงินสดอิสระ'], ['Capital expenditure (Capex)', 'รายจ่ายลงทุน'], ['Working capital', 'เงินทุนหมุนเวียน']],
    observe: ['สต็อกวัตถุดิบและ WIP ในโรงงานคือเงินสดที่จมอยู่ เชื่อมกับเรื่อง Inventory และ Lead time ที่เรียนใน IE อย่างไร'],
    apply: 'จากตัวอย่าง ถ้าบริษัทเก็บหนี้ได้เร็วขึ้นจนลูกหนี้เพิ่มเพียง 2 ล้าน (ค่าอื่นเท่าเดิม) CFO จะเป็นเท่าไร',
    practice: 'เลือกบริษัทจดทะเบียนไทย 1 แห่ง ดาวน์โหลดงบการเงินหรือแบบ 56-1 One Report จดตัวเลขหลักของ 3 งบ 2 ปีลง Excel แล้วตรวจ Assets = Liabilities + Equity (ระบุแหล่งข้อมูลทุกครั้ง)',
    sim: ['คุณเป็น Credit analyst ลูกค้าขอวงเงินเพิ่มเพราะ "กำไรโต 30%" แต่ CFO ติดลบ 2 ปีติด เตรียมคำถาม 3 ข้อที่จะถามลูกค้า', 'สัมภาษณ์งาน: "งบการเงิน 3 งบเชื่อมกันอย่างไร"'],
    q: [
      { t: 'mcq', lv: 1, q: 'งบใดแสดงฐานะ ณ วันใดวันหนึ่ง', o: ['Income statement', 'Balance sheet', 'Cash flow statement', 'ทุกงบ'], a: 1, why: 'Balance sheet เป็นภาพ ณ วันสิ้นงวด ส่วนงบกำไรขาดทุนและกระแสเงินสดครอบคลุมทั้งช่วงเวลา' },
      { t: 'mcq', lv: 3, q: 'EBIT 20 ล้าน ค่าเสื่อมราคา 8 ล้าน EBITDA เท่าไร', o: ['12 ล้าน', '28 ล้าน', '20 ล้าน', '160 ล้าน'], a: 1, why: 'EBITDA = EBIT + Depreciation & Amortization = 20 + 8 = 28 ล้าน' },
      { t: 'mcq', lv: 2, q: 'การซื้อเครื่องจักรเป็นเงินสดอยู่ในกิจกรรมใดของงบกระแสเงินสด', o: ['Operating', 'Investing', 'Financing', 'ไม่แสดง'], a: 1, why: 'การซื้อขายสินทรัพย์ระยะยาวเป็นกิจกรรมลงทุน (Capex)' },
      { t: 'mcq', lv: 2, q: 'กำไรสุทธิที่ไม่ได้จ่ายเป็นปันผลไปอยู่ที่ใดใน Balance sheet', o: ['เงินสดเท่านั้น', 'กำไรสะสมในส่วนของผู้ถือหุ้น', 'หนี้สินหมุนเวียน', 'สินค้าคงเหลือ'], a: 1, why: 'กำไรสุทธิเพิ่มกำไรสะสม (Retained earnings) ซึ่งอยู่ในส่วนของผู้ถือหุ้น' },
      { t: 'mcq', lv: 3, q: 'CFO 50 ล้าน Capex 30 ล้าน Free cash flow เท่าไร', o: ['80 ล้าน', '20 ล้าน', '1.67 ล้าน', '−20 ล้าน'], a: 1, why: 'FCF = CFO − Capex = 50 − 30 = 20 ล้าน' },
      { t: 'short', lv: 4, q: 'ทำไมบริษัทมีกำไรแต่เงินสดจากการดำเนินงานติดลบได้ และผู้ให้กู้ควรตรวจอะไรต่อ', model: 'เพราะกำไรรับรู้ตาม Accrual แต่เงินสดอาจยังไม่เข้า เช่น ลูกหนี้และสต็อกเพิ่มมาก เงินจึงจมอยู่ใน Working capital ผู้ให้กู้ควรดูอายุลูกหนี้ (DSO) จำนวนวันสต็อก แนวโน้ม CFO หลายปี และความสามารถชำระหนี้จากเงินสด',
        keys: [['Accrual / เงินยังไม่เข้า', 'accrual', 'คงค้าง', 'ยังไม่', 'เงินสด'], ['ลูกหนี้ / สต็อก / Working capital', 'ลูกหนี้', 'สต็อก', 'สินค้าคงเหลือ', 'working'], ['ตรวจต่อ', 'dso', 'แนวโน้ม', 'หลายปี', 'ชำระหนี้', 'ตรวจ']] }
    ] });

  L({ id: 'frm-w04', title: 'สัปดาห์ 4 · Financial Ratio Analysis',
    guide: 'ถ้าคุณเป็นธนาคาร จะดูตัวเลขอะไร 5 ตัวแรกก่อนให้บริษัทกู้?',
    points: [
      'Liquidity: Current ratio = สินทรัพย์หมุนเวียน ÷ หนี้สินหมุนเวียน, Quick ratio = (สินทรัพย์หมุนเวียน − สต็อก) ÷ หนี้สินหมุนเวียน, Cash ratio = เงินสด ÷ หนี้สินหมุนเวียน วัดความสามารถจ่ายหนี้ระยะสั้น',
      'Profitability: Gross / Operating / Net profit margin, ROA = Net income ÷ Total assets, ROE = Net income ÷ Equity',
      'Leverage: Debt ratio = หนี้สินรวม ÷ สินทรัพย์รวม, Debt-to-Equity = หนี้ ÷ ส่วนของผู้ถือหุ้น (ต้องระบุว่าใช้หนี้ที่มีดอกเบี้ยหรือหนี้สินรวม), Interest coverage = EBIT ÷ ดอกเบี้ยจ่าย',
      'Efficiency: Asset turnover = Revenue ÷ Total assets, Inventory turnover = COGS ÷ Inventory (วันสต็อก = 365 ÷ turnover), Receivable turnover = Revenue ÷ ลูกหนี้ (DSO = 365 ÷ turnover)',
      'DuPont: ROE = Net margin × Asset turnover × Equity multiplier (Assets ÷ Equity) แสดงว่า ROE สูงอาจมาจากการใช้หนี้มาก ไม่ใช่จากธุรกิจดีอย่างเดียว',
      'วิธีวิเคราะห์: Horizontal (เทียบปีต่อปี), Vertical หรือ Common-size (คิดเป็น % ของยอดขายหรือสินทรัพย์รวม) และเทียบกับบริษัทในอุตสาหกรรมเดียวกัน',
      'ข้อจำกัด: เป็นตัวเลขย้อนหลัง, นโยบายบัญชีต่างกัน, ผลของฤดูกาล, ค่าปกติแต่ละอุตสาหกรรมต่างกันมาก ต้องเขียนนิยามสูตรที่ใช้ทุกครั้ง'
    ],
    formula: 'Current = CA ÷ CL · Quick = (CA − Inventory) ÷ CL\nDebt ratio = Total liabilities ÷ Total assets · D/E = Debt ÷ Equity\nInterest coverage = EBIT ÷ Interest expense\nROA = NI ÷ Assets · ROE = NI ÷ Equity\nROE = (NI ÷ Revenue) × (Revenue ÷ Assets) × (Assets ÷ Equity)\nDSO = 365 ÷ (Revenue ÷ AR) · วันสต็อก = 365 ÷ (COGS ÷ Inventory)',
    example: 'บริษัทจำลอง (ล้านบาท): สินทรัพย์หมุนเวียน 60 (สต็อก 25, เงินสด 10), หนี้สินหมุนเวียน 40, สินทรัพย์รวม 150, หนี้สินรวม 90, ส่วนของผู้ถือหุ้น 60, Revenue 200, COGS 150, EBIT 18, ดอกเบี้ย 6, Net income 9\nCurrent 1.5 · Quick (60 − 25) ÷ 40 = 0.875 · Debt ratio 60% · หนี้สินรวม/ทุน 1.5 · Interest coverage 3.0 เท่า\nNet margin 4.5% · Asset turnover 1.33 · ROA 6% · ROE 15% (= 4.5% × 1.333 × 2.5)\nInventory turnover = 150 ÷ 25 = 6 → สต็อกประมาณ 61 วัน',
    en: [['Current ratio', 'อัตราส่วนสภาพคล่อง'], ['Quick ratio', 'อัตราส่วนสภาพคล่องหมุนเร็ว'], ['Interest coverage ratio', 'อัตราส่วนความสามารถชำระดอกเบี้ย'], ['Return on equity (ROE)', 'อัตราผลตอบแทนต่อส่วนของผู้ถือหุ้น'], ['Days sales outstanding (DSO)', 'ระยะเวลาเก็บหนี้เฉลี่ย'], ['Common-size statement', 'งบการเงินแบบร้อยละ'], ['Covenant', 'เงื่อนไขในสัญญาเงินกู้']],
    observe: ['Inventory turnover คือภาษาการเงินของเรื่องสต็อกและ Lead time ใน IE ลองหาว่าโรงงานที่ฝึกงานเก็บวัตถุดิบไว้ประมาณกี่วัน (ถ้าเปิดเผยได้)'],
    apply: 'บริษัท A: ROE 20% แต่ D/E 4 เท่า · บริษัท B: ROE 12% D/E 0.8 เท่า ในมุมผู้ให้กู้ บริษัทใดน่ากังวลกว่า เพราะอะไร',
    practice: 'ใช้งบจากสัปดาห์ 3 คำนวณ Ratio อย่างน้อย 10 ตัว 2 ปีใน Excel ทำ Common-size และเขียนสรุปฐานะการเงิน 5 บรรทัด (ผลงานประจำ Part 1)',
    sim: ['ประชุมคณะกรรมการสินเชื่อ: นำเสนอใน 2 นาทีว่าบริษัทจำลองข้างบนควรได้วงเงินเพิ่มหรือไม่ พร้อมเสนอ Covenant 1 ข้อ เช่น Interest coverage ไม่ต่ำกว่า 2.5 เท่า', 'สัมภาษณ์งาน: "ROE สูงเป็นสัญญาณดีเสมอไหม"'],
    q: [
      { t: 'mcq', lv: 3, q: 'สินทรัพย์หมุนเวียน 80 สต็อก 30 หนี้สินหมุนเวียน 40 Quick ratio เท่าไร', o: ['2.0', '1.25', '0.75', '2.75'], a: 1, why: '(80 − 30) ÷ 40 = 1.25' },
      { t: 'mcq', lv: 2, q: 'Interest coverage 1.2 เท่า หมายความว่าอย่างไร', o: ['กำไรจากการดำเนินงานจ่ายดอกเบี้ยได้อย่างสบาย', 'EBIT มากกว่าดอกเบี้ยเพียงเล็กน้อย ถ้ากำไรลดลงอาจจ่ายดอกเบี้ยไม่ไหว', 'บริษัทไม่มีหนี้', 'บริษัทผิดนัดแล้ว'], a: 1, why: 'EBIT ÷ ดอกเบี้ย = 1.2 มีส่วนเผื่อน้อย ผู้ให้กู้มักต้องการสูงกว่านี้' },
      { t: 'mcq', lv: 3, q: 'ยอดขาย 365 ล้าน ลูกหนี้ 50 ล้าน DSO ประมาณกี่วัน', o: ['7.3 วัน', '50 วัน', '365 วัน', '18 วัน'], a: 1, why: 'Receivable turnover = 365 ÷ 50 = 7.3 → DSO = 365 ÷ 7.3 = 50 วัน' },
      { t: 'mcq', lv: 3, q: 'Net margin 5% Asset turnover 2 Equity multiplier 3 ROE เท่าไร', o: ['10%', '30%', '15%', '60%'], a: 1, why: 'DuPont: 5% × 2 × 3 = 30%' },
      { t: 'mcq', lv: 2, q: 'อัตราส่วนใดวัดการใช้หนี้ (Leverage) โดยตรง', o: ['Gross margin', 'Debt-to-Equity', 'Inventory turnover', 'Current ratio'], a: 1, why: 'D/E เทียบหนี้กับเงินทุนของเจ้าของ บอกระดับการใช้หนี้' },
      { t: 'short', lv: 4, q: 'บริษัท A: ROE 20% D/E 4 · บริษัท B: ROE 12% D/E 0.8 ในมุมผู้ให้กู้ บริษัทใดน่ากังวลกว่า เพราะอะไร', model: 'บริษัท A น่ากังวลกว่า เพราะ ROE สูงส่วนหนึ่งมาจากหนี้มาก (Equity multiplier สูง) ถ้ายอดขายหรือกำไรลดลงเล็กน้อย ภาระดอกเบี้ยจะกดกำไรและความสามารถชำระหนี้ ควรดู Interest coverage และกระแสเงินสดประกอบ',
        keys: [['A น่ากังวล', 'บริษัท a', 'a น่า', 'a เพราะ'], ['หนี้สูง / Leverage', 'หนี้', 'leverage', 'd/e', 'multiplier'], ['ความสามารถชำระ / ดอกเบี้ย', 'ดอกเบี้ย', 'ชำระ', 'coverage', 'เงินสด']] }
    ] });
})(window.IEC);
