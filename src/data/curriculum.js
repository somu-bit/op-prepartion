export const officialNotice = {
  title: 'Combined Uniformed Services (Below Graduate Level) Examination – 2026',
  number: 'Advertisement No. 01-CRE-2026/OUSSSC',
  date: '23 October 2026',
  source: 'OUSSSC notification, Annexure-I (indicative syllabus), pages 40–42; scheme of examination, page 14.',
  officialPortal: 'https://ousssc.odisha.gov.in',
  pattern: { questions: 100, marks: 100, minutes: 120, correct: 1, wrong: -0.25, unattempted: 0 },
  note: 'The notification gives a combined paper and does not prescribe a fixed subject-wise question split. This academy does not invent one.',
}

export const subjects = [
  {
    id: 'odia', title: 'Odia Language', odia: 'ଓଡ଼ିଆ ଭାଷା', short: 'OD', icon: 'Languages', color: 'coral',
    officialTopics: [
      'ଶବ୍ଦ (Words)', 'ଲିଙ୍ଗ, ବଚନ, ପୁରୁଷ', 'ବିଶେଷ୍ୟ (Noun)', 'ବିଶେଷଣ (Adjective)', 'ସର୍ବନାମ (Pronoun)', 'ପ୍ରତ୍ୟୟ (Suffix)', 'କ୍ରିୟାବିଶେଷଣ', 'ସମୋଚ୍ଚାରିତ ଭିନ୍ନାର୍ଥକ ଶବ୍ଦ', 'ଅନେକାର୍ଥବୋଧକ ଶବ୍ଦ', 'କାଳ ଓ ବିଭକ୍ତି', 'ଅବ୍ୟୟ', 'ଉପସର୍ଗ', 'କ୍ରିୟା', 'ଶୁଦ୍ଧ ଓ ଅଶୁଦ୍ଧ ବାକ୍ୟ', 'ସନ୍ଧି', 'ସମାସ', 'ତଦ୍ଭବ ଓ ତତ୍ସମ', 'ପଦ ପରିବର୍ତ୍ତନ', 'ବାକ୍ୟ', 'ପ୍ରତ୍ୟୟଯୋଗ ଓ ପ୍ରତ୍ୟୟାନ୍ତ', 'କ୍ରିୟାର ବାଚ୍ୟ', 'ରୂଢ଼ି ପ୍ରୟୋଗ', 'ଲୋକବାଣୀ', 'ସାଧାରଣ ଅଶୁଦ୍ଧି', 'ଶବ୍ଦ ପରିବର୍ତ୍ତନର ଅର୍ଥବୋଧ',
    ],
  },
  {
    id: 'english', title: 'English Language', odia: 'ଇଂରାଜୀ ଭାଷା', short: 'EN', icon: 'BookOpen', color: 'blue',
    officialTopics: ['Vocabulary', 'Synonyms and Antonyms', 'One-word Substitution', 'Idioms and Phrases', 'Grammar and Usage', 'Articles and Determiners', 'Prepositions', 'Tenses', 'Subject-Verb Agreement', 'Active and Passive Voice', 'Direct and Indirect Speech', 'Sentence Correction', 'Error Detection', 'Rearrangement of Sentences', 'Reading Comprehension'],
  },
  {
    id: 'gk', title: 'General Knowledge', odia: 'ସାଧାରଣ ଜ୍ଞାନ', short: 'GK', icon: 'Globe2', color: 'violet',
    officialTopics: ['Current Affairs: State, National and International Events', 'Sports, Awards and Honours, Important Days', 'Books and Authors', 'Science and Recent Technology Developments', 'Ancient India', 'Medieval India', 'Modern India', 'Indian National Movement', 'History and Cultural Heritage of Odisha', 'Physical Geography of India', 'Natural Resources of India', 'Agriculture of India', 'Physical and Economic Geography of Odisha', 'Constitution of India', 'Fundamental Rights and Duties', 'Directive Principles of State Policy', 'Union and State Governments', 'Local Self-Government', 'Basics of Indian Economy and Economic Development', 'Everyday Science', 'Physics, Chemistry and Biology up to Class X', 'Environmental Science'],
  },
  {
    id: 'math', title: 'Quantitative Aptitude', odia: 'ଗଣିତ ଓ ପରିମାଣତ୍ମକ ଦକ୍ଷତା', short: 'QA', icon: 'Calculator', color: 'green',
    officialTopics: ['Number System', 'Simplification', 'Decimals and Fractions', 'HCF and LCM', 'Percentage', 'Ratio and Proportion', 'Average', 'Profit and Loss', 'Simple Interest', 'Mensuration', 'Time and Work', 'Time, Speed and Distance', 'Data Interpretation (basic tables and charts)'],
  },
  {
    id: 'reasoning', title: 'Reasoning', odia: 'ଯୁକ୍ତି ଓ ମାନସିକ ଦକ୍ଷତା', short: 'RS', icon: 'Brain', color: 'amber',
    officialTopics: ['Analogy', 'Classification', 'Number and Alphabet Series', 'Coding-Decoding', 'Blood Relations', 'Direction Sense', 'Order and Ranking', 'Pattern Recognition', 'Figure Analogy', 'Figure Classification', 'Mirror and Water Images'],
  },
  {
    id: 'computer', title: 'Basic Computer Literacy', odia: 'ମୌଳିକ କମ୍ପ୍ୟୁଟର ଜ୍ଞାନ', short: 'IT', icon: 'Monitor', color: 'cyan',
    officialTopics: ['Basics of Computers', 'Computer Hardware and Software', 'Operating Systems', 'Input and Output Devices', 'MS Office Basics', 'Internet and E-mail', 'Digital Payment Systems', 'Cyber Safety', 'Social Media Awareness', 'Basic Government Digital Services'],
  },
]

export const lessons = [
  {
    id: 'odia-words', subjectId: 'odia', chapter: 'ଶବ୍ଦ ଓ ଶବ୍ଦ ଗଠନ', title: 'ଶବ୍ଦ କାହାକୁ କୁହାଯାଏ?', englishTitle: 'What is a Word?', level: 'Beginner', minutes: 18,
    intro: 'ଏହି ପାଠରେ ଆମେ ଶବ୍ଦର ଅର୍ଥ, ଶବ୍ଦ ଓ ବର୍ଣ୍ଣର ସମ୍ପର୍କ, ଏବଂ ସହଜ ଉଦାହରଣ ଶିଖିବା।',
    odia: ['ଯେଉଁ ବର୍ଣ୍ଣ ବା ବର୍ଣ୍ଣସମୂହରୁ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଅର୍ଥ ପ୍ରକାଶ ପାଏ, ତାହାକୁ ଶବ୍ଦ କୁହାଯାଏ।', 'ଉଦାହରଣ: ଘର, ଜଳ, ଗଛ, ମାଆ। ଏହି ପ୍ରତ୍ୟେକ ଶବ୍ଦ ଏକ ଅର୍ଥ ବୁଝାଏ।', 'ବାକ୍ୟ ତିଆରି କରିବା ପାଇଁ ଆମେ ଶବ୍ଦ ବ୍ୟବହାର କରୁ। ଯେପରି: “ମୁଁ ପାଣି ପିଏ।”'],
    english: ['A word is a letter or a group of letters that carries a definite meaning.', 'Examples: ଘର (house), ଜଳ (water), ଗଛ (tree), ମାଆ (mother).', 'Words are joined in a meaningful order to make a sentence.'],
    definitions: [{ term: 'ବର୍ଣ୍ଣ', meaning: 'ଭାଷାର ଧ୍ୱନିକୁ ଲେଖିବାର ମୌଳିକ ଚିହ୍ନ।' }, { term: 'ଶବ୍ଦ', meaning: 'ଅର୍ଥ ପ୍ରକାଶ କରୁଥିବା ବର୍ଣ୍ଣ ବା ବର୍ଣ୍ଣସମୂହ।' }, { term: 'ବାକ୍ୟ', meaning: 'ସମ୍ପୂର୍ଣ୍ଣ ଅର୍ଥ ଦେଉଥିବା ଶବ୍ଦସମୂହ।' }],
    examples: [{ q: '“ଗଛ” ଶବ୍ଦର ଅର୍ଥ କ’ଣ?', a: 'Tree / ବୃକ୍ଷ', why: '“ଗଛ” ଏକ ଅର୍ଥବୋଧକ ଓଡ଼ିଆ ଶବ୍ଦ।' }, { q: '“ମୁଁ ପଢ଼େ” କ’ଣ?', a: 'ଏକ ବାକ୍ୟ', why: 'ଏହା ଏକ ସମ୍ପୂର୍ଣ୍ଣ ଭାବ ପ୍ରକାଶ କରୁଛି।' }],
    mistakes: ['ବର୍ଣ୍ଣ ଓ ଶବ୍ଦକୁ ଏକ ଭାବିବା ନାହିଁ।', 'ଅର୍ଥ ନଥିବା ଅକ୍ଷରସମୂହକୁ ଶବ୍ଦ ବୋଲି ଧରିବା ନାହିଁ।', 'ଏକାଧିକ ଶବ୍ଦ ମିଶିଲେ ମାତ୍ର ସବୁବେଳେ ବାକ୍ୟ ହୁଏନାହିଁ; ଅର୍ଥ ସମ୍ପୂର୍ଣ୍ଣ ହେବା ଆବଶ୍ୟକ।'],
    practice: {
      basic: [{ q: 'ଅର୍ଥ ପ୍ରକାଶ କରୁଥିବା ବର୍ଣ୍ଣସମୂହକୁ କ’ଣ କୁହାଯାଏ?', options: ['ବର୍ଣ୍ଣ', 'ଶବ୍ଦ', 'ଧ୍ୱନି', 'ଅନୁଚ୍ଛେଦ'], explanation: 'ଅର୍ଥ ପ୍ରକାଶ କରୁଥିବା ବର୍ଣ୍ଣ ବା ବର୍ଣ୍ଣସମୂହ ହେଉଛି ଶବ୍ଦ।' }, { q: '“ଜଳ” ଶବ୍ଦର ଅର୍ଥ କ’ଣ?', options: ['Fire', 'Air', 'Water', 'Earth'], explanation: 'ଜଳର ଅର୍ଥ Water।' }, { q: '“ମୁଁ ଖେଳେ” କ’ଣ?', options: ['ବାକ୍ୟ', 'ବର୍ଣ୍ଣ', 'ଧ୍ୱନି', 'ଉପସର୍ଗ'], explanation: 'ଏହା ଏକ ସମ୍ପୂର୍ଣ୍ଣ ଭାବ ପ୍ରକାଶ କରେ।' }],
      intermediate: [{ q: 'ନିମ୍ନରୁ କେଉଁଟି ଅର୍ଥବୋଧକ ଓଡ଼ିଆ ଶବ୍ଦ?', options: ['କ୍ଷ', 'ତ୍ର', 'ଫୁଲ', '୍କ'], explanation: '“ଫୁଲ” ଏକ ଅର୍ଥବୋଧକ ଶବ୍ଦ।' }, { q: 'ବାକ୍ୟ ଗଠନରେ ମୁଖ୍ୟତଃ କ’ଣ ଆବଶ୍ୟକ?', options: ['ଅର୍ଥପୂର୍ଣ୍ଣ ଶବ୍ଦର ସଠିକ୍ କ୍ରମ', 'କେବଳ ଗୋଟିଏ ବର୍ଣ୍ଣ', 'କେବଳ ବିରାମ ଚିହ୍ନ', 'ଅର୍ଥହୀନ ଧ୍ୱନି'], explanation: 'ଶବ୍ଦର ଠିକ୍ କ୍ରମ ଏବଂ ସମ୍ପୂର୍ଣ୍ଣ ଅର୍ଥ ବାକ୍ୟ ତିଆରି କରେ।' }, { q: '“ପୁସ୍ତକ” କେଉଁ ଶ୍ରେଣୀର ଉଦାହରଣ?', options: ['ଶବ୍ଦ', 'ବାକ୍ୟ', 'ଅନୁଚ୍ଛେଦ', 'ବିରାମ ଚିହ୍ନ'], explanation: 'ପୁସ୍ତକ ଏକ ଅର୍ଥବୋଧକ ଶବ୍ଦ।' }],
      advanced: [{ q: 'ନିମ୍ନରୁ କେଉଁ ଯୋଡ଼ାଟି ଶବ୍ଦ ଏବଂ ବାକ୍ୟର ସଠିକ୍ ଉଦାହରଣ?', options: ['ଗଛ — “ଗଛ ଲମ୍ବା।”', 'କ୍ଷ — “କ୍ଷ”', '୍କ — “୍କ ଘର”', 'ଧ୍ୱନି — “ଧ୍ୱନି”'], explanation: '“ଗଛ” ଅର୍ଥବୋଧକ ଶବ୍ଦ ଏବଂ “ଗଛ ଲମ୍ବା।” ଅର୍ଥପୂର୍ଣ୍ଣ ବାକ୍ୟ।' }, { q: 'କେଉଁ ବିବୃତିଟି ଠିକ୍?', options: ['ପ୍ରତ୍ୟେକ ଶବ୍ଦ ଏକେ ବର୍ଣ୍ଣର', 'ଶବ୍ଦ ଅର୍ଥ ପ୍ରକାଶ କରେ', 'ବାକ୍ୟରେ ଅର୍ଥ ଦରକାର ନାହିଁ', 'ବର୍ଣ୍ଣ ଓ ବାକ୍ୟ ସମାନ'], explanation: 'ଶବ୍ଦର ମୂଳ ଲକ୍ଷଣ ହେଉଛି ଅର୍ଥ ପ୍ରକାଶ କରିବା।' }, { q: '“ଘରକୁ ଯାଅ” ଉଦାହରଣଟି କ’ଣ?', options: ['ଅର୍ଥହୀନ ଧ୍ୱନି', 'ଅର୍ଥପୂର୍ଣ୍ଣ ନିର୍ଦ୍ଦେଶାତ୍ମକ ବାକ୍ୟ', 'କେବଳ ବର୍ଣ୍ଣ', 'ଉପସର୍ଗ'], explanation: 'ଏହା ଏକ ନିର୍ଦ୍ଦେଶ ଦେଉଥିବା ଅର୍ଥପୂର୍ଣ୍ଣ ବାକ୍ୟ।' }],
    },
  },
  {
    id: 'english-vocabulary', subjectId: 'english', chapter: 'Vocabulary Foundations', title: 'What is a Word?', englishTitle: 'Vocabulary: Words and Meaning', level: 'Beginner', minutes: 16,
    intro: 'Learn what a word is, how meaning works, and how to build vocabulary from everyday English.',
    odia: ['Word ମାନେ ଏକ ଅର୍ଥବୋଧକ ଶବ୍ଦ। ଯେପରି: book, water, school, honest।', 'Vocabulary ମାନେ ଆମେ ଜାଣିଥିବା ଶବ୍ଦମାନଙ୍କର ସଂଗ୍ରହ।', 'ନୂଆ ଶବ୍ଦ ଶିଖିବାବେଳେ ତାହାର meaning, pronunciation ଓ sentence ରେ use ମଧ୍ୟ ଶିଖ।'],
    english: ['A word is a unit of language that has meaning and can be used in speech or writing.', 'Vocabulary means the collection of words a person knows and uses.', 'Learn every new word with its meaning and one example sentence.'],
    definitions: [{ term: 'Vocabulary', meaning: 'The words known and used by a person.' }, { term: 'Synonym', meaning: 'A word with the same or nearly the same meaning.' }, { term: 'Antonym', meaning: 'A word with the opposite meaning.' }],
    examples: [{ q: 'Big', a: 'Large (synonym)', why: 'Both words express a similar meaning.' }, { q: 'Hot', a: 'Cold (antonym)', why: 'The words have opposite meanings.' }],
    mistakes: ['Do not memorise a word without its meaning.', 'Do not assume every synonym can replace another word in every sentence.', 'Check spelling and context before selecting an answer.'],
    practice: {
      basic: [{ q: 'Choose the synonym of “Big”.', options: ['Tiny', 'Large', 'Short', 'Weak'], explanation: 'Large has a similar meaning to big.' }, { q: 'Choose the antonym of “Hot”.', options: ['Warm', 'Boiling', 'Cold', 'Heat'], explanation: 'Cold is the opposite of hot.' }, { q: 'What does vocabulary mean?', options: ['A punctuation mark', 'A collection of words', 'A tense', 'A paragraph'], explanation: 'Vocabulary is the collection of words a person knows or uses.' }],
      intermediate: [{ q: 'Choose the synonym of “Brave”.', options: ['Cowardly', 'Courageous', 'Careless', 'Lazy'], explanation: 'Courageous means brave.' }, { q: 'Choose the antonym of “Ancient”.', options: ['Old', 'Historic', 'Modern', 'Past'], explanation: 'Modern is opposite in meaning to ancient.' }, { q: 'Which sentence uses “honest” correctly?', options: ['He is an honest person.', 'He honest a person.', 'Honest he person.', 'He is honesty person.'], explanation: 'Honest is an adjective describing a person.' }],
      advanced: [{ q: 'Choose the closest meaning of “Reluctant”.', options: ['Unwilling', 'Excited', 'Certain', 'Carefree'], explanation: 'Reluctant means unwilling or hesitant.' }, { q: 'Choose the antonym of “Expand”.', options: ['Enlarge', 'Extend', 'Contract', 'Increase'], explanation: 'Contract means become smaller; it is opposite to expand.' }, { q: 'Which word best completes: “The officer gave a ____ reply.”', options: ['polite', 'politely', 'politeness', 'politen'], explanation: 'An adjective is needed before the noun reply.' }],
    },
  },
  {
    id: 'gk-odisha-heritage', subjectId: 'gk', chapter: 'History and Cultural Heritage of Odisha', title: 'An Introduction to Odisha', englishTitle: 'Odisha: Basic State Awareness', level: 'Beginner', minutes: 18,
    intro: 'Start general knowledge with the state you are preparing to serve. This lesson introduces basic, stable facts about Odisha.',
    odia: ['ଓଡ଼ିଶା ଭାରତର ପୂର୍ବ ଉପକୂଳରେ ଅବସ୍ଥିତ ଏକ ରାଜ୍ୟ। ଏହାର ରାଜଧାନୀ ଭୁବନେଶ୍ୱର।', 'ଓଡ଼ିଶାର ସମୁଦ୍ରତଟ ବଙ୍ଗୋପସାଗର ସହିତ ଲାଗିଛି।', 'ଓଡ଼ିଶାର ଇତିହାସ, ମନ୍ଦିର ସ୍ଥାପତ୍ୟ, ଜନଜାତି ସଂସ୍କୃତି ଓ ପର୍ବପର୍ବାଣୀ GK ରେ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।'],
    english: ['Odisha is a state on the eastern coast of India. Its capital is Bhubaneswar.', 'The Bay of Bengal lies along the eastern coastline of Odisha.', 'Odisha is known for its history, temple architecture, tribal cultures and festivals.'],
    definitions: [{ term: 'Capital', meaning: 'The main city where a state or national government is based.' }, { term: 'Coastline', meaning: 'The boundary where land meets the sea.' }, { term: 'Heritage', meaning: 'Traditions, places and achievements passed down through generations.' }],
    examples: [{ q: 'What is the capital of Odisha?', a: 'Bhubaneswar', why: 'Bhubaneswar is the capital city of Odisha.' }, { q: 'Which water body borders Odisha to the east?', a: 'Bay of Bengal', why: 'Odisha has an eastern coastline along the Bay of Bengal.' }],
    mistakes: ['Do not confuse the capital with the largest city or a district headquarters.', 'Learn the difference between a state, district and city.', 'For changing facts and current affairs, always check the date and source.'],
    practice: {
      basic: [{ q: 'What is the capital of Odisha?', options: ['Cuttack', 'Puri', 'Bhubaneswar', 'Sambalpur'], explanation: 'Bhubaneswar is the capital of Odisha.' }, { q: 'Odisha is located in which part of India?', options: ['Eastern India', 'Western India', 'Northern India', 'Southern India'], explanation: 'Odisha is on the eastern coast of India.' }, { q: 'Which sea is along Odisha’s eastern coast?', options: ['Arabian Sea', 'Bay of Bengal', 'Red Sea', 'Caspian Sea'], explanation: 'Odisha borders the Bay of Bengal.' }],
      intermediate: [{ q: 'Which city is the capital of Odisha?', options: ['Rourkela', 'Bhubaneswar', 'Berhampur', 'Balasore'], explanation: 'The state capital is Bhubaneswar.' }, { q: 'The Bay of Bengal is part of which larger body?', options: ['Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean', 'Arctic Ocean'], explanation: 'The Bay of Bengal is a northeastern part of the Indian Ocean.' }, { q: 'The term “heritage” mainly refers to:', options: ['Only modern buildings', 'Traditions and legacy passed down', 'Only weather', 'A government budget'], explanation: 'Heritage includes inherited traditions, places and cultural legacy.' }],
      advanced: [{ q: 'Which description best places Odisha geographically?', options: ['Landlocked state in north India', 'Eastern coastal state of India', 'Island in the Arabian Sea', 'Western Himalayan state'], explanation: 'Odisha is an eastern coastal state.' }, { q: 'For a current-affairs fact, what should a learner record?', options: ['Only the headline', 'Date and reliable source', 'A guessed date', 'No source'], explanation: 'Current-affairs facts need dates and reliable references.' }, { q: 'Which is the strongest reason to separate static GK from current affairs?', options: ['They are exactly the same', 'Static facts are relatively stable; current events change', 'Current affairs need no verification', 'Static GK is always unimportant'], explanation: 'Current affairs are time-sensitive, while many foundational facts remain stable.' }],
    },
  },
  {
    id: 'math-number-system', subjectId: 'math', chapter: 'Number System', title: 'Understanding Numbers', englishTitle: 'Number System — Zero Level', level: 'Beginner', minutes: 20,
    intro: 'Numbers help us count, compare and calculate. This lesson starts with natural numbers, whole numbers and place value.',
    odia: ['ଗଣନା, ମାପ ଓ ହିସାବ ପାଇଁ ଆମେ ସଂଖ୍ୟା ବ୍ୟବହାର କରୁ।', 'Natural numbers: 1, 2, 3, 4, ... ଏଗୁଡ଼ିକ ଗଣନା ସଂଖ୍ୟା।', 'Whole numbers: 0, 1, 2, 3, ... ଏଥିରେ 0 ମଧ୍ୟ ରହେ।', 'Place value ମାନେ ଏକ ସଂଖ୍ୟାରେ ଅଙ୍କର ସ୍ଥାନ ଅନୁସାରେ ତାହାର ମୂଲ୍ୟ। 352 ରେ 3 ର ମୂଲ୍ୟ 300।'],
    english: ['We use numbers to count, measure, compare and calculate.', 'Natural numbers are counting numbers: 1, 2, 3, 4, and so on.', 'Whole numbers include zero: 0, 1, 2, 3, and so on.', 'Place value is the value of a digit because of its position. In 352, the digit 3 has a value of 300.'],
    definitions: [{ term: 'Natural numbers', meaning: '1, 2, 3, 4, ... (counting numbers).' }, { term: 'Whole numbers', meaning: '0, 1, 2, 3, ...' }, { term: 'Place value', meaning: 'A digit’s value based on its position in a number.' }],
    examples: [{ q: 'What is the place value of 4 in 4,582?', a: '4,000', why: '4 is in the thousands place, so 4 × 1,000 = 4,000.' }, { q: 'Is 0 a whole number?', a: 'Yes', why: 'Whole numbers start at zero and continue 1, 2, 3, ...' }],
    mistakes: ['Do not include zero in the usual school definition of natural numbers unless a question defines it differently.', 'Do not confuse face value with place value.', 'Read commas and digit positions carefully.'],
    practice: {
      basic: [{ q: 'Which is the smallest whole number?', options: ['1', '0', '-1', '10'], explanation: 'Whole numbers begin with 0.' }, { q: 'Which of these is a natural number?', options: ['0', '4', '-3', '1/2'], explanation: '4 is a positive counting number.' }, { q: 'What is the face value of 7 in 572?', options: ['700', '70', '7', '500'], explanation: 'Face value is the digit itself.' }],
      intermediate: [{ q: 'What is the place value of 5 in 5,281?', options: ['5', '50', '500', '5,000'], explanation: '5 is in the thousands place.' }, { q: 'Which number is even?', options: ['13', '21', '36', '45'], explanation: 'A number divisible by 2 is even.' }, { q: 'How many digits are in 8,043?', options: ['2', '3', '4', '5'], explanation: 'The digits are 8, 0, 4 and 3.' }],
      advanced: [{ q: 'In 63,704, what is the place value of 7?', options: ['7', '70', '700', '7,000'], explanation: '7 is in the hundreds place: 7 × 100 = 700.' }, { q: 'Which statement is correct?', options: ['Every whole number is negative', 'Zero is a whole number', 'Fractions are natural numbers', 'Natural numbers include all decimals'], explanation: 'Whole numbers include zero and all positive integers.' }, { q: 'The difference between face value and place value of 6 in 6,321 is:', options: ['0', '6', '594', '5,994'], explanation: 'Place value 6,000 minus face value 6 equals 5,994.' }],
    },
  },
  {
    id: 'reasoning-number-series', subjectId: 'reasoning', chapter: 'Series', title: 'Number Series — Find the Pattern', englishTitle: 'Number Series Basics', level: 'Beginner', minutes: 18,
    intro: 'A number series is a sequence arranged by a rule. Your task is to discover the rule and find the missing or next number.',
    odia: ['Number series ରେ କିଛି ସଂଖ୍ୟା ଏକ ନିୟମ ଅନୁସାରେ ରହିଥାଏ।', 'ପ୍ରଥମେ ପାଖାପାଖି ଦୁଇଟି ସଂଖ୍ୟାର ତଫାତ ଦେଖ। ପରେ ×2, ÷2, ବର୍ଗ ସଂଖ୍ୟା ଭଳି pattern ଖୋଜ।', 'ଉଦାହରଣ: 2, 4, 6, 8, __ । ପ୍ରତିଥର +2, ତେଣୁ ଉତ୍ତର 10।'],
    english: ['A number series is a sequence of numbers arranged according to a rule.', 'First check the difference between neighbouring terms. Then look for multiplication, division, squares or alternating patterns.', 'Example: 2, 4, 6, 8, __. The rule is +2, so the next number is 10.'],
    definitions: [{ term: 'Series', meaning: 'A sequence of terms arranged by a pattern or rule.' }, { term: 'Common difference', meaning: 'The fixed difference between consecutive terms in an arithmetic sequence.' }, { term: 'Pattern', meaning: 'A rule that explains how terms are formed.' }],
    examples: [{ q: '3, 6, 9, 12, __', a: '15', why: 'Each term increases by 3.' }, { q: '5, 10, 20, 40, __', a: '80', why: 'Each term is multiplied by 2.' }],
    mistakes: ['Do not guess after checking only one pair.', 'Check whether the rule alternates between two operations.', 'Avoid assuming every series uses addition; multiplication and squares are common too.'],
    practice: {
      basic: [{ q: '2, 4, 6, 8, __', options: ['9', '10', '11', '12'], explanation: 'Add 2 each time. 8 + 2 = 10.' }, { q: '5, 10, 15, 20, __', options: ['21', '23', '25', '30'], explanation: 'Add 5 each time.' }, { q: '10, 9, 8, 7, __', options: ['4', '5', '6', '8'], explanation: 'Subtract 1 each time.' }],
      intermediate: [{ q: '3, 6, 12, 24, __', options: ['30', '36', '42', '48'], explanation: 'Multiply each term by 2.' }, { q: '1, 4, 9, 16, __', options: ['20', '24', '25', '36'], explanation: 'These are squares: 1², 2², 3², 4², so next is 5² = 25.' }, { q: '2, 5, 8, 11, __', options: ['12', '13', '14', '15'], explanation: 'Add 3 each time.' }],
      advanced: [{ q: '2, 6, 18, 54, __', options: ['108', '126', '162', '216'], explanation: 'Multiply by 3 each time: 54 × 3 = 162.' }, { q: '1, 2, 4, 7, 11, __', options: ['15', '16', '17', '18'], explanation: 'The increments are +1, +2, +3, +4; next is +5, giving 16.' }, { q: '4, 9, 19, 39, __', options: ['59', '69', '79', '89'], explanation: 'Multiply by 2 and add 1: 4→9→19→39→79.' }],
    },
  },
  {
    id: 'computer-basics', subjectId: 'computer', chapter: 'Computer Fundamentals', title: 'What is a Computer?', englishTitle: 'Computer Basics for Beginners', level: 'Beginner', minutes: 18,
    intro: 'Understand what a computer does, the basic input-process-output cycle, and the difference between data and information.',
    odia: ['Computer ହେଉଛି ଏକ electronic device, ଯାହା data ଗ୍ରହଣ କରେ, instruction ଅନୁସାରେ process କରେ ଏବଂ result ଦେଖାଏ।', 'ଏହାର ସରଳ ଚକ୍ର: Input → Process → Output।', 'ଉଦାହରଣ: Calculator ରେ 5 + 3 ଲେଖିଲେ input ହେଉଛି 5 ଓ 3; processor ଗଣନା କରେ; output ହେଉଛି 8।'],
    english: ['A computer is an electronic device that accepts data, processes it according to instructions and produces output.', 'The basic cycle is Input → Process → Output.', 'Example: In a calculator, 5 and 3 are input, the computer calculates, and 8 is the output.'],
    definitions: [{ term: 'Data', meaning: 'Raw facts entered into a computer.' }, { term: 'Processing', meaning: 'Work performed on data according to instructions.' }, { term: 'Output', meaning: 'The result produced after processing.' }],
    examples: [{ q: 'Typing your name is which stage?', a: 'Input', why: 'You are entering data into the computer.' }, { q: 'The number 8 displayed after 5 + 3 is:', a: 'Output', why: 'It is the result produced after processing.' }],
    mistakes: ['A monitor displays output; it is not normally an input device.', 'Hardware means physical parts; software means programs and instructions.', 'Do not confuse raw data with processed information.'],
    practice: {
      basic: [{ q: 'A computer is primarily an:', options: ['Electronic device', 'Musical instrument', 'Fuel engine', 'Natural resource'], explanation: 'A computer is an electronic device.' }, { q: 'Which sequence is correct?', options: ['Output → Input → Process', 'Input → Process → Output', 'Process → Output → Input', 'Input → Output → Process'], explanation: 'The basic cycle is Input → Process → Output.' }, { q: 'Which is an output device?', options: ['Keyboard', 'Mouse', 'Monitor', 'Scanner'], explanation: 'A monitor displays the result.' }],
      intermediate: [{ q: 'Raw facts entered into a computer are called:', options: ['Output', 'Data', 'Monitor', 'Software'], explanation: 'Data means raw facts.' }, { q: 'Which is an example of software?', options: ['Keyboard', 'CPU fan', 'Operating system', 'Monitor'], explanation: 'An operating system is software.' }, { q: 'Which device is used to enter text?', options: ['Printer', 'Keyboard', 'Speaker', 'Projector'], explanation: 'A keyboard is an input device used to enter text.' }],
      advanced: [{ q: 'In the calculation 12 × 2 = 24, the number 24 is:', options: ['Input', 'Raw data only', 'Output', 'Hardware'], explanation: '24 is the result produced after processing.' }, { q: 'Which statement about hardware is correct?', options: ['It consists of physical computer components', 'It is only an internet service', 'It is always a program', 'It cannot be touched'], explanation: 'Hardware includes physical components such as CPU, keyboard and monitor.' }, { q: 'Which option gives the best example of processing?', options: ['Typing a number', 'Displaying a result', 'Calculating a total', 'Printing a page'], explanation: 'The computer performs a calculation during processing.' }],
    },
  },
]

export const getLesson = id => lessons.find(lesson => lesson.id === id)
export const getSubject = id => subjects.find(subject => subject.id === id)
export const getLessonsForSubject = id => lessons.filter(lesson => lesson.subjectId === id)
