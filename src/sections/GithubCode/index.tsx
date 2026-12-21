import { motion } from 'framer-motion'
import { SketchButton } from '@/components/ui/SketchButton'
import { SOCIAL_LINKS } from '@/config/socials'

interface RepoItem {
  name: string
  desc: string
  tags: string[]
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
    desc: 'Signal-red & black experimental digital instrument portfolio with deep project case studies.',
    tags: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'TailwindCSS'],
    status: 'Public Repo',
    githubUrl: 'https://github.com/phani-kumar-01/portiflio',
  },
]

export function GithubCodeSection() {
  return (
    <section
      id="code"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#050505',
        padding: 'var(--section-pad) 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="container">
        <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="section-label">07 // OPEN SOURCE &amp; CODE</div>
            <h2 className="section-heading">
              GITHUB <span className="section-heading-red">REPOS</span>
            </h2>
          </motion.div>

          <SketchButton variant="primary" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
            View GitHub Profile ↗
          </SketchButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REPOSITORIES.map((repo, idx) => (
            <motion.a
              key={idx}
              href={repo.githubUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="studio-card flex flex-col justify-between"
              style={{ padding: '22px', textDecoration: 'none', background: '#0a0a0a' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-light)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {repo.status}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--red)', fontWeight: 700 }}>
                    ↗
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                  {repo.name}
                </h3>

                <p style={{ fontSize: '13.5px', color: 'var(--ink-mid)', lineHeight: 1.6, marginBottom: '18px' }}>
                  {repo.desc}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {repo.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="sketch-tag sketch-tag-yellow" style={{ fontSize: '9.5px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
