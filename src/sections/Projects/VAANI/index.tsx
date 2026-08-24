import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'
import { SketchButton } from '@/components/ui/SketchButton'
import { TapeStrip } from '@/components/ui/Doodles'
import { getAssetUrl } from '@/utils/asset'

const STATS = [
  { value: '0 bytes', label: 'Cloud Egress' },
  { value: '100% Local', label: 'Inference Engine' },
  { value: 'Q4_K_M', label: 'Quantization' },
]

const HIGHLIGHTS = [
  'Sub-800ms end-to-end voice query loop on modern x86 CPU architecture',
  'Zero audio egress — 100% air-gapped local pipeline ensuring total privacy',
  'Custom Voice Activity Detection (VAD) audio gating and real-time buffer management',
  'Demonstrated live and evaluated at regional university hackathon',
]

const TECH = [
  'Python',
  'faster-whisper',
  'Ollama (GGUF)',
  'Piper TTS',
  'FastAPI',
  'Linux',
  'ONNX Runtime',
]

export function VAINIDetailPage() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        background: 'var(--paper)',
        minHeight: '100vh',
        paddingTop: '110px',
        paddingBottom: 'clamp(80px, 12vh, 120px)',
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 60px)',
        }}
      >
        {/* Back Button */}
        <div style={{ marginBottom: '32px' }}>
          <SketchButton variant="default" onClick={() => navigate('/')} style={{ fontSize: '13px', padding: '6px 14px' }}>
            ← Back to Overview
          </SketchButton>
        </div>

        {/* Main Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '36px' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="sketch-tag sketch-tag-filled">
              AI & SPEECH SYSTEMS
            </span>
            <span className="sketch-tag sketch-tag-yellow">
              BUILT
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sketch)',
              fontSize: 'clamp(44px, 8vw, 76px)',
              fontWeight: 700,
              color: 'var(--ink)',
              lineHeight: 1.0,
              margin: '8px 0',
            }}
          >
            VAANI
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-sketch)',
              fontSize: '20px',
              color: 'var(--ink-light)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              margin: 0,
            }}
          >
            100% Offline, Privacy-First Speech & LLM Intelligence
          </p>
        </motion.div>

        {/* Hero Screenshot Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ marginBottom: '32px' }}
        >
          <SketchCard rotate={-0.3} padding="12px" shadow="lg">
            <div style={{ position: 'absolute', top: -11, right: 30, zIndex: 5 }}>
              <TapeStrip width={90} height={20} angle={-2} color="rgba(254, 240, 138, 0.9)" />
            </div>
            <div
              style={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1.5px solid var(--ink)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <img
                src={getAssetUrl('/projects/vaani_preview.png')}
                alt="VAANI Local Voice & LLM Dashboard"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div style={{ padding: '8px 4px 4px', textAlign: 'center', fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-mid)' }}>
              ✦ Live Local Audio Waveform & Ollama LLM Inference Dashboard
            </div>
          </SketchCard>
        </motion.div>

        {/* Stats Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {STATS.map((s, i) => (
            <SketchCard key={i} rotate={i % 2 === 0 ? -0.4 : 0.4} padding="16px" shadow="sm">
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)' }}>
                {s.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {s.label}
              </div>
            </SketchCard>
          ))}
        </div>

        {/* Overview & Architecture Card */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="md" rotate={-0.2}>
            <div style={{ position: 'absolute', top: -10, left: 30, zIndex: 2 }}>
              <TapeStrip width={80} height={18} color="rgba(254, 240, 138, 0.9)" />
            </div>

            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
              Project Deep-Dive
            </h2>

            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75, marginBottom: '16px' }}>
              VAANI is an offline intelligent voice assistant that runs entirely on local consumer hardware without sending a single byte of telemetry or audio stream to external servers. It stitches together high-performance INT8-quantized STT using faster-whisper, local prompt synthesis with GGUF-quantized small language models inside Ollama, and instant low-latency audio response rendering with Piper TTS.
            </p>

            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
              The core challenge was orchestrating streaming audio buffer ingestion, Voice Activity Detection gating, and multi-threaded CPU inference to achieve a responsive human conversational loop under strict compute constraints.
            </p>
          </SketchCard>
        </div>

        {/* Highlights List */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="sm" rotate={0.3}>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
              Key Technical Milestones
            </h2>

            <div className="flex flex-col gap-3">
              {HIGHLIGHTS.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span style={{ color: 'var(--yellow-dark)', fontWeight: 'bold', fontSize: '16px', lineHeight: 1.2 }}>
                    ✓
                  </span>
                  <span style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.6 }}>
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </SketchCard>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '44px' }}>
          <h3 style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
            Technologies & Libraries
          </h3>
          <div className="flex flex-wrap gap-2">
            {TECH.map(t => (
              <span
                key={t}
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  padding: '4px 12px',
                  border: '1.5px solid var(--ink)',
                  background: 'var(--white)',
                  borderRadius: '2px',
                  boxShadow: '2px 2px 0px var(--ink)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex items-center justify-between border-t border-[var(--ink)] pt-6 flex-wrap gap-4">
          <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', color: 'var(--ink-light)' }}>
            ✦ Air-Gapped Intelligence Series
          </span>
          <SketchButton variant="primary" onClick={() => navigate('/')}>
            ← Back to All Projects
          </SketchButton>
        </div>
      </div>
    </div>
  )
}
