export type SkillGroup = { title: string; icon: string; items: { name: string; desc: string }[] }

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend Development', icon: 'code', items: [
    { name: 'React.js & Next.js', desc: 'SSR, SSG & modern web apps' },
    { name: 'TypeScript & JavaScript (ES6+)', desc: 'Type-safe, scalable frontend code' },
    { name: 'Tailwind CSS & HTML5/CSS3', desc: 'Responsive, accessible UI systems' },
  ]},
  { title: 'Backend & APIs', icon: 'server', items: [
    { name: 'Node.js, Express & NestJS', desc: 'Scalable server-side architectures' },
    { name: 'Python, Django & FastAPI', desc: 'High-performance backends & APIs' },
    { name: 'RESTful & GraphQL APIs', desc: 'Secure, well-documented services' },
  ]},
  { title: 'Databases & Caching', icon: 'database', items: [
    { name: 'PostgreSQL & MySQL', desc: 'Relational design, indexing & tuning' },
    { name: 'MongoDB', desc: 'NoSQL modeling & aggregation' },
    { name: 'Redis & Prisma ORM', desc: 'Caching, sessions & type-safe queries' },
  ]},
  { title: 'DevOps & Cloud', icon: 'cloud', items: [
    { name: 'Docker & Kubernetes', desc: 'Containerization & orchestration' },
    { name: 'GitHub Actions & CI/CD', desc: 'Automated testing & deployments' },
    { name: 'AWS, Linux & Nginx', desc: 'Cloud infrastructure & server ops' },
  ]},
  { title: 'Mobile Development', icon: 'smartphone', items: [
    { name: 'Flutter & Dart', desc: 'Cross-platform iOS & Android apps' },
    { name: 'React Native & Expo', desc: 'Native-feeling mobile experiences' },
    { name: 'Mobile UI/UX & Offline Sync', desc: 'Intuitive, resilient mobile interfaces' },
  ]},
  { title: 'AI, Design & Tooling', icon: 'sparkles', items: [
    { name: 'Figma & Design Systems', desc: 'Wireframes, prototypes & UI tokens' },
    { name: 'AI & LLM Integrations', desc: 'OpenAI/Gemini APIs & RAG workflows' },
    { name: 'Git, Vite & Automated Testing', desc: 'Modern build tools & QA workflows' },
  ]},
]
