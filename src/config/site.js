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
  role: 'Full-stack & AI engineer',
  roleLine: 'Engineering student (EMSI) · Master in Applied AI · Full-stack · Computer vision · LLM',
  tagline: 'I build full-stack apps and wire AI into them: computer vision pipelines, multi-agent assistants with local LLMs, and GPU kernels that make neural nets fly.',
  location: 'Casablanca, Morocco',
  timezone: 'Africa/Casablanca',
  // Shown as "top language" in the hero (otherwise taken from GitHub stats).
  topLanguage: 'Java',
  status: 'Open to a PFE internship (final-year engineering project)',

  email: 'eljazoulyabdessamad@gmail.com',
  phone: '+212 6 05 57 11 90',
  github: 'https://github.com/Eljazou',
  // Leave empty to hide the LinkedIn link.
  linkedin: 'https://www.linkedin.com/in/abdessamad-eljazouly/',

  siteUrl: 'https://eljazou.github.io/',
}

export const about = {
  bio: [
    "I'm a 5th-year engineering student in Digital Development & Information Systems at EMSI Casablanca, and at the same time in a Master's in Applied Artificial Intelligence at Université Côte d'Azur. I like the full chain: REST APIs, software architecture, frontend, backend and the AI on top.",
    'In my internships I built a computer vision pipeline (YOLOv8 detection, tracking and pose estimation) with a Streamlit dashboard, a Node.js / React platform for RMA Assurance, and a Django app for field technicians.',
  ],
  doing: [
    { k: 'Backend', v: 'Spring Boot, Spring Cloud, Node.js, Django, REST APIs' },
    { k: 'Frontend', v: 'React, Angular, Three.js, Tailwind' },
    { k: 'Mobile', v: 'Android with Flutter and React Native' },
    { k: 'AI', v: 'YOLOv8, PyTorch, OpenCV, RAG, LangGraph agents, MCP' },
    { k: 'GPU', v: 'CUDA kernels (Numba) for neural network inference' },
  ],
  learning: ['Master in Applied AI (Université Côte d\'Azur)', 'Multi-agent systems with LangGraph and MCP', 'Local multimodal LLMs with Ollama (Qwen3-VL)', 'GPU programming with CUDA'],
}

/** Skills, grouped. `level` (0 to 100) drives the animated bar. */
export const skills = [
  {
    group: 'Languages & backend',
    items: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'PHP', level: 65 },
      { name: 'C++', level: 60 },
      { name: 'Spring Boot', level: 85 },
      { name: 'Spring Cloud', level: 75 },
      { name: 'Node.js', level: 75 },
      { name: 'Django', level: 75 },
      { name: 'FastAPI', level: 65 },
    ],
  },
  {
    group: 'Frontend & mobile',
    items: [
      { name: 'React', level: 85 },
      { name: 'Angular', level: 75 },
      { name: 'TypeScript', level: 75 },
      { name: 'Tailwind', level: 80 },
      { name: 'Three.js', level: 60 },
      { name: 'React Native', level: 65 },
      { name: 'Flutter', level: 70 },
    ],
  },
  {
    group: 'AI & machine learning',
    items: [
      { name: 'YOLOv8', level: 80 },
      { name: 'PyTorch', level: 75 },
      { name: 'OpenCV', level: 75 },
      { name: 'scikit-learn', level: 70 },
      { name: 'MediaPipe', level: 60 },
      { name: 'Streamlit', level: 75 },
      { name: 'LLM / Ollama', level: 70 },
      { name: 'LangGraph', level: 65 },
      { name: 'RAG / Qdrant', level: 65 },
      { name: 'Spring AI / MCP', level: 65 },
    ],
  },
  {
    group: 'Data & tools',
    items: [
      { name: 'MySQL', level: 85 },
      { name: 'SQL Server', level: 70 },
      { name: 'Neo4j', level: 60 },
      { name: 'Supabase', level: 65 },
      { name: 'Firebase', level: 70 },
      { name: 'Git / GitHub', level: 85 },
      { name: 'Linux', level: 70 },
      { name: 'CUDA', level: 60 },
      { name: 'Docker', level: 60 },
    ],
  },
]

/**
 * Featured projects, in display order. `repo` must match a GitHub repo name.
 * Anything set here wins over the GitHub data; leave a field out to use GitHub's.
 */
export const featured = [
  {
    repo: 'eljazouly_app',
    title: 'Eljazouly App',
    description: 'A 100% local multimodal AI assistant: multimodal RAG (PDF, images, tables, audio) with BGE-M3, CLIP and Qdrant, 3 LangGraph agents with MCP tools, and a 3D avatar you can video-call from Flutter or Telegram (lip sync, emotions, camera vision). Streaming voice pipeline answers in about 1 s.',
    stack: ['Flutter', 'FastAPI', 'LangGraph', 'MCP', 'Qdrant', 'Ollama', 'Three.js'],
    image: 'projects/eljazouly_app.webp',
  },
  {
    repo: 'iaperformance',
    title: 'Workplace Vision',
    description: 'Internship at IAPerformance: a vision pipeline (detection, tracking, pose estimation) for behaviour analysis at work, YOLOv8-pose fine-tuned on the company cameras, and a Streamlit dashboard with 15 indicators backed by a Random Forest model.',
    stack: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV', 'Streamlit', 'scikit-learn'],
    image: 'projects/iaperformance.webp',
  },
  {
    repo: 'cuda-mlp',
    url: null,
    title: 'MLP on GPU with CUDA',
    description: 'A 784→512→256→10 neural network (Fashion-MNIST) running on an RTX 3080: naive, tiled and fused GEMM kernels, shared-memory tiling (×3.6), fused bias + ReLU. Inference is ×7.5 faster than NumPy (1.6 TFLOPS), identical to the CPU on 10,000 images.',
    stack: ['Python', 'CUDA (Numba)', 'NumPy', 'Jupyter'],
    image: 'projects/cuda-mlp.webp',
  },
  {
    repo: 'ebank_ms_app',
    title: 'eBank Microservices + AI',
    description: '5 Spring Cloud microservices (Eureka, dynamic Gateway, customers, accounts, AI bot) with OpenFeign and Resilience4j. The services are exposed as MCP tools to a Spring AI agent that answers in natural language from Angular, Discord and Telegram.',
    stack: ['Spring Cloud', 'Spring AI', 'MCP', 'Angular', 'Swagger'],
    image: 'projects/ebank_ms_app.webp',
  },
  {
    repo: 'simulation-f1',
    title: 'F1 Neuro Racer',
    description: 'A top-down Formula 1 simulator in p5.js. Cars steer with Craig Reynolds’ steering behaviours and learn to race with a neural network trained by neuroevolution.',
    stack: ['JavaScript', 'p5.js', 'Neural nets', 'Neuroevolution'],
    image: 'projects/simulation-f1.webp',
    demo: 'https://eljazou.github.io/simulation-f1/',
  },
  {
    repo: 'pfa-facturation',
    title: 'FacturaPro',
    description: 'Invoicing platform: VAT calculation, e-signature, QR verification, a draft to payment validation workflow, PDF and Excel export, analytics dashboards and Stripe subscriptions.',
    stack: ['React 19', 'Redux', 'Material UI', 'Firebase', 'Stripe'],
    image: 'projects/pfa-facturation.webp',
  },
]

/** Experience and education timeline, newest first (matches the CV). */
export const timeline = [
  {
    when: '2027',
    kind: 'Next',
    title: 'PFE internship',
    where: 'Looking for a team in Morocco or remote',
    text: 'Final-year engineering project: full-stack, applied AI or computer vision.',
  },
  {
    when: '2026',
    kind: 'Internship',
    title: 'AI / Computer vision engineer',
    where: 'IAPerformance · Python, YOLOv8, PyTorch, OpenCV, Streamlit, scikit-learn',
    text: 'Vision pipeline (detection, tracking, pose estimation) for behaviour analysis at work. Streamlit dashboard with 15 indicators and automated reports, backed by a Random Forest model. Fine-tuned YOLOv8-pose (CVAT annotations) on the company cameras in multi-person scenes.',
  },
  {
    when: '2026',
    kind: 'Internship',
    title: 'Full-stack developer',
    where: 'SL – Development Consulting Expertise Engineering · Node.js, React, MySQL, REST API',
    text: 'Platform for RMA Assurance to manage parts recovered from crashed vehicles: Node.js REST API and React interface (catalogue, stock, traceability linked to claim files).',
  },
  {
    when: '2026',
    kind: 'Certification',
    title: 'Oracle Certified Professional',
    where: 'Oracle · Java SE 17 Developer',
    text: 'Professional certification in Java SE 17.',
  },
  {
    when: '2025',
    kind: 'Internship',
    title: 'Full-stack developer (Django)',
    where: 'IAPerformance · Django, Python, MySQL',
    text: 'Web app to manage field technicians’ tasks, tools and schedules. Role-based access control, MVT architecture, normalised MySQL database.',
  },
  {
    when: 'In progress',
    kind: 'Education',
    title: "Master's in Applied AI",
    where: "Université Côte d'Azur, Nice, France",
    text: 'Applied artificial intelligence, followed in parallel with the engineering degree.',
  },
  {
    when: '2024 – now',
    kind: 'Education',
    title: 'Engineering degree, Digital Development & Information Systems',
    where: "EMSI (École Marocaine des Sciences de l'Ingénieur), Casablanca · 5th year",
    text: 'Software architecture, distributed systems and Spring Cloud microservices, web and mobile development.',
  },
  {
    when: '2022 – 2024',
    kind: 'Education',
    title: 'Specialised technician, Full-stack digital development',
    where: 'OFPPT Lalla Aicha, Casablanca',
    text: 'Two-year diploma in full-stack web and mobile development.',
  },
]
