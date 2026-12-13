// Every fact here comes from up_res.pdf or public GitHub pages. See docs/PROFILE.md.

export const person = {
  name: 'Kavadi Varshith Reddy',
  short: 'Varshith',
  role: 'AI Engineer',
  headline: 'RAG systems, MCP agents and LLM applications.',
  email: 'varshu271105@gmail.com',
  location: 'Hyderabad, India',
  about:
    'I write the software around AI models: backends, agent tools and apps people can use. AI Intern at Aiden AI and computer science student at KMIT, Hyderabad.',
  github: 'https://github.com/Varshith271105',
  linkedin: 'https://www.linkedin.com/in/kvarshithreddy2711',
  preprint: 'https://www.biorxiv.org/cgi/content/short/2026.02.05.703948v1',
}

export type Project = {
  slug: string
  name: string
  tag: string
  period: string
  problem: string
  overview: string
  architecture: string[]
  stack: string[]
  contribution: string[]
  features: string[]
  outcomes: { label: string; value: string; note?: string }[]
  github?: string
  extra?: { label: string; href: string }[]
  status?: string
  evidence?: string
  shots?: { src: string; alt: string }[]
}

export const projects: Project[] = [
  {
    slug: 'cvcraft',
    name: 'CVCraft',
    tag: 'LLM platform · Team of four',
    period: '2025',
    problem:
      'Job seekers rarely know why a resume is rejected. They need structured feedback against a specific role, not generic advice.',
    overview:
      'An AI-powered resume platform. A FastAPI backend calls Google Vertex AI to analyse a resume, match it to a job description and return structured feedback with scoring and recommendations. A MERN frontend handles templates, enhancement and ATS checks.',
    architecture: [
      'React dashboard',
      'FastAPI service',
      'Vertex AI LLM',
      'Structured feedback and score',
    ],
    stack: ['Google Vertex AI', 'FastAPI', 'React', 'Node.js', 'MongoDB'],
    contribution: [
      'Built the FastAPI backend that integrates Vertex AI LLM APIs for resume analysis, job matching and structured feedback.',
      'Led a four-member team to architect and deliver the platform.',
    ],
    features: [
      'Enhance an existing CV against job-specific information',
      'Create a CV from templates',
      'ATS score check',
      'Bullet-point optimisation and grammar checks',
    ],
    outcomes: [
      { label: 'Hackathon', value: 'Finalist', note: '2025 BITS Pilani Hackathon' },
      { label: 'Team', value: '4', note: 'Led by Varshith' },
    ],
    evidence: 'Finalist at the 2025 BITS Pilani Hackathon. Built the FastAPI and Vertex AI backend and led a team of four.',
    shots: [
      { src: '/projects/cvcraft-dashboard.png', alt: 'CVCraft dashboard with resume templates and actions: Enhance CV, Create CV, ATS Score' },
      { src: '/projects/cvcraft-enhance-cv.png', alt: 'CVCraft Enhance CV screen with file upload and template choice' },
    ],
    github: 'https://github.com/Varshith271105/resume-enhancement',
  },
  {
    slug: 'nidhi',
    name: 'Nidhi',
    tag: 'Android app · Offline first',
    period: '2026',
    problem:
      'Money apps usually want an account and a network connection. Nidhi keeps every entry on the phone.',
    overview:
      'A private, offline money manager for Android: income, expenses, savings jars, recurring bills, charts and a monthly recap. No account, no ads and no internet permission.',
    architecture: ['HTML, CSS and JavaScript app', 'Java Android wrapper', 'On-device storage', 'Excel, PDF and CSV export'],
    stack: ['JavaScript', 'HTML / CSS', 'Java', 'Android SDK'],
    contribution: ['Repository owner. App, Android wrapper and unit tests are in the public repo.'],
    features: [
      'Income, expense, saving and transfer tracking with budgets',
      'Savings jars, weekly challenges and rewards',
      'Optional capture of payment notifications as drafts you approve',
      'Backup, restore and Excel or CSV import',
    ],
    outcomes: [{ label: 'Internet permission', value: 'None', note: 'Data stays on the phone' }],
    shots: [
      { src: '/projects/nidhi-daily.jpg', alt: 'Nidhi daily view with savings jars (sample data)' },
      { src: '/projects/nidhi-stats-pie.jpg', alt: 'Nidhi spending by category pie chart (sample data)' },
      { src: '/projects/nidhi-add-expense.jpg', alt: 'Nidhi add expense screen (sample data)' },
      { src: '/projects/nidhi-jar-road.jpg', alt: 'Nidhi savings jar milestones (sample data)' },
      { src: '/projects/nidhi-rewards.jpg', alt: 'Nidhi rewards screen (sample data)' },
    ],
    github: 'https://github.com/Varshith271105/Nidhi',
  },
  {
    slug: 'macro-equi-diff',
    name: 'Macro-Equi-Diff (MED)',
    tag: 'Research · Generative chemistry',
    period: '2025 – 2026',
    problem:
      'Macrocycles are valuable drug scaffolds but hard to generate: a model has to decide where a ring should close, invent a linker in 3D, and still produce a molecule that is chemically valid.',
    overview:
      'A deep-learning framework that turns an acyclic molecule into a macrocycle. A transformer finds the closure site, an E(3)-equivariant diffusion model builds the linker, the fragment and linker are attached, and the result is checked for pharmacokinetic properties.',
    architecture: [
      'Acyclic molecule (SMILES)',
      'Transformer site identification',
      'E(3)-equivariant diffusion linker',
      'Fragment–linker attachment',
      'Pharmacokinetic validation',
    ],
    stack: ['PyTorch', 'DeepChem', 'Transformers', 'Diffusion models', 'DDP', 'Docker', 'A100 GPUs'],
    contribution: [
      'Led development of the acyclic-to-macrocycle pipeline at Drugparadigm.',
      'Implemented the transformer and diffusion models in PyTorch and DeepChem.',
      'Trained at scale with DDP on A100 GPUs inside Dockerized research environments.',
      'Evaluated generated macrocycles against a cancer target with in-silico docking and property analysis.',
    ],
    features: [
      'Scaffold-based generation from a plain SMILES input',
      'Equivariant diffusion for 3D linker creation',
      'Case study on four acyclic JAK2-targeting drugs',
    ],
    outcomes: [
      { label: 'Valid generation', value: '93%', note: 'Tested on the ZINC dataset' },
      { label: 'Macrocyclization', value: '99.94%', note: 'On the ZINC test set' },
      { label: 'Uniqueness', value: '99.94%', note: 'Repo README, ZINC test set.' },
    ],
    evidence:
      '93% valid generation (resume). The repo README reports 93.82% validity and 99.94% macrocyclization on the ZINC test set.',
    github: 'https://github.com/Varshith271105/M_ED',
    extra: [
      { label: 'Live model', href: 'https://drugparadigm.com/models/med' },
      { label: 'bioRxiv preprint', href: person.preprint },
    ],
    status: 'Under review at BMC Bioinformatics',
  },
  {
    slug: 'sketch-to-jewelry',
    name: 'Sketch to Realistic Jewelry',
    tag: 'Computer vision · Full stack',
    period: '2024 – 2025',
    problem:
      'Jewelry designers sketch fast, but seeing a sketch as a finished piece normally needs a render artist or hours of CAD.',
    overview:
      'A Pix2Pix GAN trained in TensorFlow that translates hand-drawn jewelry sketches into photorealistic gold jewelry images, shipped behind a Flask API as a full-stack web app. The app also generates jewelry from text prompts and keeps a personal collection.',
    architecture: ['Hand-drawn sketch', 'React client', 'Flask inference API', 'Pix2Pix generator (.h5)', 'Realistic image'],
    stack: ['TensorFlow', 'Pix2Pix GAN', 'Flask', 'React', 'Node.js', 'MongoDB'],
    contribution: [
      'Designed and trained the TensorFlow Pix2Pix GAN for image-to-image translation.',
      'Shipped it as a full-stack web application.',
    ],
    features: ['Sketch-to-jewelry transformation', 'Text-to-image generation', 'Personalised collections'],
    outcomes: [{ label: 'Delivered', value: 'Full stack', note: 'Model, API and web client' }],
    github: 'https://github.com/Varshith271105/sketch-to-jewelry',
    extra: [{ label: 'KMIT certificate (Feb 2025)', href: 'https://drive.google.com/file/d/1y0HcsmFx_7LCDPTwmDaNoi9F0BUzA3AX/view' }],
  },
  {
    slug: 'medical-annotation',
    name: 'Medical Image Annotation',
    tag: 'Healthcare AI · Hackathon',
    period: '2024',
    problem: 'Radiologists scan MRIs, CTs and X-rays for small regions of interest, and a second pair of eyes saves time.',
    overview:
      'A web app that accepts MRI and X-ray uploads, runs a TensorFlow (Keras) model served through Flask, and returns the image with the areas worth examining highlighted.',
    architecture: ['React upload', 'Express + MongoDB', 'Flask model server', 'Keras inference', 'Highlighted image'],
    stack: ['TensorFlow / Keras', 'Flask', 'React', 'Express', 'MongoDB'],
    contribution: ['Entered in the 2024 BITS Pilani Hackathon and placed as a finalist (7th place).'],
    features: ['Sign-up and login', 'MRI and X-ray upload', 'Highlighted regions on processed images'],
    outcomes: [{ label: 'Hackathon', value: '7th', note: '2024 BITS Pilani finalist' }],
    github: 'https://github.com/Varshith271105/medical-annotation',
  },
]

export type Skill = { name: string; used: string[] }
export type SkillGroup = { id: string; title: string; blurb: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'llm',
    title: 'LLMs & agents',
    blurb: 'Retrieval, tool use and orchestration for enterprise knowledge.',
    skills: [
      { name: 'RAG', used: ['Aiden AI'] },
      { name: 'Semantic search', used: ['Aiden AI'] },
      { name: 'Embedding models', used: ['Aiden AI'] },
      { name: 'Agentic AI', used: ['Aiden AI'] },
      { name: 'MCP', used: ['Aiden AI'] },
      { name: 'Knowledge graphs', used: ['Aiden AI'] },
      { name: 'Prompt engineering', used: ['Aiden AI'] },
      { name: 'LLM integration', used: ['CVCraft', 'Aiden AI'] },
    ],
  },
  {
    id: 'ml',
    title: 'Deep learning',
    blurb: 'Generative models trained and evaluated at research scale.',
    skills: [
      { name: 'Diffusion models', used: ['Macro-Equi-Diff (MED)', 'Drugparadigm'] },
      { name: 'Transformers', used: ['Macro-Equi-Diff (MED)', 'Drugparadigm'] },
      { name: 'GANs', used: ['Sketch to Realistic Jewelry'] },
      { name: 'Model evaluation', used: ['Macro-Equi-Diff (MED)', 'Drugparadigm'] },
      { name: 'PyTorch', used: ['Macro-Equi-Diff (MED)', 'Drugparadigm'] },
      { name: 'TensorFlow', used: ['Sketch to Realistic Jewelry', 'Medical Image Annotation'] },
      { name: 'DeepChem', used: ['Macro-Equi-Diff (MED)', 'Drugparadigm'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    blurb: 'APIs that put models in front of users, and the stores behind them.',
    skills: [
      { name: 'FastAPI', used: ['CVCraft'] },
      { name: 'Flask', used: ['Aiden AI', 'Sketch to Realistic Jewelry', 'Medical Image Annotation'] },
      { name: 'Qdrant', used: [] },
      { name: 'PostgreSQL', used: [] },
      { name: 'MongoDB', used: ['CVCraft', 'Sketch to Realistic Jewelry', 'Medical Image Annotation'] },
      { name: 'MySQL', used: [] },
      { name: 'SQLite', used: [] },
    ],
  },
  {
    id: 'front',
    title: 'Frontend & full stack',
    blurb: 'Enough interface craft to ship a model as a product.',
    skills: [
      { name: 'React', used: ['CVCraft', 'Medical Image Annotation', 'Sketch to Realistic Jewelry'] },
      { name: 'MERN stack', used: ['CVCraft', 'Sketch to Realistic Jewelry'] },
      { name: 'JavaScript', used: ['CVCraft'] },
      { name: 'HTML / CSS', used: [] },
    ],
  },
  {
    id: 'infra',
    title: 'Languages & infrastructure',
    blurb: 'Foundations and the environment research actually runs in.',
    skills: [
      { name: 'Python', used: ['Aiden AI', 'Drugparadigm', 'CVCraft'] },
      { name: 'Java', used: [] },
      { name: 'C / C++', used: [] },
      { name: 'Docker', used: ['Drugparadigm'] },
      { name: 'DDP on A100 GPUs', used: ['Drugparadigm', 'Macro-Equi-Diff (MED)'] },
      { name: 'Git', used: [] },
    ],
  },
]

/** What I build, each backed by projects on this site. */
export const builds = [
  { title: 'AI backends', text: 'APIs that put language models to work: retrieval, agents, tools.', slugs: ['cvcraft'] },
  { title: 'Web apps', text: 'React front ends on Node and Python services.', slugs: ['medical-annotation', 'sketch-to-jewelry'] },
  { title: 'Android apps', text: 'Offline first. No account, no internet permission.', slugs: ['nidhi'] },
  { title: 'ML models', text: 'Diffusion and transformer models, trained and evaluated.', slugs: ['macro-equi-diff'] },
]

/** Smaller work, listed after the five main projects. Descriptions follow each repository. */
export const moreProjects: { name: string; text: string; stack: string; href: string; live?: string }[] = [
  { name: 'Prove', text: 'Turns research notes and results into a reviewed LaTeX paper with a bibliography. Builds on google-research/paper-orchestra.', stack: 'Python · TypeScript · Redis', href: 'https://github.com/Varshith271105/prove' },
  { name: 'Sankalan', text: 'Research paper API: search, citations, recommendations, reviewers and trends from Semantic Scholar.', stack: 'Python · FastAPI', href: 'https://github.com/Varshith271105/Sankalan' },
  { name: 'NSS KMIT website', text: "Website of the college's National Service Scheme chapter, built with two others.", stack: 'Next.js · TypeScript', href: 'https://github.com/Varshith271105/NSS_KMIT', live: 'https://nss-kmit.vercel.app' },
  { name: 'NSS recruitment form', text: 'Online registration for new NSS volunteers, built with one other.', stack: 'React · Vite', href: 'https://github.com/Varshith271105/NSS_recruitments' },
  { name: 'Sparky', text: 'Prototype AI shopping assistant with chat, voice and image search.', stack: 'Next.js · JavaScript', href: 'https://github.com/Varshith271105/sparky' },
]

export const experience = [
  {
    org: 'Aiden AI',
    role: 'AI Intern',
    period: 'Aug 2026 – Present',
    place: 'Hyderabad, India',
    summary: 'Building the retrieval and agent layer for context-aware enterprise knowledge.',
    headline: 'Backend for LLM applications',
    highlights: [
      ['RAG pipelines', 'Chunking, embeddings and vector search'],
      ['Agents and MCP', 'Tool calling and multi-step workflows'],
      ['Shipped services', 'RAG and text models as Flask apps'],
    ],
    points: [
      'Developed semantic Retrieval-Augmented Generation pipelines using embedding models, text chunking, vector search and LLMs.',
      'Built AI agent harnesses and integrated Model Context Protocol tools and external services, enabling tool calling, multi-step agent workflows and knowledge-graph-driven retrieval.',
      'Experimented with prompt engineering and retrieval strategies, and deployed RAG and text-model workflows as Flask applications for production-style AI solutions.',
    ],
    stack: ['RAG', 'MCP', 'Agents', 'Knowledge graphs', 'Flask'],
  },
  {
    org: 'Drugparadigm',
    role: 'AI Research Intern',
    period: 'Mar 2025 – Dec 2025',
    place: 'Hyderabad, India',
    summary: 'Led a generative pipeline that designs macrocyclic drug candidates.',
    headline: 'Led an ML engineering pipeline',
    highlights: [
      ['Model code', 'Transformer and diffusion models in PyTorch'],
      ['Scaled training', 'DDP on A100 GPUs, in Docker'],
      ['93% valid', 'Generated molecules, checked by docking'],
    ],
    points: [
      'Led development of a deep-learning pipeline for acyclic-to-macrocycle molecular generation, achieving 93% valid compound generation.',
      'Implemented transformer and diffusion-based generative models in PyTorch and DeepChem, trained on distributed A100 GPUs with DDP in Dockerized research environments.',
      'Evaluated generated macrocycles against a cancer target using in-silico docking and property analysis, identifying candidates with improved predicted binding affinity over baseline compounds.',
    ],
    stack: ['PyTorch', 'DeepChem', 'Diffusion', 'Transformers', 'DDP', 'Docker'],
  },
]

export const education = [
  {
    school: 'Keshav Memorial Institute of Technology',
    place: 'Hyderabad',
    degree: 'B.Tech, Computer Science & Engineering',
    period: '2023 – 2027',
    score: 'CGPA 9.2 / 10',
    detail: 'Statistics, Probability, Linear Algebra, Data Structures & Algorithms, OOP, Operating Systems.',
  },
  {
    school: 'Vijetha Jr. College',
    place: 'Telangana',
    degree: 'Intermediate (MPC)',
    period: '2021 – 2023',
    score: '98%',
    detail: 'Mathematics, Physics and Chemistry.',
  },
]

export const achievements: { title: string; where: string; note: string; kind: string; href?: string; image?: string; slide?: string }[] = [
  {
    title: 'Grand Finale waitlist',
    where: 'Smart India Hackathon 2025',
    note: 'Our team was waitlisted for the Grand Finale with VishwaChakra, a web and AR/VR platform that sizes ancient Indian astronomical instruments for any location in India.',
    kind: 'Hackathon',
    image: '/awards/sih-mail.webp',
    slide: '/awards/sih-2025.webp',
  },
  {
    title: 'Second Runners-up',
    where: 'TiE Hyderabad Entrepreneurship Summit 2025',
    image: '/awards/tie-2025.webp',
    note: 'Represented KMIT with DrugParadigm, an AI-driven drug discovery platform.',
    kind: 'Competition',
  },
  {
    title: 'Finalist, 7th place',
    where: '2024 BITS Pilani Hackathon',
    image: '/awards/bits-2024.webp',
    note: 'AI-assisted medical image annotation.',
    kind: 'Hackathon',
  },
  {
    title: 'Finalist',
    where: '2025 BITS Pilani Hackathon',
    note: 'AI-powered resume enhancement platform, led a four-member team.',
    kind: 'Hackathon',
  },
  {
    title: 'Preprint, under review',
    where: 'bioRxiv · BMC Bioinformatics',
    note: 'Macro-Equi-Diff (MED): Scaffold-based Macrocycle Generation Using Equivariant Diffusion.',
    kind: 'Publication',
    href: person.preprint,
  },
  {
    title: '750+ problems solved',
    where: 'LeetCode',
    note: 'Data structures and algorithms practice.',
    kind: 'Milestone',
  },
  {
    title: 'Technical Trainer',
    where: 'K-Hub',
    note: 'Mentored 50+ students in AI for drug discovery and generative AI.',
    kind: 'Teaching',
  },
]

// Static snapshot of the public GitHub profile, read 2026-12-09.
export const githubSnapshot = {
  asOf: '14 Dec 2026',
  repos: 30,
  followers: 9,
  since: 'Aug 2024',
  languages: [
    { name: 'Python', count: 8 },
    { name: 'JavaScript', count: 5 },
    { name: 'Java', count: 4 },
    { name: 'TypeScript', count: 1 },
    { name: 'HTML', count: 1 },
    { name: 'Jupyter', count: 1 },
    { name: 'Dockerfile', count: 1 },
  ],
  selected: [
    { name: 'resume-enhancement', lang: 'Python', pushed: 'Mar 2026', note: 'CVCraft, Vertex AI resume platform.', href: 'https://github.com/Varshith271105/resume-enhancement' },
    { name: 'M_ED', lang: 'Python', pushed: 'Jan 2026', note: 'Macro-Equi-Diff framework.', href: 'https://github.com/Varshith271105/M_ED' },
    { name: 'medical-annotation', lang: 'JavaScript', pushed: 'Nov 2025', note: 'Medical image annotation app.', href: 'https://github.com/Varshith271105/medical-annotation' },
    { name: 'sketch-to-jewelry', lang: 'JavaScript', pushed: 'Jun 2025', note: 'Pix2Pix sketch to jewelry app.', href: 'https://github.com/Varshith271105/sketch-to-jewelry' },
  ],
}

export const exploring = [
  {
    title: 'Agent harnesses over MCP',
    body: 'Tool calling and multi-step workflows that reach external services through the Model Context Protocol.',
  },
  {
    title: 'Knowledge-graph retrieval',
    body: 'Combining graph structure with vector search so retrieval carries relationships, not just similar text.',
  },
  {
    title: 'Retrieval strategies',
    body: 'Chunking, embeddings and prompt design for context-aware answers over enterprise documents.',
  },
  {
    title: 'Scaffold-based generative chemistry',
    body: 'Taking Macro-Equi-Diff through peer review and extending equivariant diffusion to new scaffolds.',
  },
]

/** Short forms for the summary cards, read from the lists above. */
export const facts = {
  // any of these can be missing after an edit, so callers must cope with undefined
  job: experience.at(0), // newest first
  cgpa: education.at(0)?.score.match(/[\d.]+/)?.[0],
  leetcode: achievements.find((a) => a.where === 'LeetCode')?.title.match(/\d[\d,]*\+?/)?.[0],
}
