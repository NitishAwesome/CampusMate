/* ==========================================================================
   CampusMate 2.0 — Core Application Controller (Vanilla ES6+)
   Developer: Nitish Gupta | UN SDG 4 – Quality Education
   Persistence: Browser LocalStorage (no backend, no paid APIs, no fake AI)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Configuration & Verified Static Data
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'campusmate_v2_state';
  const BOTPRESS_URL =
    'https://vdk-viber-runtime-prod.bot.botpress.host/edge/?botId=019944ce-a871-4ef7-8dd1-d1de34cb0e67';

  const VIEW_TITLES = {
    dashboard: 'Dashboard',
    assistant: 'AI Assistant',
    planner: 'Study Planner',
    focus: 'Focus Timer',
    resources: 'Learning Resources',
    career: 'Career Guidance',
    settings: 'Settings',
    about: 'About & SDG 4'
  };

  const FOCUS_MODES = {
    pomodoro: { label: 'Pomodoro Focus', minutes: 25, loggable: true },
    deep: { label: 'Deep Work Sprint', minutes: 50, loggable: true },
    sprint: { label: 'Quick Sprint', minutes: 15, loggable: true },
    break: { label: 'Short Break', minutes: 5, loggable: false }
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 96; // 603.185789...

  // All 45 URLs (32 learning + 12 career + 1 Botpress) verified HTTP 200 (2026-12-29)
  const LEARNING_RESOURCES = [
    // Java Programming
    {
      id: 'java-1',
      title: 'Dev.java Official Learning Portal',
      provider: 'Oracle / Java Community',
      description: 'Official modern Java tutorials covering syntax, object-oriented design, collections, streams, and concurrency.',
      category: 'Java',
      difficulty: 'Beginner',
      type: 'Official Docs',
      url: 'https://dev.java/learn/',
      keywords: ['java', 'oop', 'core java', 'streams']
    },
    {
      id: 'java-2',
      title: 'Java Programming MOOC',
      provider: 'University of Helsinki',
      description: 'Hands-on university course guiding learners from Java basics through OOP, exceptions, and algorithms.',
      category: 'Java',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://java-programming.mooc.fi/',
      keywords: ['java', 'mooc', 'exercises', 'oop']
    },
    {
      id: 'java-3',
      title: 'The Java Tutorials (Classic Reference)',
      provider: 'Oracle Docs',
      description: 'Comprehensive reference trails on Java language fundamentals, generics, networking, and standard libraries.',
      category: 'Java',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://docs.oracle.com/javase/tutorial/',
      keywords: ['java', 'generics', 'oracle', 'reference']
    },
    {
      id: 'java-4',
      title: 'Baeldung Java Tutorials',
      provider: 'Baeldung',
      description: 'Practical guides on core Java patterns, streams, testing, multithreading, and backend development.',
      category: 'Java',
      difficulty: 'Advanced',
      type: 'Guide',
      url: 'https://www.baeldung.com/java-tutorial',
      keywords: ['java', 'backend', 'concurrency', 'spring']
    },

    // Python Programming
    {
      id: 'py-1',
      title: 'The Python Tutorial',
      provider: 'Python Software Foundation',
      description: 'Official introduction to Python data structures, modules, error handling, classes, and standard library.',
      category: 'Python',
      difficulty: 'Beginner',
      type: 'Official Docs',
      url: 'https://docs.python.org/3/tutorial/',
      keywords: ['python', 'scripting', 'basics', 'docs']
    },
    {
      id: 'py-2',
      title: 'CS50’s Introduction to Programming with Python',
      provider: 'Harvard University',
      description: 'Free university course covering functions, loops, exceptions, unit tests, file I/O, and OOP in Python.',
      category: 'Python',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://cs50.harvard.edu/python/',
      keywords: ['python', 'cs50', 'harvard', 'programming']
    },
    {
      id: 'py-3',
      title: 'Automate the Boring Stuff with Python',
      provider: 'Al Sweigart (Free Online Book)',
      description: 'Project-driven guide to automating spreadsheets, PDFs, files, regex parsing, and everyday tasks.',
      category: 'Python',
      difficulty: 'Intermediate',
      type: 'Open Book',
      url: 'https://automatetheboringstuff.com/',
      keywords: ['python', 'automation', 'projects', 'regex']
    },
    {
      id: 'py-4',
      title: 'NumPy: The Absolute Beginners Guide',
      provider: 'NumPy Docs',
      description: 'Official foundation for numerical arrays, broadcasting, indexing, and vectorized computing in Python.',
      category: 'Python',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
      keywords: ['python', 'numpy', 'data science', 'arrays']
    },

    // Data Structures & Algorithms
    {
      id: 'dsa-1',
      title: 'VisuAlgo Algorithm Visualizations',
      provider: 'NUS Computing',
      description: 'Interactive animations of sorting, linked lists, trees, heaps, graphs, and shortest-path algorithms.',
      category: 'DSA',
      difficulty: 'Beginner',
      type: 'Interactive Tool',
      url: 'https://visualgo.net/en',
      keywords: ['dsa', 'algorithms', 'trees', 'graphs', 'sorting']
    },
    {
      id: 'dsa-2',
      title: 'NeetCode DSA Roadmap',
      provider: 'NeetCode',
      description: 'Structured topic progression covering arrays, sliding window, trees, graphs, backtracking, and DP.',
      category: 'DSA',
      difficulty: 'Intermediate',
      type: 'Roadmap',
      url: 'https://neetcode.io/roadmap',
      keywords: ['dsa', 'interview', 'roadmap', 'leetcode']
    },
    {
      id: 'dsa-3',
      title: 'MIT 6.006 Introduction to Algorithms',
      provider: 'MIT OpenCourseWare',
      description: 'Rigorous university lectures, notes, and problem sets on algorithmic design and complexity analysis.',
      category: 'DSA',
      difficulty: 'Advanced',
      type: 'Course',
      url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
      keywords: ['dsa', 'mit', 'algorithms', 'complexity']
    },
    {
      id: 'dsa-4',
      title: 'CP-Algorithms Encyclopedia',
      provider: 'e-maxx Open Community',
      description: 'Detailed explanations and implementations of advanced graph, string, number theory, and DP algorithms.',
      category: 'DSA',
      difficulty: 'Advanced',
      type: 'Reference',
      url: 'https://cp-algorithms.com/',
      keywords: ['dsa', 'competitive programming', 'dp', 'graphs']
    },

    // Machine Learning
    {
      id: 'ml-1',
      title: 'Machine Learning Crash Course',
      provider: 'Google for Developers',
      description: 'Self-paced introduction to linear/logistic regression, generalization, neural networks, and fairness.',
      category: 'Machine Learning',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://developers.google.com/machine-learning/crash-course',
      keywords: ['ml', 'machine learning', 'google', 'regression']
    },
    {
      id: 'ml-2',
      title: 'Intro to Machine Learning',
      provider: 'Kaggle Learn',
      description: 'Compact interactive lessons covering decision trees, model validation, underfitting, and random forests.',
      category: 'Machine Learning',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
      keywords: ['ml', 'kaggle', 'sklearn', 'random forest']
    },
    {
      id: 'ml-3',
      title: 'pandas Getting Started Tutorials',
      provider: 'pandas Docs',
      description: 'Official step-by-step tutorials for tabular data analysis, cleaning, grouping, and time series.',
      category: 'Machine Learning',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html',
      keywords: ['ml', 'pandas', 'data', 'python']
    },
    {
      id: 'ml-4',
      title: 'scikit-learn User Guide',
      provider: 'scikit-learn',
      description: 'Authoritative guide to supervised, unsupervised learning, preprocessing pipelines, and model evaluation.',
      category: 'Machine Learning',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://scikit-learn.org/stable/user_guide.html',
      keywords: ['ml', 'scikit-learn', 'classification', 'clustering']
    },

    // Deep Learning
    {
      id: 'dl-1',
      title: 'Practical Deep Learning for Coders',
      provider: 'fast.ai',
      description: 'Top-down free course helping developers build and deploy image, text, and tabular deep learning models.',
      category: 'Deep Learning',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://course.fast.ai/',
      keywords: ['deep learning', 'neural networks', 'fastai', 'pytorch']
    },
    {
      id: 'dl-2',
      title: 'PyTorch Official Tutorials',
      provider: 'PyTorch Foundation',
      description: 'Official hands-on tutorials covering tensors, autograd, CNNs, transformers, and model deployment.',
      category: 'Deep Learning',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://docs.pytorch.org/tutorials/',
      keywords: ['deep learning', 'pytorch', 'cnn', 'gpu']
    },
    {
      id: 'dl-3',
      title: 'TensorFlow Tutorials',
      provider: 'TensorFlow / Google',
      description: 'Runnable guides for Keras workflows, image classification, text modeling, and TF Serving.',
      category: 'Deep Learning',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://www.tensorflow.org/tutorials',
      keywords: ['deep learning', 'tensorflow', 'keras']
    },
    {
      id: 'dl-4',
      title: 'Dive into Deep Learning (D2L)',
      provider: 'Open Interactive Textbook',
      description: 'Free university-grade textbook blending deep learning theory, math, and runnable code examples.',
      category: 'Deep Learning',
      difficulty: 'Advanced',
      type: 'Open Book',
      url: 'https://d2l.ai/',
      keywords: ['deep learning', 'textbook', 'transformers', 'math']
    },

    // Natural Language Processing
    {
      id: 'nlp-1',
      title: 'Hugging Face LLM & NLP Course',
      provider: 'Hugging Face',
      description: 'Free practical course on tokenizers, transformers, fine-tuning, evaluation, and modern NLP workflows.',
      category: 'NLP',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://huggingface.co/learn/llm-course/chapter1/1',
      keywords: ['nlp', 'llm', 'transformers', 'huggingface']
    },
    {
      id: 'nlp-2',
      title: 'NLTK Book — NLP with Python',
      provider: 'Natural Language Toolkit',
      description: 'Classic open textbook covering tokenization, tagging, classification, parsing, and text corpora.',
      category: 'NLP',
      difficulty: 'Beginner',
      type: 'Open Book',
      url: 'https://www.nltk.org/book/',
      keywords: ['nlp', 'nltk', 'python', 'tokenization']
    },
    {
      id: 'nlp-3',
      title: 'spaCy Linguistic Features Guide',
      provider: 'Explosion / spaCy Docs',
      description: 'Production-focused guide to POS tagging, named entity recognition, dependency parsing, and vectors.',
      category: 'NLP',
      difficulty: 'Intermediate',
      type: 'Official Docs',
      url: 'https://spacy.io/usage/linguistic-features',
      keywords: ['nlp', 'spacy', 'ner', 'parsing']
    },
    {
      id: 'nlp-4',
      title: 'Advanced NLP with spaCy',
      provider: 'Explosion (Free Interactive Course)',
      description: 'Interactive course covering word vectors, rule-based matching, custom training pipelines, and production NLP.',
      category: 'NLP',
      difficulty: 'Advanced',
      type: 'Course',
      url: 'https://course.spacy.io/en/',
      keywords: ['nlp', 'spacy', 'training', 'pipelines', 'vectors']
    },

    // Web Development
    {
      id: 'web-1',
      title: 'MDN Learn Web Development',
      provider: 'Mozilla Developer Network',
      description: 'Gold-standard structured pathway for HTML5, CSS3, responsive layouts, JavaScript, and accessibility.',
      category: 'Web Development',
      difficulty: 'Beginner',
      type: 'Official Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
      keywords: ['web', 'html', 'css', 'javascript', 'mdn']
    },
    {
      id: 'web-2',
      title: 'freeCodeCamp Curriculum',
      provider: 'freeCodeCamp',
      description: 'Free interactive coding curriculum covering responsive web design, JS algorithms, and full-stack paths.',
      category: 'Web Development',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://www.freecodecamp.org/learn',
      keywords: ['web', 'html', 'css', 'projects', 'frontend']
    },
    {
      id: 'web-3',
      title: 'The Modern JavaScript Tutorial',
      provider: 'javascript.info',
      description: 'In-depth explanations of core JavaScript, DOM manipulation, events, promises, and async/await.',
      category: 'Web Development',
      difficulty: 'Intermediate',
      type: 'Open Book',
      url: 'https://javascript.info/',
      keywords: ['web', 'javascript', 'dom', 'async']
    },
    {
      id: 'web-4',
      title: 'The Odin Project Full-Stack Paths',
      provider: 'The Odin Project',
      description: 'Open-source project-based roadmap guiding learners from Git and HTML to complete web applications.',
      category: 'Web Development',
      difficulty: 'Advanced',
      type: 'Roadmap',
      url: 'https://www.theodinproject.com/paths',
      keywords: ['web', 'full stack', 'git', 'projects']
    },

    // Artificial Intelligence
    {
      id: 'ai-1',
      title: 'Elements of AI',
      provider: 'University of Helsinki & MinnaLearn',
      description: 'Accessible, jargon-free introduction to what AI is, what it can do, and its societal implications.',
      category: 'Artificial Intelligence',
      difficulty: 'Beginner',
      type: 'Course',
      url: 'https://www.elementsofai.com/',
      keywords: ['ai', 'artificial intelligence', 'beginner', 'ethics']
    },
    {
      id: 'ai-2',
      title: 'IBM Think: Artificial Intelligence',
      provider: 'IBM',
      description: 'Clear conceptual overview explaining AI fundamentals, ML vs. deep learning, generative AI, and ethics.',
      category: 'Artificial Intelligence',
      difficulty: 'Beginner',
      type: 'Guide',
      url: 'https://www.ibm.com/think/topics/artificial-intelligence',
      keywords: ['ai', 'concepts', 'generative ai']
    },
    {
      id: 'ai-3',
      title: 'CS50’s Introduction to AI with Python',
      provider: 'Harvard University',
      description: 'University course exploring search, knowledge representation, uncertainty, optimization, and neural nets.',
      category: 'Artificial Intelligence',
      difficulty: 'Intermediate',
      type: 'Course',
      url: 'https://cs50.harvard.edu/ai/',
      keywords: ['ai', 'cs50', 'search', 'python', 'agents']
    },
    {
      id: 'ai-4',
      title: 'Get Started Building AI Apps & Agents',
      provider: 'Microsoft Learn',
      description: 'Structured learning path covering modern AI app architecture, responsible AI, and agentic patterns.',
      category: 'Artificial Intelligence',
      difficulty: 'Advanced',
      type: 'Course',
      url: 'https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/',
      keywords: ['ai', 'agents', 'microsoft', 'responsible ai']
    }
  ];

  const SUGGESTED_PROMPTS = [
    {
      group: 'Admissions & Exams',
      items: [
        'What documents are required during college admissions?',
        'How can I check my exam timetable and hall ticket?',
        'What is the procedure for exam revaluation?'
      ]
    },
    {
      group: 'Scholarships & Campus',
      items: [
        'What scholarships are available for undergraduate students?',
        'How do I access the campus library and digital journals?',
        'Who should I contact for hostel or Wi-Fi support?'
      ]
    },
    {
      group: 'Internships & Placements',
      items: [
        'How should I prepare for campus internships and placements?',
        'What skills are recommended before technical interviews?'
      ]
    }
  ];

  const CAREER_TOPICS = {
    'Internship Preparation': {
      summary:
        'Build a strong foundation early with core CS fundamentals, clean GitHub projects, and structured preparation alongside your college Training & Placement Cell.',
      tips: [
        'Ship 2–3 original, well-documented projects with a clear README and live demo link.',
        'Keep your GitHub commit history clean and write concise technical descriptions.',
        'Verify internship timelines directly on official company career portals or campus placement notices.'
      ],
      resources: [
        {
          id: 'car-int-1',
          title: 'Build Your Future with Google',
          provider: 'Google',
          description: 'Official student programs, preparation tips, and learning resources for early-career technologists.',
          type: 'Official Program Hub',
          url: 'https://buildyourfuture.withgoogle.com/'
        },
        {
          id: 'car-int-2',
          title: 'Microsoft Learn Student Hub',
          provider: 'Microsoft',
          description: 'Student-focused skill paths, hands-on projects, and career preparation guides.',
          type: 'Student Portal',
          url: 'https://learn.microsoft.com/en-us/training/student-hub/'
        },
        {
          id: 'car-int-3',
          title: 'GitHub Get Started Docs',
          provider: 'GitHub',
          description: 'Learn repositories, pull requests, Markdown READMEs, and GitHub Pages for your portfolio.',
          type: 'Official Docs',
          url: 'https://docs.github.com/en/get-started'
        }
      ]
    },
    'Resume Building': {
      summary:
        'Focus on a clean, single-page, ATS-friendly format that highlights measurable impact, technical skills, academic projects, and verifiable links.',
      tips: [
        'Start bullet points with strong action verbs and describe what you built, which tools you used, and the outcome.',
        'Avoid overly decorative multi-column templates that confuse automated resume parsers.',
        'Tailor the order of skills and projects to the role you are preparing for.'
      ],
      resources: [
        {
          id: 'car-res-1',
          title: 'Harvard Resume & Cover Letter Guide',
          provider: 'Harvard Career Services',
          description: 'Authoritative guidance on structuring resumes, action verbs, and tailoring cover letters.',
          type: 'Career Guide',
          url: 'https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/'
        },
        {
          id: 'car-res-2',
          title: 'Overleaf LaTeX CV & Resume Templates',
          provider: 'Overleaf',
          description: 'Clean, academic and engineering LaTeX resume templates you can customize and export as PDF.',
          type: 'Templates',
          url: 'https://www.overleaf.com/latex/templates/tagged/cv'
        }
      ]
    },
    'Technical Interviews': {
      summary:
        'Combine steady algorithmic problem-solving with clear verbal explanation of trade-offs, edge cases, and core CS concepts.',
      tips: [
        'Always clarify inputs, constraints, and edge cases before writing code.',
        'Practice explaining time and space complexity using Big-O notation.',
        'Rehearse concise STAR-method stories for behavioral and teamwork questions.'
      ],
      resources: [
        {
          id: 'car-ti-1',
          title: 'Tech Interview Handbook',
          provider: 'Yangshun Tay (Open Source)',
          description: 'Curated interview preparation handbook covering algorithms, study schedules, and behavioral prep.',
          type: 'Open Handbook',
          url: 'https://www.techinterviewhandbook.org/'
        },
        {
          id: 'car-ti-2',
          title: 'Coding Interview University',
          provider: 'Open Source Study Plan',
          description: 'Multi-month self-study checklist covering CS fundamentals, data structures, and system design.',
          type: 'GitHub Study Plan',
          url: 'https://github.com/jwasham/coding-interview-university'
        }
      ]
    },
    'Programming Practice': {
      summary:
        'Consistent daily problem-solving beats last-minute cramming. Focus on understanding patterns rather than memorizing solutions.',
      tips: [
        'Start with 1–2 medium-difficulty pattern exercises per week and review every mistake in a study log.',
        'Compare brute-force vs. optimized solutions to sharpen problem intuition.',
        'Implement key data structures from scratch at least once in your primary language.'
      ],
      resources: [
        {
          id: 'car-pp-1',
          title: 'HackerRank Algorithms Track',
          provider: 'HackerRank',
          description: 'Structured practice challenges ranging from warm-ups to graph theory and dynamic programming.',
          type: 'Practice Platform',
          url: 'https://www.hackerrank.com/domains/algorithms'
        },
        {
          id: 'car-pp-2',
          title: 'Exercism Code Practice & Mentoring',
          provider: 'Exercism (Non-Profit)',
          description: 'Free language tracks with automated tests and community feedback across 70+ languages.',
          type: 'Practice Platform',
          url: 'https://exercism.org/'
        },
        {
          id: 'car-pp-3',
          title: 'NeetCode DSA Roadmap',
          provider: 'NeetCode',
          description: 'Visual topic dependency tree to practice interview patterns in logical order.',
          type: 'Roadmap',
          url: 'https://neetcode.io/roadmap'
        }
      ]
    },
    'Career Development': {
      summary:
        'Plan long-term growth by understanding target role skill trees, strengthening fundamentals, and building a habit of continuous learning.',
      tips: [
        'Choose one primary specialization (e.g., Web, AI/ML, Java Backend) while keeping CS basics sharp.',
        'Document what you learn through small open-source contributions or technical notes.',
        'Review role roadmaps quarterly and update your CampusMate study goals accordingly.'
      ],
      resources: [
        {
          id: 'car-cd-1',
          title: 'Developer Roadmaps (roadmap.sh)',
          provider: 'roadmap.sh Community',
          description: 'Interactive community-maintained skill roadmaps for Frontend, Backend, AI/ML, DevOps, and more.',
          type: 'Interactive Roadmaps',
          url: 'https://roadmap.sh/'
        },
        {
          id: 'car-cd-2',
          title: 'Open Source Society University (CS)',
          provider: 'OSSU Community',
          description: 'Self-taught computer science curriculum using free university courses worldwide.',
          type: 'Curriculum',
          url: 'https://github.com/ossu/computer-science'
        },
        {
          id: 'car-cd-3',
          title: 'Google Cloud Skills Boost / Google Skills',
          provider: 'Google',
          description: 'Hands-on labs and skill badges across cloud, data, and AI fundamentals.',
          type: 'Learning Platform',
          url: 'https://www.skills.google/'
        }
      ]
    }
  };

  const CAREER_CHECKLIST_ITEMS = [
    { id: 'cc-1', label: 'Create or update a clean 1-page ATS-friendly resume' },
    { id: 'cc-2', label: 'Publish at least 2 documented projects on GitHub' },
    { id: 'cc-3', label: 'Complete core DSA topic review (arrays, trees, graphs, DP)' },
    { id: 'cc-4', label: 'Write 3 STAR-method stories for behavioral interviews' },
    { id: 'cc-5', label: 'Practice 2 timed mock technical interviews' },
    { id: 'cc-6', label: 'Review official college placement cell guidelines' }
  ];

  /* ------------------------------------------------------------------------
     2. Date, Validation & Utility Helpers
     ------------------------------------------------------------------------ */
  function isValidISODate(str) {
    if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
    const [y, m, d] = str.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function toISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function todayISO() {
    return toISODate(new Date());
  }

  function addDaysISO(baseISO, offsetDays) {
    if (!isValidISODate(baseISO)) baseISO = todayISO();
    const [y, m, d] = baseISO.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + offsetDays);
    return toISODate(dt);
  }

  function dayOfWeek(iso) {
    if (!isValidISODate(iso)) return 1;
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).getDay(); // 0 = Sun
  }

  function daysBetween(startISO, endISO) {
    if (!isValidISODate(startISO) || !isValidISODate(endISO)) return 0;
    const [y1, m1, d1] = startISO.split('-').map(Number);
    const [y2, m2, d2] = endISO.split('-').map(Number);
    return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
  }

  function formatReadableDate(iso) {
    if (!isValidISODate(iso)) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function formatShortDate(iso) {
    if (!isValidISODate(iso)) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function roundHalf(n) {
    return Math.max(0.5, Math.round(n * 2) / 2);
  }

  function formatClock(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const m = String(Math.floor(clamped / 60)).padStart(2, '0');
    const s = String(clamped % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function playCompletionChime() {
    if (!state.preferences.focusSound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 soft triad
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const t = ctx.currentTime + idx * 0.14;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.09, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    } catch (_err) {
      // Silently skip if browser blocks Web Audio
    }
  }

  function copyTextSafely(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject(new Error('copy_failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. State & LocalStorage Persistence (with Activity Log & Bookmarks)
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return {
      version: 3,
      profile: {
        name: 'Student',
        skillLevel: 'Beginner',
        defaultDailyHours: 3
      },
      preferences: {
        planHorizon: 14,
        skipSundays: false,
        focusSound: true
      },
      theme: prefersDark ? 'dark' : 'light',
      subjects: [],
      tasks: [],
      bookmarks: [],
      notes: '',
      careerChecklist: {},
      activityLog: {}, // { 'YYYY-MM-DD': { tasks: number, focusMinutes: number, sessions: number } }
      focusStats: {
        totalMinutes: 0,
        totalSessions: 0
      }
    };
  }

  function sanitizeState(parsed) {
    const base = createDefaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      version: 3,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      preferences: { ...base.preferences, ...(parsed.preferences || {}) },
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      subjects: Array.isArray(parsed.subjects)
        ? parsed.subjects.filter((s) => s && typeof s.name === 'string' && isValidISODate(s.examDate))
        : [],
      tasks: Array.isArray(parsed.tasks)
        ? parsed.tasks.filter((t) => t && typeof t.title === 'string' && isValidISODate(t.date))
        : [],
      bookmarks: Array.isArray(parsed.bookmarks)
        ? [...new Set(parsed.bookmarks.filter((id) => typeof id === 'string'))]
        : [],
      notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 3000) : '',
      careerChecklist:
        parsed.careerChecklist && typeof parsed.careerChecklist === 'object'
          ? parsed.careerChecklist
          : {},
      activityLog:
        parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
      focusStats: {
        totalMinutes: Number(parsed.focusStats?.totalMinutes) || 0,
        totalSessions: Number(parsed.focusStats?.totalSessions) || 0
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (_err) {
      return createDefaultState();
    }
  }

  let state = loadState();
  let activeTaskFilter = 'all';
  let activeCareerTopic = 'Internship Preparation';
  let botpressLoaded = false;
  let pendingConfirmAction = null;
  let notesSaveTimer = null;

  // Command palette state
  let cmdItems = [];
  let cmdSelectedIndex = 0;

  // Focus timer runtime state
  let focusMode = 'pomodoro';
  let focusTotalSeconds = FOCUS_MODES.pomodoro.minutes * 60;
  let focusRemainingSeconds = focusTotalSeconds;
  let focusIntervalId = null;
  let focusRunning = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      showToast('Could not save to LocalStorage (storage may be full or disabled).', 'error');
    }
  }

  function logActivity(deltaTasks = 0, deltaFocusMinutes = 0, deltaSessions = 0) {
    const key = todayISO();
    const cur = state.activityLog[key] || { tasks: 0, focusMinutes: 0, sessions: 0 };
    cur.tasks = Math.max(0, (Number(cur.tasks) || 0) + deltaTasks);
    cur.focusMinutes = Math.max(0, (Number(cur.focusMinutes) || 0) + deltaFocusMinutes);
    cur.sessions = Math.max(0, (Number(cur.sessions) || 0) + deltaSessions);
    state.activityLog[key] = cur;
  }

  function computeStudyStreak() {
    const today = todayISO();
    let streak = 0;
    let cursor = today;

    // If today has no activity yet, allow streak starting from yesterday
    const hasToday =
      (state.activityLog[today]?.tasks || 0) > 0 ||
      (state.activityLog[today]?.focusMinutes || 0) > 0;
    if (!hasToday) {
      cursor = addDaysISO(today, -1);
    }

    for (let i = 0; i < 365; i++) {
      const entry = state.activityLog[cursor];
      if (entry && ((entry.tasks || 0) > 0 || (entry.focusMinutes || 0) > 0)) {
        streak++;
        cursor = addDaysISO(cursor, -1);
      } else {
        break;
      }
    }
    return streak;
  }

  /* ------------------------------------------------------------------------
     4. Rule-Based Study Schedule Generator
     ------------------------------------------------------------------------ */
  const PRIORITY_WEIGHT = { Low: 1, Medium: 2, High: 3 };
  const DIFFICULTY_WEIGHT = { Easy: 1, Medium: 1.5, Hard: 2.2 };

  function phaseLabelForProgress(progressRatio) {
    if (progressRatio < 0.4) return 'Fundamentals & core concepts';
    if (progressRatio < 0.75) return 'Practice problems & structured notes';
    return 'Revision, past papers & mock test';
  }

  function taskMatchesSubject(task, subj) {
    if (!task || !subj) return false;
    if (task.subjectId && task.subjectId === subj.id) return true;
    const tName = String(task.subject || '').trim().toLowerCase();
    const sName = String(subj.name || '').trim().toLowerCase();
    return Boolean(tName && sName && tName === sName);
  }

  function buildRuleBasedSchedule() {
    const today = todayISO();
    const activeSubjects = state.subjects.filter((s) => isValidISODate(s.examDate) && s.examDate >= today);
    if (!activeSubjects.length) {
      return {
        ok: false,
        message: 'Add at least one subject with a today or future exam date first.'
      };
    }

    // Preserve ALL manual tasks and ALL already-completed generated tasks
    const preserved = state.tasks.filter((t) => !t.generated || t.completed);

    // Strictly respect BOTH the global daily budget AND each subject's individual daily cap
    const globalCap = Math.min(12, Math.max(0.5, Number(state.profile.defaultDailyHours) || 3));
    const globalCapUnits = Math.max(1, Math.floor(globalCap * 2)); // 0.5h units

    const horizonCap = Number(state.preferences.planHorizon) || 14;
    const maxDays = Math.min(
      horizonCap,
      Math.max(...activeSubjects.map((s) => Math.max(0, daysBetween(today, s.examDate))))
    );
    const totalDaysToPlan = Math.max(1, maxDays + 1);
    const skipSundays = Boolean(state.preferences.skipSundays);

    // Pre-seed session counters from preserved generated tasks so session numbers remain unique
    const subjectDayCounts = {};
    activeSubjects.forEach((subj) => {
      subjectDayCounts[subj.id] = preserved.filter(
        (t) => t.generated && taskMatchesSubject(t, subj)
      ).length;
    });

    const newTasks = [];
    let totalAllocatedHours = 0;

    for (let dOffset = 0; dOffset < totalDaysToPlan; dOffset++) {
      const dateISO = addDaysISO(today, dOffset);

      if (skipSundays && dayOfWeek(dateISO) === 0) {
        // Never skip if an exam falls on that Sunday itself
        const examToday = activeSubjects.some((s) => s.examDate === dateISO);
        if (!examToday) continue;
      }

      // Deduct ALL preserved (manual + completed generated) task hours already on this day
      const preservedToday = preserved.filter((t) => t.date === dateISO);
      const usedGlobalUnits = preservedToday.reduce(
        (sum, t) => sum + Math.max(0, Math.round((Number(t.hours) || 0) * 2)),
        0
      );
      let remainingUnits = Math.max(0, globalCapUnits - usedGlobalUnits);
      if (remainingUnits <= 0) continue;

      const eligible = activeSubjects.filter((s) => daysBetween(dateISO, s.examDate) >= 0);
      if (!eligible.length) continue;

      const scored = eligible
        .map((subj) => {
          const daysLeft = Math.max(0, daysBetween(dateISO, subj.examDate));
          const pScore = PRIORITY_WEIGHT[subj.priority] || 2;
          const dScore = DIFFICULTY_WEIGHT[subj.difficulty] || 1.5;
          const urgencyBoost = 5 / (daysLeft + 1);
          const weight = pScore * 2.0 + dScore * 1.5 + urgencyBoost;
          const rawCap = Number(subj.dailyHours);
          const subjCap = Math.min(
            12,
            Math.max(0.5, Number.isFinite(rawCap) && rawCap > 0 ? rawCap : globalCap)
          );
          const capUnits = Math.max(1, Math.floor(subjCap * 2));

          const subjPreservedToday = preservedToday.filter((t) => taskMatchesSubject(t, subj));
          const usedSubjUnits = subjPreservedToday.reduce(
            (sum, t) => sum + Math.max(0, Math.round((Number(t.hours) || 0) * 2)),
            0
          );
          const hasCompletedGenToday = subjPreservedToday.some((t) => t.generated && t.completed);

          // Prevent duplicate generated sessions on days where a completed generated session exists,
          // and deduct any manual task hours from this subject's daily cap.
          const availableCapUnits = hasCompletedGenToday ? 0 : Math.max(0, capUnits - usedSubjUnits);

          return { subj, daysLeft, weight, capUnits: availableCapUnits };
        })
        .filter((item) => item.capUnits > 0);

      if (!scored.length) continue;
      scored.sort((a, b) => b.weight - a.weight);

      // Select top subjects up to 4 per day (allows redistributing unused time if 1-3 hit caps)
      const dailySelection = scored.slice(0, Math.min(4, scored.length));

      // Iterative water-filling in 0.5h units:
      // Guarantees existing + new <= subjCap AND existing + new <= globalCap,
      // automatically redistributing unused budget when a subject reaches its cap.
      const allocUnits = new Map(dailySelection.map((item) => [item.subj.id, 0]));
      let totalAssignedUnits = 0;

      while (remainingUnits > 0) {
        const uncapped = dailySelection.filter(
          (item) => allocUnits.get(item.subj.id) < item.capUnits
        );
        if (!uncapped.length) break;

        const uncappedWeightSum = uncapped.reduce((sum, item) => sum + item.weight, 0) || 1;
        const targetTotal = totalAssignedUnits + 1;

        let pick = uncapped[0];
        let bestDeficit = -Infinity;
        for (const item of uncapped) {
          const share = (item.weight / uncappedWeightSum) * targetTotal;
          const deficit = share - allocUnits.get(item.subj.id);
          if (
            deficit > bestDeficit + 1e-9 ||
            (Math.abs(deficit - bestDeficit) <= 1e-9 && item.weight > pick.weight)
          ) {
            bestDeficit = deficit;
            pick = item;
          }
        }

        allocUnits.set(pick.subj.id, allocUnits.get(pick.subj.id) + 1);
        totalAssignedUnits += 1;
        remainingUnits -= 1;
      }

      dailySelection.forEach((item) => {
        const units = allocUnits.get(item.subj.id) || 0;
        if (units <= 0) return;
        const alloc = units * 0.5;
        totalAllocatedHours += alloc;

        const totalWindow = Math.max(1, daysBetween(today, item.subj.examDate) + 1);
        const progressRatio = Math.min(1, dOffset / totalWindow);
        const phase =
          item.daysLeft === 0
            ? 'Exam-day quick review & key formulas'
            : phaseLabelForProgress(progressRatio);

        subjectDayCounts[item.subj.id] = (subjectDayCounts[item.subj.id] || 0) + 1;
        const sessionNo = subjectDayCounts[item.subj.id];
        const goalSnippet = item.subj.goals
          ? ` — Focus: ${item.subj.goals.slice(0, 56)}${item.subj.goals.length > 56 ? '…' : ''}`
          : '';

        newTasks.push({
          id: uid('task'),
          subjectId: item.subj.id,
          subject: item.subj.name,
          title: `${item.subj.name}: ${phase} (Session ${sessionNo})${goalSnippet}`,
          date: dateISO,
          hours: alloc,
          priority: item.daysLeft <= 2 ? 'High' : item.subj.priority,
          completed: false,
          generated: true
        });
      });
    }

    state.tasks = [...preserved, ...newTasks];
    saveState();

    return {
      ok: true,
      count: newTasks.length,
      preservedCount: preserved.length,
      days: totalDaysToPlan,
      dailyCap: globalCap,
      totalHours: totalAllocatedHours
    };
  }

  /* ------------------------------------------------------------------------
     5. Exporters (.ics Calendar & CSV Schedule)
     ------------------------------------------------------------------------ */
  function escapeICS(str) {
    return String(str ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function compactDate(iso) {
    return iso.replace(/-/g, '');
  }

  function triggerDownload(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportScheduleICS() {
    const activeExams = state.subjects.filter((s) => isValidISODate(s.examDate));
    const pendingTasks = state.tasks.filter((t) => !t.completed && isValidISODate(t.date));

    if (!activeExams.length && !pendingTasks.length) {
      showToast('Add subjects or pending tasks before exporting a calendar.', 'warning');
      return;
    }

    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CampusMate 2.0//Study Planner//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:CampusMate Study Schedule'
    ];

    activeExams.forEach((subj) => {
      const start = compactDate(subj.examDate);
      const end = compactDate(addDaysISO(subj.examDate, 1));
      lines.push(
        'BEGIN:VEVENT',
        `UID:${subj.id}@campusmate`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${escapeICS(`EXAM: ${subj.name}`)}`,
        `DESCRIPTION:${escapeICS(`Priority: ${subj.priority} | Difficulty: ${subj.difficulty}${subj.goals ? ' | Goals: ' + subj.goals : ''}`)}`,
        'END:VEVENT'
      );
    });

    pendingTasks.forEach((task) => {
      const start = compactDate(task.date);
      const end = compactDate(addDaysISO(task.date, 1));
      lines.push(
        'BEGIN:VEVENT',
        `UID:${task.id}@campusmate`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${escapeICS(task.title)}`,
        `DESCRIPTION:${escapeICS(`Subject: ${task.subject || 'General'} | Duration: ${task.hours || 1}h | Priority: ${task.priority}`)}`,
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    triggerDownload(lines.join('\r\n'), `campusmate-schedule-${todayISO()}.ics`, 'text/calendar;charset=utf-8');
    showToast(`Exported ${activeExams.length} exam(s) & ${pendingTasks.length} task(s) to .ics calendar.`);
  }

  function exportScheduleCSV() {
    if (!state.tasks.length) {
      showToast('No study tasks to export yet.', 'warning');
      return;
    }
    const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Date', 'Subject', 'Title', 'Hours', 'Priority', 'Status', 'Type'].join(',')];
    state.tasks
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((t) => {
        rows.push(
          [
            csvEsc(t.date),
            csvEsc(t.subject || 'General'),
            csvEsc(t.title),
            t.hours || 1,
            csvEsc(t.priority),
            t.completed ? 'Completed' : 'Pending',
            t.generated ? 'Auto-Generated' : 'Manual'
          ].join(',')
        );
      });
    triggerDownload(rows.join('\r\n'), `campusmate-tasks-${todayISO()}.csv`, 'text/csv;charset=utf-8');
    showToast(`Exported ${state.tasks.length} task(s) to CSV.`);
  }

  /* ------------------------------------------------------------------------
     6. Recommendation Engine (Skill Level + Active Subject Match)
     ------------------------------------------------------------------------ */
  function getPersonalizedResources(limit = 4) {
    const skill = state.profile.skillLevel || 'Beginner';
    const subjectNames = state.subjects.map((s) => s.name.toLowerCase());

    const scored = LEARNING_RESOURCES.map((res) => {
      let score = 0;
      if (res.difficulty === skill) score += 4;
      else if (
        (skill === 'Beginner' && res.difficulty === 'Intermediate') ||
        (skill === 'Intermediate' && res.difficulty === 'Beginner') ||
        (skill === 'Advanced' && res.difficulty === 'Intermediate')
      ) {
        score += 1;
      }

      const haystack = `${res.category} ${res.title} ${res.keywords.join(' ')}`.toLowerCase();
      subjectNames.forEach((subjName) => {
        const tokens = subjName.split(/\s+/).filter((t) => t.length >= 2);
        const directMatch =
          subjName.includes(res.category.toLowerCase()) ||
          res.keywords.some((kw) => subjName.includes(kw));
        if (directMatch) score += 6;
        else if (tokens.some((tok) => haystack.includes(tok))) score += 3;
      });

      if (state.bookmarks.includes(res.id)) score += 0.5;
      return { res, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((item) => item.res);
  }

  /* ------------------------------------------------------------------------
     7. Toast & Confirmation Modal Utilities
     ------------------------------------------------------------------------ */
  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : type === 'warning' ? 'toast-warning' : ''}`;
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  }

  function openConfirmModal(title, message, proceedLabel, onConfirm) {
    lastFocusedBeforeModal = document.activeElement;
    document.getElementById('confirmModalTitle').textContent = title;
    document.getElementById('confirmModalMessage').textContent = message;
    document.getElementById('confirmProceedBtn').textContent = proceedLabel;
    pendingConfirmAction = onConfirm;
    document.getElementById('confirmModal').classList.remove('hidden');
    document.getElementById('confirmProceedBtn').focus();
  }

  function closeConfirmModal() {
    const modal = document.getElementById('confirmModal');
    const wasOpen = !modal.classList.contains('hidden');
    modal.classList.add('hidden');
    pendingConfirmAction = null;
    if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

  /* ------------------------------------------------------------------------
     8. Theme & Navigation Routing
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    state.theme = next;
    document.documentElement.setAttribute('data-theme', next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#070e1b' : '#0F2342');

    const label = document.getElementById('sidebarThemeLabel');
    if (label) label.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';

    const btnLight = document.getElementById('themeBtnLight');
    const btnDark = document.getElementById('themeBtnDark');
    if (btnLight && btnDark) {
      btnLight.classList.toggle('active', next === 'light');
      btnDark.classList.toggle('active', next === 'dark');
    }
    saveState();
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    showToast(`Switched to ${state.theme === 'dark' ? 'Dark' : 'Light'} mode.`);
  }

  let lastFocusedBeforeModal = null;

  function getFocusableElements(container) {
    if (!container || typeof container.querySelectorAll !== 'function') return [];
    return [...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((el) => !el.classList?.contains('hidden') && el.offsetParent !== null);
  }

  function trapFocusKeydown(e, container) {
    if (e.key !== 'Tab') return;
    const items = getFocusableElements(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function syncSidebarInertState() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    const isMobile = window.innerWidth <= 1024;
    const isOpen = sidebar.classList.contains('open');
    if (isMobile && !isOpen) {
      sidebar.setAttribute('inert', '');
      sidebar.setAttribute('aria-hidden', 'true');
    } else {
      sidebar.removeAttribute('inert');
      sidebar.removeAttribute('aria-hidden');
    }
  }

  function openMobileSidebar() {
    if (window.innerWidth > 1024) return;
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('visible');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    syncSidebarInertState();
    const closeBtn = document.getElementById('sidebarCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeMobileSidebar(restoreFocus = false) {
    const sidebar = document.getElementById('sidebar');
    const wasOpen = sidebar.classList.contains('open');
    sidebar.classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('visible');
    const menuBtn = document.getElementById('mobileMenuBtn');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
    syncSidebarInertState();
    if (restoreFocus && wasOpen && window.innerWidth <= 1024) {
      menuBtn.focus();
    }
  }

  function goToAddTask() {
    navigateTo('planner', true);
    const form = document.getElementById('quickTaskForm');
    const titleInput = document.getElementById('taskTitle');
    const card = form?.parentElement || form;
    setTimeout(() => {
      if (form && typeof form.scrollIntoView === 'function') {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (card && card.classList) {
        card.classList.remove('quick-task-highlight');
        void card.offsetWidth;
        card.classList.add('quick-task-highlight');
        setTimeout(() => card.classList.remove('quick-task-highlight'), 1500);
      }
      if (titleInput) titleInput.focus();
    }, 80);
  }

  function getAllBookmarkableResources() {
    const learning = LEARNING_RESOURCES.map((r) => ({ ...r, source: 'Learning' }));
    const career = [];
    Object.entries(CAREER_TOPICS).forEach(([topicName, topic]) => {
      (topic.resources || []).forEach((r) => {
        career.push({
          ...r,
          category: 'Career',
          difficulty: topicName,
          source: 'Career'
        });
      });
    });
    return [...learning, ...career];
  }

  function setupRovingTablist(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener('keydown', (e) => {
      const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(e.key)) return;
      const tabs = [...container.querySelectorAll('[role="tab"]')];
      if (!tabs.length) return;
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    });
  }

  function setActiveTabAttributes(containerSelector, activeMatcher, panelId) {
    const panel = panelId ? document.getElementById(panelId) : null;
    document.querySelectorAll(`${containerSelector} .tab-pill`).forEach((btn) => {
      const isActive = activeMatcher(btn);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && panel && btn.id) {
        panel.setAttribute('aria-labelledby', btn.id);
      }
    });
  }

  function ensureBotpressLoaded(forceReload = false) {
    const iframe = document.getElementById('botpressIframe');
    const loader = document.getElementById('botpressLoading');
    if (!iframe || !loader) return;

    if (!botpressLoaded || forceReload) {
      loader.classList.remove('hidden');
      const target = iframe.dataset.botpressSrc || BOTPRESS_URL;
      iframe.src = forceReload ? `${target}&_t=${Date.now()}` : target;
      botpressLoaded = true;

      setTimeout(() => {
        loader.classList.add('hidden');
      }, 5000);
    }
  }

  function navigateTo(viewId, updateHash = true) {
    const validView = VIEW_TITLES[viewId] ? viewId : 'dashboard';

    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${validView}`);
    });

    document.querySelectorAll('.sidebar-nav .nav-item').forEach((link) => {
      const isCurrent = link.dataset.nav === validView;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    document.getElementById('topbarTitle').textContent = VIEW_TITLES[validView];
    document.title = focusRunning
      ? `(${formatClock(focusRemainingSeconds)}) ${VIEW_TITLES[validView]} — CampusMate 2.0`
      : `${VIEW_TITLES[validView]} — CampusMate 2.0`;

    if (updateHash && window.location.hash !== `#${validView}`) {
      history.replaceState(null, '', `#${validView}`);
    }

    closeMobileSidebar();

    if (validView === 'assistant') ensureBotpressLoaded(false);
    if (validView === 'settings') renderSettings();
    if (validView === 'focus') renderFocusTimer();

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ------------------------------------------------------------------------
     9. Focus Timer Engine (Pomodoro / Deep Work / Sprint / Break)
     ------------------------------------------------------------------------ */
  function updateFocusDisplays() {
    const clockStr = formatClock(focusRemainingSeconds);
    document.getElementById('focusClockDisplay').textContent = clockStr;
    document.getElementById('focusModeLabel').textContent = FOCUS_MODES[focusMode].label;

    const progress = focusTotalSeconds > 0 ? 1 - focusRemainingSeconds / focusTotalSeconds : 0;
    const offset = RING_CIRCUMFERENCE * (1 - Math.min(1, Math.max(0, progress)));
    document.getElementById('focusRingCircle').style.strokeDasharray = String(RING_CIRCUMFERENCE);
    document.getElementById('focusRingCircle').style.strokeDashoffset = String(offset);

    const startBtn = document.getElementById('focusStartPauseBtn');
    startBtn.textContent = focusRunning
      ? 'Pause'
      : focusRemainingSeconds < focusTotalSeconds
        ? 'Resume'
        : 'Start Session';

    // Topbar & Sidebar active pills
    const showPill = focusRunning || focusRemainingSeconds < focusTotalSeconds;
    const topPill = document.getElementById('topbarTimerPill');
    const sideBadge = document.getElementById('sidebarTimerBadge');
    topPill.classList.toggle('hidden', !showPill);
    sideBadge.classList.toggle('hidden', !showPill);
    document.getElementById('topbarTimerText').textContent = clockStr;
    sideBadge.textContent = clockStr;

    if (focusRunning) {
      document.title = `(${clockStr}) CampusMate 2.0`;
    } else if (document.title.startsWith('(')) {
      const currentHash = window.location.hash.replace('#', '') || 'dashboard';
      const activeTitle = VIEW_TITLES[currentHash] || 'Dashboard';
      document.title = `${activeTitle} — CampusMate 2.0`;
    }
  }

  function setFocusMode(mode) {
    if (!FOCUS_MODES[mode]) return;
    stopFocusTimer();
    focusMode = mode;
    focusTotalSeconds = FOCUS_MODES[mode].minutes * 60;
    focusRemainingSeconds = focusTotalSeconds;

    document.querySelectorAll('#focusModeTabs .tab-pill').forEach((btn) => {
      const active = btn.dataset.focusMode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && btn.id) {
        document.getElementById('focusMainPanel')?.setAttribute('aria-labelledby', btn.id);
      }
    });
    updateFocusDisplays();
  }

  function stopFocusTimer() {
    if (focusIntervalId) {
      clearInterval(focusIntervalId);
      focusIntervalId = null;
    }
    focusRunning = false;
  }

  function completeFocusSession(manualLog = false) {
    const elapsedSeconds = focusTotalSeconds - focusRemainingSeconds;
    const minutesLogged = manualLog
      ? Math.max(1, Math.round(elapsedSeconds / 60))
      : FOCUS_MODES[focusMode].minutes;

    stopFocusTimer();
    focusRemainingSeconds = focusTotalSeconds;

    if (FOCUS_MODES[focusMode].loggable) {
      if (manualLog && elapsedSeconds < 60) {
        showToast('Study at least 1 minute to log a focus session.', 'warning');
      } else {
        logActivity(0, minutesLogged, 1);
        state.focusStats.totalMinutes += minutesLogged;
        state.focusStats.totalSessions += 1;
        saveState();
        playCompletionChime();
        showToast(`Focus session logged! +${minutesLogged} min added to your streak.`);
      }
    } else {
      playCompletionChime();
      showToast('Break finished — ready for your next study sprint!');
    }

    updateFocusDisplays();
    renderFocusTimer();
    renderDashboard();
  }

  function toggleFocusStartPause() {
    if (focusRunning) {
      stopFocusTimer();
      updateFocusDisplays();
      return;
    }
    focusRunning = true;
    focusIntervalId = setInterval(() => {
      focusRemainingSeconds -= 1;
      if (focusRemainingSeconds <= 0) {
        focusRemainingSeconds = 0;
        completeFocusSession(false);
      } else {
        updateFocusDisplays();
      }
    }, 1000);
    updateFocusDisplays();
  }

  function renderFocusTimer() {
    const select = document.getElementById('focusTaskSelect');
    const prevVal = select.value;
    const pendingTasks = state.tasks.filter((t) => !t.completed);
    select.innerHTML =
      '<option value="">Free Study Session</option>' +
      pendingTasks
        .slice(0, 40)
        .map(
          (t) =>
            `<option value="${escapeHTML(t.id)}">${escapeHTML(t.title.slice(0, 72))}</option>`
        )
        .join('');

    if (pendingTasks.some((t) => t.id === prevVal)) {
      select.value = prevVal;
    }

    const activeTask = state.tasks.find((t) => t.id === select.value);
    document.getElementById('focusActiveTaskLabel').textContent = activeTask
      ? activeTask.subject || activeTask.title
      : 'Free Study Session';

    document.getElementById('focusSoundToggle').checked = Boolean(state.preferences.focusSound);

    const todayEntry = state.activityLog[todayISO()] || { focusMinutes: 0, sessions: 0 };
    document.getElementById('focusTodaySessions').textContent = String(todayEntry.sessions || 0);
    document.getElementById('focusTodayMinutes').textContent = `${todayEntry.focusMinutes || 0}m`;
    document.getElementById('focusTotalMinutes').textContent = `${state.focusStats.totalMinutes || 0}m`;
    document.getElementById('focusStreakCount').textContent = `${computeStudyStreak()}d`;

    updateFocusDisplays();
  }

  /* ------------------------------------------------------------------------
     10. Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function buildCommandCatalog(query) {
    const q = (query || '').trim().toLowerCase();
    const items = [];

    // Navigation
    Object.entries(VIEW_TITLES).forEach(([id, title]) => {
      items.push({
        type: 'Page',
        title,
        subtitle: `Go to ${title}`,
        run: () => navigateTo(id)
      });
    });

    // Quick actions
    items.push(
      {
        type: 'Action',
        title: `Switch to ${state.theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        subtitle: 'Toggle color theme',
        run: toggleTheme
      },
      {
        type: 'Action',
        title: 'Launch Live Botpress Chatbot',
        subtitle: 'Open hosted assistant in new tab',
        run: () => window.open(BOTPRESS_URL, '_blank', 'noopener,noreferrer')
      },
      {
        type: 'Action',
        title: 'Generate Rule-Based Study Schedule',
        subtitle: 'Build daily study sessions from subjects',
        run: () => {
          navigateTo('planner');
          const res = buildRuleBasedSchedule();
          renderAll();
          showToast(
            res.ok
              ? `Generated ${res.count} study sessions (${res.dailyCap}h/day cap).`
              : res.message,
            res.ok ? 'success' : 'warning'
          );
        }
      },
      {
        type: 'Action',
        title: 'Export Calendar (.ics)',
        subtitle: 'Download exams & pending tasks for Google/Outlook',
        run: exportScheduleICS
      }
    );

    // Learning resources
    LEARNING_RESOURCES.forEach((res) => {
      items.push({
        type: res.category,
        title: res.title,
        subtitle: `${res.provider} • ${res.difficulty}`,
        run: () => window.open(res.url, '_blank', 'noopener,noreferrer')
      });
    });

    // All tasks (both pending and completed, clearly labelled)
    state.tasks
      .slice(0, 40)
      .forEach((t) => {
        items.push({
          type: t.completed ? 'Completed' : 'Task',
          title: t.title,
          subtitle: `${t.subject || 'General'} • ${formatShortDate(t.date)}${t.completed ? ' • Done' : ''}`,
          run: () => {
            activeTaskFilter = t.completed ? 'completed' : 'all';
            setActiveTabAttributes(
              '#taskFilterTabs',
              (b) => b.dataset.filter === activeTaskFilter,
              'plannerTasksList'
            );
            navigateTo('planner');
            renderPlanner();
          }
        });
      });

    // Career resources
    Object.entries(CAREER_TOPICS).forEach(([topicName, topic]) => {
      (topic.resources || []).forEach((res) => {
        items.push({
          type: 'Career',
          title: res.title,
          subtitle: `${res.provider} • ${topicName}`,
          run: () => window.open(res.url, '_blank', 'noopener,noreferrer')
        });
      });
    });

    if (!q) return items.slice(0, 12);
    return items
      .filter((item) => `${item.title} ${item.subtitle} ${item.type}`.toLowerCase().includes(q))
      .slice(0, 16);
  }

  function renderCmdResults() {
    const q = document.getElementById('cmdInput').value;
    cmdItems = buildCommandCatalog(q);
    cmdSelectedIndex = 0;

    const container = document.getElementById('cmdResults');
    if (!cmdItems.length) {
      container.innerHTML = `<div class="cmd-empty">No matching pages, resources, or tasks found.</div>`;
      return;
    }

    container.innerHTML = cmdItems
      .map(
        (item, idx) => `
      <button type="button" class="cmd-item ${idx === cmdSelectedIndex ? 'selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdSelectedIndex}">
        <div class="cmd-item-main">
          <strong>${escapeHTML(item.title)}</strong>
          <span>${escapeHTML(item.subtitle)}</span>
        </div>
        <span class="badge badge-neutral">${escapeHTML(item.type)}</span>
      </button>
    `
      )
      .join('');
  }

  function updateCmdSelectionHighlight() {
    document.querySelectorAll('#cmdResults .cmd-item').forEach((btn, idx) => {
      const selected = idx === cmdSelectedIndex;
      btn.classList.toggle('selected', selected);
      btn.setAttribute('aria-selected', String(selected));
      if (selected) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  function openCmdPalette() {
    lastFocusedBeforeModal = document.activeElement;
    const modal = document.getElementById('cmdPaletteModal');
    modal.classList.remove('hidden');
    const input = document.getElementById('cmdInput');
    input.value = '';
    renderCmdResults();
    setTimeout(() => input.focus(), 10);
  }

  function closeCmdPalette() {
    const modal = document.getElementById('cmdPaletteModal');
    const wasOpen = !modal.classList.contains('hidden');
    modal.classList.add('hidden');
    if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

  /* ------------------------------------------------------------------------
     11. Shared Renderers (Tasks, Resource Cards, Empty States)
     ------------------------------------------------------------------------ */
  function priorityBadgeClass(priority) {
    if (priority === 'High') return 'badge-high';
    if (priority === 'Low') return 'badge-low';
    return 'badge-medium';
  }

  function emptyStateHTML(title, message, buttonHTML = '') {
    return `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2"/>
          <path d="M8 10h8M8 14h5"/>
        </svg>
        <h4>${escapeHTML(title)}</h4>
        <p>${escapeHTML(message)}</p>
        ${buttonHTML}
      </div>
    `;
  }

  function taskItemHTML(task, showActions = true) {
    const isToday = task.date === todayISO();
    const isPast = task.date < todayISO() && !task.completed;
    const dateBadge = isToday
      ? 'Today'
      : isPast
        ? `Overdue · ${formatShortDate(task.date)}`
        : formatShortDate(task.date);

    return `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${escapeHTML(task.id)}">
        <input
          type="checkbox"
          class="task-checkbox"
          ${task.completed ? 'checked' : ''}
          aria-label="Mark ${escapeHTML(task.title)} as ${task.completed ? 'incomplete' : 'complete'}"
          data-action="toggle-task"
          data-id="${escapeHTML(task.id)}"
        />
        <div class="task-body">
          <div class="task-title">${escapeHTML(task.title)}</div>
          <div class="task-meta">
            <span class="badge ${priorityBadgeClass(task.priority)}">${escapeHTML(task.priority)}</span>
            ${task.subject ? `<span class="badge badge-neutral">${escapeHTML(task.subject)}</span>` : ''}
            <span>${escapeHTML(dateBadge)}</span>
            <span>• ${Number(task.hours || 1).toFixed(1).replace(/\.0$/, '')}h</span>
            ${task.generated ? '<span class="badge badge-teal">Auto</span>' : ''}
          </div>
        </div>
        ${
          showActions
            ? `
          <div class="task-actions">
            ${
              !task.completed
                ? `<button type="button" class="task-action-btn" data-action="focus-task" data-id="${escapeHTML(task.id)}" aria-label="Start focus timer for this task" title="Focus on this task">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>
                  </button>`
                : ''
            }
            <button type="button" class="task-action-btn" data-action="edit-task" data-id="${escapeHTML(task.id)}" aria-label="Edit task" title="Edit task">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </button>
            <button type="button" class="task-action-btn delete" data-action="delete-task" data-id="${escapeHTML(task.id)}" aria-label="Delete task" title="Delete task">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function bookmarkButtonHTML(resourceId) {
    const saved = state.bookmarks.includes(resourceId);
    return `
      <button
        type="button"
        class="bookmark-btn ${saved ? 'saved' : ''}"
        data-action="toggle-bookmark"
        data-id="${escapeHTML(resourceId)}"
        aria-pressed="${saved}"
        aria-label="${saved ? 'Remove bookmark' : 'Save resource bookmark'}"
        title="${saved ? 'Bookmarked' : 'Save to reading list'}"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
      </button>
    `;
  }

  function resourceCardHTML(res) {
    const diffBadge =
      res.difficulty === 'Beginner'
        ? 'badge-low'
        : res.difficulty === 'Advanced'
          ? 'badge-high'
          : 'badge-medium';

    return `
      <article class="resource-card">
        <div class="resource-card-top">
          <span class="badge badge-teal">${escapeHTML(res.category)}</span>
          <div class="resource-top-actions">
            <span class="badge ${diffBadge}">${escapeHTML(res.difficulty)}</span>
            ${bookmarkButtonHTML(res.id)}
          </div>
        </div>
        <div>
          <h4>${escapeHTML(res.title)}</h4>
          <span class="resource-provider">${escapeHTML(res.provider)}</span>
        </div>
        <p class="resource-desc">${escapeHTML(res.description)}</p>
        <div class="resource-footer">
          <span class="resource-type">${escapeHTML(res.type)}</span>
          <a href="${escapeHTML(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            Open Resource ↗
          </a>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     12. Section Renderers
     ------------------------------------------------------------------------ */
  function renderProfileHeader() {
    const name = (state.profile.name || 'Student').trim();
    const initial = name.charAt(0).toUpperCase() || 'S';

    document.getElementById('topbarUserName').textContent = name;
    document.getElementById('topbarAvatar').textContent = initial;

    const hour = new Date().getHours();
    const salutation = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    document.getElementById('dashboardGreeting').textContent = `${salutation}, ${name}!`;

    document.getElementById('topbarDate').textContent = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function renderWeeklyActivityChart() {
    const today = todayISO();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const iso = addDaysISO(today, -i);
      const entry = state.activityLog[iso] || { tasks: 0, focusMinutes: 0 };
      const score = (Number(entry.tasks) || 0) + Math.round((Number(entry.focusMinutes) || 0) / 15);
      const [y, m, d] = iso.split('-').map(Number);
      const label = new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short' });
      days.push({ iso, label, tasks: Number(entry.tasks) || 0, mins: Number(entry.focusMinutes) || 0, score });
    }

    const totalCompletedWeek = days.reduce((s, d) => s + d.tasks, 0);
    const totalMinsWeek = days.reduce((s, d) => s + d.mins, 0);
    const maxScore = Math.max(1, ...days.map((d) => d.score));

    document.getElementById('dashWeeklyTotalBadge').textContent =
      totalMinsWeek > 0
        ? `${totalCompletedWeek} tasks · ${totalMinsWeek}m`
        : `${totalCompletedWeek} completed`;

    document.getElementById('dashWeeklyChart').innerHTML = days
      .map((d) => {
        const pct = d.score > 0 ? Math.max(12, Math.round((d.score / maxScore) * 100)) : 0;
        const tooltip = `${d.label}: ${d.tasks} task(s), ${d.mins}m focused`;
        return `
          <div class="chart-col ${d.iso === today ? 'is-today' : ''}" title="${escapeHTML(tooltip)}">
            <span class="chart-val">${d.tasks || d.mins ? (d.tasks ? `${d.tasks}t` : `${d.mins}m`) : '0'}</span>
            <div class="chart-bar-track">
              <div class="chart-bar-fill" style="height: ${pct}%;"></div>
            </div>
            <span class="chart-day">${escapeHTML(d.label)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderDashboard() {
    renderProfileHeader();
    const today = todayISO();

    const totalTasks = state.tasks.length;
    const completedTasks = state.tasks.filter((t) => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const overallPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const todaysTasks = state.tasks.filter((t) => t.date === today);
    const todaysDone = todaysTasks.filter((t) => t.completed).length;

    const totalHours = state.tasks.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
    const upcomingSubjects = [...state.subjects]
      .filter((s) => s.examDate >= today)
      .sort((a, b) => a.examDate.localeCompare(b.examDate));

    // Sidebar badge
    document.getElementById('sidebarPendingBadge').textContent = String(pendingTasks);

    // Hero ring
    document.getElementById('heroProgressRing').style.setProperty('--pct', overallPct);
    document.getElementById('heroProgressPct').textContent = `${overallPct}%`;
    document.getElementById('heroRingCaption').textContent = totalTasks
      ? `${completedTasks} of ${totalTasks} tasks complete`
      : 'No tasks scheduled yet';

    // KPI Cards
    document.getElementById('kpiTodayTasks').textContent = String(todaysTasks.length);
    document.getElementById('kpiTodayNote').textContent = `${todaysDone} completed today`;
    document.getElementById('kpiProgressPct').textContent = `${overallPct}%`;
    document.getElementById('kpiProgressNote').textContent = `${completedTasks} of ${totalTasks} tasks done`;
    document.getElementById('kpiSubjectsCount').textContent = String(state.subjects.length);
    document.getElementById('kpiHoursNote').textContent = `${totalHours.toFixed(1).replace(/\.0$/, '')} hrs planned`;
    document.getElementById('kpiUpcomingExams').textContent = String(upcomingSubjects.length);
    document.getElementById('kpiStreakDays').textContent = `${computeStudyStreak()}d`;
    document.getElementById('kpiFocusNote').textContent = `${state.focusStats.totalMinutes || 0}m focused total`;

    if (upcomingSubjects.length) {
      const daysLeft = daysBetween(today, upcomingSubjects[0].examDate);
      document.getElementById('kpiNextExamNote').textContent =
        daysLeft === 0
          ? `${upcomingSubjects[0].name} is today`
          : `Next in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`;
    } else {
      document.getElementById('kpiNextExamNote').textContent = 'No exam dates added';
    }

    // Today's Tasks List
    const dashTodayEl = document.getElementById('dashTodayList');
    if (todaysTasks.length) {
      dashTodayEl.innerHTML = todaysTasks
        .slice(0, 6)
        .map((t) => taskItemHTML(t, true))
        .join('');
    } else {
      dashTodayEl.innerHTML = emptyStateHTML(
        'Nothing scheduled for today',
        'Add subjects in the Study Planner and generate a schedule, or create a quick task.',
        '<a href="#planner" class="btn btn-teal btn-sm" data-nav="planner">Open Study Planner</a>'
      );
    }

    // Upcoming Exams List
    const dashExamsEl = document.getElementById('dashExamsList');
    if (upcomingSubjects.length) {
      dashExamsEl.innerHTML = upcomingSubjects
        .slice(0, 5)
        .map((s) => {
          const days = daysBetween(today, s.examDate);
          const pillClass = days <= 3 ? 'badge-high' : days <= 7 ? 'badge-medium' : 'badge-low';
          const pillText = days === 0 ? 'Today' : `${days}d left`;
          return `
            <div class="deadline-item">
              <div class="deadline-item-main">
                <strong>${escapeHTML(s.name)}</strong>
                <span>${formatReadableDate(s.examDate)} • ${escapeHTML(s.difficulty)} • ${escapeHTML(s.priority)} Priority</span>
              </div>
              <span class="countdown-pill ${pillClass}">${pillText}</span>
            </div>
          `;
        })
        .join('');
    } else {
      dashExamsEl.innerHTML = emptyStateHTML(
        'No upcoming exams added',
        'Add your exam dates to track countdowns and prioritize daily study hours.',
        '<button type="button" class="btn btn-outline btn-sm" data-action="load-sample">Load Sample Plan</button>'
      );
    }

    // Weekly activity chart & quick notes
    renderWeeklyActivityChart();
    const notesEl = document.getElementById('quickNotesInput');
    if (document.activeElement !== notesEl) {
      notesEl.value = state.notes || '';
    }

    // Subject-wise Progress Breakdown
    const subjProgEl = document.getElementById('dashSubjectProgress');
    if (state.subjects.length) {
      subjProgEl.innerHTML = state.subjects
        .map((subj) => {
          const related = state.tasks.filter(
            (t) =>
              t.subjectId === subj.id ||
              (t.subject || '').toLowerCase() === subj.name.toLowerCase()
          );
          const done = related.filter((t) => t.completed).length;
          const pct = related.length ? Math.round((done / related.length) * 100) : 0;
          return `
            <div class="subject-progress-item">
              <div class="subject-progress-top">
                <strong title="${escapeHTML(subj.name)}">${escapeHTML(subj.name)}</strong>
                <span>${pct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${pct}%;"></div>
              </div>
              <p class="small-muted" style="margin-top:6px;">${done} of ${related.length} tasks done</p>
            </div>
          `;
        })
        .join('');
    } else {
      subjProgEl.innerHTML = emptyStateHTML(
        'No subject progress yet',
        'Once you add subjects and generate or create tasks, progress bars will appear here automatically.'
      );
    }

    // Recommended Resources Strip
    const recs = getPersonalizedResources(3);
    document.getElementById('dashRecsSub').textContent = state.subjects.length
      ? `Matched to your ${state.profile.skillLevel} level and active subjects.`
      : `Matched to your ${state.profile.skillLevel} skill level. Add subjects for smarter matching.`;
    document.getElementById('dashRecsList').innerHTML = recs.map(resourceCardHTML).join('');
  }

  function renderSuggestedPrompts() {
    const container = document.getElementById('suggestedPromptsContainer');
    container.innerHTML = SUGGESTED_PROMPTS.map(
      (grp) => `
      <div>
        <div class="prompt-group-label">${escapeHTML(grp.group)}</div>
        <div class="prompt-chips">
          ${grp.items
            .map(
              (prompt) => `
            <button type="button" class="prompt-chip" data-copy-prompt="${escapeHTML(prompt)}">
              <span>${escapeHTML(prompt)}</span>
              <span class="prompt-chip-copy">Copy</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `
    ).join('');
  }

  function renderPlanner() {
    const today = todayISO();

    document.getElementById('planHorizonSelect').value = String(state.preferences.planHorizon || 14);
    document.getElementById('skipWeekendsToggle').checked = Boolean(state.preferences.skipSundays);

    const datalist = document.getElementById('subjectSuggestions');
    datalist.innerHTML = state.subjects
      .map((s) => `<option value="${escapeHTML(s.name)}"></option>`)
      .join('');

    document.getElementById('subjectCountSub').textContent = `${state.subjects.length} subject${state.subjects.length === 1 ? '' : 's'} configured`;
    const subjContainer = document.getElementById('subjectsList');

    if (state.subjects.length) {
      const sorted = [...state.subjects].sort((a, b) => a.examDate.localeCompare(b.examDate));
      subjContainer.innerHTML = sorted
        .map((s) => {
          const days = daysBetween(today, s.examDate);
          const examStatus =
            days < 0
              ? `<span class="badge badge-high">Exam Passed</span>`
              : days === 0
                ? `<span class="badge badge-high">Exam Today</span>`
                : `<span class="badge ${days <= 3 ? 'badge-warning' : 'badge-info'}">${days} day${days === 1 ? '' : 's'} left</span>`;
          return `
            <div class="subject-card">
              <div class="subject-card-head">
                <div>
                  <h4>${escapeHTML(s.name)}</h4>
                  <span class="small-muted">Exam: ${formatReadableDate(s.examDate)} • ${escapeHTML(s.dailyHours)}h/day cap</span>
                </div>
                <div class="task-actions">
                  <button type="button" class="task-action-btn" data-action="edit-subject" data-id="${escapeHTML(s.id)}" aria-label="Edit subject" title="Edit subject">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                  </button>
                  <button type="button" class="task-action-btn delete" data-action="delete-subject" data-id="${escapeHTML(s.id)}" aria-label="Delete subject" title="Delete subject">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
                  </button>
                </div>
              </div>
              ${s.goals ? `<p class="subject-goals">${escapeHTML(s.goals)}</p>` : ''}
              <div class="subject-badges">
                ${examStatus}
                <span class="badge ${priorityBadgeClass(s.priority)}">${escapeHTML(s.priority)} Priority</span>
                <span class="badge badge-neutral">${escapeHTML(s.difficulty)}</span>
              </div>
            </div>
          `;
        })
        .join('');
    } else {
      subjContainer.innerHTML = emptyStateHTML(
        'No subjects added yet',
        'Add your first subject above with an examination date, then click "Generate Schedule".'
      );
    }

    const total = state.tasks.length;
    const completed = state.tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    const hours = state.tasks.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);

    document.getElementById('plannerProgressPct').textContent = `${pct}%`;
    document.getElementById('plannerProgressFill').style.width = `${pct}%`;
    document.getElementById('plannerProgressBar').setAttribute('aria-valuenow', String(pct));
    document.getElementById('statTotalTasks').textContent = String(total);
    document.getElementById('statCompletedTasks').textContent = String(completed);
    document.getElementById('statPendingTasks').textContent = String(pending);
    document.getElementById('statPlannedHours').textContent = `${hours.toFixed(1).replace(/\.0$/, '')}h`;

    const query = (document.getElementById('taskSearch').value || '').trim().toLowerCase();
    let filtered = [...state.tasks];

    if (activeTaskFilter === 'today') filtered = filtered.filter((t) => t.date === today);
    else if (activeTaskFilter === 'upcoming') filtered = filtered.filter((t) => t.date > today && !t.completed);
    else if (activeTaskFilter === 'high') filtered = filtered.filter((t) => t.priority === 'High');
    else if (activeTaskFilter === 'completed') filtered = filtered.filter((t) => t.completed);

    if (query) {
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          (t.subject || '').toLowerCase().includes(query)
      );
    }

    filtered.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (PRIORITY_WEIGHT[b.priority] || 2) - (PRIORITY_WEIGHT[a.priority] || 2);
    });

    const listEl = document.getElementById('plannerTasksList');
    if (filtered.length) {
      listEl.innerHTML = filtered.map((t) => taskItemHTML(t, true)).join('');
    } else {
      listEl.innerHTML = emptyStateHTML(
        total ? 'No matching tasks' : 'Your study schedule is empty',
        total
          ? 'Try clearing your search query or switching to a different filter tab.'
          : 'Add subjects and click "Generate Schedule", or create a custom task above.'
      );
    }
  }

  function renderResources() {
    const skillSelect = document.getElementById('resourceSkillSelect');
    skillSelect.value = state.profile.skillLevel || 'Beginner';

    const recs = getPersonalizedResources(3);
    document.getElementById('personalizedRecDesc').textContent = state.subjects.length
      ? `Prioritizing ${state.profile.skillLevel} resources matched to your ${state.subjects.length} active subject(s).`
      : `Showing ${state.profile.skillLevel} resources. Add subjects in Study Planner to tailor these further.`;
    document.getElementById('personalizedRecsGrid').innerHTML = recs.map(resourceCardHTML).join('');

    const q = (document.getElementById('resourceSearch').value || '').trim().toLowerCase();
    const cat = document.getElementById('resourceCategory').value;
    const diff = document.getElementById('resourceDifficulty').value;
    const savedOnly = document.getElementById('savedOnlyToggle').checked;
    const allUnified = getAllBookmarkableResources();
    const totalSavedCount = allUnified.filter((r) => state.bookmarks.includes(r.id)).length;
    document.getElementById('savedOnlyLabel').textContent = `Saved Reading List (${totalSavedCount})`;

    const pool = savedOnly ? allUnified : LEARNING_RESOURCES;
    const filtered = pool.filter((res) => {
      if (savedOnly && !state.bookmarks.includes(res.id)) return false;
      if (!savedOnly && cat !== 'All' && res.category !== cat) return false;
      if (savedOnly && cat !== 'All' && res.category !== cat && res.source !== 'Career') return false;
      if (!savedOnly && diff !== 'All' && res.difficulty !== diff) return false;
      if (q) {
        const hay = `${res.title} ${res.provider} ${res.description} ${res.category} ${(res.keywords || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('resourceResultCount').textContent = savedOnly
      ? `${filtered.length} saved resource${filtered.length === 1 ? '' : 's'} shown (learning + career)`
      : `${filtered.length} of ${LEARNING_RESOURCES.length} resources shown`;
    const grid = document.getElementById('resourcesGrid');
    if (filtered.length) {
      grid.innerHTML = filtered.map(resourceCardHTML).join('');
    } else {
      grid.innerHTML = emptyStateHTML(
        savedOnly ? 'Your saved reading list is empty' : 'No matching resources found',
        savedOnly
          ? 'Click the bookmark icon on any Learning or Career resource card to save it here.'
          : 'Try broadening your search keyword or resetting the category/difficulty filters.'
      );
    }
  }

  function renderCareer() {
    const topic = CAREER_TOPICS[activeCareerTopic] || CAREER_TOPICS['Internship Preparation'];

    setActiveTabAttributes(
      '#careerTabs',
      (btn) => btn.dataset.career === activeCareerTopic,
      'careerGuidePanel'
    );

    document.getElementById('careerTopicIntro').innerHTML = `
      <div class="career-topic-intro">
        <h3>${escapeHTML(activeCareerTopic)}</h3>
        <p>${escapeHTML(topic.summary)}</p>
        <ul class="career-tips">
          ${topic.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join('')}
        </ul>
      </div>
    `;

    document.getElementById('careerResourcesGrid').innerHTML = topic.resources
      .map(
        (res) => `
      <article class="resource-card">
        <div class="resource-card-top">
          <span class="badge badge-teal">${escapeHTML(res.type)}</span>
          ${bookmarkButtonHTML(res.id)}
        </div>
        <div>
          <h4>${escapeHTML(res.title)}</h4>
          <span class="resource-provider">${escapeHTML(res.provider)}</span>
        </div>
        <p class="resource-desc">${escapeHTML(res.description)}</p>
        <div class="resource-footer">
          <span class="resource-type">External Guide</span>
          <a href="${escapeHTML(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open ↗</a>
        </div>
      </article>
    `
      )
      .join('');

    const doneCount = CAREER_CHECKLIST_ITEMS.filter((i) => state.careerChecklist[i.id]).length;
    const pct = Math.round((doneCount / CAREER_CHECKLIST_ITEMS.length) * 100);
    document.getElementById('careerChecklistMeta').textContent = `${doneCount} of ${CAREER_CHECKLIST_ITEMS.length} completed`;
    document.getElementById('careerProgressFill').style.width = `${pct}%`;
    document.getElementById('careerProgressBar').setAttribute('aria-valuenow', String(pct));

    document.getElementById('careerChecklist').innerHTML = CAREER_CHECKLIST_ITEMS.map((item) => {
      const checked = !!state.careerChecklist[item.id];
      return `
        <label class="checklist-item ${checked ? 'done' : ''}">
          <input type="checkbox" data-career-check="${escapeHTML(item.id)}" ${checked ? 'checked' : ''} />
          <span>${escapeHTML(item.label)}</span>
        </label>
      `;
    }).join('');
  }

  function renderSettings() {
    document.getElementById('settingDisplayName').value = state.profile.name || 'Student';
    document.getElementById('settingSkillLevel').value = state.profile.skillLevel || 'Beginner';
    document.getElementById('settingDefaultHours').value = state.profile.defaultDailyHours || 3;

    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const kb = (new Blob([raw]).size / 1024).toFixed(1);

    document.getElementById('storeSubjects').textContent = String(state.subjects.length);
    document.getElementById('storeTasks').textContent = String(state.tasks.length);
    document.getElementById('storeBookmarks').textContent = String(state.bookmarks.length);
    document.getElementById('storeBytes').textContent = `${kb} KB`;

    document.getElementById('themeBtnLight').classList.toggle('active', state.theme === 'light');
    document.getElementById('themeBtnDark').classList.toggle('active', state.theme === 'dark');
  }

  function renderAll() {
    renderDashboard();
    renderPlanner();
    renderFocusTimer();
    renderResources();
    renderCareer();
    renderSettings();
  }

  /* ------------------------------------------------------------------------
     13. Sample Data Helper (Preserves User Name & Theme)
     ------------------------------------------------------------------------ */
  function loadSamplePlan() {
    const today = todayISO();
    const sampleSubjects = [
      {
        id: uid('subj'),
        name: 'Data Structures & Algorithms',
        examDate: addDaysISO(today, 6),
        dailyHours: 2,
        difficulty: 'Hard',
        priority: 'High',
        goals: 'Trees, graphs, dynamic programming & 15 practice problems'
      },
      {
        id: uid('subj'),
        name: 'Machine Learning',
        examDate: addDaysISO(today, 10),
        dailyHours: 1.5,
        difficulty: 'Medium',
        priority: 'High',
        goals: 'Regression, model evaluation, decision trees & scikit-learn labs'
      },
      {
        id: uid('subj'),
        name: 'Web Development',
        examDate: addDaysISO(today, 13),
        dailyHours: 1.5,
        difficulty: 'Easy',
        priority: 'Medium',
        goals: 'Responsive CSS Grid, DOM events & accessibility checklist'
      }
    ];

    state.subjects = sampleSubjects;
    state.profile.defaultDailyHours = Math.max(Number(state.profile.defaultDailyHours) || 3, 3.5);
    state.tasks = [];
    const result = buildRuleBasedSchedule();
    renderAll();
    if (result.ok) {
      showToast(`Sample plan loaded with 3 subjects and ${result.count} study tasks.`);
    }
  }

  /* ------------------------------------------------------------------------
     14. Form & Event Handlers
     ------------------------------------------------------------------------ */
  function resetSubjectForm() {
    document.getElementById('subjectForm').reset();
    document.getElementById('editSubjectId').value = '';
    document.getElementById('dailyHours').value = state.profile.defaultDailyHours || 3;
    document.getElementById('examDate').value = addDaysISO(todayISO(), 7);
    document.getElementById('subjectFormTitle').textContent = 'Add Subject';
    document.getElementById('subjectSubmitBtn').textContent = 'Add Subject';
    document.getElementById('cancelEditSubjectBtn').classList.add('hidden');
    ['errSubjectName', 'errExamDate', 'errDailyHours'].forEach((id) => {
      document.getElementById(id).textContent = '';
    });
    document.querySelectorAll('#subjectForm .invalid').forEach((el) => el.classList.remove('invalid'));
  }

  function bindEvents() {
    document.body.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        navigateTo(navEl.dataset.nav);
        return;
      }

      const cmdBtn = e.target.closest('[data-cmd-idx]');
      if (cmdBtn) {
        const item = cmdItems[Number(cmdBtn.dataset.cmdIdx)];
        closeCmdPalette();
        if (item && typeof item.run === 'function') item.run();
        return;
      }

      const promptBtn = e.target.closest('[data-copy-prompt]');
      if (promptBtn) {
        const text = promptBtn.dataset.copyPrompt;
        copyTextSafely(text)
          .then(() => showToast('Prompt copied! Paste it into the Botpress chat.'))
          .catch(() => showToast(`Prompt ready: "${text}"`, 'warning'));
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;

      if (action === 'go-add-task') {
        e.preventDefault();
        goToAddTask();
      } else if (action === 'load-sample') {
        loadSamplePlan();
      } else if (action === 'toggle-bookmark') {
        const idx = state.bookmarks.indexOf(id);
        if (idx >= 0) {
          state.bookmarks.splice(idx, 1);
          showToast('Removed from saved reading list.');
        } else {
          state.bookmarks.push(id);
          showToast('Saved to your reading list!');
        }
        saveState();
        renderResources();
        renderCareer();
        renderDashboard();
        renderSettings();
      } else if (action === 'focus-task') {
        navigateTo('focus');
        const sel = document.getElementById('focusTaskSelect');
        if ([...sel.options].some((o) => o.value === id)) {
          sel.value = id;
          renderFocusTimer();
        }
        showToast('Task linked to Focus Timer — press Start when ready.');
      } else if (action === 'edit-subject') {
        const subj = state.subjects.find((s) => s.id === id);
        if (!subj) return;
        document.getElementById('editSubjectId').value = subj.id;
        document.getElementById('subjectName').value = subj.name;
        document.getElementById('examDate').value = subj.examDate;
        document.getElementById('dailyHours').value = subj.dailyHours;
        document.getElementById('subjectDifficulty').value = subj.difficulty;
        document.getElementById('subjectPriority').value = subj.priority;
        document.getElementById('learningGoals').value = subj.goals || '';
        document.getElementById('subjectFormTitle').textContent = 'Edit Subject';
        document.getElementById('subjectSubmitBtn').textContent = 'Update Subject';
        document.getElementById('cancelEditSubjectBtn').classList.remove('hidden');
        document.getElementById('subjectForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('subjectName').focus();
      } else if (action === 'delete-subject') {
        const subj = state.subjects.find((s) => s.id === id);
        if (!subj) return;
        openConfirmModal(
          'Delete Subject',
          `Remove "${subj.name}" and its auto-generated tasks from your planner? Manual tasks will remain.`,
          'Delete',
          () => {
            state.subjects = state.subjects.filter((s) => s.id !== id);
            state.tasks = state.tasks.filter((t) => !(t.generated && t.subjectId === id));
            if (document.getElementById('editSubjectId').value === id) {
              resetSubjectForm();
            }
            saveState();
            renderAll();
            showToast(`Removed subject "${subj.name}".`);
          }
        );
      } else if (action === 'edit-task') {
        const task = state.tasks.find((t) => t.id === id);
        if (!task) return;
        lastFocusedBeforeModal = document.activeElement;
        document.getElementById('modalTaskId').value = task.id;
        document.getElementById('modalTaskTitle').value = task.title;
        document.getElementById('modalTaskSubject').value = task.subject || '';
        document.getElementById('modalTaskDate').value = task.date;
        document.getElementById('modalTaskHours').value = task.hours || 1;
        document.getElementById('modalTaskPriority').value = task.priority || 'Medium';
        ['errModalTaskTitle', 'errModalTaskDate', 'errModalTaskHours'].forEach((errId) => {
          document.getElementById(errId).textContent = '';
        });
        document.getElementById('editTaskModal').classList.remove('hidden');
        document.getElementById('modalTaskTitle').focus();
      } else if (action === 'delete-task') {
        const task = state.tasks.find((t) => t.id === id);
        if (!task) return;
        openConfirmModal(
          'Delete Study Task',
          `Delete "${task.title}"?`,
          'Delete',
          () => {
            state.tasks = state.tasks.filter((t) => t.id !== id);
            saveState();
            renderAll();
            showToast('Task deleted.');
          }
        );
      }
    });

    // Checkbox delegation (tasks + career checklist)
    document.body.addEventListener('change', (e) => {
      const target = e.target;
      if (target.dataset.action === 'toggle-task') {
        const task = state.tasks.find((t) => t.id === target.dataset.id);
        if (!task) return;
        const wasDone = task.completed;
        task.completed = target.checked;
        if (wasDone !== task.completed) {
          logActivity(task.completed ? 1 : -1, 0, 0);
        }
        saveState();
        renderAll();
        showToast(task.completed ? 'Task completed — streak updated!' : 'Task moved back to pending.');
      } else if (target.dataset.careerCheck) {
        state.careerChecklist[target.dataset.careerCheck] = target.checked;
        saveState();
        renderCareer();
      }
    });

    // Skip-to-content fix: focus #main-content without triggering hash routing
    const skipLink = document.getElementById('skipToMainLink');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const main = document.getElementById('main-content');
        if (main) {
          main.focus({ preventScroll: false });
          if (typeof main.scrollIntoView === 'function') {
            main.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    // Mobile sidebar controls
    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebarCloseBtn').addEventListener('click', () => closeMobileSidebar(true));
    document.getElementById('sidebarBackdrop').addEventListener('click', () => closeMobileSidebar(true));

    // Full-screen chat toggle (great on mobile!)
    const assistantPanel = document.getElementById('assistantFramePanel');
    const toggleFsBtn = document.getElementById('toggleFullscreenChatBtn');
    const exitFsBtn = document.getElementById('exitFullscreenChatBtn');
    const setFullscreenChat = (enabled) => {
      assistantPanel.classList.toggle('fullscreen-chat', enabled);
      toggleFsBtn.setAttribute('aria-pressed', String(enabled));
      document.body.classList.toggle('drawer-open', enabled);
      if (enabled) ensureBotpressLoaded(false);
    };
    toggleFsBtn.addEventListener('click', () => {
      setFullscreenChat(!assistantPanel.classList.contains('fullscreen-chat'));
    });
    exitFsBtn.addEventListener('click', () => setFullscreenChat(false));

    // Roving tabindex arrow-key support on all tablists
    setupRovingTablist('taskFilterTabs');
    setupRovingTablist('focusModeTabs');
    setupRovingTablist('careerTabs');

    // Theme controls
    document.getElementById('sidebarThemeToggle').addEventListener('click', toggleTheme);
    document.getElementById('topbarThemeToggle').addEventListener('click', toggleTheme);
    document.getElementById('themeBtnLight').addEventListener('click', () => applyTheme('light'));
    document.getElementById('themeBtnDark').addEventListener('click', () => applyTheme('dark'));

    // Command palette controls
    document.getElementById('openCmdPaletteBtn').addEventListener('click', openCmdPalette);
    document.getElementById('closeCmdPalette').addEventListener('click', closeCmdPalette);
    document.getElementById('cmdPaletteModal').addEventListener('click', (e) => {
      if (e.target.id === 'cmdPaletteModal') closeCmdPalette();
    });
    document.getElementById('cmdInput').addEventListener('input', renderCmdResults);
    document.getElementById('cmdInput').addEventListener('keydown', (e) => {
      if (!cmdItems.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex + 1) % cmdItems.length;
        updateCmdSelectionHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex - 1 + cmdItems.length) % cmdItems.length;
        updateCmdSelectionHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = cmdItems[cmdSelectedIndex];
        closeCmdPalette();
        if (item && typeof item.run === 'function') item.run();
      }
    });

    // Quick Study Notes (auto-save debounce)
    const notesInput = document.getElementById('quickNotesInput');
    notesInput.addEventListener('input', () => {
      document.getElementById('noteSaveStatus').textContent = 'Saving…';
      clearTimeout(notesSaveTimer);
      notesSaveTimer = setTimeout(() => {
        state.notes = notesInput.value;
        saveState();
        document.getElementById('noteSaveStatus').textContent = 'Saved';
      }, 350);
    });

    // Focus timer controls
    document.getElementById('focusModeTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-focus-mode]');
      if (btn) setFocusMode(btn.dataset.focusMode);
    });
    document.getElementById('focusStartPauseBtn').addEventListener('click', toggleFocusStartPause);
    document.getElementById('focusResetBtn').addEventListener('click', () => {
      stopFocusTimer();
      focusRemainingSeconds = focusTotalSeconds;
      updateFocusDisplays();
      showToast('Timer reset.');
    });
    document.getElementById('focusCompleteBtn').addEventListener('click', () => {
      completeFocusSession(true);
    });
    document.getElementById('focusTaskSelect').addEventListener('change', renderFocusTimer);
    document.getElementById('focusSoundToggle').addEventListener('change', (e) => {
      state.preferences.focusSound = e.target.checked;
      saveState();
    });

    // Botpress iframe events
    document.getElementById('botpressIframe').addEventListener('load', () => {
      document.getElementById('botpressLoading').classList.add('hidden');
    });
    document.getElementById('reloadBotpressBtn').addEventListener('click', () => {
      ensureBotpressLoaded(true);
      showToast('Reloading live Botpress assistant…');
    });

    // Planner options & exports
    document.getElementById('planHorizonSelect').addEventListener('change', (e) => {
      state.preferences.planHorizon = Number(e.target.value) || 14;
      saveState();
    });
    document.getElementById('skipWeekendsToggle').addEventListener('change', (e) => {
      state.preferences.skipSundays = e.target.checked;
      saveState();
    });
    document.getElementById('exportIcsBtn').addEventListener('click', exportScheduleICS);
    document.getElementById('exportCsvBtn').addEventListener('click', exportScheduleCSV);
    document.getElementById('printPlanBtn').addEventListener('click', () => window.print());

    // Subject Form Submit (Add / Edit with validation & rename sync)
    document.getElementById('subjectForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('editSubjectId').value;
      const nameEl = document.getElementById('subjectName');
      const dateEl = document.getElementById('examDate');
      const hrsEl = document.getElementById('dailyHours');

      const name = nameEl.value.trim();
      const examDate = dateEl.value;
      const dailyHours = Number(hrsEl.value);
      const difficulty = document.getElementById('subjectDifficulty').value;
      const priority = document.getElementById('subjectPriority').value;
      const goals = document.getElementById('learningGoals').value.trim();

      let valid = true;
      document.getElementById('errSubjectName').textContent = '';
      document.getElementById('errExamDate').textContent = '';
      document.getElementById('errDailyHours').textContent = '';
      [nameEl, dateEl, hrsEl].forEach((el) => el.classList.remove('invalid'));

      if (name.length < 2) {
        document.getElementById('errSubjectName').textContent = 'Enter a subject name (at least 2 characters).';
        nameEl.classList.add('invalid');
        valid = false;
      }

      if (!isValidISODate(examDate)) {
        document.getElementById('errExamDate').textContent = 'Please select a valid examination date.';
        dateEl.classList.add('invalid');
        valid = false;
      } else if (!editId && examDate < todayISO()) {
        document.getElementById('errExamDate').textContent = 'Exam date cannot be in the past for a new subject.';
        dateEl.classList.add('invalid');
        valid = false;
      }

      if (!Number.isFinite(dailyHours) || dailyHours < 0.5 || dailyHours > 12) {
        document.getElementById('errDailyHours').textContent = 'Enter available hours between 0.5 and 12.';
        hrsEl.classList.add('invalid');
        valid = false;
      }

      if (!valid) return;

      if (editId) {
        const idx = state.subjects.findIndex((s) => s.id === editId);
        if (idx >= 0) {
          const oldName = state.subjects[idx].name;
          state.subjects[idx] = {
            ...state.subjects[idx],
            name,
            examDate,
            dailyHours,
            difficulty,
            priority,
            goals
          };
          // Keep linked tasks synchronized when a subject is renamed
          if (oldName !== name) {
            state.tasks.forEach((t) => {
              if (t.subjectId === editId) {
                t.subject = name;
                if (t.generated && t.title.startsWith(`${oldName}: `)) {
                  t.title = `${name}: ${t.title.slice(oldName.length + 2)}`;
                }
              }
            });
          }
          showToast(`Updated "${name}".`);
        }
      } else {
        state.subjects.push({
          id: uid('subj'),
          name,
          examDate,
          dailyHours,
          difficulty,
          priority,
          goals
        });
        const daysLeft = daysBetween(todayISO(), examDate);
        if (daysLeft <= 3) {
          showToast(`Added "${name}" — exam is only ${daysLeft} day(s) away!`, 'warning');
        } else {
          showToast(`Added subject "${name}".`);
        }
      }

      saveState();
      resetSubjectForm();
      renderAll();
    });

    document.getElementById('cancelEditSubjectBtn').addEventListener('click', resetSubjectForm);

    // Generate Rule-Based Schedule
    document.getElementById('generatePlanBtn').addEventListener('click', () => {
      const res = buildRuleBasedSchedule();
      if (!res.ok) {
        showToast(res.message, 'warning');
        return;
      }
      renderAll();
      showToast(
        `Generated ${res.count} study sessions over ${res.days} day(s) (${res.dailyCap}h/day cap).`
      );
    });

    // Load Sample Data Buttons
    const handleSampleClick = () => {
      if (state.subjects.length || state.tasks.length) {
        openConfirmModal(
          'Load Sample Study Plan',
          'Loading the sample plan will replace your current subjects and tasks. Your notes, bookmarks, and profile name will stay intact. Continue?',
          'Load Sample',
          loadSamplePlan
        );
      } else {
        loadSamplePlan();
      }
    };
    document.getElementById('loadSampleBtn').addEventListener('click', handleSampleClick);
    document.getElementById('settingsLoadSampleBtn').addEventListener('click', handleSampleClick);

    // Quick Add Task Form (with full validation)
    document.getElementById('quickTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const titleEl = document.getElementById('taskTitle');
      const dateEl = document.getElementById('taskDate');
      const hrsEl = document.getElementById('taskHours');
      const title = titleEl.value.trim();
      const date = dateEl.value;
      const subject = document.getElementById('taskSubject').value.trim() || 'General';
      const hours = Number(hrsEl.value);
      const priority = document.getElementById('taskPriority').value;

      document.getElementById('errTaskTitle').textContent = '';
      document.getElementById('errTaskDate').textContent = '';
      document.getElementById('errTaskHours').textContent = '';
      [titleEl, dateEl, hrsEl].forEach((el) => el.classList.remove('invalid'));

      let valid = true;
      if (title.length < 2) {
        document.getElementById('errTaskTitle').textContent = 'Enter a task title (at least 2 characters).';
        titleEl.classList.add('invalid');
        valid = false;
      }
      if (!isValidISODate(date)) {
        document.getElementById('errTaskDate').textContent = 'Select a valid date.';
        dateEl.classList.add('invalid');
        valid = false;
      }
      if (!Number.isFinite(hours) || hours < 0.5 || hours > 8) {
        document.getElementById('errTaskHours').textContent = 'Enter 0.5 to 8 hours.';
        hrsEl.classList.add('invalid');
        valid = false;
      }
      if (!valid) return;

      const matchedSubj = state.subjects.find(
        (s) => s.name.toLowerCase() === subject.toLowerCase()
      );

      state.tasks.push({
        id: uid('task'),
        subjectId: matchedSubj ? matchedSubj.id : '',
        subject,
        title,
        date,
        hours,
        priority,
        completed: false,
        generated: false
      });

      saveState();
      e.target.reset();
      document.getElementById('taskDate').value = todayISO();
      document.getElementById('taskHours').value = '1.5';
      renderAll();
      showToast('Study task added.');
    });

    // Clear completed tasks
    document.getElementById('clearCompletedBtn').addEventListener('click', () => {
      const doneCount = state.tasks.filter((t) => t.completed).length;
      if (!doneCount) {
        showToast('No completed tasks to clear.', 'warning');
        return;
      }
      openConfirmModal(
        'Clear Completed Tasks',
        `Remove ${doneCount} completed task${doneCount === 1 ? '' : 's'} from your list?`,
        'Clear',
        () => {
          state.tasks = state.tasks.filter((t) => !t.completed);
          saveState();
          renderAll();
          showToast(`Cleared ${doneCount} completed task(s).`);
        }
      );
    });

    // Task Filter Tabs & Search
    document.getElementById('taskFilterTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeTaskFilter = btn.dataset.filter;
      setActiveTabAttributes('#taskFilterTabs', (b) => b === btn, 'plannerTasksList');
      renderPlanner();
    });

    document.getElementById('taskSearch').addEventListener('input', renderPlanner);

    // Edit Task Modal (strict validation)
    const editModal = document.getElementById('editTaskModal');
    const closeEditModal = () => {
      const wasOpen = !editModal.classList.contains('hidden');
      editModal.classList.add('hidden');
      if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
        lastFocusedBeforeModal = null;
      }
    };
    document.getElementById('closeEditTaskModal').addEventListener('click', closeEditModal);
    document.getElementById('cancelEditTaskBtn').addEventListener('click', closeEditModal);
    editModal.addEventListener('click', (e) => {
      if (e.target === editModal) closeEditModal();
    });

    document.getElementById('editTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('modalTaskId').value;
      const title = document.getElementById('modalTaskTitle').value.trim();
      const subject = document.getElementById('modalTaskSubject').value.trim() || 'General';
      const date = document.getElementById('modalTaskDate').value;
      const hours = Number(document.getElementById('modalTaskHours').value);
      const priority = document.getElementById('modalTaskPriority').value;

      document.getElementById('errModalTaskTitle').textContent = '';
      document.getElementById('errModalTaskDate').textContent = '';
      document.getElementById('errModalTaskHours').textContent = '';

      let valid = true;
      if (title.length < 2) {
        document.getElementById('errModalTaskTitle').textContent = 'Enter a valid task title.';
        valid = false;
      }
      if (!isValidISODate(date)) {
        document.getElementById('errModalTaskDate').textContent = 'Select a valid date.';
        valid = false;
      }
      if (!Number.isFinite(hours) || hours < 0.5 || hours > 8) {
        document.getElementById('errModalTaskHours').textContent = 'Enter 0.5 to 8 hours.';
        valid = false;
      }
      if (!valid) return;

      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        const matchedSubj = state.subjects.find(
          (s) => s.name.toLowerCase() === subject.toLowerCase()
        );
        task.title = title;
        task.subject = subject;
        task.subjectId = matchedSubj ? matchedSubj.id : '';
        task.date = date;
        task.hours = hours;
        task.priority = priority;
        saveState();
        renderAll();
        showToast('Task updated.');
      }
      closeEditModal();
    });

    // Confirmation Modal
    document.getElementById('closeConfirmModal').addEventListener('click', closeConfirmModal);
    document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirmModal);
    document.getElementById('confirmModal').addEventListener('click', (e) => {
      if (e.target.id === 'confirmModal') closeConfirmModal();
    });
    document.getElementById('confirmProceedBtn').addEventListener('click', () => {
      if (typeof pendingConfirmAction === 'function') pendingConfirmAction();
      closeConfirmModal();
    });

    // Resources Filters, Bookmarks & Skill Level
    document.getElementById('resourceSearch').addEventListener('input', renderResources);
    document.getElementById('resourceCategory').addEventListener('change', renderResources);
    document.getElementById('resourceDifficulty').addEventListener('change', renderResources);
    document.getElementById('savedOnlyToggle').addEventListener('change', renderResources);
    document.getElementById('resourceSkillSelect').addEventListener('change', (e) => {
      state.profile.skillLevel = e.target.value;
      saveState();
      renderResources();
      renderDashboard();
      showToast(`Recommendations updated for ${e.target.value} level.`);
    });
    document.getElementById('resetResourceFiltersBtn').addEventListener('click', () => {
      document.getElementById('resourceSearch').value = '';
      document.getElementById('resourceCategory').value = 'All';
      document.getElementById('resourceDifficulty').value = 'All';
      document.getElementById('savedOnlyToggle').checked = false;
      renderResources();
    });

    // Career Tabs
    document.getElementById('careerTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-career]');
      if (!btn) return;
      activeCareerTopic = btn.dataset.career;
      renderCareer();
    });

    // Settings Form
    document.getElementById('settingsProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('settingDisplayName');
      const hrsInput = document.getElementById('settingDefaultHours');
      const name = nameInput.value.trim();
      const skillLevel = document.getElementById('settingSkillLevel').value;
      const defaultDailyHours = Number(hrsInput.value);

      document.getElementById('errDisplayName').textContent = '';
      document.getElementById('errDefaultHours').textContent = '';
      [nameInput, hrsInput].forEach((el) => el.classList.remove('invalid'));

      let valid = true;
      if (!name) {
        document.getElementById('errDisplayName').textContent = 'Display name cannot be empty.';
        nameInput.classList.add('invalid');
        valid = false;
      }
      if (!Number.isFinite(defaultDailyHours) || defaultDailyHours < 0.5 || defaultDailyHours > 12) {
        document.getElementById('errDefaultHours').textContent = 'Enter between 0.5 and 12 hours.';
        hrsInput.classList.add('invalid');
        valid = false;
      }
      if (!valid) return;

      state.profile.name = name;
      state.profile.skillLevel = skillLevel;
      state.profile.defaultDailyHours = defaultDailyHours;
      saveState();
      renderAll();
      showToast('Preferences saved.');
    });

    // Export JSON Backup
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      triggerDownload(
        JSON.stringify(state, null, 2),
        `campusmate-backup-${todayISO()}.json`,
        'application/json'
      );
      showToast('Backup JSON exported.');
    });

    // Import JSON Backup (with strict validation & confirm modal)
    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.subjects)) {
            showToast('Invalid backup file — expected a CampusMate JSON export.', 'error');
            return;
          }
          const sanitized = sanitizeState(parsed);
          openConfirmModal(
            'Import Backup JSON',
            `Replace current workspace with backup (${sanitized.subjects.length} subjects, ${sanitized.tasks.length} tasks, ${sanitized.bookmarks.length} bookmarks)?`,
            'Import Backup',
            () => {
              state = sanitized;
              saveState();
              applyTheme(state.theme);
              resetSubjectForm();
              renderAll();
              showToast('Backup restored successfully!');
            }
          );
        } catch (_err) {
          showToast('Could not parse JSON backup file.', 'error');
        }
      };
      reader.readAsText(file);
    });

    // Reset All Local Data
    document.getElementById('resetDataBtn').addEventListener('click', () => {
      openConfirmModal(
        'Reset All Local Data',
        'This permanently deletes all subjects, tasks, focus logs, notes, bookmarks, checklist progress, and custom settings from this browser. Continue?',
        'Reset Everything',
        () => {
          stopFocusTimer();
          focusRemainingSeconds = FOCUS_MODES[focusMode].minutes * 60;
          localStorage.removeItem(STORAGE_KEY);
          state = createDefaultState();
          applyTheme(state.theme);
          resetSubjectForm();
          renderAll();
          showToast('All local CampusMate data has been reset.');
        }
      );
    });

    // Global Keyboard Shortcuts (Ctrl+K, Esc, Focus Trap for drawer/modals)
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const modal = document.getElementById('cmdPaletteModal');
        modal.classList.contains('hidden') ? openCmdPalette() : closeCmdPalette();
        return;
      }
      if (e.key === 'Escape') {
        if (assistantPanel.classList.contains('fullscreen-chat')) {
          setFullscreenChat(false);
          toggleFsBtn.focus();
          return;
        }
        if (document.getElementById('sidebar').classList.contains('open')) {
          closeMobileSidebar(true);
          return;
        }
        closeCmdPalette();
        closeEditModal();
        closeConfirmModal();
        return;
      }
      if (e.key === 'Tab') {
        const confirmM = document.getElementById('confirmModal');
        const editM = document.getElementById('editTaskModal');
        const cmdM = document.getElementById('cmdPaletteModal');
        const sidebarEl = document.getElementById('sidebar');
        if (!confirmM.classList.contains('hidden')) trapFocusKeydown(e, confirmM);
        else if (!editM.classList.contains('hidden')) trapFocusKeydown(e, editM);
        else if (!cmdM.classList.contains('hidden')) trapFocusKeydown(e, cmdM);
        else if (window.innerWidth <= 1024 && sidebarEl.classList.contains('open')) trapFocusKeydown(e, sidebarEl);
      }
    });

    // Hash change support (browser back/forward)
    window.addEventListener('hashchange', () => {
      const hashView = window.location.hash.replace('#', '') || 'dashboard';
      navigateTo(hashView, false);
    });

    // Auto-close mobile drawer & sync inert state when resizing
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) {
        closeMobileSidebar(false);
      }
      syncSidebarInertState();
    });
  }

  /* ------------------------------------------------------------------------
     15. Initialization
     ------------------------------------------------------------------------ */
  function syncBotpressLinks() {
    document.querySelectorAll('a[href*="botpress.host/edge/"]').forEach((a) => {
      a.setAttribute('href', BOTPRESS_URL);
    });
    const iframe = document.getElementById('botpressIframe');
    if (iframe) iframe.dataset.botpressSrc = BOTPRESS_URL;
  }

  function init() {
    applyTheme(state.theme);
    syncSidebarInertState();
    syncBotpressLinks();

    document.getElementById('examDate').value = addDaysISO(todayISO(), 7);
    document.getElementById('taskDate').value = todayISO();
    document.getElementById('dailyHours').value = state.profile.defaultDailyHours || 3;

    renderSuggestedPrompts();
    bindEvents();
    renderAll();

    const initialHash = window.location.hash.replace('#', '') || 'dashboard';
    navigateTo(initialHash, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
