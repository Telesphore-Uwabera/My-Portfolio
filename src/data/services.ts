export type Service = { title: string; desc: string; items: string[]; featured?: boolean }

export const services: Service[] = [
  { title: 'Full-Stack Engineering', desc: 'Fast, SEO-ready web apps & APIs.', items: ['React / Next.js / TypeScript', 'Node.js / Django / FastAPI', 'Core Web Vitals & Caching', 'Technical SEO & Schema'], featured: true },
  { title: 'DevOps & Cloud', desc: 'Automated CI/CD & zero-downtime deploys.', items: ['Docker & Kubernetes', 'GitHub Actions CI/CD', 'AWS & Linux VPS'] },
  { title: 'Mobile Apps', desc: 'Cross-platform iOS & Android builds.', items: ['Flutter & Dart', 'React Native & Expo', 'Offline-first & Push'] },
  { title: 'Data & Databases', desc: 'High-throughput storage & indexing.', items: ['PostgreSQL, MySQL, MongoDB', 'Redis & Prisma ORM', 'Query Tuning'] },
  { title: 'UI/UX Systems', desc: 'Clean interfaces & design tokens.', items: ['Figma Prototypes', 'Tailwind Design Systems', 'WCAG Accessibility'] },
  { title: 'Tech Consulting', desc: 'Audits, security & architecture.', items: ['System Architecture', 'Security & Code Audits', 'Engineering Roadmaps'] },
]
