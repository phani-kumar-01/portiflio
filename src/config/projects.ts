export interface ProjectInfo {
  name: string
  sub: string
  tagline: string
  desc: string
  tech: string[]
  category: string
  color: string
  accent: string
  status: 'BUILT' | 'BUILDING' | 'CONCEPT' | 'EXPERIMENTAL'
  id: string
  route: string
  image: string
  githubUrl?: string
  liveUrl?: string
  highlights: string[]
  stats?: { label: string; value: string }[]
}

export const PROJECTS_DATA: ProjectInfo[] = [
  {
    name: 'VAANI',
    sub: 'LOCAL VOICE ASSISTANT',
    tagline: '100% Offline, Privacy-First Speech & LLM Intelligence',
    desc: 'A privacy-focused local voice assistant pipeline built with faster-whisper STT, Ollama (GGUF quantized LLMs), and Piper neural TTS. Operates completely without internet on CPU-constrained hardware.',
    tech: ['Python', 'faster-whisper', 'Ollama', 'Piper TTS', 'FastAPI', 'Linux', 'ONNX'],
    category: 'AI & SPEECH SYSTEMS',
    color: '#3B82F6',
    accent: '#FF4FA3',
    status: 'BUILT',
    id: 'vaani',
    route: '/projects/vaani',
    image: '/projects/vaani_preview.png',
    githubUrl: 'https://github.com/phani-kumar-01',
    highlights: [
      'Sub-800ms end-to-end voice loop on modern x86 CPU',
      'Zero audio egress — 100% air-gapped local pipeline',
      'Custom Voice Activity Detection (VAD) audio gating',
      'Tested and demonstrated live at college hackathon',
    ],
    stats: [
      { label: 'Cloud Egress', value: '0 bytes' },
      { label: 'Inference', value: '100% Local' },
      { label: 'Quantization', value: 'Q4_K_M' },
    ],
  },
  {
    name: 'AI EXAM EVALUATOR',
    sub: 'INTELLIGENT ANSWER-PAPER EVALUATION',
    tagline: 'Automated Handwritten Assessment & Grading Engine',
    desc: 'An automated assessment system using OpenCV preprocessing, TrOCR/PaddleOCR handwriting recognition, and LLM rubric grading to evaluate handwritten exam papers offline.',
    tech: ['Python', 'OpenCV', 'TrOCR', 'Ollama', 'FastAPI', 'React'],
    category: 'COMPUTER VISION & NLP',
    color: '#FF4FA3',
    accent: '#FF70B5',
    status: 'CONCEPT',
    id: 'ai-exam',
    route: '/projects/ai-exam',
    image: '/projects/ai_exam_preview.png',
    githubUrl: 'https://github.com/phani-kumar-01',
    highlights: [
      'Skew-correction and grid extraction for lined paper',
      'Step-by-step mathematical reasoning verification',
      'Teacher moderation dashboard with side-by-side OCR diffs',
      'Institution-grade offline data retention',
    ],
    stats: [
      { label: 'Privacy', value: 'Air-gapped' },
      { label: 'OCR Precision', value: 'High' },
      { label: 'Pipeline', value: 'CV + LLM' },
    ],
  },
  {
    name: 'CLIPVAULT',
    sub: 'MEDIA & FILE INTELLIGENCE',
    tagline: 'Smart Personal Cloud & Video Asset Management',
    desc: 'A developer-first media repository with automated metadata extraction, YouTube video chunk streaming, intelligent tagging, and instant full-text transcript search.',
    tech: ['Python', 'FastAPI', 'React', 'SQLite', 'TailwindCSS', 'FFmpeg'],
    category: 'FULL-STACK TOOLING',
    color: '#7C4DFF',
    accent: '#9B8CFF',
    status: 'BUILDING',
    id: 'clipvault',
    route: '/projects/clipvault',
    image: '/projects/clipvault_preview.png',
    githubUrl: 'https://github.com/phani-kumar-01',
    highlights: [
      'FFmpeg automated proxy generation and thumbnail extraction',
      'Local vector embedding index for semantic clip search',
      'Zero third-party tracking or cloud sync lock-in',
      'Clean modern dark UI with instant video playback',
    ],
    stats: [
      { label: 'Format', value: '4K/HEVC' },
      { label: 'Search', value: 'Vector + Text' },
      { label: 'Storage', value: 'Local SSD' },
    ],
  },
  {
    name: 'COLLEGE COMPLAINT SYSTEM',
    sub: 'ENTERPRISE TICKET DISPATCH',
    tagline: '3-Tier Java Web Application for University Ops',
    desc: 'Production-ready grievance management platform with 3-tier Java architecture, role-based access control (Student/Staff/Admin), automated department routing, and audit logs.',
    tech: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Apache Tomcat'],
    category: 'ENTERPRISE JAVA WEB',
    color: '#FF7A59',
    accent: '#FFBFA5',
    status: 'BUILT',
    id: 'complaint-system',
    route: '/projects/complaint-system',
    image: '/projects/complaint_system_preview.png',
    githubUrl: 'https://github.com/phani-kumar-01',
    highlights: [
      'Strict MVC separation with DAO layer and connection pooling',
      'Role-based authentication filters and SQL injection defense',
      'Real-time status tracking and SLA escalation engine',
      'Deployed and benchmarked on Apache Tomcat 10',
    ],
    stats: [
      { label: 'Architecture', value: '3-Tier MVC' },
      { label: 'Server', value: 'Tomcat 10' },
      { label: 'Database', value: 'MySQL 8' },
    ],
  },
  {
    name: 'EXPENSE TRACKER',
    sub: 'FINANCIAL LEDGER & ANALYTICS',
    tagline: 'Multi-User Budgeting & Savings Engine',
    desc: 'Full-stack financial recording web application featuring multi-user isolation, real-time monthly budget aggregation, savings projections, and category breakdowns.',
    tech: ['Java', 'JSP', 'Servlets', 'MySQL', 'XAMPP', 'Chart.js'],
    category: 'FULL-STACK DATABASE',
    color: '#74D69A',
    accent: '#3B82F6',
    status: 'BUILT',
    id: 'expense-tracker',
    route: '/projects/expense-tracker',
    image: '/projects/expense_tracker_preview.png',
    githubUrl: 'https://github.com/phani-kumar-01',
    highlights: [
      'Normalized relational schema with foreign key constraints',
      'Server-side savings calculation and dynamic summary metrics',
      'Visual breakdown charts and exportable CSV ledgers',
      'Secure password hashing and session management',
    ],
    stats: [
      { label: 'Ledger', value: 'Real-time' },
      { label: 'Backend', value: 'Java Servlets' },
      { label: 'Visuals', value: 'Chart Analytics' },
    ],
  },
]
