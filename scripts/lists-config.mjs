// Copy and word-pool rules for the programmatic word-list pages (built by build-lists.mjs).
// `pool` filters data/corpus.json: exams = EXAM tags (topic or overlay), topics = [field, topic] pairs.
// `group` = how the list is split into sections: 'pos' (by part of speech) or 'topic' (by corpus topic).
// Copy rules: no em dashes, no rating or outcome claims, Lexfall teaches vocabulary, not the exam.

const ETS = 'ETS';
const CAMBRIDGE = 'Cambridge University Press &amp; Assessment';

export const LISTS = [
  // ---------------------------------------------------------------- exams
  {
    slug: 'toefl-vocabulary-list', eyebrow: 'TOEFL', ct: 'web_lp_toefl',
    title: 'TOEFL Vocabulary List: Academic Words for the iBT',
    h1: 'TOEFL Vocabulary List: Academic Words for the iBT',
    desc: 'A TOEFL iBT vocabulary list of academic words from lectures and reading passages, each with a clear definition and a real example sentence.',
    lede: 'TOEFL reading passages and lectures are drawn from university subjects. The words that slow you down are the academic ones, and they can be learned ahead of time.',
    intro: [
      'The TOEFL iBT is built around the English of a university campus. Reading passages and lectures come from subjects like biology, geology, history and economics, and the questions often turn on a single word: what <em>attest</em> means in context, or why an author called a pattern <em>cyclical</em> rather than repeated.',
      'You do not need the specialist terms of every discipline. You need the academic words that carry an explanation from one sentence to the next: the verbs that describe evidence, the nouns that name a process, the adjectives that qualify a claim. Those are the words below, each with a definition and an example sentence of the kind you meet in a passage.',
    ],
    pool: { exams: ['TOEFL'] }, group: 'pos',
    owner: `TOEFL is a registered trademark of ${ETS}.`,
    cta: 'Learn the academic words TOEFL passages are built on, a few a day.',
  },
  {
    slug: 'toeic-vocabulary-list', eyebrow: 'TOEIC', ct: 'web_lp_toeic',
    title: 'TOEIC Vocabulary List: Workplace English Words',
    h1: 'TOEIC Vocabulary List: Workplace English Words',
    desc: 'A TOEIC vocabulary list of the workplace words that appear in Listening and Reading: offices, contracts, travel, purchasing and meetings, with examples.',
    lede: 'TOEIC tests English as it is used at work. The vocabulary is practical, repetitive and very learnable: invoices, quotations, itineraries and the verbs around them.',
    intro: [
      'The TOEIC Listening and Reading test is set in everyday working life: emails between colleagues, notices about a delayed shipment, a manager rescheduling a meeting, a supplier sending a quotation. Most of the difficulty is vocabulary. If you know what <em>supersede</em>, <em>reimburse</em> or <em>tentative</em> mean, many questions answer themselves.',
      'The words below come from those settings. They are grouped by part of speech so you can see the verbs that do the work in a business email next to the nouns that name the documents and roles around them.',
    ],
    pool: { exams: ['TOEIC'] }, group: 'pos', allowB2: true,
    owner: `TOEIC is a registered trademark of ${ETS}.`,
    cta: 'Build the workplace vocabulary TOEIC is written in, a few words a day.',
  },
  {
    slug: 'plab-vocabulary', eyebrow: 'PLAB', ct: 'web_lp_plab',
    title: 'PLAB Vocabulary: Clinical English for UK Practice',
    h1: 'PLAB Vocabulary: Clinical English for UK Practice',
    desc: 'Clinical vocabulary for PLAB 1 and PLAB 2: the conditions, signs, procedures and patient-facing phrases of UK medical practice, each with an example.',
    lede: 'PLAB checks that you can practise safely in the UK. Much of that is clinical knowledge you already have, expressed in the vocabulary of UK practice.',
    intro: [
      'PLAB is the test the General Medical Council uses for many international medical graduates. PLAB 1 is a written paper of clinical scenarios, and PLAB 2 is a practical exam with simulated patients. Neither is an English test, but both are written and spoken in the language of UK medicine, from <em>centile</em> charts to <em>safety-netting</em> advice.',
      'The words below are clinical terms and phrases a UK doctor uses daily: signs and conditions you will read in a stem, procedures you may need to explain, and the plain-language phrases that make a consultation work. Each comes with an example sentence written the way a clinician would say it.',
    ],
    pool: { exams: ['PLAB'] }, group: 'topic', allowB2: true,
    owner: 'PLAB is administered by the General Medical Council.',
    cta: 'Learn the vocabulary of UK clinical practice, a few words a day.',
  },
  {
    slug: 'toles-legal-english-vocabulary', eyebrow: 'TOLES', ct: 'web_lp_toles',
    title: 'TOLES Vocabulary: Legal English Words and Phrases',
    h1: 'TOLES Vocabulary: Legal English Words and Phrases',
    desc: 'Legal English vocabulary for TOLES: contract terms, litigation language and the formal phrases of legal drafting, each with a real example.',
    lede: 'TOLES tests the English lawyers actually write and read. Most of it is technical vocabulary: the terms of a contract, the steps of a dispute and the formal phrases that hold them together.',
    intro: [
      'TOLES (Test of Legal English Skills) is aimed at lawyers and law students who work in English. The tasks are built on the documents of legal practice: contracts, letters before action, court procedure and corporate agreements. A candidate who is sure what <em>irrevocably</em>, <em>bona fide</em> or <em>forthwith</em> mean reads those documents faster and with fewer mistakes.',
      'The words below come from that world. They are grouped by part of speech, and each has an example sentence of the kind you would find in a real clause or letter.',
    ],
    pool: { exams: ['TOLES'] }, group: 'pos', allowB2: true,
    owner: 'TOLES is a trademark of its owner.',
    cta: 'Build your legal English vocabulary, a few terms a day.',
  },
  {
    slug: 'cambridge-c1-advanced-vocabulary', eyebrow: 'Cambridge C1 Advanced', ct: 'web_lp_cae',
    title: 'C1 Advanced (CAE) Vocabulary List with Examples',
    h1: 'C1 Advanced (CAE) Vocabulary List with Examples',
    desc: 'A Cambridge C1 Advanced (CAE) vocabulary list: the adjectives, verbs and nouns that Reading and Use of English and Writing reward, with examples.',
    lede: 'At C1, a good answer and a strong one are often separated by a single word. This list collects the words that do that work.',
    intro: [
      'C1 Advanced tests whether you can use English flexibly and accurately. The Reading and Use of English paper asks you to choose between near-synonyms and to build the right form of a word, and the Writing paper rewards a range of vocabulary used naturally. Knowing that someone feels <em>trepidation</em> rather than just fear, or that a club lacks the <em>wherewithal</em> rather than the money, is the very skill being tested.',
      'The words below are C1-level vocabulary from the Lexfall corpus, grouped by part of speech. Each has a short definition and an example that shows how the word sits in a sentence.',
    ],
    pool: { exams: ['Cambridge C1 Advanced', 'Cambridge C1 (part 2)'] }, group: 'pos', allowB2: true,
    owner: `C1 Advanced is a trademark of ${CAMBRIDGE}.`,
    cta: 'Build a C1-level vocabulary, a few well-chosen words a day.',
  },
  {
    slug: 'cambridge-c2-proficiency-vocabulary', eyebrow: 'Cambridge C2 Proficiency', ct: 'web_lp_cpe',
    title: 'C2 Proficiency (CPE) Vocabulary: Advanced Words',
    h1: 'C2 Proficiency (CPE) Vocabulary: Advanced Words',
    desc: 'A Cambridge C2 Proficiency (CPE) vocabulary list of advanced, nuanced words and idiomatic phrases, each with a definition and example sentence.',
    lede: 'C2 is about nuance: choosing the word that is just right in register and shade of meaning. That depends on a deep, specific vocabulary.',
    intro: [
      'C2 Proficiency is the highest Cambridge English qualification. The texts are literary, journalistic and academic, and the tasks test fine distinctions: the gap between <em>disdain</em> and plain dislike, or between a remark that is <em>acerbic</em> and one that is merely blunt. Candidates at this level already speak well. What separates them is the depth of their vocabulary.',
      'The words below are advanced vocabulary from the Lexfall corpus, the kind that appears in C2 reading and that lifts C2 writing. They are grouped by part of speech, each with an example sentence.',
    ],
    pool: { exams: ['Cambridge C2 Proficiency', 'Cambridge C2 (part 2)'] }, group: 'pos',
    owner: `C2 Proficiency is a trademark of ${CAMBRIDGE}.`,
    cta: 'Build the depth of vocabulary C2 demands, a few words a day.',
  },
  {
    slug: 'pte-academic-vocabulary', eyebrow: 'PTE Academic', ct: 'web_lp_pte',
    title: 'PTE Academic Vocabulary List with Examples',
    h1: 'PTE Academic Vocabulary List with Examples',
    desc: 'A PTE Academic vocabulary list of academic words for reading, writing and speaking tasks, each with a clear definition and example sentence.',
    lede: 'PTE Academic is computer-scored, and vocabulary runs through almost every task: reading fill-in-the-blanks, summaries, essays and retelling a lecture.',
    intro: [
      'PTE Academic is taken by students and visa applicants who need to show academic English. Many of its tasks are integrated: you read or listen, then write or speak about what you understood. Vocabulary decides both halves. You need to recognise an academic word in a passage, and then use it accurately in your own answer.',
      'The words below are academic vocabulary from the Lexfall corpus, grouped by part of speech. They are the words that describe research, argument and change, each with an example sentence.',
    ],
    pool: { exams: ['PTE Academic'] }, group: 'pos', allowB2: true,
    owner: 'PTE Academic is a trademark of Pearson.',
    cta: 'Build the academic vocabulary PTE draws on, a few words a day.',
  },
  {
    slug: 'duolingo-english-test-vocabulary', eyebrow: 'Duolingo English Test', ct: 'web_lp_det',
    title: 'Duolingo English Test Vocabulary: Words to Know',
    h1: 'Duolingo English Test Vocabulary: Words to Know',
    desc: 'Vocabulary for the Duolingo English Test: advanced words for the read-and-select, writing and speaking tasks, each with a definition and example.',
    lede: 'The Duolingo English Test is adaptive: the better you do, the harder the words get. A wider vocabulary is the most direct way to keep climbing.',
    intro: [
      'The Duolingo English Test is an online, adaptive exam. In tasks like read and select you see a list of words and decide which are real English, and the writing and speaking tasks reward a wide range of vocabulary. Because the test adapts, the words get rarer as you improve, so a strong score depends on knowing words like <em>analogous</em>, <em>intricate</em> and <em>unnerving</em> well.',
      'The words below are advanced vocabulary from the Lexfall corpus, grouped by part of speech, each with a definition and an example sentence you could use as a model.',
    ],
    pool: { exams: ['Duolingo English Test'] }, group: 'pos',
    owner: 'Duolingo English Test is a trademark of Duolingo, Inc.',
    cta: 'Grow the vocabulary an adaptive test rewards, a few words a day.',
  },
  {
    slug: 'linguaskill-business-vocabulary', eyebrow: 'Linguaskill Business', ct: 'web_lp_linguaskill',
    title: 'Linguaskill Business Vocabulary List',
    h1: 'Linguaskill Business Vocabulary List',
    desc: 'Business English vocabulary for Linguaskill Business: management, finance, HR and operations words, each with a definition and a workplace example.',
    lede: 'Linguaskill Business measures the English of working life. The vocabulary is the language of meetings, reports, hiring and budgets.',
    intro: [
      'Linguaskill Business is an online, adaptive test from Cambridge for people who use English at work. Its reading, listening, writing and speaking tasks are set in business: a report on <em>absenteeism</em>, a discussion about cost allocation, an email about a new hire. Getting the vocabulary right is what makes those tasks feel easy rather than slow.',
      'The words below are business vocabulary from the Lexfall corpus, grouped by area so you can see the language of each part of a company.',
    ],
    pool: { exams: ['Linguaskill Business'] }, group: 'topic', allowB2: true,
    owner: `Linguaskill is a trademark of ${CAMBRIDGE}.`,
    cta: 'Build the business vocabulary you use at work, a few words a day.',
  },
  {
    slug: 'michigan-ecpe-vocabulary', eyebrow: 'Michigan ECPE', ct: 'web_lp_ecpe',
    title: 'Michigan ECPE Vocabulary: C2 Words with Examples',
    h1: 'Michigan ECPE Vocabulary: C2 Words with Examples',
    desc: 'A Michigan ECPE vocabulary list of C2-level words for the GVR section, writing and speaking, each with a definition and example sentence.',
    lede: 'The ECPE tests English at proficiency level, and its grammar, vocabulary and reading section asks you to choose the right word. That is a vocabulary skill.',
    intro: [
      'The Examination for the Certificate of Proficiency in English (ECPE) is a C2-level exam. Its GVR section combines grammar, cloze, vocabulary and reading, and many items come down to choosing the one word that fits both the meaning and the register of a sentence. The writing and speaking sections reward the same precision.',
      'The words below are proficiency-level vocabulary from the Lexfall corpus, grouped by part of speech, each with an example sentence that shows the word in use.',
    ],
    pool: { exams: ['Michigan ECPE'] }, group: 'pos',
    owner: 'ECPE is a trademark of Michigan Language Assessment.',
    cta: 'Build proficiency-level vocabulary, a few words a day.',
  },

  // ---------------------------------------------------------------- topics
  {
    slug: 'nursing-english-vocabulary', eyebrow: 'Nursing', ct: 'web_lp_nursing',
    title: 'Nursing English Vocabulary: Words for the Ward',
    h1: 'Nursing English Vocabulary: Words for the Ward',
    desc: 'English vocabulary for nurses: nursing care, handover and SBAR, and mental health nursing terms, each with a definition and a ward-style example.',
    lede: 'Nursing English is specific: the words of observations, handover and care plans. Knowing them makes every shift, and every exam, easier.',
    intro: [
      'A nurse working in English needs two vocabularies. One is clinical: the terms for observations, wounds, medications and care plans. The other is communicative: the phrases for a clear handover, for reassuring an anxious patient, for escalating a concern. Both matter for the OET and for the ward itself.',
      'The words below come from nursing care, handover and SBAR, and mental health nursing in the Lexfall corpus. Each has an example sentence written the way it would be said or charted on a real shift.',
    ],
    pool: { topics: [['med', 'Nursing'], ['med', 'Nursing care'], ['med', 'Mental health nursing'], ['med', 'US nursing English'], ['med', 'Handover & SBAR'], ['med', 'Clinical handover'], ['med', 'Patient care']] },
    group: 'topic', allowB2: true,
    cta: 'Learn the English of nursing, a few words a shift.',
  },
  {
    slug: 'pharmacology-vocabulary', eyebrow: 'Pharmacology', ct: 'web_lp_pharma',
    title: 'Pharmacology Vocabulary: Drug Terms in English',
    h1: 'Pharmacology Vocabulary: Drug Terms in English',
    desc: 'Pharmacology and pharmacy vocabulary in English: drug actions, dosing, interactions and adverse effects, each with a definition and clinical example.',
    lede: 'Prescribing, dispensing and explaining medicines all run on a specialist vocabulary. Small differences in a word can mean large differences for a patient.',
    intro: [
      'Pharmacology English covers how drugs act, how they are dosed and how they go wrong: half-life and clearance, contraindications and interactions, titration and tapering. Doctors, nurses and pharmacists who trained in another language often know the concepts perfectly and still hesitate over the English term.',
      'The words below are pharmacology and pharmacy practice terms from the Lexfall corpus, each with an example sentence of the kind you would read on a drug chart or say to a patient.',
    ],
    pool: { topics: [['med', 'Pharmacology'], ['med', 'Pharmacy'], ['med', 'Pharmacy practice'], ['med', 'Medications']] },
    group: 'topic', allowB2: true,
    cta: 'Build your pharmacology vocabulary, a few terms a day.',
  },
  {
    slug: 'oet-letter-writing-vocabulary', eyebrow: 'OET Writing', ct: 'web_lp_oet_letter',
    title: 'OET Letter Writing Vocabulary: Referral Phrases',
    h1: 'OET Letter Writing Vocabulary: Referral Phrases',
    desc: 'Vocabulary for the OET Writing sub-test: the formal phrases of referral, discharge and transfer letters, each with a definition and example.',
    lede: 'The OET Writing task is a professional letter. The vocabulary that makes it read like a clinician wrote it is small, specific and learnable.',
    intro: [
      'In the OET Writing sub-test you turn case notes into a letter: usually a referral, a discharge or a transfer. The assessors look for a letter a colleague could act on, written in the right register. That depends on a set of phrases that recur in every good letter: how you open, how you summarise a history, how you state what you are asking for.',
      'The words and phrases below come from the OET letter-writing and referral topics in the Lexfall corpus, each with an example sentence written as it would appear in a real letter.',
    ],
    pool: { topics: [['med', 'OET letter-writing'], ['med', 'Referral & discharge letters'], ['med', 'Referral writing']] },
    group: 'pos', allowB2: true,
    owner: 'OET is a trademark of Cambridge Boxhill Language Assessment.',
    cta: 'Learn the language of a professional clinical letter, a few phrases a day.',
  },
  {
    slug: 'dental-english-vocabulary', eyebrow: 'Dentistry', ct: 'web_lp_dental',
    title: 'Dental English Vocabulary for Dentists',
    h1: 'Dental English Vocabulary for Dentists',
    desc: 'English vocabulary for dentists and dental nurses: procedures, conditions and patient-facing phrases, each with a definition and a chairside example.',
    lede: 'Dentistry has its own English: the names of procedures and conditions, and the plain words that help a nervous patient in the chair.',
    intro: [
      'Dentists who trained outside the English-speaking world usually know the science in depth. What takes practice is the English of the surgery: the correct clinical term for a finding when you write the notes, and the simpler words you use to explain the same thing to the patient.',
      'The words below are dentistry terms from the Lexfall corpus, each with an example sentence written the way it would be said chairside or recorded in a chart.',
    ],
    pool: { topics: [['med', 'Dentistry']] }, group: 'pos', allowB2: true,
    cta: 'Build your dental English, a few terms a day.',
  },
  {
    slug: 'contract-law-vocabulary', eyebrow: 'Contract law', ct: 'web_lp_contracts',
    title: 'Contract Law Vocabulary: Legal English Terms',
    h1: 'Contract Law Vocabulary: Legal English Terms',
    desc: 'Contract law vocabulary in English: formation, terms, breach and remedies, plus the formal drafting phrases of commercial agreements, with examples.',
    lede: 'Contracts are where legal English is at its most careful. A single word in a clause can move risk from one party to the other.',
    intro: [
      'Contract law vocabulary runs from formation (offer, acceptance, consideration) through the terms themselves (warranties, indemnities, conditions precedent) to what happens when things go wrong: breach, rescission, damages. On top of that sits the drafting language of commercial agreements, the <em>time is of the essence</em> and <em>force majeure</em> wording that non-native lawyers often find hardest.',
      'The words below are contract law terms from the Lexfall corpus, grouped by part of speech, each with an example sentence written the way a clause or advice note would use it.',
    ],
    pool: { topics: [['law', 'Contracts']] }, group: 'pos',
    cta: 'Build your contract law vocabulary, a few terms a day.',
  },
  {
    slug: 'criminal-law-vocabulary', eyebrow: 'Criminal law', ct: 'web_lp_criminal',
    title: 'Criminal Law Vocabulary: English Legal Terms',
    h1: 'Criminal Law Vocabulary: English Legal Terms',
    desc: 'Criminal law vocabulary in English: offences, defences, procedure and sentencing terms, each with a clear definition and example sentence.',
    lede: 'Criminal law English covers the whole life of a case, from the offence itself to the verdict and the sentence. Each stage has its own fixed terms.',
    intro: [
      'Criminal law terms are strictly defined because the stakes are high. The difference between an <em>inchoate offence</em> and a completed one, or between a plea of <em>diminished responsibility</em> and a full defence, matters to a client and to a court. Lawyers, interpreters and law students working in English need those distinctions to be automatic.',
      'The words below are criminal law terms from the Lexfall corpus, grouped by part of speech, each with an example sentence in the style of a judgment, a charge or a news report.',
    ],
    pool: { topics: [['law', 'Criminal law']] }, group: 'pos',
    cta: 'Build your criminal law vocabulary, a few terms a day.',
  },
  {
    slug: 'finance-vocabulary', eyebrow: 'Finance', ct: 'web_lp_finance',
    title: 'Finance Vocabulary: English Words for Finance Jobs',
    h1: 'Finance Vocabulary: English Words for Finance Jobs',
    desc: 'Finance vocabulary for professionals: markets, capital, valuation and risk terms used in finance roles, each with a definition and example sentence.',
    lede: 'Finance professionals do not need the basics explained. They need the insider words: the ones used in a deal room, an investor call or a credit memo.',
    intro: [
      'Finance English goes well beyond the words of a bank account. Analysts, bankers and finance managers use a vocabulary of capital structure, valuation, liquidity and risk, and they use it fast. Missing a term in a meeting is easy; asking about it is harder.',
      'The words below are finance terms from the Lexfall corpus, grouped by part of speech. Each has an example sentence written the way it would be said in a finance role.',
    ],
    pool: { topics: [['biz', 'Finance']] }, group: 'pos',
    cta: 'Learn the finance vocabulary insiders use, a few terms a day.',
  },
  {
    slug: 'accounting-vocabulary', eyebrow: 'Accounting', ct: 'web_lp_accounting',
    title: 'Accounting Vocabulary: English Terms for Accountants',
    h1: 'Accounting Vocabulary: English Terms for Accountants',
    desc: 'Accounting vocabulary in English: reporting, audit, accruals and tax terms used by accountants, each with a definition and an example sentence.',
    lede: 'Accounting is a language of its own, and in English it is full of terms that look familiar but mean something specific: provisions, accruals, impairment.',
    intro: [
      'Accountants working in English need terms that are both accurate and conventional: what goes in the notes to the accounts, how an auditor phrases a finding, how you explain <em>derecognition</em> or an <em>amortisation</em> schedule to a client who is not an accountant.',
      'The words below are accounting terms from the Lexfall corpus, grouped by part of speech, each with an example sentence of the kind you would write in a report or say in a review meeting.',
    ],
    pool: { topics: [['biz', 'Accounting']] }, group: 'pos', allowB2: true,
    cta: 'Build your accounting vocabulary, a few terms a day.',
  },
  {
    slug: 'negotiation-vocabulary', eyebrow: 'Negotiation', ct: 'web_lp_negotiation',
    title: 'Negotiation Vocabulary: Words and Phrases in English',
    h1: 'Negotiation Vocabulary: Words and Phrases in English',
    desc: 'Negotiation vocabulary in English: the words for positions, concessions, leverage and agreement, each with a definition and example from real deals.',
    lede: 'In a negotiation, the right word lets you concede without losing ground, or hold firm without sounding hostile. That is vocabulary you can build.',
    intro: [
      'Negotiating in a second language is hard because so much depends on tone. You need words to name your position, read the other side and close: your <em>BATNA</em>, an <em>impasse</em>, a <em>conciliatory</em> move, a last-minute <em>climbdown</em>. Choosing between them changes how the room hears you.',
      'The words below are negotiation terms from the Lexfall corpus, grouped by part of speech, each with an example sentence of the kind you might hear across a table.',
    ],
    pool: { topics: [['biz', 'Negotiation']] }, group: 'pos', allowB2: true,
    cta: 'Build the vocabulary of negotiation, a few words a day.',
  },
];

// Existing hand-written pages, listed on the hub alongside the generated ones.
export const EXISTING = [
  { slug: 'ielts-academic-vocabulary', name: 'IELTS Academic Vocabulary', kind: 'exam' },
  { slug: 'medical-english-vocabulary-oet', name: 'Medical English for the OET', kind: 'exam' },
  { slug: 'gre-vocabulary-words', name: 'GRE Vocabulary Words', kind: 'exam' },
  { slug: 'usmle-english-for-imgs', name: 'USMLE English for IMGs', kind: 'exam' },
  { slug: 'business-english-vocabulary', name: 'Business English Vocabulary', kind: 'topic' },
  { slug: 'legal-english-for-lawyers', name: 'Legal English for Lawyers', kind: 'topic' },
];

// List pages that point readers to the matching app comparison page (best-*.html, hand-written).
export const COMPARE = {
  'toles-legal-english-vocabulary': ['best-legal-english-apps', 'Our comparison of legal English apps for lawyers and TOLES'],
  'contract-law-vocabulary': ['best-legal-english-apps', 'Our comparison of legal English apps for lawyers and TOLES'],
  'criminal-law-vocabulary': ['best-legal-english-apps', 'Our comparison of legal English apps for lawyers and TOLES'],
  'oet-letter-writing-vocabulary': ['best-oet-vocabulary-apps', 'Our comparison of OET vocabulary apps for nurses and doctors'],
  'nursing-english-vocabulary': ['best-oet-vocabulary-apps', 'Our comparison of OET vocabulary apps for nurses and doctors'],
  'cambridge-c1-advanced-vocabulary': ['best-cambridge-c1-c2-vocabulary-apps', 'Our comparison of apps for Cambridge C1 Advanced and C2 Proficiency'],
  'cambridge-c2-proficiency-vocabulary': ['best-cambridge-c1-c2-vocabulary-apps', 'Our comparison of apps for Cambridge C1 Advanced and C2 Proficiency'],
  'plab-vocabulary': ['best-plab-vocabulary-apps', 'Our comparison of apps for PLAB and its medical English'],
  'linguaskill-business-vocabulary': ['best-business-english-vocabulary-apps', 'Our comparison of business English vocabulary apps for professionals'],
  'negotiation-vocabulary': ['best-business-english-vocabulary-apps', 'Our comparison of business English vocabulary apps for professionals'],
};
