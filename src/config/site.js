/**
 * site.js — every piece of personal content on the site lives here.
 * Edit this file to update text, links, skills, timeline and featured projects.
 *
 * GitHub data (repo descriptions, stars, languages, homepage links) is pulled
 * at build time by `scripts/fetch-github.mjs` into `src/data/github.json`.
 * The fields in `featured` below override or complete what GitHub returns.
 */

export const site = {
  name: 'Abdessamad El Jazouly',
  firstName: 'Abdessamad',
  lastName: 'El Jazouly',
  initials: 'AE',
  handle: 'Eljazou',
  role: 'Full-stack developer',
  roleLine: 'Software engineering student · Java / Spring · React / Angular · AI',
  tagline: 'I build full-stack apps and wire AI into them: agents that call real services, local LLMs, and cars that teach themselves to race.',
  location: 'Morocco',
  timezone: 'Africa/Casablanca',
  status: 'Open to a PFE internship (final-year project) and freelance work',

  email: 'eljazouly.abdessamad2003@gmail.com',
  github: 'https://github.com/Eljazou',
  // TODO(LinkedIn): replace with your profile URL. While it still contains
  // "YOUR-LINKEDIN" the LinkedIn link is hidden on the site.
  linkedin: 'https://www.linkedin.com/in/YOUR-LINKEDIN',

  siteUrl: 'https://eljazou.github.io/portfolio/',
}

export const about = {
  bio: [
    "I'm a software engineering student from Morocco. I like systems that do something real: a bank split into microservices, an invoicing platform with a full validation workflow, a storefront that takes orders in three languages.",
    'Lately I plug AI into those systems. My Spring AI agent answers questions about bank customers by calling the services through MCP tools, from a web page, Discord or Telegram.',
  ],
  doing: [
    { k: 'Backend', v: 'Spring Boot, Spring Cloud, REST, microservices' },
    { k: 'Frontend', v: 'React, Angular, TypeScript, Tailwind' },
    { k: 'Mobile', v: 'Flutter and React Native apps' },
    { k: 'AI', v: 'Agents with MCP tools, RAG, computer vision' },
  ],
  learning: ['Spring AI and the Model Context Protocol', 'Local LLMs with Ollama', 'Neuroevolution and steering behaviours', 'Three.js and shaders (this site)'],
}

/** Skills, grouped. `level` (0 to 100) drives the animated bar. */
export const skills = [
  {
    group: 'Backend',
    items: [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 85 },
      { name: 'Spring Cloud', level: 75 },
      { name: 'Spring AI', level: 65 },
      { name: 'PHP', level: 65 },
      { name: 'Python', level: 70 },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React', level: 85 },
      { name: 'Angular', level: 75 },
      { name: 'TypeScript', level: 75 },
      { name: 'JavaScript', level: 88 },
      { name: 'Tailwind', level: 80 },
      { name: 'Three.js', level: 55 },
    ],
  },
  {
    group: 'Mobile & AI',
    items: [
      { name: 'Flutter', level: 70 },
      { name: 'React Native', level: 60 },
      { name: 'Ollama', level: 65 },
      { name: 'YOLO / OpenCV', level: 60 },
      { name: 'MCP agents', level: 65 },
    ],
  },
  {
    group: 'Data & Tools',
    items: [
      { name: 'MySQL', level: 80 },
      { name: 'Firebase', level: 75 },
      { name: 'Supabase', level: 65 },
      { name: 'Docker', level: 60 },
      { name: 'Git', level: 85 },
    ],
  },
]

/**
 * Featured projects, in display order. `repo` must match a GitHub repo name.
 * Anything set here wins over the GitHub data; leave a field out to use GitHub's.
 */
export const featured = [
  {
    repo: 'simulation-f1',
    title: 'F1 Neuro Racer',
    description: 'A top-down Formula 1 simulator in p5.js. Cars steer with Craig Reynolds’ steering behaviours and learn to race with a neural network trained by neuroevolution.',
    stack: ['JavaScript', 'p5.js', 'Neural nets', 'Neuroevolution'],
    image: 'projects/simulation-f1.webp',
    demo: 'https://eljazou.github.io/simulation-f1/',
  },
  {
    repo: 'ebank_ms_app',
    title: 'eBank Microservices + AI',
    description: 'An online bank split into Spring Cloud microservices, with an Angular dashboard and a Spring AI agent that answers questions by calling the services through MCP tools, on the web, Discord and Telegram.',
    stack: ['Spring Cloud', 'Spring AI', 'MCP', 'Angular'],
    image: 'projects/ebank_ms_app.webp',
  },
  {
    repo: 'pfa-facturation',
    title: 'FacturaPro',
    description: 'Invoicing platform: VAT calculation, e-signature, QR verification, a draft to payment validation workflow, PDF and Excel export, analytics dashboards and Stripe subscriptions.',
    stack: ['React 19', 'Redux', 'Material UI', 'Firebase', 'Stripe'],
  },
  {
    repo: 'eljazouly_app',
    title: 'EMSI Assistant',
    description: 'A Flutter app with notes analysed by AI and a multilingual assistant (French, English, Arabic) that answers from a PDF with cited pages. RAG and image search run 100% locally with Ollama.',
    stack: ['Flutter', 'FastAPI', 'Ollama', 'Supabase', 'CLIP'],
  },
  {
    repo: 'iaperformance',
    title: 'Workplace Vision',
    description: 'Computer vision on office video: detects and tracks people, estimates where they look, finds discussions, and scores engagement with a concentration model.',
    stack: ['Python', 'YOLO', 'OpenCV', 'PyTorch', 'Streamlit'],
  },
  {
    repo: 'lsshopping',
    title: 'L&S Shopping',
    description: 'Cosmetics storefront for the Moroccan market: trilingual with RTL Arabic, cash-on-delivery checkout, and an admin dashboard for orders and products.',
    stack: ['React', 'Firebase', 'i18next', 'Tailwind'],
  },
]

/**
 * Experience and education timeline, newest first.
 * TODO(timeline): dates and school details are inferred from your repositories.
 * Check them and adjust.
 */
export const timeline = [
  {
    when: '2027',
    kind: 'Next',
    title: 'PFE internship',
    where: 'Looking for a team in Morocco or remote',
    text: 'Final-year engineering project: backend, full-stack or applied AI.',
  },
  {
    when: '2025 – now',
    kind: 'Education',
    title: 'Software engineering',
    where: 'EMSI, Morocco',
    text: 'Distributed systems, Spring Cloud microservices, multi-platform development, web and mobile labs.',
  },
  {
    when: '2026',
    kind: 'Project',
    title: 'PFA: FacturaPro',
    where: 'End-of-year project',
    text: 'Designed and built a full invoicing platform with roles, a validation workflow, PDFs and payments.',
  },
  {
    when: '2026',
    kind: 'Project',
    title: 'AI agents and computer vision',
    where: 'Personal and course projects',
    text: 'Spring AI agent with MCP tools, local RAG with Ollama, and a YOLO pipeline for video analysis.',
  },
  {
    when: '2025',
    kind: 'Freelance',
    title: 'Web apps for real clients',
    where: 'E-commerce and management tools',
    text: 'Storefronts, a fitness coaching platform and employee management apps in PHP and JavaScript.',
  },
]
