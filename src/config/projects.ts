export interface ProjectCaseStudy {
  problem: string
  approach: string
  architecture: string
  builtWith: string[]
  challenges: { title: string; description: string }[]
  whatILearned: string
  honestMetrics: { label: string; value: string }[]
}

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
  caseStudy: ProjectCaseStudy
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
      { label: 'Pipeline', value: 'STT → LLM → TTS' },
    ],
    caseStudy: {
      problem: 'Voice assistants like Siri and Alexa rely heavily on cloud APIs, creating privacy risks, network latency, and third-party lock-in. I wanted a 100% offline, private voice loop that runs locally on ordinary CPU hardware.',
      approach: 'I designed a modular 3-stage audio pipeline in Python. Speech-to-Text uses faster-whisper (CTranslate2 ONNX runtime), local LLM inference uses Ollama with GGUF quantized models (Llama-3/Qwen), and neural Text-to-Speech uses Piper.',
      architecture: 'Mic Audio Stream → Silero VAD (Audio Gating) → faster-whisper (STT) → Ollama GGUF (LLM) → Piper Neural (TTS) → Audio Speaker',
      builtWith: ['Python', 'faster-whisper', 'Ollama', 'Piper TTS', 'FastAPI', 'Silero VAD', 'Linux'],
      challenges: [
        {
          title: 'Latency & CPU Bottlenecks',
          description: 'Running whisper-large on CPU caused 4+ second delays. Solved by switching to faster-whisper int8 quantization on small.en model, bringing speech recognition under 300ms.',
        },
        {
          title: 'Audio Buffer Overflow',
          description: 'Continuous mic listening dropped audio frames. Implemented a thread-safe queue with Voice Activity Detection (VAD) to gate audio chunks before passing to STT.',
        },
      ],
      whatILearned: 'Designing real-time voice loops requires asynchronous non-blocking queues. Model quantization (int8 & Q4_K_M) is essential for achieving responsive CPU inference.',
      honestMetrics: [
        { label: 'Privacy', value: '100% Offline' },
        { label: 'Egress', value: '0 Bytes Cloud Data' },
        { label: 'Architecture', value: '3-Stage Local Loop' },
      ],
    },
  },
  {
    name: 'CLIPVAULT',
    sub: 'OFFLINE MEDIA & FILE INTELLIGENCE',
    tagline: 'Encrypted Media Repository & Full-Text Transcript Search',
    desc: 'A developer-first media repository with automated metadata extraction, YouTube video chunk streaming, intelligent tagging, and instant full-text transcript search.',
    tech: ['Java', 'JavaFX', 'SQLite', 'AES-256', 'FFmpeg', 'Python'],
    category: 'FULL-STACK & DESKTOP',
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
      { label: 'Encryption', value: 'AES-256' },
      { label: 'Database', value: 'SQLite WAL' },
      { label: 'Storage', value: 'Local SSD' },
    ],
    caseStudy: {
      problem: 'Managing personal code snippets, video media, and clipboard history across local dev environments without exposing sensitive tokens to third-party cloud clipboard services.',
      approach: 'Built a desktop media and clipboard repository in Java and JavaFX using SQLite. Integrated local AES-256 encryption, automatic metadata indexing, and instant full-text search.',
      architecture: 'Clipboard Listener → AES-256 Encryptor → SQLite DAO (WAL Mode) → JavaFX UI / Media Player',
      builtWith: ['Java', 'JavaFX', 'SQLite', 'AES-256', 'FFmpeg', 'JDBC'],
      challenges: [
        {
          title: 'SQLite Multithread Locking',
          description: 'Background clipboard listeners locked the SQLite file. Solved by configuring SQLite WAL (Write-Ahead Logging) mode and connection pooling.',
        },
        {
          title: 'UI Freeze During FFmpeg Processing',
          description: 'Extracting video thumbnails froze the JavaFX main thread. Solved by running FFmpeg processes asynchronously on background Java Task threads.',
        },
      ],
      whatILearned: 'Desktop applications demand strict separation between UI event threads and background I/O. SQLite with WAL mode handles concurrent local read/write operations reliably.',
      honestMetrics: [
        { label: 'Encryption', value: 'AES-256 Standard' },
        { label: 'Sync', value: '100% Local Storage' },
        { label: 'Search', value: 'Instant Text Index' },
      ],
    },
  },
  {
    name: 'COLLEGE COMPLAINT SYSTEM',
    sub: 'ENTERPRISE TICKET DISPATCH',
    tagline: '3-Tier Java Web Application for University Campus Operations',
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
    caseStudy: {
      problem: 'University campus infrastructure grievances (lab issues, hostel repairs) were managed informally via paper slips, leading to untracked delays and lack of accountability.',
      approach: 'Built a 3-tier Java Web Application featuring strict Model-View-Controller (MVC) separation, role-based access control for Students, Staff, and Admins, and automated department routing.',
      architecture: 'Client Browser → JSP Views → Java Servlets (Controller) → DAO Layer → MySQL 8 Database',
      builtWith: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL 8', 'Apache Tomcat 10', 'Bootstrap'],
      challenges: [
        {
          title: 'Session & Route Protection',
          description: 'Unprotected servlet routes allowed unauthorized URL access. Implemented a centralized HTTP AuthenticationFilter verifying role permissions before dispatching requests.',
        },
        {
          title: 'Database Connection Overhead',
          description: 'Opening fresh JDBC connections on each request degraded load performance. Solved by configuring Tomcat HikariCP connection pooling.',
        },
      ],
      whatILearned: 'Mastering traditional 3-tier Java web architecture provided a strong foundational understanding of enterprise request lifecycles, preparing me for Spring Boot microservices.',
      honestMetrics: [
        { label: 'Pattern', value: '3-Tier MVC' },
        { label: 'Server', value: 'Apache Tomcat 10' },
        { label: 'Database', value: 'MySQL Relational' },
      ],
    },
  },
  {
    name: 'AI EXAM EVALUATOR',
    sub: 'AUTOMATED ANSWER ASSESSMENT',
    tagline: 'Computer Vision & NLP Pipeline for Handwritten Paper Grading',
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
      { label: 'Pipeline', value: 'CV + OCR + LLM' },
      { label: 'Privacy', value: '100% Air-Gapped' },
      { label: 'Output', value: 'Pydantic JSON' },
    ],
    caseStudy: {
      problem: 'Manual grading of descriptive handwritten exam scripts is slow and vulnerable to evaluator fatigue or subjective scoring variance across batches.',
      approach: 'Built a computer vision and NLP pipeline that crops lined paper grids, extracts handwritten text via TrOCR, and scores response accuracy against marking rubrics using local LLMs.',
      architecture: 'Paper Scan → OpenCV Perspective Transform → TrOCR Extraction → Local LLM Rubric Scoring → Score Report',
      builtWith: ['Python', 'OpenCV', 'TrOCR', 'Ollama', 'FastAPI', 'React'],
      challenges: [
        {
          title: 'Handwriting Skew & Lined Paper Noise',
          description: 'Uneven camera scans degraded OCR accuracy. Built an OpenCV contour detection step that automatically crops paper margins and cancels line noise.',
        },
        {
          title: 'Unstructured LLM Grading Outputs',
          description: 'Raw text outputs from LLMs were hard to parse into report cards. Enforced Pydantic JSON output schemas for consistent scoring.',
        },
      ],
      whatILearned: 'Computer vision preprocessing determines 80% of OCR accuracy. Structuring LLM outputs with JSON schemas is critical for reliable evaluation systems.',
      honestMetrics: [
        { label: 'Technology', value: 'OpenCV + TrOCR' },
        { label: 'Privacy', value: '100% Local Data' },
        { label: 'Scoring', value: 'Pydantic Rubric' },
      ],
    },
  },
  {
    name: 'EXPENSE TRACKER',
    sub: 'FINANCIAL LEDGER & ANALYTICS',
    tagline: 'Multi-User Financial Ledger & Category Analytics App',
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
      { label: 'Backend', value: 'Java Servlets' },
      { label: 'Database', value: 'MySQL Relational' },
      { label: 'Analytics', value: 'Chart.js Visuals' },
    ],
    caseStudy: {
      problem: 'Personal finance apps often require paid cloud subscriptions, lock data behind proprietary platforms, or expose user spending data to ad tracking.',
      approach: 'Developed a lightweight full-stack financial web app with multi-user isolation, monthly expense aggregation, category visual analytics, and CSV exports.',
      architecture: 'Browser UI → Java Servlets Controller → ExpenseDAO → MySQL Database',
      builtWith: ['Java', 'JSP', 'Servlets', 'MySQL', 'JDBC', 'Chart.js'],
      challenges: [
        {
          title: 'Slow Category Aggregation',
          description: 'Calculating category totals required multiple DB roundtrips. Solved by writing single optimized SQL GROUP BY and SUM() aggregation queries.',
        },
      ],
      whatILearned: 'Writing raw SQL queries and designing normalized database schemas builds a much stronger foundation for query optimization than relying solely on ORM abstractions.',
      honestMetrics: [
        { label: 'Backend', value: 'Java Servlets' },
        { label: 'Storage', value: 'MySQL Local DB' },
        { label: 'Privacy', value: 'Zero Data Sharing' },
      ],
    },
  },
]
