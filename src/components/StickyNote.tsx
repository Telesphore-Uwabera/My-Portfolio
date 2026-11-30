import { motion } from 'framer-motion'

const snippets = [
  `const ship = async (idea) => {
  const app = await build(idea);
  await deploy(app, { zeroDowntime: true });
  return app;
};`,
  `// scale to millions
const cache = redis.connect();
await db.index('users', { email: 1 });`,
  `docker build -t app .
kubectl apply -f deploy.yaml`,
]

export default function StickyNote({ index = 0, rotate = -3 }: { index?: number; rotate?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      className="relative"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="bg-[#fef3c7] text-[#1c1917] rounded-sm shadow-lg p-5 font-mono text-xs leading-relaxed w-[260px] max-w-full">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-red-500 shadow" />
        <pre className="whitespace-pre-wrap">{snippets[index % snippets.length]}</pre>
      </div>
    </motion.div>
  )
}
