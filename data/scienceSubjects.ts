import { SubjectData } from '../types';

export const scienceSubjects: SubjectData[] = [
  {
    id: 'biology',
    name: 'Biology',
    urduTitle: 'حیاتیات',
    code: 'BIO-9',
    group: 'Science Group',
    accentColor: 'emerald',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    description:
      'Complete Class 9 Punjab Board Biology covering cellular organization, biodiversity, enzymes, bioenergetics, nutrition, and transport.',
    bookInfo: {
      publisher: 'Punjab Curriculum & Textbook Board (PCTB), Lahore',
      mediums: ['English Medium', 'Urdu Medium'],
      edition: 'Revised Smart & Full Edition',
      totalPages: 212,
      officialUrl: 'https://pctb.punjab.gov.pk/E-Books',
    },
    pairingScheme: [
      { section: 'MCQs (12 Marks)', details: '2 MCQs from Ch 1, 4, 7; 1 MCQ each from Ch 2, 3, 5, 6, 8, 9.' },
      { section: 'Q.2 Short Questions (5/8)', details: 'Ch 1 (3 Qs), Ch 2 (2 Qs), Ch 3 (3 Qs).' },
      { section: 'Q.3 Short Questions (5/8)', details: 'Ch 4 (3 Qs), Ch 5 (2 Qs), Ch 6 (3 Qs).' },
      { section: 'Q.4 Short Questions (5/8)', details: 'Ch 7 (3 Qs), Ch 8 (3 Qs), Ch 9 (2 Qs).' },
      { section: 'Long Questions (Attempt 2/3)', details: 'Q.5 (Ch 1 + Ch 4), Q.6 (Ch 6 + Ch 7), Q.7 (Ch 8 + Ch 9).' },
    ],
    chapters: [
      {
        id: 'bio-1',
        number: 1,
        title: 'Introduction to Biology',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: [
          'Divisions & Branches of Biology',
          'Relationship of Biology to Other Sciences',
          'Careers in Biology',
          'Cellular Organizations (Unicellular, Colonial, Multicellular)',
        ],
        deletedTopics: ['Quran and Biology (Reading Only)', 'Muslim Scientists (Overview Only in ALP)'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Core Divisions of Biology',
            points: [
              'Botany: Scientific study of plants.',
              'Zoology: Scientific study of animals.',
              'Microbiology: Study of microscopic organisms such as bacteria and viruses.',
            ],
          },
          {
            heading: 'Levels of Biological Organization',
            points: [
              'Subatomic & Atomic Level -> Molecular Level (Biomolecules: micromolecules & macromolecules) -> Organelle & Cell Level -> Tissue Level -> Organ & Organ System -> Individual -> Population -> Community -> Biosphere.',
              'Prokaryotic cells lack membrane-bound nuclei; Eukaryotic cells possess true nuclei.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Morphology',
            definition: 'The branch of biology that deals with the study of form and structures of living organisms.',
            isSmartSyllabus: true,
          },
          {
            term: 'Histology',
            definition: 'The microscopic study of tissues of living organisms.',
            isSmartSyllabus: true,
          },
          {
            term: 'Biotechnology',
            definition: 'The practical application of living organisms to make substances for the welfare of mankind.',
            formulaOrExample: 'Example: Production of insulin using bacteria.',
            isSmartSyllabus: true,
          },
          {
            term: 'Parasitology',
            definition: 'The branch of biology that deals with the study of parasites (organisms that take food and shelter from hosts and harm them).',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-1-sq1',
            question: 'Differentiate between Anatomy and Physiology.',
            answer: 'Anatomy is the study of internal structures of organisms, whereas Physiology deals with the functions of different parts of living organisms.',
            tag: 'BISE Repeated',
            boardYear: 'BISE Lahore 2024',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-1-sq2',
            question: 'What is colonial organization? Give an example.',
            answer: 'In colonial organization, many unicellular organisms live together but do not have any division of labour among them. Example: Volvox (green alga).',
            tag: 'Exercise Q',
            boardYear: 'BISE Gujranwala 2023',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-1-sq3',
            question: 'Define Entomology and Pharmacology.',
            answer: 'Entomology is the study of insects. Pharmacology is the study of drugs and their effects on the systems of human body.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-1-lq1',
            question: 'Explain the relationship of Biology with other sciences (Interdisciplinary Sciences).',
            answer:
              '1. Biophysics: Studies biological processes using principles of physics (e.g., lever principle in limbs).\n2. Biochemistry: Studies chemical compounds and reactions in living organisms (e.g., photosynthesis, respiration).\n3. Biomathematics / Biometry: Uses mathematical tools to analyze biological data.\n4. Biogeography: Studies geographical distribution of living species.\n5. Bioeconomics: Studies organisms from an economic point of view (profit/loss in crops).',
            tag: 'BISE Repeated',
            boardYear: 'BISE Multan 2023',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 1.1',
            title: 'Brassica campestris Scientific Classification & Organ Systems',
            solutionSummary: 'Mustard plant (Brassica campestris) has vegetative parts (root, stem, branches, leaves) and reproductive parts (flowers).',
            steps: [
              'Vegetative parts do not take part in sexual reproduction.',
              'Reproductive parts (flowers) produce seeds and fruits.',
              'In Frog (Rana tigrina), multicellular organization shows clear organ systems.',
            ],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-1-m1',
            question: 'Members of the same species living in the same place at the same time make a:',
            options: ['Habitat', 'Biosphere', 'Community', 'Population'],
            correctIndex: 3,
            explanation: 'A population is a group of organisms of the same species located in the same place at the same time.',
            isSmartSyllabus: true,
            boardTag: 'BISE LHR 2024',
          },
          {
            id: 'bio-1-m2',
            question: 'Which one of these is a macromolecule?',
            options: ['Glucose', 'Water', 'Starch', 'Amino acid'],
            correctIndex: 2,
            explanation: 'Starch, proteins, and lipids have high molecular weights and are macromolecules.',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-1-m3',
            question: 'The microscopic study of tissues is called:',
            options: ['Morphology', 'Histology', 'Cytology', 'Anatomy'],
            correctIndex: 1,
            explanation: 'Histology specifically refers to the microscopic study of tissues.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Define Molecular Biology and Genetics.' },
          { year: '2023', board: 'BISE Rawalpindi', type: 'Long', question: 'Describe cellular organizations with examples.' },
        ],
        lectures: [
          {
            id: 'bio-1-lec1',
            title: 'Branches of Biology & Levels of Organization',
            duration: '24 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['16 Branches', 'Biomolecules', 'Organelles to Biosphere'],
            keyTakeaways: ['Master branch definitions for MCQs', 'Remember Volvox vs Amoeba vs Frog examples'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 1 Introduction to Biology Punjab Board',
          },
        ],
      },
      {
        id: 'bio-2',
        number: 2,
        title: 'Solving a Biological Problem',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Biological Method Steps', 'Malaria Case Study', 'Theory, Law & Principle', 'Data Organization'],
        deletedTopics: ['Extended Mosquito Vector History'],
        estimatedTime: '2 hrs',
        boardWeightage: '5–7 Marks',
        notes: [
          {
            heading: 'Steps of Biological Method',
            points: [
              '1. Recognition of biological problem -> 2. Observations (Qualitative & Quantitative) -> 3. Hypothesis formulation -> 4. Deductions (If...then logic) -> 5. Experimentation (Control vs Experimental group) -> 6. Summarization of results -> 7. Reporting results.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Hypothesis',
            definition: 'A tentative explanation of observations that can be tested through experimentation.',
            isSmartSyllabus: true,
          },
          {
            term: 'Bioinformatics',
            definition: 'Use of computational and statistical techniques for the analysis of biological data.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-2-sq1',
            question: 'Differentiate between Qualitative and Quantitative observations.',
            answer: 'Quantitative observations are measurable and recorded in terms of numbers (e.g., freezing point of water is 0°C), while qualitative observations cannot be measured numerically (e.g., freezing point is colder than boiling point).',
            tag: 'BISE Repeated',
            boardYear: 'BISE Faisalabad 2024',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-2-sq2',
            question: 'What is the role of Ronald Ross in malaria research?',
            answer: 'In 1880s/1897, Ronald Ross proved that Anopheles mosquitoes transmit Plasmodium in humans and Culex mosquitoes transmit it in sparrows.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-2-lq1',
            question: 'Explain the biological method steps with reference to Malaria.',
            answer: 'State problem (cause of malaria), observations (marshy areas, Quina-quina bark), Laveran discovered Plasmodium, deductions ("If Plasmodium is the cause, all malarial patients should have it"), and A.F.A. King / Ronald Ross mosquito experiments.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 2.2',
            title: 'Ratio and Proportion in Biological Data',
            solutionSummary: 'Using proportion (a:b :: c:d) to predict infected mosquitoes.',
            steps: ['Write ratio of infected to total sparrows/mosquitoes.', 'Solve cross-multiplication for unknown x.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-2-m1',
            question: 'A logical consequence of a hypothesis is called:',
            options: ['Observation', 'Deduction', 'Experiment', 'Theory'],
            correctIndex: 1,
            explanation: 'Deductions are drawn from hypotheses using "if-then" reasoning before experimentation.',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-2-m2',
            question: 'Malaria in sparrows is spread by which mosquito?',
            options: ['Anopheles', 'Culex', 'Aedes', 'Tsetse fly'],
            correctIndex: 1,
            explanation: 'Ronald Ross discovered that Culex mosquitoes transmit Plasmodium among sparrows.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Gujranwala', type: 'Short', question: 'Differentiate between Theory and Scientific Law.' },
        ],
        lectures: [
          {
            id: 'bio-2-lec1',
            title: 'Biological Method & Malaria Experiment',
            duration: '19 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Hypothesis vs Deduction', 'Control Group', 'A.F.A. King Observations'],
            keyTakeaways: ['Quantitative observations are more accurate', 'Understand control vs experimental groups'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 2 Solving a Biological Problem',
          },
        ],
      },
      {
        id: 'bio-3',
        number: 3,
        title: 'Biodiversity',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Aims & Principles of Classification', 'Taxonomic Hierarchy', 'Five Kingdom System', 'Binomial Nomenclature'],
        deletedTopics: ['Detailed History of Two-Kingdom & Three-Kingdom Systems', 'Endangered Species Case Studies (Extinct list)'],
        estimatedTime: '3 hrs',
        boardWeightage: '7–8 Marks',
        notes: [
          {
            heading: 'Taxonomic Hierarchy & Five Kingdoms',
            points: [
              'Hierarchy: Kingdom -> Phylum -> Class -> Order -> Family -> Genus -> Species.',
              'Robert Whittaker (1969) proposed Five Kingdoms: Monera, Protista, Fungi, Plantae, Animalia.',
              'Carolus Linnaeus introduced Binomial Nomenclature (Genus capitalized, species lowercase, italicized or underlined).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Species',
            definition: 'A group of organisms that can interbreed freely among themselves and produce fertile offspring.',
            isSmartSyllabus: true,
          },
          {
            term: 'Binomial Nomenclature',
            definition: 'The method of giving scientific names to living organisms consisting of two words: Genus name and species name.',
            formulaOrExample: 'Homo sapiens (Human), Pisum sativum (Pea)',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-3-sq1',
            question: 'Why are viruses excluded from the Five-Kingdom classification system?',
            answer: 'Viruses are acellular particles on the borderline of living and non-living things; they lack cellular organelles and only reproduce inside host cells.',
            tag: 'BISE Repeated',
            boardYear: 'BISE Lahore 2023',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-3-sq2',
            question: 'Write scientific names of Onion and House Crow.',
            answer: 'Onion: Allium cepa | House Crow: Corvus splendens.',
            tag: 'Exercise Q',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-3-lq1',
            question: 'Describe the Five Kingdom System of classification proposed by Whittaker.',
            answer: 'Detail Kingdom Monera (prokaryotic unicellular), Protista (eukaryotic unicellular/simple multicellular), Fungi (absorptive heterotrophs, chitin cell wall), Plantae (autotrophic eukaryotes, cellulose cell wall), and Animalia (ingestive heterotrophs, no cell wall).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 3.3',
            title: 'Rules of Binomial Nomenclature',
            solutionSummary: 'Three universal rules by Carolus Linnaeus.',
            steps: ['Print in italics (or underline when handwritten).', 'First word Genus starts with capital letter.', 'Second word species starts with small letter.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-3-m1',
            question: 'The basic unit of classification is:',
            options: ['Genus', 'Family', 'Species', 'Order'],
            correctIndex: 2,
            explanation: 'Species is the lowest and basic unit of biological classification.',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-3-m2',
            question: 'National bird of Pakistan is:',
            options: ['Chakor partridge', 'Eagle', 'Markhor', 'Peacock'],
            correctIndex: 0,
            explanation: 'Chakor partridge is the national bird, while Markhor is the national animal of Pakistan.',
            isSmartSyllabus: false,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Multan', type: 'Short', question: 'Define Deforestation and state two causes.' },
        ],
        lectures: [
          {
            id: 'bio-3-lec1',
            title: 'Five Kingdom Classification & Binomial Nomenclature',
            duration: '28 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Taxonomic Ranks', 'Whittaker Kingdoms', 'Viruses & Prions'],
            keyTakeaways: ['Memorize scientific names table', 'Distinguish Fungi from Plants'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 3 Biodiversity Five Kingdom',
          },
        ],
      },
      {
        id: 'bio-4',
        number: 4,
        title: 'Cells and Tissues',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Microscopy', 'Prokaryotic vs Eukaryotic Cell', 'Cell Organelles', 'Passage of Molecules', 'Animal & Plant Tissues'],
        deletedTopics: ['History of Electron Microscope Evolution'],
        estimatedTime: '4 hrs',
        boardWeightage: '11–13 Marks',
        notes: [
          {
            heading: 'Key Cell Organelles & Functions',
            points: [
              'Mitochondria: Powerhouse of the cell (aerobic respiration, ATP production).',
              'Ribosomes: Sites of protein synthesis (not membrane-bound).',
              'Golgi Apparatus: Modifies, sorts, and packages proteins/lipids.',
              'Plastids: Chloroplasts (photosynthesis), Chromoplasts (color), Leucoplasts (storage).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Resolution',
            definition: 'The minimum distance at which two closely placed objects can be seen as separate objects.',
            formulaOrExample: 'Human eye: 0.1 mm | Light microscope: 0.2 µm | Electron microscope: 0.2 nm',
            isSmartSyllabus: true,
          },
          {
            term: 'Osmosis',
            definition: 'The movement of water molecules across a semi-permeable membrane from a region of lower solute concentration to higher solute concentration.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-4-sq1',
            question: 'State the three postulates of Cell Theory.',
            answer: '1. All organisms are composed of one or more cells. 2. Cells are the smallest living things and basic unit of organization. 3. Cells arise only by divisions in previously existing cells.',
            tag: 'BISE Repeated',
            boardYear: 'BISE Lahore 2024',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-4-sq2',
            question: 'Differentiate between Diffusion and Facilitated Diffusion.',
            answer: 'Diffusion is passive movement of molecules from higher to lower concentration without transport proteins, whereas facilitated diffusion uses transport proteins across the membrane without spending ATP.',
            tag: 'Conceptual',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-4-lq1',
            question: 'Describe the structure and functions of Mitochondria and Plastids.',
            answer: 'Mitochondria have smooth outer membrane and folded inner membrane forming cristae; contain own DNA and ribosomes. Plastids include chloroplasts (thylakoids, grana, stroma), chromoplasts, and leucoplasts.',
            tag: 'BISE Repeated',
            boardYear: 'BISE Sargodha 2023',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 4.4',
            title: 'Plant vs Animal Cell Comparison',
            solutionSummary: 'Key structural differences for 4-mark board comparison.',
            steps: ['Cell wall present in plants (cellulose), absent in animals.', 'Plastids present in plants, absent in animals.', 'Centrioles present in animals, absent in higher plants.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-4-m1',
            question: 'Which organelle is responsible for protein synthesis?',
            options: ['Lysosome', 'Ribosome', 'Centriole', 'Vacuole'],
            correctIndex: 1,
            explanation: 'Ribosomes are tiny granular structures where proteins are synthesized.',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-4-m2',
            question: 'Xylem tissue is responsible for the transport of:',
            options: ['Food', 'Water and dissolved salts', 'Oxygen', 'Hormones'],
            correctIndex: 1,
            explanation: 'Xylem conducts water and minerals from roots to aerial parts; phloem transports food.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Long', question: 'Explain Epithelial and Connective tissues in animals.' },
        ],
        lectures: [
          {
            id: 'bio-4-lec1',
            title: 'Cell Organelles & Membrane Transport',
            duration: '35 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Fluid Mosaic Model', 'Osmosis & Tonicity', 'Xylem & Phloem'],
            keyTakeaways: ['Draw labeled mitochondria & chloroplast diagrams', 'Learn hypertonic vs hypotonic effects'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 4 Cells and Tissues',
          },
        ],
      },
      {
        id: 'bio-5',
        number: 5,
        title: 'Cell Cycle',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Interphase (G1, S, G2)', 'Mitosis Phases', 'Significance of Mitosis', 'Meiosis I & II', 'Apoptosis & Necrosis'],
        deletedTopics: ['Detailed Metaphase Plate Mechanics'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '6–7 Marks',
        notes: [
          {
            heading: 'Mitosis vs Meiosis',
            points: [
              'Mitosis produces two genetically identical diploid (2n) daughter cells for growth and repair.',
              'Meiosis produces four haploid (n) gametes with genetic variation via crossing over in Prophase I.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Crossing Over',
            definition: 'Exchange of segments between non-sister chromatids of homologous chromosomes during Prophase I of meiosis.',
            isSmartSyllabus: true,
          },
          {
            term: 'Apoptosis',
            definition: 'Programmed cell death regulated by genes during development or to remove damaged cells.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-5-sq1',
            question: 'What happens during S-phase of Interphase?',
            answer: 'During S (Synthesis) phase, the cell duplicates its chromosomes so each chromosome consists of two sister chromatids.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
          {
            id: 'bio-5-sq2',
            question: 'Differentiate between Apoptosis and Necrosis.',
            answer: 'Apoptosis is programmed, orderly cell death without inflammation; Necrosis is accidental cell death caused by injury or infection causing inflammation.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-5-lq1',
            question: 'Explain the phases of Mitosis and write its significance.',
            answer: 'Karyokinesis (Prophase, Metaphase, Anaphase, Telophase) followed by Cytokinesis (cleavage furrow in animals, cell plate in plants). Significance: growth, cell replacement, regeneration, asexual reproduction.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 5.1',
            title: 'Cytokinesis in Plant vs Animal Cells',
            solutionSummary: 'Cleavage furrow vs phragmoplast cell plate.',
            steps: ['Animal cells pinch inward via cleavage furrow.', 'Plant cells form phragmoplast vesicles that fuse into a cell plate.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-5-m1',
            question: 'Crossing over occurs in which stage of Meiosis I?',
            options: ['Prophase I', 'Metaphase I', 'Anaphase I', 'Telophase I'],
            correctIndex: 0,
            explanation: 'Non-sister chromatids exchange segments at chiasmata during Prophase I.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2023', board: 'BISE Gujranwala', type: 'Short', question: 'Define Phragmoplast and Metastasis.' },
        ],
        lectures: [
          {
            id: 'bio-5-lec1',
            title: 'Mitosis, Meiosis & Cell Death',
            duration: '26 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['G1-S-G2', 'Prophase to Telophase', 'Errors in Mitosis'],
            keyTakeaways: ['Remember S-phase DNA replication', 'Know difference between benign & malignant tumors'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 5 Cell Cycle',
          },
        ],
      },
      {
        id: 'bio-6',
        number: 6,
        title: 'Enzymes',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Characteristics of Enzymes', 'Factors Affecting Enzyme Action', 'Mechanism (Lock & Key, Induced Fit)', 'Specificity'],
        deletedTopics: ['Industrial Enzyme History'],
        estimatedTime: '2 hrs',
        boardWeightage: '7–9 Marks',
        notes: [
          {
            heading: 'Enzyme Mechanism & Factors',
            points: [
              'Enzymes are biological catalysts (globular proteins) that lower activation energy.',
              'Lock and Key Model (Emil Fischer, 1894) vs Induced Fit Model (Daniel Koshland, 1958).',
              'Optimum temperature for human enzymes is 37°C; pepsin works best at pH 2, trypsin at pH 8.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Activation Energy',
            definition: 'The minimum amount of energy required to start a chemical reaction.',
            isSmartSyllabus: true,
          },
          {
            term: 'Coenzyme',
            definition: 'An organic non-protein cofactor loosely attached to an enzyme (e.g., NAD+, FAD, vitamins).',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-6-sq1',
            question: 'What is denaturation of an enzyme?',
            answer: 'When temperature rises above the optimum level, heat energy breaks hydrogen bonds and alters the globular 3D structure of the enzyme, destroying its active site permanently.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-6-lq1',
            question: 'Explain factors affecting the rate of enzyme action.',
            answer: 'Discuss Temperature (optimum 37°C, denaturation), Substrate concentration (saturation point), and pH (narrow optimum pH range e.g., Pepsin vs Trypsin).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 6.1',
            title: 'Lock & Key vs Induced Fit',
            solutionSummary: 'Comparison of rigid vs flexible active site models.',
            steps: ['Lock & Key: active site is rigid and specific to one substrate.', 'Induced Fit: active site moulds slightly around substrate for tighter catalysis.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-6-m1',
            question: 'Who proposed the Induced Fit Model of enzyme action?',
            options: ['Emil Fischer', 'Daniel Koshland', 'Robert Hooke', 'Louis Pasteur'],
            correctIndex: 1,
            explanation: 'Daniel Koshland proposed the Induced Fit Model in 1958.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Differentiate between Prosthetic group and Coenzyme.' },
        ],
        lectures: [
          {
            id: 'bio-6-lec1',
            title: 'Enzymes & Factors Affecting Activity',
            duration: '21 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Activation Energy Graph', 'Lock & Key', 'pH & Temp Curves'],
            keyTakeaways: ['Draw enzyme saturation curve', 'Remember Pepsin vs Trypsin pH'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 6 Enzymes Punjab Board',
          },
        ],
      },
      {
        id: 'bio-7',
        number: 7,
        title: 'Bioenergetics',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['ATP Structure', 'Photosynthesis (Light & Dark Reactions)', 'Limiting Factors', 'Aerobic & Anaerobic Respiration'],
        deletedTopics: ['Detailed Krebs Cycle Intermediate Compounds'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Photosynthesis & Cellular Respiration',
            points: [
              'Photosynthesis: 6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O (in presence of light & chlorophyll).',
              'Light reactions occur in thylakoids (producing ATP & NADPH); Dark reactions (Calvin Cycle) occur in stroma.',
              'Aerobic respiration yields 36 ATP per glucose; Anaerobic yields 2 ATP (lactic acid or ethanol).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Bioenergetics',
            definition: 'The study of energy relationships and energy transformations in living organisms.',
            isSmartSyllabus: true,
          },
          {
            term: 'Limiting Factor',
            definition: 'Any environmental factor the absence or deficiency of which can decrease the rate of a metabolic reaction.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-7-sq1',
            question: 'Write the three subunits of an ATP molecule.',
            answer: '1. Adenine (nitrogenous base), 2. Ribose (five-carbon sugar), 3. Three phosphate groups.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-7-lq1',
            question: 'Describe the mechanism of Photosynthesis (Light and Dark reactions).',
            answer: 'Explain Photosystems in thylakoid membranes, photolysis of water, ATP/NADPH formation, followed by Calvin Cycle carbon fixation in stroma.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 7.2',
            title: 'ATP Hydrolysis Energy',
            solutionSummary: 'Breaking high-energy phosphate bond releases 7.3 kcal/mol.',
            steps: ['ATP + H2O -> ADP + Pi + 7.3 kcal/mol.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-7-m1',
            question: 'Where do the dark reactions (Calvin cycle) of photosynthesis take place?',
            options: ['Thylakoid membrane', 'Stroma of chloroplast', 'Cristae', 'Cytoplasm'],
            correctIndex: 1,
            explanation: 'Light-independent reactions occur in the fluid stroma of chloroplasts.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Rawalpindi', type: 'Long', question: 'Compare Aerobic and Anaerobic respiration.' },
        ],
        lectures: [
          {
            id: 'bio-7-lec1',
            title: 'Photosynthesis & Cellular Respiration',
            duration: '32 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['ATP Cycle', 'Z-Scheme Overview', 'Glycolysis & Krebs'],
            keyTakeaways: ['Balance photosynthesis equation', 'Memorize ATP yield: 36 vs 2'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 7 Bioenergetics',
          },
        ],
      },
      {
        id: 'bio-8',
        number: 8,
        title: 'Nutrition',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Mineral Nutrition in Plants', 'Components of Human Food', 'Balanced Diet & Malnutrition', 'Human Digestive System'],
        deletedTopics: ['Detailed Fertilizer Environmental Eutrophication Essay'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '9–10 Marks',
        notes: [
          {
            heading: 'Human Alimentary Canal & Nutrition',
            points: [
              'Macronutrients for plants (N, P, K, Ca, Mg, S) vs Micronutrients (Fe, Zn, B, Mn).',
              'Digestion begins in oral cavity (salivary amylase digests starch), continues in stomach (pepsin digests protein), and completes in small intestine (villi absorb nutrients).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Peristalsis',
            definition: 'Rhythmic wave-like contraction and relaxation of smooth muscles in the walls of alimentary canal that pushes food forward.',
            isSmartSyllabus: true,
          },
          {
            term: 'Emulsification',
            definition: 'Breakdown of large fat globules into smaller droplets by bile salts so lipase can act efficiently.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-8-sq1',
            question: 'What is the role of Hydrochloric Acid (HCl) in the stomach?',
            answer: 'HCl kills microorganisms present in food and converts inactive pepsinogen into active pepsin for protein digestion.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-8-lq1',
            question: 'Describe the process of digestion and absorption in the small intestine.',
            answer: 'Cover duodenum (bile from liver/gallbladder, pancreatic juice with amylase, trypsin, lipase), jejunum, and ileum (villi & microvilli with blood capillaries and lacteal).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 8.1',
            title: 'Kwashiorkor vs Marasmus',
            solutionSummary: 'Protein-energy malnutrition disorders.',
            steps: ['Kwashiorkor: protein deficiency around age 1–3 yrs.', 'Marasmus: severe deficiency of all nutrients/calories in infants.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-8-m1',
            question: 'Deficiency of Vitamin C causes:',
            options: ['Rickets', 'Scurvy', 'Night blindness', 'Goiter'],
            correctIndex: 1,
            explanation: 'Vitamin C (ascorbic acid) deficiency causes bleeding gums and scurvy.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2023', board: 'BISE Multan', type: 'Short', question: 'Write two functions of Liver.' },
        ],
        lectures: [
          {
            id: 'bio-8-lec1',
            title: 'Human Digestive System & Vitamins',
            duration: '30 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Oral Cavity to Colon', 'Liver & Pancreas', 'Malnutrition'],
            keyTakeaways: ['Know all digestive enzymes & substrates', 'Memorize Vitamin A, C, D deficiencies'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 8 Nutrition',
          },
        ],
      },
      {
        id: 'bio-9',
        number: 9,
        title: 'Transport',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Transport in Plants (Transpiration, Cohesion-Tension)', 'Human Blood & Groups', 'Human Heart & Cardiac Cycle', 'Cardiovascular Disorders'],
        deletedTopics: ['Detailed Lymphatic Vessels Mapping'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Transport in Plants & Humans',
            points: [
              'Transpiration pull (cohesion-tension theory) lifts water through xylem; pressure-flow mechanism moves food in phloem.',
              'Blood consists of 55% plasma and 45% blood cells (RBCs, WBCs, Platelets).',
              'ABO Blood Group System: O-negative is universal donor, AB-positive is universal recipient.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Transpiration',
            definition: 'The loss of water in the form of water vapours from the aerial parts of a plant, mainly through stomata.',
            isSmartSyllabus: true,
          },
          {
            term: 'Angina Pectoris',
            definition: 'Chest pain caused by partial narrowing of coronary arteries reducing oxygenated blood supply to heart muscle.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'bio-9-sq1',
            question: 'Differentiate between Arteries and Veins.',
            answer: 'Arteries carry blood away from the heart under high pressure with thick elastic walls and no valves; veins carry blood towards the heart under low pressure with thinner walls and valves.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'bio-9-lq1',
            question: 'Explain the structure and working of the Human Heart (Double Circulation).',
            answer: 'Describe 4 chambers (RA, RV, LA, LV), bicuspid/tricuspid valves, pulmonary circuit (lungs) and systemic circuit (body), systole and diastole.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 9.2',
            title: 'Factors Affecting Rate of Transpiration',
            solutionSummary: 'Temperature, humidity, air movement, and leaf surface area.',
            steps: ['Higher temperature & wind increase transpiration.', 'Higher humidity decreases transpiration.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'bio-9-m1',
            question: 'Which blood group is called the universal recipient?',
            options: ['Group O', 'Group A', 'Group B', 'Group AB'],
            correctIndex: 3,
            explanation: 'Group AB plasma lacks anti-A and anti-B antibodies, so it can receive from any ABO group.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Long', question: 'Describe Composition of Blood and functions of Platelets.' },
        ],
        lectures: [
          {
            id: 'bio-9-lec1',
            title: 'Human Heart, Blood & Plant Transpiration',
            duration: '34 min',
            instructor: 'Prof. Hamza Tariq',
            topics: ['Stomata & Guard Cells', 'Blood Cells', 'Heart Chambers & Valves'],
            keyTakeaways: ['Trace pulmonary vs systemic circulation', 'Differentiate atherosclerosis & arteriosclerosis'],
            youtubeSearchQuery: 'Class 9 Biology Chapter 9 Transport Punjab Board',
          },
        ],
      },
    ],
  },

  {
    id: 'physics',
    name: 'Physics',
    urduTitle: 'طبیعیات',
    code: 'PHY-9',
    group: 'Science Group',
    accentColor: 'indigo',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    description:
      'Complete Class 9 Punjab Board Physics including Kinematics, Dynamics, Gravitation, Work & Energy, Properties of Matter, and solved numericals.',
    bookInfo: {
      publisher: 'Punjab Curriculum & Textbook Board (PCTB), Lahore',
      mediums: ['English Medium', 'Urdu Medium'],
      edition: 'Revised Edition',
      totalPages: 218,
      officialUrl: 'https://pctb.punjab.gov.pk/E-Books',
    },
    pairingScheme: [
      { section: 'MCQs (12 Marks)', details: '2 MCQs from Ch 1, 3, 6; 1 MCQ each from Ch 2, 4, 5, 7, 8, 9.' },
      { section: 'Q.2 Short Questions (5/8)', details: 'Ch 1 (3 Qs), Ch 2 (3 Qs), Ch 3 (2 Qs).' },
      { section: 'Q.3 Short Questions (5/8)', details: 'Ch 4 (3 Qs), Ch 5 (2 Qs), Ch 6 (3 Qs).' },
      { section: 'Q.4 Short Questions (5/8)', details: 'Ch 7 (3 Qs), Ch 8 (3 Qs), Ch 9 (2 Qs).' },
      { section: 'Long Questions (Attempt 2/3)', details: 'Q.5 (Ch 2 Theory + Ch 3 Numerical), Q.6 (Ch 4 Theory + Ch 6 Numerical), Q.7 (Ch 7 Theory + Ch 8 Numerical).' },
    ],
    chapters: [
      {
        id: 'phy-1',
        number: 1,
        title: 'Physical Quantities and Measurement',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Base & Derived Quantities', 'Prefixes & Scientific Notation', 'Vernier Callipers & Screw Gauge', 'Significant Figures'],
        deletedTopics: ['Physical Balance Mechanical Calibration'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'SI Base Quantities & Instruments',
            points: [
              '7 Base Quantities: Length (m), Mass (kg), Time (s), Electric Current (A), Temperature (K), Intensity of Light (cd), Amount of Substance (mol).',
              'Least count of Vernier Callipers = 0.1 mm (0.01 cm). Least count of Screw Gauge = 0.01 mm (0.001 cm).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Least Count',
            definition: 'The minimum measurement that can be taken accurately by a measuring instrument.',
            formulaOrExample: 'Vernier Callipers LC = 0.01 cm',
            isSmartSyllabus: true,
          },
          {
            term: 'Significant Figures',
            definition: 'All the accurately known digits and the first doubtful digit in an expression.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-1-sq1',
            question: 'Differentiate between Base Quantities and Derived Quantities.',
            answer: 'Base quantities are the seven fundamental quantities on the basis of which other quantities are expressed (e.g., mass, length). Derived quantities are expressed in terms of base quantities (e.g., speed, force).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
          {
            id: 'phy-1-sq2',
            question: 'What is meant by zero error of Vernier Callipers?',
            answer: 'If the zero line of the vernier scale does not coincide with the zero of the main scale when jaws are closed, the instrument has a zero error (positive or negative).',
            tag: 'Exercise Q',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-1-lq1',
            question: 'Explain the construction, least count, and zero error of a Screw Gauge.',
            answer: 'Describe U-shaped frame, stud, spindle, main scale, circular scale (100 divisions), pitch (1 mm), LC = 1mm/100 = 0.01 mm, and positive/negative zero error correction.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 1.4',
            title: 'Expressing quantities in Scientific Notation',
            solutionSummary: 'Convert standard numbers to a × 10^n where 1 ≤ a < 10.',
            steps: ['Example: 1168 × 10^-27 = 1.168 × 10^-24.', 'Example: 725 × 10^-5 kg = 7.25 g.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-1-m1',
            question: 'The least count of a digital stopwatch is:',
            options: ['0.1 s', '0.01 s', '1 s', '0.001 s'],
            correctIndex: 1,
            explanation: 'A digital stopwatch commonly measures intervals up to 1/100th of a second (0.01 s).',
            isSmartSyllabus: true,
          },
          {
            id: 'phy-1-m2',
            question: 'Amount of a substance in terms of numbers is measured in:',
            options: ['Gram', 'Kilogram', 'Newton', 'Mole'],
            correctIndex: 3,
            explanation: 'Mole (mol) is the SI base unit for amount of substance.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Find the number of significant figures in 0.027 and 100.8 s.' },
        ],
        lectures: [
          {
            id: 'phy-1-lec1',
            title: 'Vernier Callipers, Screw Gauge & Prefixes',
            duration: '29 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['SI Units', 'Prefixes', 'Zero Error Calculations'],
            keyTakeaways: ['Master 1.1–1.10 numericals', 'Always check positive vs negative zero correction'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 1 Physical Quantities and Measurement',
          },
        ],
      },
      {
        id: 'phy-2',
        number: 2,
        title: 'Kinematics',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Types of Motion', 'Scalars & Vectors', 'Distance-Time & Speed-Time Graphs', 'Three Equations of Motion', 'Motion Under Gravity'],
        deletedTopics: ['Complex Non-Uniform Acceleration Calculus'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Three Equations of Motion',
            points: [
              '1st Equation: vf = vi + at',
              '2nd Equation: S = vi·t + (1/2)at²',
              '3rd Equation: 2aS = vf² - vi²',
              'Area under speed-time graph gives total distance travelled.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Acceleration',
            definition: 'The rate of change of velocity of a body.',
            formulaOrExample: 'a = (vf - vi) / t, Unit: m s⁻²',
            isSmartSyllabus: true,
          },
          {
            term: 'Displacement',
            definition: 'The shortest distance between two points which has magnitude and direction.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-2-sq1',
            question: 'Can a body moving at constant speed have acceleration?',
            answer: 'Yes, if it moves along a circular path, its direction changes continuously, so velocity changes and it has centripetal acceleration.',
            tag: 'Conceptual',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-2-lq1',
            question: 'Derive the Second and Third Equations of Motion graphically using Speed-Time Graph.',
            answer: 'Sketch speed-time graph from vi to vf over time t. Total distance S = area of rectangle OABD + area of triangle ABC = vi·t + 1/2·t·(at). For 3rd equation use area of trapezium OACD.',
            tag: 'BISE Repeated',
            boardYear: 'BISE Lahore 2024',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 2.4',
            title: 'Tennis Ball Thrown Vertically Upwards',
            solutionSummary: 'Ball returns to ground in 3s; find max height and initial velocity.',
            steps: ['Time to reach max height = 3 / 2 = 1.5 s.', 'Use vf = vi + gt -> 0 = vi - 10(1.5) -> vi = 15 m/s.', 'S = vi·t + 1/2 gt² = 15(1.5) - 5(2.25) = 11.25 m.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-2-m1',
            question: 'A sprinter completes its 100 metre race in 12 s. Its average speed will be:',
            options: ['100 m/s', '12 m/s', '8.33 m/s', '1200 m/s'],
            correctIndex: 2,
            explanation: 'Average speed = Total distance / Total time = 100 / 12 = 8.33 m/s.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Gujranwala', type: 'Long', question: 'Derive S = vit + 1/2 at² graphically.' },
        ],
        lectures: [
          {
            id: 'phy-2-lec1',
            title: 'Graphical Derivation of Equations of Motion',
            duration: '33 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['Speed-Time Graph', '1st, 2nd & 3rd Equations', 'Free Fall g = 10 m/s²'],
            keyTakeaways: ['Draw neat labeled speed-time trapezium', 'Convert km/h to m/s by multiplying 1000/3600'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 2 Kinematics Equations of Motion',
          },
        ],
      },
      {
        id: 'phy-3',
        number: 3,
        title: 'Dynamics',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Newton’s Laws of Motion', 'Mass & Weight', 'Tension & Acceleration in Strings', 'Law of Conservation of Momentum', 'Friction & Centripetal Force'],
        deletedTopics: ['Banking of Roads Extended Derivation'],
        estimatedTime: '4 hrs',
        boardWeightage: '10–12 Marks',
        notes: [
          {
            heading: 'Newton’s Laws & Momentum',
            points: [
              '1st Law (Law of Inertia): Body remains at rest or uniform motion unless acted upon by net force.',
              '2nd Law: F = ma (1 N = 1 kg·m/s²).',
              '3rd Law: Action and reaction are equal in magnitude and opposite in direction.',
              'Momentum P = mv; Rate of change of momentum equals applied force: (Pf - Pi)/t = F.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Momentum',
            definition: 'The quantity of motion possessed by a moving body due to its mass and velocity.',
            formulaOrExample: 'P = m × v, Unit: kg·m s⁻¹ or N·s',
            isSmartSyllabus: true,
          },
          {
            term: 'Centripetal Force',
            definition: 'A force that keeps a body moving in a circle directed towards the centre of the circle.',
            formulaOrExample: 'Fc = mv² / r',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-3-sq1',
            question: 'Why are rolling friction forces much smaller than sliding friction?',
            answer: 'In rolling motion, the contact area is very small and microscopic cold welds are lifted rather than sheared across each other.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-3-lq1',
            question: 'Derive expressions for acceleration and tension when two bodies move vertically over a frictionless pulley.',
            answer: 'Write net force equations: m1g - T = m1a and T - m2g = m2a. Add to get a = (m1 - m2)g / (m1 + m2) and T = 2m1m2g / (m1 + m2).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 3.8',
            title: 'Momentum Change & Force',
            solutionSummary: 'How much time is required to change 22 Ns momentum by a force of 20 N?',
            steps: ['F = ΔP / t -> t = ΔP / F = 22 / 20 = 1.1 s.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-3-m1',
            question: 'Newton’s first law of motion is valid only in the absence of:',
            options: ['Force', 'Net force', 'Friction', 'Momentum'],
            correctIndex: 1,
            explanation: 'Balanced forces can act, so the net external force must be zero.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'State Law of Conservation of Momentum.' },
        ],
        lectures: [
          {
            id: 'phy-3-lec1',
            title: 'Newton’s Laws, Pulley Systems & Momentum',
            duration: '36 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['F = ma', 'Atwood Machine', 'Law of Conservation of Momentum'],
            keyTakeaways: ['Master pulley case 1 & case 2 formulas', 'Always use kg for mass in numericals'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 3 Dynamics',
          },
        ],
      },
      {
        id: 'phy-4',
        number: 4,
        title: 'Turning Effect of Forces',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Addition & Resolution of Forces', 'Torque / Moment of Force', 'Principle of Moments', 'Centre of Gravity', 'Equilibrium & Stability'],
        deletedTopics: ['Detailed Couple Wrench Applications'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'Vectors, Torque & Equilibrium',
            points: [
              'Resolution of Force: Fx = F cosθ, Fy = F sinθ; F = √(Fx² + Fy²), θ = tan⁻¹(Fy / Fx).',
              'Torque τ = F × L (N·m).',
              'Conditions of Equilibrium: First Condition ΣF = 0; Second Condition Στ = 0.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Torque',
            definition: 'The turning effect of a force about an axis of rotation.',
            formulaOrExample: 'τ = F × L (Unit: N m)',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-4-sq1',
            question: 'Why does a racing car have a low centre of gravity and wide base?',
            answer: 'Lowering the centre of gravity and widening the base increases stability so the racing car does not topple over on sharp turns.',
            tag: 'Conceptual',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-4-lq1',
            question: 'Explain Resolution of Forces into its rectangular components.',
            answer: 'Draw force vector F making angle θ with x-axis. Resolve into Fx = F cosθ and Fy = F sinθ using trigonometry.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 4.2',
            title: 'Resultant from Perpendicular Components',
            solutionSummary: 'Fx = 12 N, Fy = 5 N -> find F and θ.',
            steps: ['F = √(12² + 5²) = √169 = 13 N.', 'θ = tan⁻¹(5/12) = 22.6° with x-axis.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-4-m1',
            question: 'A body is in neutral equilibrium when its centre of gravity:',
            options: ['Is at its highest position', 'Remains at the same height', 'Is at lowest position', 'Shifts outward'],
            correctIndex: 1,
            explanation: 'In neutral equilibrium (like a rolling sphere), the centre of gravity neither rises nor falls.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2023', board: 'BISE Rawalpindi', type: 'Short', question: 'State the two conditions of equilibrium.' },
        ],
        lectures: [
          {
            id: 'phy-4-lec1',
            title: 'Resolution of Forces, Torque & Equilibrium',
            duration: '27 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['Fx and Fy', 'Principle of Moments', 'Stable vs Unstable Equilibrium'],
            keyTakeaways: ['Remember cosθ for horizontal, sinθ for vertical', 'State both conditions of equilibrium'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 4 Turning Effect of Forces',
          },
        ],
      },
      {
        id: 'phy-5',
        number: 5,
        title: 'Gravitation',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Newton’s Law of Gravitation', 'Mass of the Earth', 'Variation of g with Altitude', 'Artificial Satellites'],
        deletedTopics: ['Geostationary Orbit Calculation Details'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '6–8 Marks',
        notes: [
          {
            heading: 'Universal Gravitation & Mass of Earth',
            points: [
              'F = G (m1·m2) / d², where G = 6.673 × 10⁻¹¹ N·m²/kg².',
              'Mass of Earth: Me = gR² / G ≈ 6.0 × 10²⁴ kg.',
              'Orbital speed of low-orbit satellite: vo = √(gh·(R+h)) ≈ 7.9 km/s.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Gravitational Field',
            definition: 'The region around the Earth where a gravitational force acts on any body placed in it.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-5-sq1',
            question: 'Why do we not feel the gravitational force of attraction between two objects in a room?',
            answer: 'Because the universal gravitational constant G (6.673 × 10⁻¹¹) is extremely small, so the force between small everyday masses is negligible.',
            tag: 'Exercise Q',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-5-lq1',
            question: 'Determine the Mass of the Earth using Newton’s Law of Gravitation.',
            answer: 'Equate weight mg = G·m·Me / R² -> Me = gR² / G. Substitute g = 10 m/s², R = 6.4 × 10⁶ m, G = 6.673 × 10⁻¹¹ to find Me = 6.0 × 10²⁴ kg.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 5.3',
            title: 'Value of g at Altitude',
            solutionSummary: 'Find g at height equal to one Earth radius (h = R).',
            steps: ['gh = G·Me / (R+R)² = g / 4 = 10 / 4 = 2.5 m/s².'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-5-m1',
            question: 'Value of g increases with:',
            options: ['Increase in mass of body', 'Increase in altitude', 'Decrease in altitude', 'None of these'],
            correctIndex: 2,
            explanation: 'As altitude decreases towards Earth’s surface, distance from centre decreases and g increases.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Multan', type: 'Long', question: 'Derive the formula for Mass of Earth.' },
        ],
        lectures: [
          {
            id: 'phy-5-lec1',
            title: 'Law of Gravitation & Artificial Satellites',
            duration: '22 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['Law of Gravitation', 'Mass of Earth', 'Orbital Velocity'],
            keyTakeaways: ['Memorize Me = gR²/G derivation', 'Know G value and SI units'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 5 Gravitation',
          },
        ],
      },
      {
        id: 'phy-6',
        number: 6,
        title: 'Work and Energy',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Work & Forms of Energy', 'Kinetic & Potential Energy', 'Mass-Energy Equation', 'Efficiency & Power'],
        deletedTopics: ['Thermal & Nuclear Power Plant Socio-Economic Essay'],
        estimatedTime: '3 hrs',
        boardWeightage: '9–10 Marks',
        notes: [
          {
            heading: 'Work, Energy, Efficiency & Power',
            points: [
              'Work W = F·S cosθ (1 Joule = 1 N·m).',
              'K.E. = ½ mv², P.E. = mgh.',
              'Einstein’s Mass-Energy Equation: E = mc².',
              'Power P = W / t (1 Watt = 1 J/s; 1 hp = 746 W).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Efficiency',
            definition: 'The ratio of required form of energy obtained from a system as output to the total energy given to it as input.',
            formulaOrExample: '% Efficiency = (Output / Input) × 100',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-6-sq1',
            question: 'When is work done by a force zero even when the body moves?',
            answer: 'When the force is perpendicular to displacement (θ = 90°, cos 90° = 0), e.g., carrying a bucket horizontally.',
            tag: 'Conceptual',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-6-lq1',
            question: 'Define Kinetic Energy and derive its mathematical relation K.E. = ½ mv².',
            answer: 'Use W = F·S, F = ma, and 2aS = vf² - vi² with vf = 0 and vi = v to show K.E. = ½ mv².',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 6.9',
            title: 'Pump Power Calculation',
            solutionSummary: 'Calculate power of pump lifting 200 kg water to 6 m in 10 s.',
            steps: ['W = mgh = 200 × 10 × 6 = 12,000 J.', 'P = W / t = 12,000 / 10 = 1200 W.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-6-m1',
            question: 'If velocity of a body becomes double, its kinetic energy becomes:',
            options: ['Double', 'Half', 'Four times', 'Unchanged'],
            correctIndex: 2,
            explanation: 'Since K.E. ∝ v², doubling v increases K.E. by 2² = 4 times.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Define Power and its SI unit Watt.' },
        ],
        lectures: [
          {
            id: 'phy-6-lec1',
            title: 'Work, K.E., P.E. & Efficiency Numericals',
            duration: '28 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['K.E. Derivation', 'Renewable Energy', 'Power & Efficiency'],
            keyTakeaways: ['Practice all 6.1–6.10 numericals', 'Remember 1 hp = 746 watts'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 6 Work and Energy',
          },
        ],
      },
      {
        id: 'phy-7',
        number: 7,
        title: 'Properties of Matter',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Density & Pressure', 'Pascal’s Law & Hydraulic Press', 'Archimedes Principle', 'Elasticity & Hooke’s Law', 'Young’s Modulus'],
        deletedTopics: ['Aneroid Barometer Construction'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'Pressure, Archimedes & Elasticity',
            points: [
              'Pressure in liquids: P = ρgh.',
              'Pascal’s Law: Pressure applied to an enclosed fluid is transmitted undiminished equally in all directions.',
              'Hooke’s Law: Stress is directly proportional to strain within elastic limit. Young’s Modulus Y = (F·L₀) / (A·ΔL).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Archimedes Principle',
            definition: 'When an object is totally or partially immersed in a liquid, an upthrust acts on it equal to the weight of the liquid it displaces.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-7-sq1',
            question: 'State Hooke’s Law and define Elastic Limit.',
            answer: 'Hooke’s Law states that within the elastic limit, strain produced in a body is directly proportional to the stress applied to it.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-7-lq1',
            question: 'State Pascal’s Law and explain the working of a Hydraulic Press.',
            answer: 'Show small piston area a with force F1 creating pressure P = F1/a, transmitted to large piston area A producing F2 = F1 × (A/a).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 7.5',
            title: 'Hydraulic Press Force Multiplication',
            solutionSummary: 'A force of 20 N is applied on small piston of area 0.01 m²; find load on 0.2 m² piston.',
            steps: ['F2 = F1 × (A/a) = 20 × (0.2 / 0.01) = 400 N.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-7-m1',
            question: 'SI unit of pressure is Pascal, which is equal to:',
            options: ['1 N·m', '1 N/m²', '1 J/m', '1 kg/m³'],
            correctIndex: 1,
            explanation: 'Pressure = Force / Area, so 1 Pa = 1 N/m².',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2023', board: 'BISE Gujranwala', type: 'Long', question: 'Derive formula for Young’s Modulus.' },
        ],
        lectures: [
          {
            id: 'phy-7-lec1',
            title: 'Pascal’s Law, Upthrust & Young’s Modulus',
            duration: '30 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['Liquid Pressure', 'Archimedes Principle', 'Hooke’s Law'],
            keyTakeaways: ['Remember SI unit of Young’s Modulus is N/m²', 'Practice Hydraulic Press numericals'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 7 Properties of Matter',
          },
        ],
      },
      {
        id: 'phy-8',
        number: 8,
        title: 'Thermal Properties of Matter',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Temperature Scales', 'Specific Heat Capacity', 'Latent Heat of Fusion & Vaporization', 'Linear & Volume Thermal Expansion'],
        deletedTopics: ['Bimetallic Strip Industrial Applications'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'Heat, Temperature & Expansion',
            points: [
              'Conversions: T(K) = C + 273; F = 1.8C + 32.',
              'Heat absorbed: Q = m·c·ΔT (Specific heat of water c = 4200 J/kg·K).',
              'Linear Thermal Expansion: ΔL = α·L₀·ΔT; Volume Expansion: β = 3α.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Specific Heat Capacity',
            definition: 'The amount of heat required to raise the temperature of 1 kg mass of a substance through 1 K (or 1°C).',
            formulaOrExample: 'c = ΔQ / (m·ΔT), Unit: J kg⁻¹ K⁻¹',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-8-sq1',
            question: 'Why is water used in cooling systems of automobiles?',
            answer: 'Because water has a very high specific heat capacity (4200 J/kg·K), allowing it to absorb large amounts of heat with a small rise in temperature.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-8-lq1',
            question: 'Explain Linear Thermal Expansion in solids and derive L = L₀(1 + αΔT).',
            answer: 'Define α (coefficient of linear expansion), relate ΔL ∝ L₀ΔT, and derive L - L₀ = αL₀ΔT.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 8.1',
            title: 'Convert 50°C to Fahrenheit and Kelvin',
            solutionSummary: 'Standard temperature scale conversion.',
            steps: ['T(K) = 50 + 273 = 323 K.', 'F = 1.8(50) + 32 = 122°F.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-8-m1',
            question: 'Water freezes at:',
            options: ['0°F', '32°F', '-273 K', '100°F'],
            correctIndex: 1,
            explanation: '0°C corresponds to 32°F and 273 K.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Faisalabad', type: 'Short', question: 'Define Latent Heat of Vaporization.' },
        ],
        lectures: [
          {
            id: 'phy-8-lec1',
            title: 'Specific Heat, Latent Heat & Thermal Expansion',
            duration: '26 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['C, F, K Scales', 'Evaporation vs Boiling', 'α and β = 3α'],
            keyTakeaways: ['Memorize 4200 J/kgK for water', 'Remember β = 3α'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 8 Thermal Properties of Matter',
          },
        ],
      },
      {
        id: 'phy-9',
        number: 9,
        title: 'Transfer of Heat',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Conduction & Thermal Conductivity', 'Convection & Sea/Land Breezes', 'Radiation & Greenhouse Effect'],
        deletedTopics: ['Leslie’s Cube Experiment Steps'],
        estimatedTime: '2 hrs',
        boardWeightage: '6–7 Marks',
        notes: [
          {
            heading: 'Three Modes of Heat Transfer',
            points: [
              'Conduction: Through vibrating atoms/free electrons in solids; rate Q/t = kA(T1 - T2)/L.',
              'Convection: Actual movement of heated fluid molecules (land & sea breezes, gliding).',
              'Radiation: Electromagnetic waves (infrared) needing no medium; black dull surfaces are best absorbers & emitters.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Thermal Conductivity',
            definition: 'The rate of flow of heat across opposite faces of a metre cube maintained at a temperature difference of 1 Kelvin.',
            formulaOrExample: 'Unit: W m⁻¹ K⁻¹',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'phy-9-sq1',
            question: 'Why are metals good conductors of heat?',
            answer: 'Metals contain a large number of free electrons that move rapidly and transfer kinetic energy from the hotter end to the colder end.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'phy-9-lq1',
            question: 'Explain Convection in fluids and describe Land and Sea Breezes.',
            answer: 'During day, land heats faster than sea -> warm air rises over land, cool sea breeze blows inland. At night, sea stays warmer -> cool land breeze blows toward sea.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 9.2',
            title: 'Thermos Flask Heat Insulation',
            solutionSummary: 'How a vacuum flask prevents all three modes of heat transfer.',
            steps: ['Vacuum stops conduction & convection.', 'Silvered glass walls reflect thermal radiation.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'phy-9-m1',
            question: 'In solids, heat is transferred mainly by:',
            options: ['Conduction', 'Convection', 'Radiation', 'Absorption'],
            correctIndex: 0,
            explanation: 'Conduction is the primary mode of heat transfer in solids.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'What is meant by Greenhouse Effect?' },
        ],
        lectures: [
          {
            id: 'phy-9-lec1',
            title: 'Conduction, Convection & Radiation',
            duration: '20 min',
            instructor: 'Engr. Bilal Raza',
            topics: ['Thermal Conductivity', 'Land & Sea Breeze', 'Greenhouse Effect'],
            keyTakeaways: ['Know SI unit of k: W/mK', 'Explain thermos flask insulation'],
            youtubeSearchQuery: 'Class 9 Physics Chapter 9 Transfer of Heat',
          },
        ],
      },
    ],
  },

  {
    id: 'chemistry',
    name: 'Chemistry',
    urduTitle: 'کیمیا',
    code: 'CHEM-9',
    group: 'Science Group',
    accentColor: 'amber',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    description:
      'Complete Class 9 Punjab Board Chemistry covering atomic structure, periodic table, chemical bonding, physical states, solutions, electrochemistry, and reactivity.',
    bookInfo: {
      publisher: 'Punjab Curriculum & Textbook Board (PCTB), Lahore',
      mediums: ['English Medium', 'Urdu Medium'],
      edition: 'Revised Smart & Full Edition',
      totalPages: 176,
      officialUrl: 'https://pctb.punjab.gov.pk/E-Books',
    },
    pairingScheme: [
      { section: 'MCQs (12 Marks)', details: '2 MCQs from Ch 1, 4, 6, 7; 1 MCQ each from Ch 2, 3, 5, 8.' },
      { section: 'Q.2 Short Questions (5/8)', details: 'Ch 1 (3 Qs), Ch 2 (2 Qs), Ch 3 (3 Qs).' },
      { section: 'Q.3 Short Questions (5/8)', details: 'Ch 4 (3 Qs), Ch 5 (3 Qs), Ch 8 (2 Qs).' },
      { section: 'Q.4 Short Questions (5/8)', details: 'Ch 6 (4 Qs), Ch 7 (4 Qs).' },
      { section: 'Long Questions (Attempt 2/3)', details: 'Q.5 (Ch 1 + Ch 2), Q.6 (Ch 4 + Ch 5), Q.7 (Ch 6 + Ch 7).' },
    ],
    chapters: [
      {
        id: 'chem-1',
        number: 1,
        title: 'Fundamentals of Chemistry',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Branches of Chemistry', 'Elements, Compounds & Mixtures', 'Atomic Number & Mass Number', 'Mole & Avogadro’s Number', 'Chemical Calculations'],
        deletedTopics: ['History of Alchemy'],
        estimatedTime: '3 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Basic Definitions & Mole Concept',
            points: [
              'Avogadro’s Number NA = 6.02 × 10²³ particles per mole.',
              'Number of moles (n) = Given mass / Molar mass.',
              'Empirical formula shows simplest whole-number ratio (e.g., CH for benzene C6H6).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Mole',
            definition: 'The amount of a substance that contains 6.02 × 10²³ number of particles (atoms, molecules, or formula units).',
            formulaOrExample: '1 mole of Carbon-12 = 12 g',
            isSmartSyllabus: true,
          },
          {
            term: 'Free Radical',
            definition: 'Atoms or group of atoms possessing odd number of (unpaired) electrons.',
            formulaOrExample: 'H•, Cl•, H₃C•',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-1-sq1',
            question: 'Differentiate between Compound and Mixture.',
            answer: 'A compound is formed by chemical combination of elements in a fixed mass ratio with new properties; a mixture is formed by simple physical mixing without fixed ratio and retains component properties.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-1-lq1',
            question: 'Explain the branches of Chemistry (at least 6 branches).',
            answer: 'Detail Physical, Organic, Inorganic, Biochemistry, Industrial, Nuclear, Environmental, and Analytical Chemistry with clear scope.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 1.5',
            title: 'Calculate number of moles in 9 g of water (H2O)',
            solutionSummary: 'Molar mass of H2O = 2(1) + 16 = 18 g/mol.',
            steps: ['n = Given mass / Molar mass = 9 / 18 = 0.5 moles.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-1-m1',
            question: 'The molar mass of H2SO4 is:',
            options: ['98 g', '98 amu', '9.8 g', '98 kg'],
            correctIndex: 0,
            explanation: '2(1) + 32 + 4(16) = 98 g/mol.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Define Empirical formula and Molecular formula with examples.' },
        ],
        lectures: [
          {
            id: 'chem-1-lec1',
            title: 'Mole Concept & Chemical Calculations',
            duration: '31 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Branches', 'Ion vs Free Radical', 'Mole Numericals'],
            keyTakeaways: ['Master n = m/M and N = n × NA', 'Differentiate atomic mass unit & gram atomic mass'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 1 Fundamentals of Chemistry',
          },
        ],
      },
      {
        id: 'chem-2',
        number: 2,
        title: 'Structure of Atoms',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Rutherford’s Atomic Model', 'Bohr’s Atomic Theory', 'Electronic Configuration', 'Isotopes & Uses'],
        deletedTopics: ['Discovery of Canal Rays Extended Apparatus'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'Atomic Models & Isotopes',
            points: [
              'Rutherford discovered the positively charged nucleus via gold foil alpha-scattering experiment.',
              'Bohr postulated quantized circular orbits with angular momentum mvr = nh / 2π.',
              'Isotopes have same atomic number Z but different mass number A (e.g., ¹H, ²H, ³H; C-12, C-13, C-14).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Isotopes',
            definition: 'Atoms of an element that have same atomic number but different mass numbers.',
            formulaOrExample: 'Protium (¹H), Deuterium (²H), Tritium (³H)',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-2-sq1',
            question: 'Write two defects of Rutherford’s Atomic Model.',
            answer: '1. According to classical electromagnetic theory, revolving electrons should emit energy continuously and fall into the nucleus. 2. It should form a continuous spectrum rather than a line spectrum.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-2-lq1',
            question: 'Write down the postulates of Bohr’s Atomic Model and compare it with Rutherford’s Model.',
            answer: 'Cover quantized orbits, no energy emission while in fixed orbit, ΔE = E2 - E1 = hν, and angular momentum mvr = nh/2π.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 2.3',
            title: 'Electronic Configuration of Chlorine (Z=17)',
            solutionSummary: 'Using shells (K, L, M) and subshells (s, p).',
            steps: ['Shells: K=2, L=8, M=7.', 'Subshells: 1s², 2s², 2p⁶, 3s², 3p⁵.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-2-m1',
            question: 'Which isotope is used for the treatment of cancer inside the body?',
            options: ['Iodine-131', 'Cobalt-60', 'Carbon-14', 'Uranium-235'],
            correctIndex: 1,
            explanation: 'Cobalt-60 emits strong gamma rays used for cancer radiotherapy; I-131 treats goiter.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Multan', type: 'Short', question: 'Write electronic configuration of Aluminum (Z=13).' },
        ],
        lectures: [
          {
            id: 'chem-2-lec1',
            title: 'Rutherford vs Bohr & Electronic Configuration',
            duration: '28 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Gold Foil Experiment', 'Bohr Postulates', 'Subshell Filling'],
            keyTakeaways: ['Practice subshell configuration up to Z=18', 'Memorize isotope medical uses'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 2 Structure of Atoms',
          },
        ],
      },
      {
        id: 'chem-3',
        number: 3,
        title: 'Periodic Table and Periodicity of Properties',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Modern Periodic Law', 'Periods & Groups', 'Atomic Size, Ionization Energy, Electron Affinity, Electronegativity'],
        deletedTopics: ['Dobereiner Triads & Newlands Octaves Details'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '7–8 Marks',
        notes: [
          {
            heading: 'Periodic Trends Across Periods & Down Groups',
            points: [
              'Atomic Radius: Decreases left to right across a period; increases down a group.',
              'Ionization Energy, Electron Affinity, Electronegativity: Increase across a period; decrease down a group.',
              'Shielding Effect: Remains constant across a period; increases down a group.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Electronegativity',
            definition: 'The ability of an atom to attract the shared pair of electrons towards itself in a molecule.',
            formulaOrExample: 'Fluorine has highest electronegativity = 4.0',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-3-sq1',
            question: 'Why does atomic size decrease from left to right in a period?',
            answer: 'Because nuclear charge increases while the number of shells remains the same, pulling valence electrons closer to the nucleus.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-3-lq1',
            question: 'Define Ionization Energy and explain its trend in periods and groups.',
            answer: 'Explain minimum energy to remove outermost electron from gaseous atom, first vs second IE, and trends across periods/groups.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 3.1',
            title: 'Salient Features of Long Form Periodic Table',
            solutionSummary: '7 horizontal periods and 18 vertical groups (s, p, d, f blocks).',
            steps: ['Period 1 has 2 elements.', 'Periods 2 & 3 have 8 elements each (short periods).', 'Periods 4 & 5 have 18 elements each (long periods).'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-3-m1',
            question: 'Along the period, which one of the following decreases?',
            options: ['Atomic radius', 'Ionization energy', 'Electron affinity', 'Electronegativity'],
            correctIndex: 0,
            explanation: 'Increasing effective nuclear charge pulls electrons inward, decreasing atomic radius.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Define Shielding Effect and its trend in groups.' },
        ],
        lectures: [
          {
            id: 'chem-3-lec1',
            title: 'Periodic Trends Made Easy',
            duration: '25 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Modern Periodic Law', 'Shielding Effect', 'All 4 Periodic Trends'],
            keyTakeaways: ['Remember only Atomic Radius & Shielding decrease/stay constant opposite to IE/EA/EN'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 3 Periodic Table',
          },
        ],
      },
      {
        id: 'chem-4',
        number: 4,
        title: 'Structure of Molecules',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Octet & Duplet Rules', 'Ionic, Covalent, Coordinate Covalent & Metallic Bonds', 'Intermolecular Forces (Hydrogen Bonding)', 'Properties of Compounds'],
        deletedTopics: ['Epoxy Resin Adhesives Box'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Types of Chemical Bonds',
            points: [
              'Ionic Bond: Complete transfer of electrons between metal and non-metal (e.g., NaCl).',
              'Covalent Bond: Mutual sharing of electrons (Single H2, Double O2, Triple N2).',
              'Coordinate Covalent Bond: Shared electron pair donated by one atom only (e.g., NH4+, H3O+).',
              'Hydrogen Bonding explains why ice floats on water and water has high boiling point (100°C).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Hydrogen Bonding',
            definition: 'The electrostatic force of attraction between a partially positive hydrogen atom of one molecule and a highly electronegative atom (N, O, F) of another molecule.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-4-sq1',
            question: 'Why does ice float on water?',
            answer: 'Due to extensive hydrogen bonding, water expands on freezing forming an open hexagonal structure with empty spaces, making ice less dense than liquid water.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-4-lq1',
            question: 'Explain Ionic Bond with the example of Sodium Chloride (NaCl).',
            answer: 'Na (2,8,1) loses 1 electron to become Na+ (2,8); Cl (2,8,7) gains 1 electron to become Cl- (2,8,8). Strong electrostatic attraction forms NaCl crystal lattice.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 4.2',
            title: 'Polar vs Non-Polar Covalent Bond',
            solutionSummary: 'Based on electronegativity difference.',
            steps: ['Non-polar: equal sharing between similar atoms (H2, Cl2).', 'Polar: unequal sharing due to EN difference (HCl, H2O).'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-4-m1',
            question: 'Which molecule has a triple covalent bond?',
            options: ['O2', 'N2', 'Cl2', 'H2O'],
            correctIndex: 1,
            explanation: 'Nitrogen atoms share three pairs of electrons (N≡N) to complete their octets.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Rawalpindi', type: 'Long', question: 'Explain Coordinate Covalent Bond with NH4+ example.' },
        ],
        lectures: [
          {
            id: 'chem-4-lec1',
            title: 'Chemical Bonding & Hydrogen Bonding',
            duration: '30 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Ionic & Covalent', 'Dative Bond', 'Dipole-Dipole & H-Bonding'],
            keyTakeaways: ['Draw dot & cross diagrams cleanly', 'Know why ionic solids conduct in molten/aqueous form'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 4 Structure of Molecules',
          },
        ],
      },
      {
        id: 'chem-5',
        number: 5,
        title: 'Physical States of Matter',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Boyle’s Law', 'Charles’s Law', 'Evaporation & Vapour Pressure', 'Boiling Point', 'Allotropy'],
        deletedTopics: ['Liquid Crystals & Blood Pressure Measurement'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–9 Marks',
        notes: [
          {
            heading: 'Gas Laws & Liquid Properties',
            points: [
              'Boyle’s Law (1662): V ∝ 1/P at constant T => P1V1 = P2V2.',
              'Charles’s Law (1787): V ∝ T at constant P => V1/T1 = V2/T2 (T in Kelvin).',
              'Absolute Zero = -273.15°C (0 K).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Allotropy',
            definition: 'The existence of an element in more than one crystalline forms in the same physical state.',
            formulaOrExample: 'Carbon: Diamond, Graphite, Buckyballs',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-5-sq1',
            question: 'Why does evaporation cause cooling?',
            answer: 'During evaporation, high-energy molecules escape from the liquid surface, lowering the average kinetic energy of the remaining molecules and thus lowering temperature.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-5-lq1',
            question: 'State and verify Boyle’s Law experimentally.',
            answer: 'State Boyle’s Law (P1V1 = P2V2 at constant T) and show cylinder-piston experiment doubling pressure halves volume.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 5.2',
            title: 'Boyle’s Law Volume Conversion',
            solutionSummary: 'Gas of 800 cm³ at 760 mmHg compressed to 1520 mmHg.',
            steps: ['P1V1 = P2V2 -> V2 = (760 × 800) / 1520 = 400 cm³.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-5-m1',
            question: 'Standard atmospheric pressure at sea level is:',
            options: ['760 atm', '760 mmHg', '101.325 mmHg', '1 torr'],
            correctIndex: 1,
            explanation: '1 atm = 760 mmHg = 760 torr = 101325 Pa.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2023', board: 'BISE Lahore', type: 'Long', question: 'State Charles’s Law and explain its experimental verification.' },
        ],
        lectures: [
          {
            id: 'chem-5-lec1',
            title: 'Boyle’s Law, Charles’s Law & Vapour Pressure',
            duration: '27 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Gas Laws Numericals', 'Evaporation Factors', 'Boiling Point'],
            keyTakeaways: ['Always convert °C to Kelvin in Gas Law numericals'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 5 Physical States of Matter',
          },
        ],
      },
      {
        id: 'chem-6',
        number: 6,
        title: 'Solutions',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Saturated, Unsaturated, Supersaturated Solutions', 'Concentration Units (% & Molarity)', 'Solubility & General Principle', 'Suspension vs Colloid'],
        deletedTopics: ['Tyndall Effect Extended Lab History'],
        estimatedTime: '3 hrs',
        boardWeightage: '9–11 Marks',
        notes: [
          {
            heading: 'Molarity & Solubility',
            points: [
              'Molarity (M) = Moles of solute / Volume of solution in dm³ = (Mass of solute / Molar mass) × (1000 / Volume in cm³).',
              'General Principle of Solubility: "Like dissolves like" (polar dissolves polar, non-polar dissolves non-polar).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Molarity',
            definition: 'The number of moles of solute dissolved in one dm³ of solution.',
            formulaOrExample: 'M = n / V(dm³)',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-6-sq1',
            question: 'Differentiate between Solution and Colloid using Tyndall Effect.',
            answer: 'True solutions have tiny particles (< 1 nm) that do not scatter light (no Tyndall effect), whereas colloids have larger particles (1–1000 nm) that scatter light showing the Tyndall effect.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-6-lq1',
            question: 'Explain the factors affecting Solubility (Solute-solvent interaction & Temperature).',
            answer: 'Explain "Like dissolves like" with NaCl in water vs naphthalene in benzene, plus endothermic/exothermic temperature effects on solubility.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Numerical 6.3',
            title: 'Molarity of NaOH Solution',
            solutionSummary: 'Find molarity when 20 g NaOH is dissolved in 500 cm³ solution.',
            steps: ['Molar mass NaOH = 40 g/mol.', 'M = (20/40) × (1000/500) = 0.5 × 2 = 1.0 M.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-6-m1',
            question: 'Fog is an example of a:',
            options: ['True solution', 'Colloid', 'Suspension', 'Alloy'],
            correctIndex: 1,
            explanation: 'Fog is a colloid (liquid droplets dispersed in gas).',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Gujranwala', type: 'Short', question: 'Define Supersaturated solution.' },
        ],
        lectures: [
          {
            id: 'chem-6-lec1',
            title: 'Molarity Numericals, Solubility & Colloids',
            duration: '29 min',
            instructor: 'Prof. Usman Malik',
            topics: ['% w/w and % v/v', 'Molarity Formula', 'Tyndall Effect'],
            keyTakeaways: ['Master dilution formula M1V1 = M2V2', 'Compare Solution, Colloid, Suspension table'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 6 Solutions',
          },
        ],
      },
      {
        id: 'chem-7',
        number: 7,
        title: 'Electrochemistry',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Oxidation & Reduction', 'Rules for Oxidation State', 'Electrolytic & Galvanic Cells', 'Electrolysis of Water & Brine', 'Corrosion & Rusting Prevention'],
        deletedTopics: ['Manufacture of Sodium Metal in Down’s Cell (Optional in some schemes)'],
        estimatedTime: '4 hrs',
        boardWeightage: '10–12 Marks',
        notes: [
          {
            heading: 'Redox Reactions & Cells',
            points: [
              'Oxidation = loss of electrons / gain of oxygen / increase in oxidation number.',
              'Reduction = gain of electrons / loss of oxygen / decrease in oxidation number.',
              'In Galvanic (Daniel) Cell, Zn is anode (oxidation) and Cu is cathode (reduction).',
              'Electroplating & Galvanizing (coating with zinc) prevent rusting of iron.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Electrolyte',
            definition: 'Substances that can conduct electricity in their aqueous solutions or molten states due to presence of free ions.',
            formulaOrExample: 'Strong: NaCl, HCl | Weak: CH3COOH',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-7-sq1',
            question: 'Why is galvanizing effective in protecting iron from rusting even if scratched?',
            answer: 'Zinc is more reactive than iron, so it acts as a sacrificial anode and oxidizes itself instead of iron.',
            tag: 'Conceptual',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-7-lq1',
            question: 'Describe the construction and working of Daniel (Galvanic) Cell.',
            answer: 'Explain Zn half-cell in ZnSO4, Cu half-cell in CuSO4, salt bridge (KCl), anode oxidation Zn -> Zn²⁺ + 2e⁻, cathode reduction Cu²⁺ + 2e⁻ -> Cu.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 7.3',
            title: 'Find Oxidation Number of S in H2SO4',
            solutionSummary: 'Sum of oxidation numbers in neutral molecule = 0.',
            steps: ['2(+1) + S + 4(-2) = 0', '2 + S - 8 = 0 -> S = +6.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-7-m1',
            question: 'Which metal is used for galvanizing iron?',
            options: ['Copper', 'Zinc', 'Tin', 'Chromium'],
            correctIndex: 1,
            explanation: 'Coating iron with a thin layer of zinc is called galvanizing.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Long', question: 'Explain Nelson’s Cell for manufacture of NaOH.' },
        ],
        lectures: [
          {
            id: 'chem-7-lec1',
            title: 'Oxidation Numbers, Daniel Cell & Rusting',
            duration: '35 min',
            instructor: 'Prof. Usman Malik',
            topics: ['OIL RIG', 'Oxidation State Rules', 'Nelson’s Cell & Electroplating'],
            keyTakeaways: ['Practice oxidation number problems', 'Know Anode vs Cathode polarity in Electrolytic vs Galvanic cells'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 7 Electrochemistry',
          },
        ],
      },
      {
        id: 'chem-8',
        number: 8,
        title: 'Chemical Reactivity',
        smartSyllabusStatus: 'Smart Selected',
        smartSyllabusTopics: ['Metals & Electropositive Character', 'Comparison of Alkali & Alkaline Earth Metals', 'Inertness of Noble Metals', 'Non-Metals & Halogens'],
        deletedTopics: ['Uses of Calcium & Magnesium Industrial Table'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '6–7 Marks',
        notes: [
          {
            heading: 'Metals vs Non-Metals Reactivity',
            points: [
              'Electropositive character increases down a group and decreases across a period.',
              'Alkali metals (Group 1) are soft, highly reactive, and kept in kerosene oil.',
              'Halogens (Group 17) reactivity order: F2 > Cl2 > Br2 > I2.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Electropositivity',
            definition: 'The tendency of a metal atom to lose its valence electrons and form positive ions (cations).',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'chem-8-sq1',
            question: 'Why is Sodium more reactive than Magnesium?',
            answer: 'Sodium has larger atomic size and lower ionization energy (1 valence electron) than Magnesium (2 valence electrons), so it loses its electron more easily.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'chem-8-lq1',
            question: 'Write down the chemical properties of Halogens.',
            answer: 'Explain oxidizing power, reaction with hydrogen (H2 + X2 -> 2HX), reaction with water, methane, and NaOH.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 8.1',
            title: 'Noble Metals Inertness',
            solutionSummary: 'Why gold and platinum do not corrode easily.',
            steps: ['High ionization energy and low tendency to lose electrons make Au, Ag, Pt noble metals.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'chem-8-m1',
            question: 'Which one of the following is the least reactive metal?',
            options: ['Sodium', 'Magnesium', 'Calcium', 'Platinum'],
            correctIndex: 3,
            explanation: 'Platinum is a noble metal and is extremely unreactive.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Multan', type: 'Short', question: 'Write two uses of Silver and Gold.' },
        ],
        lectures: [
          {
            id: 'chem-8-lec1',
            title: 'Metals, Noble Metals & Halogens',
            duration: '21 min',
            instructor: 'Prof. Usman Malik',
            topics: ['Group 1 vs Group 2', 'Gold Purity (Carats)', 'Halogen Reactions'],
            keyTakeaways: ['Remember 24-carat gold = 100% pure', 'Memorize Halogen oxidizing order'],
            youtubeSearchQuery: 'Class 9 Chemistry Chapter 8 Chemical Reactivity',
          },
        ],
      },
    ],
  },

  {
    id: 'computer',
    name: 'Computer Science',
    urduTitle: 'کمپیوٹر سائنس',
    code: 'COMP-9',
    group: 'Science Group',
    accentColor: 'cyan',
    badgeBg: 'bg-cyan-50',
    badgeText: 'text-cyan-700',
    totalMarks: 50,
    objectiveMarks: 10,
    subjectiveMarks: 40,
    practicalMarks: 25,
    description:
      'Complete Class 9 Punjab Board Computer Science (New Syllabus): Problem Solving, Binary System, Computer Networks, Data & Privacy, and Designing Website (HTML).',
    bookInfo: {
      publisher: 'Punjab Curriculum & Textbook Board (PCTB), Lahore',
      mediums: ['English Medium', 'Urdu Medium'],
      edition: 'New Computer Science Edition',
      totalPages: 132,
      officialUrl: 'https://pctb.punjab.gov.pk/E-Books',
    },
    pairingScheme: [
      { section: 'MCQs (10 Marks)', details: '2 MCQs from each of the 5 chapters.' },
      { section: 'Q.2 Short Questions (4/6)', details: 'Ch 1 (3 Qs), Ch 2 (3 Qs).' },
      { section: 'Q.3 Short Questions (4/6)', details: 'Ch 3 (3 Qs), Ch 4 (3 Qs).' },
      { section: 'Q.4 Short Questions (4/6)', details: 'Ch 5 (4 Qs) + General Logic (2 Qs).' },
      { section: 'Long Questions (Attempt 2/3)', details: 'Q.5 (Ch 1), Q.6 (Ch 3), Q.7 (Ch 4 / Ch 5 HTML).' },
    ],
    chapters: [
      {
        id: 'comp-1',
        number: 1,
        title: 'Problem Solving',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Problem Solving Steps', 'Flowcharts & Symbols', 'Algorithms & Efficiency', 'Test Data & Verification/Validation'],
        deletedTopics: ['Trace Table Advanced Matrix Problem'],
        estimatedTime: '3 hrs',
        boardWeightage: '10–12 Marks',
        notes: [
          {
            heading: '5 Steps of Problem Solving & Flowcharts',
            points: [
              '1. Defining a problem -> 2. Understanding a problem (5 Ws) -> 3. Planning a solution (Divide & Conquer, Guess, Act it out, Prototype) -> 4. Candid solutions -> 5. Selecting the best solution.',
              'Flowchart Symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision), Arrow (Flow line).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Algorithm',
            definition: 'A finite set of well-defined, step-by-step instructions to solve a particular problem.',
            isSmartSyllabus: true,
          },
          {
            term: 'Verification vs Validation',
            definition: 'Verification checks if the solution actually solves the same problem it was built for; Validation checks whether the solution is working correctly against test data.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'comp-1-sq1',
            question: 'What is the difference between a Flowchart and an Algorithm?',
            answer: 'A flowchart is a graphical representation of steps using standard symbols, whereas an algorithm is a step-by-step textual description written in simple natural language.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'comp-1-lq1',
            question: 'Explain the importance of Flowcharts and describe all standard Flowchart symbols with diagrams.',
            answer: 'Explain Terminal (Oval), Input/Output (Parallelogram), Processing (Rectangle), Decision (Diamond), Flow lines, and Connector (Circle).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 1.2',
            title: 'Algorithm to Find Largest of Three Numbers',
            solutionSummary: 'Step-by-step comparison algorithm.',
            steps: ['Step 1: Start', 'Step 2: Input n0, n1, n2', 'Step 3: Set large = n0', 'Step 4: If n1 > large then large = n1', 'Step 5: If n2 > large then large = n2', 'Step 6: Output large', 'Step 7: Stop.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'comp-1-m1',
            question: 'Which symbol is used in a flowchart to represent decision making?',
            options: ['Rectangle', 'Oval', 'Diamond', 'Parallelogram'],
            correctIndex: 2,
            explanation: 'A diamond shape represents conditional branching (Yes/No or True/False decisions).',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Long', question: 'Write an algorithm and draw a flowchart to find factorial of a number.' },
        ],
        lectures: [
          {
            id: 'comp-1-lec1',
            title: 'Flowcharts, Algorithms & Trace Tables',
            duration: '27 min',
            instructor: 'Sir Saad Naveed',
            topics: ['5 Ws of Problem', 'Flowchart Symbols', 'Boundary & Invalid Test Data'],
            keyTakeaways: ['Draw flowchart symbols neatly in board exam', 'Memorize Verification vs Validation'],
            youtubeSearchQuery: 'Class 9 Computer Science Chapter 1 Problem Solving',
          },
        ],
      },
      {
        id: 'comp-2',
        number: 2,
        title: 'Binary System',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Number Systems (Decimal, Binary, Hexadecimal)', 'Number Conversions', 'Memory Units & ASCII', 'Boolean Algebra & Truth Tables'],
        deletedTopics: ['Extended Logic Gate Circuit Diagrams'],
        estimatedTime: '3.5 hrs',
        boardWeightage: '10–12 Marks',
        notes: [
          {
            heading: 'Number Conversions & Boolean Logic',
            points: [
              'Binary (Base 2: 0,1), Decimal (Base 10: 0–9), Hexadecimal (Base 16: 0–9, A–F).',
              'Memory: 1 Byte = 8 bits; 1 KB = 1024 Bytes; 1 MB = 1024 KB; 1 GB = 1024 MB.',
              'Boolean Operators: AND (conjunction), OR (disjunction), NOT (negation).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Volatile vs Non-Volatile Memory',
            definition: 'Volatile memory (RAM) loses its data when power is turned off; Non-volatile memory (ROM, Hard Drive, USB) retains data permanently without power.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'comp-2-sq1',
            question: 'Convert (45)₁₀ into Binary.',
            answer: 'Divide 45 successively by 2: 45/2 = 22 R1, 22/2 = 11 R0, 11/2 = 5 R1, 5/2 = 2 R1, 2/2 = 1 R0, 1/2 = 0 R1. Reading bottom-up: (101101)₂.',
            tag: 'Exercise Q',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'comp-2-lq1',
            question: 'Explain Truth Tables for AND, OR, and NOT Boolean operators.',
            answer: 'Construct complete 2-variable truth tables for AND (true only if both true), OR (true if any true), and 1-variable NOT (inverts truth value).',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 2.3',
            title: 'Convert Hexadecimal (A2B)₁₆ to Binary',
            solutionSummary: 'Replace each hex digit with 4-bit binary.',
            steps: ['A (10) = 1010', '2 = 0010', 'B (11) = 1011', 'Result = (101000101011)₂.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'comp-2-m1',
            question: 'In Hexadecimal system, the letter C represents decimal value:',
            options: ['10', '11', '12', '13'],
            correctIndex: 2,
            explanation: 'A=10, B=11, C=12, D=13, E=14, F=15.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Gujranwala', type: 'Short', question: 'Differentiate between Bit and Byte. How many bytes are in 2 KB?' },
        ],
        lectures: [
          {
            id: 'comp-2-lec1',
            title: 'Binary, Hexadecimal & Boolean Truth Tables',
            duration: '32 min',
            instructor: 'Sir Saad Naveed',
            topics: ['Base 2, 10, 16', 'ASCII Encoding', 'Laws of Boolean Algebra'],
            keyTakeaways: ['Master 4-bit grouping for Hex-Binary', 'Memorize Commutative, Associative, Distributive laws'],
            youtubeSearchQuery: 'Class 9 Computer Science Chapter 2 Binary System',
          },
        ],
      },
      {
        id: 'comp-3',
        number: 3,
        title: 'Networks',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Client-Server Model', 'Network Topologies', 'TCP/IP Model Layers', 'HTTP, FTP, SMTP Protocols', 'IPv4 vs IPv6 & Routing'],
        deletedTopics: ['Legacy Token Ring Cabling Specs'],
        estimatedTime: '3 hrs',
        boardWeightage: '10–12 Marks',
        notes: [
          {
            heading: 'Topologies & TCP/IP Layers',
            points: [
              'Topologies: Bus, Star (uses central hub/switch), Ring, Mesh (highest reliability).',
              'TCP/IP 5 Layers: Application, Transport, Network, Data Link, Physical.',
              'IPv4 uses 32 bits (4 octets); IPv6 uses 128 bits (8 hexadecimal groups).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Protocol',
            definition: 'A formal set of rules and standards that governs data communication between devices over a network.',
            formulaOrExample: 'HTTP (Web), FTP (Files), SMTP (Email)',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'comp-3-sq1',
            question: 'Differentiate between Static IP and Dynamic IP.',
            answer: 'A Static IP address remains fixed for a device over time, whereas a Dynamic IP address is temporarily assigned by a DHCP server each time the device connects.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'comp-3-lq1',
            question: 'Explain Star, Ring, Bus, and Mesh Network Topologies with advantages.',
            answer: 'Describe layout, central hub/backbone/closed loop/full connections, fault tolerance, and cabling cost for each topology.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 3.2',
            title: 'Role of Router in Packet Forwarding',
            solutionSummary: 'How routers connect multiple networks using routing tables.',
            steps: ['Router reads destination IP of packet.', 'Checks routing table for best path.', 'Forwards packet toward next hop.'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'comp-3-m1',
            question: 'Which protocol is used for transferring files over the internet?',
            options: ['SMTP', 'HTTP', 'FTP', 'DHCP'],
            correctIndex: 2,
            explanation: 'FTP (File Transfer Protocol) transfers files between client and server.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Long', question: 'Describe the layers of TCP/IP model.' },
        ],
        lectures: [
          {
            id: 'comp-3-lec1',
            title: 'Topologies, TCP/IP & IP Addressing',
            duration: '29 min',
            instructor: 'Sir Saad Naveed',
            topics: ['Star vs Mesh', 'TCP/IP Protocols', 'IPv4 vs IPv6'],
            keyTakeaways: ['Remember 32-bit IPv4 vs 128-bit IPv6', 'Know HTTP, FTP, SMTP roles'],
            youtubeSearchQuery: 'Class 9 Computer Science Chapter 3 Networks',
          },
        ],
      },
      {
        id: 'comp-4',
        number: 4,
        title: 'Data and Privacy',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['Ethical Issues (Piracy, Plagiarism)', 'Encryption & Ciphers (Caesar, Vigenère)', 'Symmetric vs Asymmetric Keys', 'Cybercrime & Phishing'],
        deletedTopics: ['Patent Case Study Long Essay'],
        estimatedTime: '2.5 hrs',
        boardWeightage: '8–10 Marks',
        notes: [
          {
            heading: 'Data Security & Cryptography',
            points: [
              'Confidentiality, Integrity, Availability (CIA Triad).',
              'Caesar Cipher shifts each letter by a fixed key k; Vigenère Cipher uses a keyword.',
              'Software Piracy types: Softlifting, Client-server overuse, Hard-disk loading, Counterfeiting, Online piracy.',
            ],
          },
        ],
        definitions: [
          {
            term: 'Phishing',
            definition: 'A cyber attack where attackers send fraudulent emails or messages disguised as reputable sources to steal sensitive data like passwords or credit card numbers.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'comp-4-sq1',
            question: 'What is a CAPTCHA and why is it used?',
            answer: 'CAPTCHA stands for Completely Automated Public Turing test to tell Computers and Humans Apart; it prevents automated bots from abusing websites.',
            tag: 'Exercise Q',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'comp-4-lq1',
            question: 'Explain Software Piracy and its five major types.',
            answer: 'Define unauthorized copying/distribution of copyrighted software and explain softlifting, client-server overuse, hard-disk loading, counterfeiting, and online piracy.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 4.1',
            title: 'Encrypt "PAKISTAN" using Caesar Cipher (Shift = 3)',
            solutionSummary: 'Shift each letter 3 places forward in alphabet.',
            steps: ['P->S, A->D, K->N, I->L, S->V, T->W, A->D, N->Q', 'Ciphertext: SDNLWWDQ (with T->W, S->V => SDNLVDQ? Wait: S+3=V, T+3=W, A+3=D, N+3=Q -> SDNLVWDQ).'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'comp-4-m1',
            question: 'Which cipher uses a substitution key table along with a keyword?',
            options: ['Caesar Cipher', 'Vigenère Cipher', 'Random Cipher', 'Binary Cipher'],
            correctIndex: 1,
            explanation: 'Vigenère cipher uses a 26×26 Vigenère table and a repeating keyword.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Rawalpindi', type: 'Short', question: 'Write three characteristics of a good password.' },
        ],
        lectures: [
          {
            id: 'comp-4-lec1',
            title: 'Cybersecurity, Encryption & Ethics',
            duration: '24 min',
            instructor: 'Sir Saad Naveed',
            topics: ['Piracy Types', 'Caesar & Vigenère', 'DoS & Phishing Attacks'],
            keyTakeaways: ['Practice Caesar cipher shifts', 'Distinguish Symmetric vs Asymmetric encryption'],
            youtubeSearchQuery: 'Class 9 Computer Science Chapter 4 Data and Privacy',
          },
        ],
      },
      {
        id: 'comp-5',
        number: 5,
        title: 'Designing Website (HTML)',
        smartSyllabusStatus: 'Full Included',
        smartSyllabusTopics: ['HTML Tags & Document Structure', 'Headings, Paragraphs & Formatting', 'Lists (Ordered & Unordered)', 'Images & Hyperlinks', 'HTML Tables'],
        deletedTopics: ['Frameset Legacy Tag'],
        estimatedTime: '3 hrs',
        boardWeightage: '8–10 Marks',
        notes: [
          {
            heading: 'Essential HTML5 Structure & Tags',
            points: [
              'Basic skeleton: <!DOCTYPE html><html><head><title>...</title></head><body>...</body></html>.',
              'Paired tags have opening and closing tags (<h1>...</h1>, <p>...</p>); Singular/empty tags do not (<br>, <hr>, <img>).',
              'Hyperlinks: <a href="url">Text</a>; Images: <img src="img.jpg" alt="desc">.',
              'Tables use <table>, <tr> (row), <th> (header), <td> (data).',
            ],
          },
        ],
        definitions: [
          {
            term: 'Hypertext',
            definition: 'Text displayed on a computer screen with references (hyperlinks) to other text or documents that the reader can immediately access.',
            isSmartSyllabus: true,
          },
        ],
        shortQuestions: [
          {
            id: 'comp-5-sq1',
            question: 'Differentiate between Paired Tags and Singular Tags in HTML.',
            answer: 'Paired (container) tags require both start and end tags like <p>...</p>, whereas singular (empty) tags have no closing tag like <br> or <hr>.',
            tag: 'BISE Repeated',
            isSmartSyllabus: true,
          },
        ],
        longQuestions: [
          {
            id: 'comp-5-lq1',
            question: 'Write HTML code to create a 3x3 Student Marks Table with Rowspan/Colspan.',
            answer: 'Use <table>, <tr>, <th> for Roll No, Name, Marks, and <td> rows with border="1" and colspan/rowspan attributes.',
            tag: 'Important',
            isSmartSyllabus: true,
          },
        ],
        solvedExercises: [
          {
            exerciseNumber: 'Ex 5.4',
            title: 'Create Ordered & Unordered List in HTML',
            solutionSummary: 'Using <ol> and <ul> tags.',
            steps: ['<ol><li>Physics</li><li>Chemistry</li></ol>', '<ul><li>Biology</li><li>Computer</li></ul>'],
            isSmartSyllabus: true,
          },
        ],
        mcqs: [
          {
            id: 'comp-5-m1',
            question: 'Which HTML tag creates the largest heading?',
            options: ['<h6>', '<head>', '<h1>', '<header>'],
            correctIndex: 2,
            explanation: '<h1> is the highest-level (largest) heading, down to <h6>.',
            isSmartSyllabus: true,
          },
        ],
        pastPaperQuestions: [
          { year: '2024', board: 'BISE Lahore', type: 'Short', question: 'Write HTML code to insert an image with width 200 and height 150.' },
        ],
        lectures: [
          {
            id: 'comp-5-lec1',
            title: 'HTML Tags, Lists, Hyperlinks & Tables',
            duration: '26 min',
            instructor: 'Sir Saad Naveed',
            topics: ['Document Structure', 'Formatting Tags', 'Tables & Attributes'],
            keyTakeaways: ['Practice writing clean HTML tags on paper for board exam'],
            youtubeSearchQuery: 'Class 9 Computer Science Chapter 5 Designing Website HTML',
          },
        ],
      },
    ],
  },
];
