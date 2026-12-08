import { PastPaperDoc, GuessPaperDoc, SchoolTask } from '../types';

export const pastPapersData: PastPaperDoc[] = [
  {
    id: 'pp-bio-lhr-2024',
    subjectId: 'biology',
    subjectName: 'Biology',
    board: 'BISE Lahore',
    year: 2024,
    group: 'Group I (Morning)',
    totalMarks: 60,
    timeAllowed: '2:00 Hours',
    objectiveSection: [
      {
        question: 'The study of internal structures of living organisms is called:',
        options: ['Morphology', 'Anatomy', 'Histology', 'Physiology'],
        answerIndex: 1,
      },
      {
        question: 'A group of organisms of the same species located in the same place at the same time is:',
        options: ['Community', 'Population', 'Biosphere', 'Habitat'],
        answerIndex: 1,
      },
      {
        question: 'Who proposed the Five-Kingdom classification system?',
        options: ['Carolus Linnaeus', 'Robert Whittaker', 'Ernst Hackel', 'Margulis'],
        answerIndex: 1,
      },
      {
        question: 'Which organelle is responsible for packaging and modification of proteins?',
        options: ['Ribosome', 'Golgi Apparatus', 'Centriole', 'Vacuole'],
        answerIndex: 1,
      },
      {
        question: 'In which stage of Meiosis I does crossing over occur?',
        options: ['Prophase I', 'Metaphase I', 'Anaphase I', 'Telophase I'],
        answerIndex: 0,
      },
      {
        question: 'Deficiency of Vitamin C causes:',
        options: ['Rickets', 'Scurvy', 'Goiter', 'Night blindness'],
        answerIndex: 1,
      },
    ],
    shortQuestionsSection: [
      {
        partTitle: 'Part I — Q.2 (Attempt any 5 out of 8)',
        attemptInstruction: 'Each question carries 2 marks (Total 10 Marks)',
        questions: [
          {
            q: 'Differentiate between Biotechnology and Parasitology.',
            sol: 'Biotechnology is the practical application of living organisms to make useful substances for mankind. Parasitology is the study of parasites.',
          },
          {
            q: 'What is colonial organization? Give an example.',
            sol: 'Many unicellular organisms live together without division of labour, e.g., Volvox.',
          },
          {
            q: 'Define Hypothesis and Deduction.',
            sol: 'Hypothesis is a tentative explanation of observations. Deduction is the logical consequence drawn from a hypothesis using "if-then" reasoning.',
          },
          {
            q: 'Write scientific names of Onion and House Crow.',
            sol: 'Onion: Allium cepa | House Crow: Corvus splendens.',
          },
          {
            q: 'Why are viruses excluded from the Five-Kingdom system?',
            sol: 'Viruses are acellular particles on the borderline of living and non-living things.',
          },
        ],
      },
      {
        partTitle: 'Part I — Q.3 (Attempt any 5 out of 8)',
        attemptInstruction: 'Each question carries 2 marks (Total 10 Marks)',
        questions: [
          {
            q: 'State two functions of Lysosomes.',
            sol: 'Lysosomes contain strong digestive enzymes that break down food particles and worn-out cellular organelles (autophagy).',
          },
          {
            q: 'Differentiate between Apoptosis and Necrosis.',
            sol: 'Apoptosis is programmed cell death; Necrosis is accidental cell death due to injury or infection.',
          },
          {
            q: 'What is optimum temperature for human enzymes?',
            sol: '37°C is the optimum temperature at which human enzymes work at maximum speed.',
          },
        ],
      },
    ],
    longQuestionsSection: [
      {
        attemptInstruction: 'Attempt any TWO questions (9 Marks each = 18 Marks)',
        questions: [
          {
            qNo: 'Q.5',
            partA: '(a) Explain any four branches of Biology with examples. (4)',
            partB: '(b) Describe the structure and functions of Mitochondria. (5)',
            outline: 'Cover Morphology, Histology, Physiology, Genetics; then double membrane, cristae, matrix, ATP synthesis.',
          },
          {
            qNo: 'Q.6',
            partA: '(a) Explain Lock and Key vs Induced Fit Model of enzyme action. (4)',
            partB: '(b) Compare Aerobic and Anaerobic respiration. (5)',
            outline: 'Emil Fischer (1894) rigid site vs Koshland (1958) flexible site; 36 ATP with O2 vs 2 ATP without O2.',
          },
          {
            qNo: 'Q.7',
            partA: '(a) Describe digestion in the small intestine. (4)',
            partB: '(b) Explain the role of Red Blood Cells, White Blood Cells, and Platelets. (5)',
            outline: 'Duodenum (bile & pancreatic enzymes) + Ileum (villi); Erythrocytes (O2 transport), Leukocytes (immunity), Thrombocytes (clotting).',
          },
        ],
      },
    ],
  },
  {
    id: 'pp-phy-grw-2024',
    subjectId: 'physics',
    subjectName: 'Physics',
    board: 'BISE Gujranwala',
    year: 2024,
    group: 'Group I (Morning)',
    totalMarks: 60,
    timeAllowed: '2:00 Hours',
    objectiveSection: [
      {
        question: 'The least count of a Vernier Callipers is:',
        options: ['0.1 cm', '0.01 cm', '0.001 cm', '1 mm'],
        answerIndex: 1,
      },
      {
        question: 'A body has translatory motion if it moves along a:',
        options: ['Straight line', 'Circle', 'Line without rotation', 'Curved path'],
        answerIndex: 2,
      },
      {
        question: '1 Newton is equal to:',
        options: ['1 kg·m/s', '1 kg·m/s²', '1 kg·m²/s²', '1 g·cm/s²'],
        answerIndex: 1,
      },
      {
        question: 'The value of universal gravitational constant G is:',
        options: ['6.673 × 10⁻¹¹ N·m²/kg²', '9.8 m/s²', '6.0 × 10²⁴ kg', '6.4 × 10⁶ m'],
        answerIndex: 0,
      },
      {
        question: 'SI unit of Power is:',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        answerIndex: 2,
      },
    ],
    shortQuestionsSection: [
      {
        partTitle: 'Part I — Q.2 (Attempt any 5 out of 8)',
        attemptInstruction: '2 Marks each (10 Marks)',
        questions: [
          {
            q: 'Define Base Quantities and write two examples.',
            sol: 'Quantities on the basis of which other quantities are expressed, e.g., Length (m) and Mass (kg).',
          },
          {
            q: 'Differentiate between Speed and Velocity.',
            sol: 'Speed is distance covered per unit time (scalar); Velocity is rate of change of displacement (vector).',
          },
          {
            q: 'Why is rolling friction smaller than sliding friction?',
            sol: 'In rolling motion, contact surfaces do not slide over each other and cold welds are broken gently with minimal interlocking.',
          },
        ],
      },
    ],
    longQuestionsSection: [
      {
        attemptInstruction: 'Attempt any TWO questions (9 Marks each)',
        questions: [
          {
            qNo: 'Q.5',
            partA: '(a) Derive the Second Equation of Motion: S = vit + ½ at² graphically. (4)',
            partB: '(b) A force of 20 N moves a body with acceleration 2 m/s². What is its mass? (5)',
            outline: 'Speed-time graph rectangle + triangle areas; m = F/a = 20/2 = 10 kg.',
          },
          {
            qNo: 'Q.6',
            partA: '(a) Define Kinetic Energy and derive K.E. = ½ mv². (4)',
            partB: '(b) Find torque produced by a force of 50 N acting at moment arm 0.4 m. (5)',
            outline: 'Use W = FS and 2aS = vf² - vi²; τ = F × L = 50 × 0.4 = 20 N·m.',
          },
        ],
      },
    ],
  },
  {
    id: 'pp-math-lhr-2024',
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    board: 'BISE Lahore',
    year: 2024,
    group: 'Group I (Morning)',
    totalMarks: 75,
    timeAllowed: '2:30 Hours',
    objectiveSection: [
      {
        question: 'If A = [[2, 6], [1, x]] is a singular matrix, then x = :',
        options: ['2', '3', '4', '6'],
        answerIndex: 1,
      },
      {
        question: 'Every real number is:',
        options: ['A positive integer', 'A rational number', 'A negative integer', 'A complex number'],
        answerIndex: 3,
      },
      {
        question: 'log(p/q) equals:',
        options: ['log p - log q', 'log p + log q', 'log p × log q', 'log q - log p'],
        answerIndex: 0,
      },
      {
        question: 'In a right-angled triangle, if hypotenuse = 13 and base = 5, perpendicular is:',
        options: ['8', '10', '12', '18'],
        answerIndex: 2,
      },
      {
        question: 'The medians of a triangle are concurrent at the:',
        options: ['Incentre', 'Orthocentre', 'Circumcentre', 'Centroid'],
        answerIndex: 3,
      },
    ],
    shortQuestionsSection: [
      {
        partTitle: 'Q.2 & Q.3 Selected Short Questions',
        attemptInstruction: '2 Marks each',
        questions: [
          {
            q: 'Define Symmetric Matrix with an example.',
            sol: 'A square matrix A is symmetric if Aᵗ = A. Example: [[1, 2], [2, 3]].',
          },
          {
            q: 'Simplify (3 + 2i) - (2 - 5i).',
            sol: '(3 - 2) + (2 + 5)i = 1 + 7i.',
          },
          {
            q: 'Solve |2x - 3| = 5.',
            sol: '2x - 3 = 5 => x = 4; OR 2x - 3 = -5 => x = -1. S.S = {-1, 4}.',
          },
        ],
      },
    ],
    longQuestionsSection: [
      {
        attemptInstruction: 'Attempt any THREE questions including Compulsory Q.9 Theorem',
        questions: [
          {
            qNo: 'Q.5',
            partA: '(a) Solve using Cramer’s Rule: 2x + y = 3, 6x + 5y = 1. (4)',
            partB: '(b) Simplify (243)^(-2/3) (32)^(-1/5) / √(196)^(-1). (4)',
            outline: 'Part (a): |A|=4, x=7/2, y=-4. Part (b): Convert to prime powers 3, 2, 14 and simplify.',
          },
          {
            qNo: 'Q.9 (Compulsory Theorem)',
            partA: 'Prove that any point on the right bisector of a line segment is equidistant from its end points. (8)',
            partB: 'OR Prove that parallelograms on the same base and between same parallels are equal in area. (8)',
            outline: 'Theorem 12.1.1 OR Theorem 16.1.1 — include Given, To Prove, Construction, Figure, Statements & Reasons.',
          },
        ],
      },
    ],
  },
  {
    id: 'pp-chem-rwp-2024',
    subjectId: 'chemistry',
    subjectName: 'Chemistry',
    board: 'BISE Rawalpindi',
    year: 2024,
    group: 'Group II (Evening)',
    totalMarks: 60,
    timeAllowed: '2:00 Hours',
    objectiveSection: [
      {
        question: 'Which one of the following is a heterogeneous mixture?',
        options: ['Milk', 'Ink', 'Milk of magnesia', 'Sugar solution'],
        answerIndex: 2,
      },
      {
        question: 'The p-subshell can accommodate a maximum of:',
        options: ['2 electrons', '6 electrons', '10 electrons', '14 electrons'],
        answerIndex: 1,
      },
      {
        question: 'Along a period from left to right, electronegativity:',
        options: ['Decreases', 'Increases', 'Remains constant', 'Becomes zero'],
        answerIndex: 1,
      },
      {
        question: 'Oxidation number of Mn in KMnO4 is:',
        options: ['+2', '+5', '+6', '+7'],
        answerIndex: 3,
      },
    ],
    shortQuestionsSection: [
      {
        partTitle: 'Q.2 Short Questions',
        attemptInstruction: 'Attempt any 5/8 (10 Marks)',
        questions: [
          {
            q: 'Calculate the number of moles in 36 g of water.',
            sol: 'n = 36 / 18 = 2 moles.',
          },
          {
            q: 'Why does ice float on the surface of water?',
            sol: 'Hydrogen bonding creates open spaces in ice lattice, making ice less dense (0.917 g/cm³) than liquid water (1.0 g/cm³).',
          },
        ],
      },
    ],
    longQuestionsSection: [
      {
        attemptInstruction: 'Attempt any TWO questions (9 Marks each)',
        questions: [
          {
            qNo: 'Q.5',
            partA: '(a) Write four postulates of Bohr’s Atomic Model. (4)',
            partB: '(b) Explain Ionic Bond with the formation of NaCl. (5)',
            outline: 'Quantized orbits + energy radiation condition; Na electron loss & Cl electron gain.',
          },
          {
            qNo: 'Q.6',
            partA: '(a) State Boyle’s Law and verify it experimentally. (5)',
            partB: '(b) Explain Molarity with an example. (4)',
            outline: 'P1V1 = P2V2 at constant T; M = moles of solute / dm³ of solution.',
          },
        ],
      },
    ],
  },
  {
    id: 'pp-comp-mlt-2024',
    subjectId: 'computer',
    subjectName: 'Computer Science',
    board: 'BISE Multan',
    year: 2024,
    group: 'Group I (Morning)',
    totalMarks: 50,
    timeAllowed: '1:45 Hours',
    objectiveSection: [
      {
        question: 'Which symbol is used for Input/Output in a flowchart?',
        options: ['Oval', 'Rectangle', 'Parallelogram', 'Diamond'],
        answerIndex: 2,
      },
      {
        question: 'IPv4 address consists of:',
        options: ['16 bits', '32 bits', '64 bits', '128 bits'],
        answerIndex: 1,
      },
      {
        question: 'A computer virus, Trojan horse, or worm falls under:',
        options: ['Phishing', 'Malware', 'Encryption', 'Protocol'],
        answerIndex: 1,
      },
      {
        question: 'Which HTML tag is used to create a hyperlink?',
        options: ['<link>', '<a>', '<href>', '<p>'],
        answerIndex: 1,
      },
    ],
    shortQuestionsSection: [
      {
        partTitle: 'Q.2 Short Questions',
        attemptInstruction: 'Attempt any 4/6 (8 Marks)',
        questions: [
          {
            q: 'What is meant by Candid Solutions?',
            sol: 'Candid solutions are all the possible unplanned or spontaneous ways discovered to solve a problem before choosing the best one.',
          },
          {
            q: 'Convert (1101)₂ into Decimal.',
            sol: '1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = 13.',
          },
        ],
      },
    ],
    longQuestionsSection: [
      {
        attemptInstruction: 'Attempt any TWO questions (8 Marks each)',
        questions: [
          {
            qNo: 'Q.5',
            partA: 'Define Flowchart and explain any four symbols used in flowcharts.',
            partB: 'Explain Star and Mesh Topologies with advantages.',
            outline: 'Terminal, I/O, Process, Decision; Star hub reliability vs Mesh point-to-point redundancy.',
          },
        ],
      },
    ],
  },
];

export const guessPapersData: GuessPaperDoc[] = [
  {
    id: 'gp-bio-2026',
    subjectId: 'biology',
    subjectName: 'Biology',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Curated from 10-year Punjab BISE frequency & Smart Syllabus focus',
    highYieldChapters: ['Ch 1: Introduction', 'Ch 4: Cells & Tissues', 'Ch 6: Enzymes', 'Ch 7: Bioenergetics', 'Ch 8: Nutrition', 'Ch 9: Transport'],
    topMcqs: [
      'Population vs Community definitions (Ch 1)',
      'Basic unit of classification = Species (Ch 3)',
      'Ribosomes = Protein synthesis; Mitochondria = ATP (Ch 4)',
      'Induced Fit Model by Koshland 1958 (Ch 6)',
      'Universal donor O-negative / Universal recipient AB (Ch 9)',
    ],
    mustDoShortQuestions: [
      'Differentiate between Morphology, Anatomy, and Histology.',
      'Why are viruses considered at the borderline of living and non-living?',
      'Write three postulates of Cell Theory.',
      'What is crossing over? In which phase does it occur?',
      'Differentiate between Lock & Key and Induced Fit models.',
      'Write two roles of HCl in human stomach.',
      'Differentiate between Arteries, Veins, and Capillaries.',
    ],
    expectedLongQuestions: [
      'Relationship of Biology with other sciences (Ch 1) + Structure of Mitochondria / Plastids (Ch 4)',
      'Factors affecting enzyme action (Ch 6) + Mechanism of Photosynthesis / Aerobic vs Anaerobic (Ch 7)',
      'Digestion in Small Intestine (Ch 8) + Human Heart & Double Circulation (Ch 9)',
    ],
  },
  {
    id: 'gp-phy-2026',
    subjectId: 'physics',
    subjectName: 'Physics',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'High-probability derivations & textbook numericals across all Punjab Boards',
    highYieldChapters: ['Ch 2: Kinematics', 'Ch 3: Dynamics', 'Ch 4: Turning Effect', 'Ch 6: Work & Energy', 'Ch 7: Properties of Matter', 'Ch 8: Thermal Properties'],
    topMcqs: [
      'Least count of Screw Gauge = 0.01 mm (Ch 1)',
      'Slope of Speed-Time graph = Acceleration (Ch 2)',
      '1 hp = 746 Watts (Ch 6)',
      'Specific heat of water = 4200 J/kg·K (Ch 8)',
    ],
    mustDoShortQuestions: [
      'Define Least Count and Zero Error of Vernier Callipers.',
      'Differentiate between Scalars and Vectors with examples.',
      'State Newton’s Second Law and derive F = ma.',
      'State the two conditions of equilibrium.',
      'Why does evaporation cause cooling?',
    ],
    expectedLongQuestions: [
      'Derive 2nd and 3rd Equations of Motion graphically (Ch 2) + Pulley Tension/Acceleration (Ch 3)',
      'Resolution of Forces into rectangular components (Ch 4) + K.E. = ½ mv² derivation (Ch 6)',
      'Pascal’s Law & Hydraulic Press (Ch 7) + Linear Thermal Expansion L = L₀(1 + αΔT) (Ch 8)',
    ],
  },
  {
    id: 'gp-chem-2026',
    subjectId: 'chemistry',
    subjectName: 'Chemistry',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Includes repeated definitions, equations, and numerical patterns',
    highYieldChapters: ['Ch 1: Fundamentals', 'Ch 2: Atomic Structure', 'Ch 4: Molecules', 'Ch 5: States of Matter', 'Ch 6: Solutions', 'Ch 7: Electrochemistry'],
    topMcqs: [
      'Avogadro’s number = 6.02 × 10²³ (Ch 1)',
      'Cobalt-60 used for cancer therapy; I-131 for goiter (Ch 2)',
      'Fluorine has maximum electronegativity 4.0 (Ch 3)',
      'Molarity unit is mol/dm³ (Ch 6)',
    ],
    mustDoShortQuestions: [
      'Differentiate between Empirical Formula and Molecular Formula.',
      'Write two defects of Rutherford’s Atomic Model.',
      'Why does atomic radius decrease along a period?',
      'Why does ice float on water?',
      'Differentiate between Electrolytes and Non-electrolytes.',
    ],
    expectedLongQuestions: [
      'Branches of Chemistry (Ch 1) + Postulates of Bohr’s Atomic Model (Ch 2)',
      'Ionic Bond / Covalent Bond / Hydrogen Bonding (Ch 4) + Boyle’s or Charles’s Law verification (Ch 5)',
      'Factors affecting Solubility (Ch 6) + Daniel Cell / Nelson’s Cell / Corrosion Prevention (Ch 7)',
    ],
  },
  {
    id: 'gp-math-2026',
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Covers compulsory Q.9 theorems and high-frequency exercise parts',
    highYieldChapters: ['Ch 1 (Ex 1.6)', 'Ch 2 (Ex 2.4)', 'Ch 3 (Ex 3.4)', 'Ch 4 (Ex 4.2, 4.4)', 'Ch 12 Theorems', 'Ch 16 Theorems'],
    topMcqs: [
      'Singular matrix determinant = 0 (Ch 1)',
      'logₐ a = 1; log 1 = 0 (Ch 3)',
      'Midpoint of (x1,y1) and (x2,y2) (Ch 9)',
      'Angle bisectors of a triangle are concurrent (Ch 12)',
    ],
    mustDoShortQuestions: [
      'Define Symmetric, Skew-Symmetric, and Identity Matrices.',
      'Simplify powers of i (i²⁷, i⁵⁰).',
      'Rationalize 1 / (√5 + √3).',
      'Find distance between two points using Distance Formula.',
      'Define Centroid, Incentre, Circumcentre, and Orthocentre.',
    ],
    expectedLongQuestions: [
      'Q.5: Ex 1.6 (Cramer’s Rule / Matrix Inversion) + Ex 2.4 Q.1 or Q.3',
      'Q.6: Ex 3.4 Log Table Numerical + Ex 4.2 / Ex 4.4 Algebraic Manipulation',
      'Q.9 Compulsory: Theorem 12.1.1, 12.1.3, 12.1.4 (Ch 12) OR Theorem 16.1.1, 16.1.3 (Ch 16)',
    ],
  },
  {
    id: 'gp-comp-2026',
    subjectId: 'computer',
    subjectName: 'Computer Science',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Punjab Board New Computer Science Pattern',
    highYieldChapters: ['Ch 1: Problem Solving', 'Ch 2: Binary System', 'Ch 3: Networks', 'Ch 4: Data & Privacy', 'Ch 5: HTML'],
    topMcqs: [
      'Diamond = Decision symbol in Flowchart (Ch 1)',
      '1 Byte = 8 bits; Hex C = 12 (Ch 2)',
      'IPv4 = 32 bits; IPv6 = 128 bits (Ch 3)',
      '<a> tag creates hyperlink in HTML (Ch 5)',
    ],
    mustDoShortQuestions: [
      'Differentiate between Verification and Validation.',
      'Convert Decimal to Binary and Hexadecimal to Binary.',
      'Define Static IP vs Dynamic IP.',
      'What is Phishing and CAPTCHA?',
      'Differentiate between Paired and Singular HTML tags.',
    ],
    expectedLongQuestions: [
      'Flowchart symbols + Algorithm design (Ch 1)',
      'Network Topologies (Star, Ring, Bus, Mesh) & TCP/IP Layers (Ch 3)',
      'Software Piracy Types / Encryption Ciphers (Ch 4) OR HTML Table & List Code (Ch 5)',
    ],
  },
  {
    id: 'gp-eng-2026',
    subjectId: 'english',
    subjectName: 'English',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'High-yield summaries, letters, stories, and translation paragraphs',
    highYieldChapters: ['Unit 1: Saviour of Mankind', 'Unit 4: Hazrat Asma (R.A.)', 'Unit 5: Daffodils', 'Unit 8: Stopping by Woods', 'Grammar & Letters'],
    topMcqs: [
      'Verb Tense Rules (since/for -> Present/Past Perfect Continuous)',
      'Correct Spellings from Units 1–12 Glossary',
      'Synonyms from Exercise MCQs',
    ],
    mustDoShortQuestions: [
      'Why was the Holy Quran sent in Arabic?',
      'What are the qualities of a patriot?',
      'Why was Hazrat Asma (R.A.) called Zat-un-Nitaqain?',
      'Why is Sultan Ahmad Masjid known as the Blue Mosque?',
    ],
    expectedLongQuestions: [
      'Summary: "Daffodils" by William Wordsworth OR "Stopping by Woods on a Snowy Evening"',
      'Letters: To father for extra funds / To mother about health / To friend congratulating on success',
      'Stories: Union is Strength / Honesty is the Best Policy / Greed is a Curse',
    ],
  },
  {
    id: 'gp-urd-2026',
    subjectId: 'urdu',
    subjectName: 'Urdu',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Important Khulasa, Ashaar Tashreeh, Applications & Letters',
    highYieldChapters: ['ہجرتِ نبوی ﷺ', 'مرزا غالب کے عادات و خصائل', 'آرام و سکون', 'امتحان', 'نظم: پیوستہ رہ شجر سے'],
    topMcqs: [
      'تمام اسباق کے مصنفین کے نام',
      'مطلع، مقطع، ردیف اور قافیہ کی تعریف',
      'واحد جمع، مذکر مونث اور متضاد الفاظ',
    ],
    mustDoShortQuestions: [
      'ہجرتِ نبوی ﷺ سے کیا مراد ہے؟',
      'سر سید احمد خان کے نزدیک دلی کاہلی کیا ہے؟',
      'علامہ اقبال نے شجر اور ڈالی سے کیا مراد لی ہے؟',
    ],
    expectedLongQuestions: [
      'خلاصہ: ہجرتِ نبوی ﷺ / آرام و سکون / امتحان',
      'درخواست: فیس معافی / بیماری کی چھٹی یا خط: والد کے نام رقم منگوانے کے لیے',
      'مرکزی خیال: نظم "برسات کی بہاریں" یا "پیوستہ رہ شجر سے امیدِ بہار رکھ"',
    ],
  },
  {
    id: 'gp-isl-2026',
    subjectId: 'islamiat',
    subjectName: 'Islamiat (Compulsory)',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Quranic translation, Ahadith 1–10, and Seerat topics',
    highYieldChapters: ['حفاظتِ قرآن', 'منتخب احادیث', 'ختمِ نبوت', 'فتحِ مکہ', 'امانت و دیانت'],
    topMcqs: [
      'تدوینِ قرآن حضرت ابوبکر صدیقؓ کے دور میں ہوئی',
      'فتحِ مکہ 8 ہجری میں پیش آیا',
    ],
    mustDoShortQuestions: [
      'حفاظتِ قرآن کے بارے میں قرآنی آیت کا ترجمہ لکھیں۔',
      'طلبِ علم سے متعلق حدیثِ نبوی ﷺ لکھیں۔',
      'زکوٰۃ کے دو معاشرتی فوائد بیان کریں۔',
    ],
    expectedLongQuestions: [
      'تدوین و حفاظتِ قرآنِ مجید پر مفصل نوٹ لکھیں۔',
      'عقیدۂ توحید یا ختمِ نبوت کے انسانی زندگی پر اثرات بیان کریں۔',
    ],
  },
  {
    id: 'gp-pst-2026',
    subjectId: 'pakstudies',
    subjectName: 'Pakistan Studies',
    session: 'Annual Exam Guess Paper 2026',
    accuracyNote: 'Covers all 4 Chapters with dates and constitutional questions',
    highYieldChapters: ['Ch 1: Ideology', 'Ch 2: Making of Pakistan', 'Ch 3: Land & Environment', 'Ch 4: History 1947–1971'],
    topMcqs: [
      'Lahore Resolution: 23 March 1940',
      'Objectives Resolution: 12 March 1949',
      'Height of K2: 8,611 metres',
    ],
    mustDoShortQuestions: [
      'Write Allama Iqbal’s Allahabad Address 1930 proposal.',
      'State four initial problems faced by Pakistan in 1947.',
      'Define Doab and name two doabs of Punjab.',
      'Write three points of Objectives Resolution 1949.',
    ],
    expectedLongQuestions: [
      'Ideology of Pakistan in the light of Quaid-e-Azam’s statements (Ch 1)',
      '3rd June Plan 1947 & Initial Problems of Pakistan (Ch 2)',
      'Causes of Separation of East Pakistan 1971 (Ch 4)',
    ],
  },
];

export const defaultSchoolTasks: SchoolTask[] = [
  {
    id: 'task-1',
    title: 'Complete Physics Ch 2 Kinematics Numericals (2.1 to 2.6)',
    subjectId: 'physics',
    type: 'Homework',
    dueDate: 'Today',
    completed: false,
    notes: 'Use g = 10 m/s² for vertical motion problems.',
  },
  {
    id: 'task-2',
    title: 'Memorize Theorem 12.1.1 & 12.1.4 for Friday Math Test',
    subjectId: 'mathematics',
    type: 'Test Prep',
    dueDate: 'Friday',
    completed: false,
    notes: 'Practice neat diagram and Statement/Reasons table.',
  },
  {
    id: 'task-3',
    title: 'Revise Biology Ch 4 Cell Organelles & 15 Objective MCQs',
    subjectId: 'biology',
    type: 'Revision',
    dueDate: 'Tomorrow',
    completed: true,
    notes: 'Focus on Mitochondria, Plastids & Ribosomes.',
  },
  {
    id: 'task-4',
    title: 'Write Summary of "Daffodils" & Active/Passive Practice',
    subjectId: 'english',
    type: 'Assignment',
    dueDate: 'Monday',
    completed: false,
  },
];
