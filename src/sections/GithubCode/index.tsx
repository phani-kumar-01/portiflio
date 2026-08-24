import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'
import { SketchButton } from '@/components/ui/SketchButton'
import { SOCIAL_LINKS } from '@/config/socials'

interface RepoItem {
  name: string
  desc: string
  tags: string[]
  stars?: string
  status: string
  githubUrl: string
}

const REPOSITORIES: RepoItem[] = [
  {
    name: 'VAANI',
    desc: '100% offline, privacy-first speech recognition and local LLM execution pipeline on CPU.',
    tags: ['Python', 'AI', 'Linux', 'faster-whisper', 'Ollama'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01',
  },
  {
    name: 'ClipVault',
    desc: 'Offline desktop media repository and encrypted clip manager with full-text transcript search.',
    tags: ['Java', 'JavaFX', 'SQLite', 'AES-256', 'FFmpeg'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01',
  },
  {
    name: 'College Complaint System',
    desc: 'Enterprise 3-tier grievance management platform with role-based access control and Tomcat dispatch.',
    tags: ['Java', 'Servlets', 'JSP', 'MySQL', 'Tomcat'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01',
  },
  {
    name: 'AI Exam Evaluator',
    desc: 'Computer vision preprocessing & OCR pipeline evaluating handwritten exam papers using local LLMs.',
    tags: ['Python', 'OpenCV', 'TrOCR', 'Ollama', 'FastAPI'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01',
  },
  {
    name: 'Expense Tracker',
    desc: 'Full-stack financial recording web application with multi-user isolation and Chart analytics.',
    tags: ['Java', 'JSP', 'Servlets', 'MySQL', 'Chart.js'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01',
  },
  {
    name: 'Developer Portfolio',
    desc: 'High-fidelity anime sketchbook developer portfolio with deep project case studies.',
    tags: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'TailwindCSS'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01/portiflio',
  },
]

export function GithubCodeSection() {
  return (
    <section
      id="code"
      style={{
        background: 'var(--paper)',
        padding: 'clamp(80px, 12vh, 120px) 0',
        borderBottom: '1.5px solid var(--ink)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="section-label">— OPEN SOURCE & CODE</div>
            <h2 className="section-heading">GitHub Repositories</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <SketchButton
              variant="yellow"
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Profile ↗
            </SketchButton>
          </motion.div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REPOSITORIES.map((repo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <SketchCard rotate={idx % 2 === 0 ? -0.3 : 0.3} padding="22px" shadow="sm">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-light)', textTransform: 'uppercase' }}>
                    📦 {repo.status}
                  </span>
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: 'var(--font-sketch)',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      textDecoration: 'underline',
                    }}
                  >
                    View Code ↗
                  </a>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-sketch)',
                    fontSize: '22px',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    marginBottom: '8px',
                  }}
                >
                  {repo.name}
                </h3>

                <p
                  style={{
                    fontSize: '13.5px',
                    color: 'var(--ink-mid)',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                  }}
                >
                  {repo.desc}
                </p>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {repo.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 7px',
                        borderRadius: '2px',
                        border: '1px solid var(--ink)',
                        background: 'var(--yellow-bg)',
                        color: 'var(--ink)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SketchCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
