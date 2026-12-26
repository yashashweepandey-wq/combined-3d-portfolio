/**
 * Personalized portfolio data for Yashashwee Pandey.
 * Contains ONLY verified details supplied by Yashashwee.
 * PRIVACY: Phone number and home address are intentionally omitted.
 */
export const PORTFOLIO = {
  meta: {
    title: 'Yashashwee Pandey — 3D Cinematic & Sketchbook Portfolio',
    description:
      'B.Tech student at NITRA Technical Campus, Ghaziabad. SIH 2026 Internal Round shortlisted (Sportfit), AICTE | IBM SkillsBuild ML & Applied AI Intern, and Web-Designing with AI Merit holder.',
    isTemplatePlaceholder: false,
  },

  identity: {
    firstName: 'YASHASHWEE',
    fullName: 'Yashashwee Pandey',
    wordmark: 'yashashwee',
    roleLines: ['Web & AI', 'B.Tech Student'],
    roleShort: 'B.Tech Student · Web & Applied AI',
    heroLine: 'Building thoughtful web experiences from Mau & Ghaziabad — shortlisted in the SIH 2026 internal round with Sportfit.',
    quote: {
      before: 'Every build is a step forward:',
      highlightOne: 'curious in code',
      middle: 'and',
      highlightTwo: 'grounded in learning',
      after: '.',
    },
    signature: 'Yashashwee Pandey',
    location: 'Mau, India',
    timezone: 'Asia/Kolkata',
    portraitSrc: './assets/portrait.png',
    sketchAvatarSrc: './assets/sketch-avatar.png',
  },

  frameSequence: {
    enabled: false,
    path: './assets/frames/',
    prefix: 'frame_',
    extension: 'webp',
    count: 120,
    padDigits: 4,
    startIndex: 1,
  },

  links: {
    email: 'yashashweepandey@gmail.com',
    github: 'https://github.com/yashashweepandey-wq',
    linkedin: 'https://www.linkedin.com/in/yashashwee-pandey-886939390',
    resume: '',
  },

  // Guide 3: "Why Me" blazer-blue arch doorway — ONLY verified facts
  whyMe: {
    kicker: 'Snapshot',
    title: 'Learning fast,',
    titleAccent: 'building real',
    subtitle: 'B.Tech student at NITRA Technical Campus, Ghaziabad — currently in 3rd semester.',
    hint: 'Scroll to open the door',
    counters: [
      { value: 0, target: 7.73, decimals: 2, suffix: '', label: '2nd Sem SGPA', note: 'B.Tech' },
      { value: 0, target: 2, decimals: 0, suffix: '', label: 'Internships', note: 'IBM · CodSoft' },
      { value: 0, target: 58, decimals: 0, suffix: 'h', label: 'AI Web Training', note: 'Grade A1' },
      { value: 0, target: 1, decimals: 0, suffix: '', label: 'SIH 2026 Round', note: 'Shortlisted' },
    ],
  },

  // Guide 2 word-by-word glow statement + Guide 3 arch-framed About facts
  about: {
    label: 'About me',
    caption: '01 · Profile',
    statement:
      'I am a B.Tech student turning curiosity in web design, C++, and applied AI into clean, practical builds.',
    accentPhrase: 'clean, practical builds',
    paragraph:
      'Studying at NITRA Technical Campus, Ghaziabad (affiliated to AKTU, Lucknow) and currently in my 3rd semester. I recently completed the AICTE | IBM SkillsBuild Machine Learning & Applied AI internship, earned Grade A1 in Web-Designing with AI at Anudip Foundation (supported by Cisco CSR), and was shortlisted in the Smart India Hackathon 2026 internal round with my team Innovexa The Techlets.',
    facts: [
      { key: 'From', value: 'Mau, Uttar Pradesh' },
      { key: 'College', value: 'NITRA Technical Campus' },
      { key: 'Current Sem', value: 'B.Tech · 3rd Semester' },
      { key: '2nd Sem SGPA', value: '7.73' },
      { key: 'SIH 2026 Team', value: 'Innovexa The Techlets' },
      { key: 'Focus', value: 'Web · C++ · Applied AI' },
    ],
  },

  // Guide 3: Curved reflective Work & Credentials Studio reel
  workReel: [
    {
      id: 'reel-01',
      kind: 'SIH 2026 · Website Build',
      title: 'Sportfit',
      summary: 'Web platform built for the Smart India Hackathon 2026 internal round with team Innovexa The Techlets (shortlisted).',
      accent: 'oxblood',
      media: { type: 'image', preset: 'workspace', src: './assets/certs/sih-2026.webp' },
      url: 'https://github.com/yashashweepandey-wq',
    },
    {
      id: 'reel-02',
      kind: 'Internship · ML & AI',
      title: 'AICTE | IBM SkillsBuild',
      summary: 'Completed the Machine Learning & Applied AI Internship 2026 with BharatCares on 04 September 2026.',
      accent: 'blue',
      media: { type: 'image', preset: 'analytics', src: './assets/certs/ibm-skillsbuild.webp' },
      url: '',
    },
    {
      id: 'reel-03',
      kind: 'Merit · Grade A1',
      title: 'Web-Designing with AI',
      summary: '58 hours of hands-on training completed at Anudip Foundation (supported by Cisco CSR), Ghaziabad.',
      accent: 'blue',
      media: { type: 'image', preset: 'tokens', src: './assets/certs/anudip-web-ai.webp' },
      url: '',
    },
    {
      id: 'reel-04',
      kind: 'Virtual Internship',
      title: 'CodSoft — C++ Programming',
      summary: 'Selected for a 1-month C++ Programming virtual internship (10 June – 10 July 2026).',
      accent: 'oxblood',
      media: { type: 'image', preset: 'pipeline', src: './assets/certs/codsoft-cpp.webp' },
      url: '',
    },
    {
      id: 'reel-05',
      kind: 'Hackathon Team',
      title: 'Innovexa The Techlets',
      summary: 'Collaborated with Adarsh Tiwari, Shreya Maurya, Shivam Sharma, Harshit Kumar Rai & Yuvansh Jaitey.',
      accent: 'blue',
      media: { type: 'procedural', preset: 'spatial', src: '' },
      url: '',
    },
    {
      id: 'reel-06',
      kind: 'Code & Repos',
      title: 'GitHub Workspace',
      summary: 'Explore my ongoing code experiments and coursework builds on GitHub.',
      accent: 'oxblood',
      media: { type: 'procedural', preset: 'portal', src: '' },
      url: 'https://github.com/yashashweepandey-wq',
    },
  ],

  // Guide 3 pinned stage (adapted strictly to Yashashwee's real verified work)
  coreProjects: [
    {
      id: 'proj-01',
      kind: 'SIH 2026 · Internal Round Shortlisted',
      name: 'Sportfit',
      hook: 'Website built for Smart India Hackathon 2026 with team Innovexa The Techlets.',
      urlLabel: 'github.com/yashashweepandey-wq',
      githubUrl: 'https://github.com/yashashweepandey-wq',
      stack: ['Web Design', 'SIH 2026', 'Team Build'],
      mockPreset: 'scanner',
      beats: [
        {
          label: 'The challenge',
          text: 'Selected to tackle a Smart India Hackathon 2026 problem statement in the NITRA Technical Campus internal hackathon round on 14 September 2026.',
        },
        {
          label: 'What we built',
          text: 'Built the Sportfit website as part of the six-member team Innovexa The Techlets, focused on clean presentation and practical usability.',
        },
        {
          label: 'The outcome',
          text: 'Shortlisted in the Internal Hackathon Round for Smart India Hackathon 2026 at NITRA Technical Campus, Ghaziabad.',
        },
      ],
    },
    {
      id: 'proj-02',
      kind: 'Internship · Applied AI & ML',
      name: 'IBM SkillsBuild',
      hook: 'AICTE | IBM SkillsBuild Machine Learning & Applied AI Internship 2026.',
      urlLabel: 'bharatcares · skillsbuild',
      githubUrl: '',
      stack: ['Machine Learning', 'Applied AI', 'AICTE'],
      mockPreset: 'heatmap',
      beats: [
        {
          label: 'The program',
          text: 'Enrolled in the AICTE | IBM SkillsBuild Machine Learning & Applied AI Internship 2026 delivered with BharatCares.',
        },
        {
          label: 'What I practiced',
          text: 'Built foundational fluency in machine learning concepts and applied AI workflows through structured internship modules.',
        },
        {
          label: 'The milestone',
          text: 'Officially wrapped up the internship and earned the IBM SkillsBuild Completion Certificate on 04 September 2026.',
        },
      ],
    },
    {
      id: 'proj-03',
      kind: 'Training · Grade A1 Merit',
      name: 'Web with AI',
      hook: '58-hour Certificate of Merit program at Anudip Foundation (Cisco CSR).',
      urlLabel: 'anudip-foundation · ghaziabad',
      githubUrl: '',
      stack: ['Web Designing', 'AI-Assisted Design', 'Grade A1'],
      mockPreset: 'chat',
      beats: [
        {
          label: 'The training',
          text: 'Joined the 58-hour Certificate in Web-Designing with AI program supported by Cisco CSR at Anudip Foundation, Ghaziabad.',
        },
        {
          label: 'What I focused on',
          text: 'Practiced modern web layout fundamentals paired with AI-assisted design techniques to iterate faster and cleaner.',
        },
        {
          label: 'The result',
          text: 'Awarded the Certificate of Merit with Grade A1 on 17 October 2026.',
        },
      ],
    },
  ],

  // Guide 3 glossy physics balls — ONLY skills supported by her verified certs & work
  skills: {
    title: 'The stack,',
    titleAccent: 'in your hands',
    hint: 'Push them around, or pick one up',
    marquee: [
      'C++',
      'WEB DESIGN',
      'APPLIED AI',
      'MACHINE LEARNING',
      'SPORTFIT',
      'SIH 2026',
      'GITHUB',
      'TEAMWORK',
    ],
    groups: {
      black: {
        label: 'Core Programming',
        items: ['C++', 'HTML & CSS', 'JavaScript', 'Problem Solving'],
      },
      blue: {
        label: 'Web & AI Focus',
        items: ['Web Designing', 'AI Web Tools', 'Machine Learning', 'Applied AI'],
      },
      white: {
        label: 'Workflow & Collaboration',
        items: ['Git & GitHub', 'SIH Teamwork', 'Hackathons', 'Prototyping'],
      },
    },
  },

  // Guide 3 rotating year dial — grounded in her exact 2026 milestones & B.Tech journey
  journey: {
    label: 'Journey',
    title: 'Education and',
    titleAccent: 'milestones',
    startYear: 2025,
    endYear: 2027,
    milestones: [
      {
        year: 2025.6,
        yearDisplay: '2025',
        period: 'B.TECH JOURNEY · AKTU',
        title: 'Started B.Tech at NITRA',
        place: 'NITRA Technical Campus, Ghaziabad',
        summary: 'Began undergraduate engineering studies affiliated to Dr. A.P.J. Abdul Kalam Technical University, Lucknow.',
      },
      {
        year: 2026.1,
        yearDisplay: '2026',
        period: '2ND SEMESTER RESULT',
        title: 'Scored 7.73 SGPA',
        place: 'B.Tech · 2nd Semester',
        summary: 'Built strong academic momentum before stepping into 3rd semester coursework.',
      },
      {
        year: 2026.45,
        yearDisplay: 'JUN 26',
        period: '10 JUNE – 10 JULY 2026',
        title: 'CodSoft Virtual Intern',
        place: 'C++ Programming (1 Month)',
        summary: 'Selected for a 1-month C++ Programming virtual internship with CodSoft.',
      },
      {
        year: 2026.68,
        yearDisplay: 'SEP 26',
        period: '04 SEP 2026',
        title: 'IBM SkillsBuild Internship',
        place: 'AICTE · BharatCares',
        summary: 'Completed the Machine Learning & Applied AI Internship 2026 and earned the completion certificate.',
      },
      {
        year: 2026.75,
        yearDisplay: 'SEP 26',
        period: '14 SEP 2026',
        title: 'SIH 2026 Internal Shortlist',
        place: 'Team Innovexa The Techlets · Sportfit',
        summary: 'Built the Sportfit website and earned shortlisting in the internal hackathon round at NITRA Technical Campus.',
      },
      {
        year: 2026.85,
        yearDisplay: 'OCT 26',
        period: '17 OCT 2026',
        title: 'Certificate of Merit (Grade A1)',
        place: 'Anudip Foundation · Cisco CSR',
        summary: 'Completed 58 hours of training in Web-Designing with AI with Grade A1.',
      },
    ],
  },

  // Guide 3 Recognition: real verified milestones + real 4 credentials
  recognition: {
    label: 'Recognition',
    title: 'The milestones,',
    titleAccent: 'and the paper',
    achievements: [
      {
        number: '7.73',
        numericValue: 7.73,
        suffix: '',
        caption: 'B.Tech 2nd Semester SGPA',
        subline: 'Currently in 3rd Semester · NITRA Technical Campus',
      },
      {
        number: 'A1',
        numericValue: 1,
        suffix: '',
        caption: 'Grade A1 Certificate of Merit',
        subline: '58 hrs Web-Designing with AI · Anudip & Cisco CSR',
      },
      {
        number: 'SIH',
        numericValue: 1,
        suffix: '',
        caption: 'Shortlisted — Internal Round',
        subline: 'Smart India Hackathon 2026 · Team Innovexa The Techlets',
      },
      {
        number: '02',
        numericValue: 2,
        suffix: '',
        caption: 'Internship Credentials',
        subline: 'AICTE | IBM SkillsBuild & CodSoft (C++)',
      },
    ],
    certifications: [
      { name: 'Certificate in Web-Designing with AI (Grade A1, 58 hrs)', issuer: 'Anudip Foundation · Cisco CSR · Oct 2026' },
      { name: 'Smart India Hackathon 2026 — Internal Round Shortlist', issuer: 'NITRA Technical Campus · Sep 2026' },
      { name: 'AICTE | IBM SkillsBuild — ML & Applied AI Internship', issuer: 'IBM SkillsBuild · BharatCares · Sep 2026' },
      { name: 'C++ Programming Virtual Internship (1 Month)', issuer: 'CodSoft · Jun–Jul 2026' },
    ],
  },

  sketchbook3D: {
    roomNames: ['Entrance Hall', 'Sportfit & SIH', 'Internships & Merit', 'Recognition Wall'],
    defaultPainted: false,
  },

  contact: {
    label: 'Contact',
    headline: 'Have an idea?',
    headlineAccent: "Let's build and learn.",
    subline: 'Open to internships, student collaborations, and web or AI learning projects.',
  },
};
