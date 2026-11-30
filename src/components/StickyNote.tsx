import { motion } from 'framer-motion'

export type Note = { file: string; code: string }

export const aboutNotes: Note[] = [
  {
    file: 'deploy.ts',
    code: `const ship = async (idea: Idea) => {
  const app = await build(idea)
  await test(app)
  await deploy(app, {
    zeroDowntime: true,
  })
  return app.url
}`,
  },
  {
    file: 'schema.sql',
    code: `create table projects (
  id uuid primary key,
  name text not null,
  shipped_at timestamptz
);

create index on projects
  (shipped_at desc);`,
  },
  {
    file: 'infra.tf',
    code: `resource "aws_instance" "api" {
  ami           = var.ami
  instance_type = "t3.small"
  tags = {
    Name = "portfolio-api"
    Env  = "production"
  }
}`,
  },
]

export const workNotes: Note[] = [
  {
    file: 'journey.ts',
    code: `const flow = [
  'discover',
  'define',
  'design',
  'build',
  'ship',
  'measure',
] as const

export type Stage = typeof flow[number]`,
  },
  {
    file: 'identity.ts',
    code: `export const identity = {
  type: ['Satoshi', 'Cormorant'],
  ink: '#0c0c0c',
  paper: '#f6f4ee',
  grid: 12,
  motion: 'ease(0.22, 0.61, 0.36, 1)',
}`,
  },
  {
    file: 'deploy.yml',
    code: `name: ship
on: [push]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci && npm run build
      - run: docker build -t ut/app .
      - run: docker push ut/app:latest`,
  },
]

export const processNotes: Note[] = [
  {
    file: 'brief.md',
    code: `# the brief

- who is it for?
- what needs to change?
- what are we shipping?

> start with questions,
> not with pixels.`,
  },
  {
    file: 'tokens.ts',
    code: `export const tokens = {
  space: [4, 8, 16, 32, 64],
  radius: 2,
  ease: [0.22, 0.61, 0.36, 1],
  duration: 520,
}`,
  },
  {
    file: 'route.ts',
    code: `export async function POST(req: Request) {
  const body = await req.json()
  const user = await db.users.create(body)
  await queue.welcome.add({ userId: user.id })
  return Response.json({ ok: true }, { status: 201 })
}`,
  },
  {
    file: 'cache.ts',
    code: `const key = \`user:\${id}\`
const hit = await redis.get(key)

if (hit) return JSON.parse(hit)

const user = await db.users.find(id)
await redis.set(key, JSON.stringify(user), 'EX', 60)
return user`,
  },
]

function CodeNote({ note, rotate = 0, className = '', tape = true }: { note: Note; rotate?: number; className?: string; tape?: boolean }) {
  return (
    <div
      className={`paper w-[300px] max-w-full rounded-[2px] px-5 pb-4 pt-6 sm:w-[330px] ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {tape && <span className="tape" aria-hidden="true" />}
      <div className="relative z-[1] mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-black/40">
        <span>{note.file}</span>
        <span aria-hidden="true">● ● ●</span>
      </div>
      <pre className="relative z-[1] whitespace-pre-wrap break-words font-mono text-[9.5px] leading-[1.65] text-black/80 sm:text-[10px]">
        <code>{note.code}</code>
      </pre>
    </div>
  )
}

export function NoteStack({ notes = aboutNotes, className = '' }: { notes?: Note[]; className?: string }) {
  const layers = [
    {
      pos: 'left-[0%] top-0 z-10',
      rotate: -6,
      hover: 'group-hover:-translate-x-4 group-hover:-translate-y-2 group-hover:-rotate-[9deg]',
    },
    {
      pos: 'right-[0%] top-[34%] z-20',
      rotate: 4,
      hover: 'group-hover:translate-x-4 group-hover:-translate-y-1 group-hover:rotate-[7deg]',
    },
    {
      pos: 'left-[5%] top-[68%] z-30',
      rotate: -2,
      hover: 'group-hover:translate-y-2 group-hover:rotate-0',
    },
  ]

  return (
    <div className={`group relative mx-auto h-[640px] w-full max-w-[520px] ${className}`}>
      {notes.slice(0, 3).map((note, i) => (
        <motion.div
          key={note.file}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
          className={`absolute ${layers[i].pos} transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${layers[i].hover}`}
        >
          <CodeNote note={note} rotate={layers[i].rotate} tape={i === 0} />
        </motion.div>
      ))}
    </div>
  )
}

export default function StickyNote({ note, rotate = -3, className = '' }: { note: Note; rotate?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -6 }}
      className={`inline-block ${className}`}
    >
      <CodeNote note={note} />
    </motion.div>
  )
}
