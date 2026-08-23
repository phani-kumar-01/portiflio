import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface ProjectItem {
  id: string
  name: string
  sub: string
  tagline: string
  desc: string
  stack: string[]
  route: string
  image: string
  isFeaturedHero?: boolean
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'vaani',
    name: 'VAANI',
    sub: 'Offline Voice Assistant',
    tagline: '100% Offline, Privacy-First Speech & LLM Intelligence',
    desc: 'A privacy-focused local voice assistant built around offline speech recognition, local LLM inference, and neural text-to-speech without external API dependencies.',
    stack: ['Python', 'faster-whisper', 'Ollama', 'Piper TTS', 'FastAPI', 'Linux'],
    route: '/projects/vaani',
    image: '/assets/projects/grav_airgapped_ai_1787407185890.png',
    isFeaturedHero: true,
  },
  {
    id: 'ai-exam',
    name: 'AI Exam Vision Evaluator',
    sub: 'Computer Vision + AI Experiment',
    tagline: 'Automated Handwritten Assessment Engine',
    desc: 'An experimental system exploring handwriting preprocessing, answer-line extraction, OCR digitization, and automated first-pass paper evaluation.',
    stack: ['OpenCV', 'TrOCR', 'FastAPI', 'Python', 'LLM'],
    route: '/projects/ai-exam',
    image: '/assets/projects/grav_semantic_extraction_1787407197702.png',
  },
  {
    id: 'clipvault',
    name: 'ClipVault',
    sub: 'Media & File Intelligence',
    tagline: 'Smart Personal Cloud & Video Asset Management',
    desc: 'A developer-first media repository with automated metadata extraction, YouTube video chunk streaming, intelligent tagging, and instant transcript search.',
    stack: ['Python', 'FastAPI', 'React', 'SQLite', 'TailwindCSS', 'FFmpeg'],
    route: '/projects/clipvault',
    image: '/assets/projects/grav_engineering_loop_1787407170642.png',
  },
]

export function ProjectsSection() {
  const heroProject = PROJECTS.find(p => p.isFeaturedHero)
  const supportingProjects = PROJECTS.filter(p => !p.isFeaturedHero)

  return (
    <section id="projects" style={{ padding: '120px 0' }}>
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc">
            Core software systems focused on offline AI execution, computer vision analysis, and media infrastructure.
          </p>
        </motion.div>

        {/* 1. Hero Featured Project (VAANI) */}
        {heroProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="editorial-card p-6 md:p-10 mb-12 group cursor-pointer"
            onClick={() => window.location.href = heroProject.route}
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)' }}>
                      {heroProject.sub}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>•</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      FEATURED SYSTEM
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(32px, 4vw, 48px)',
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      color: 'var(--text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {heroProject.name}
                  </h3>

                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '20px' }}>
                    {heroProject.tagline}
                  </div>

                  <p
                    style={{
                      fontSize: '16px',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.75,
                      marginBottom: '28px',
                    }}
                  >
                    {heroProject.desc}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-6">
                    {heroProject.stack.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '13px',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={heroProject.route}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--accent)',
                      textDecoration: 'none',
                    }}
                  >
                    <span>View Case Study</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Right Image Visual */}
              <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[var(--border-color)]">
                <img
                  src={heroProject.image}
                  alt={heroProject.name}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '280px',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                  className="group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* 2. Supporting Featured Projects (AI Exam & ClipVault) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {supportingProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="editorial-card p-6 md:p-8 flex flex-col justify-between group cursor-pointer"
              onClick={() => window.location.href = project.route}
            >
              <div>
                <div className="overflow-hidden rounded-lg mb-6 border border-[var(--border-color)]">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                    className="group-hover:scale-[1.03]"
                  />
                </div>

                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', marginBottom: '6px' }}>
                  {project.sub}
                </div>

                <h3
                  style={{
                    fontSize: '26px',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                    marginBottom: '10px',
                  }}
                >
                  {project.name}
                </h3>

                <p
                  style={{
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    marginBottom: '20px',
                  }}
                >
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap mb-6">
                  {project.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                        padding: '3px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={project.route}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--accent)',
                    textDecoration: 'none',
                  }}
                >
                  <span>View Case Study</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
