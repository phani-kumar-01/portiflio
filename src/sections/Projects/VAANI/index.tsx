import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { AudioWaveform } from '@/components/three/AudioWaveform'
import { HolographicPanel } from '@/components/three/HolographicPanel'
import { Sparkle, Star4Point, TapeStrip } from '@/components/ui/Doodles'

const COLOR = '#3B82F6'
const ACCENT = '#9B8CFF'

function VaaniHeroScene() {
  const micRef = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (micRef.current) {
      micRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.4) * 0.3
      micRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.7) * 0.08
    }
  })
  return (
    <>
      <ambientLight intensity={0.4} color="#071A4A" />
      <pointLight position={[2, 3, 2]} intensity={3.5} color={COLOR} />
      <pointLight position={[-2, 1, 1]} intensity={2} color={ACCENT} />
      <FloatingParticles count={80} spread={10} colors={[COLOR, ACCENT, '#F24EAF']} />
      <group ref={micRef}>
        {/* Stand base */}
        <mesh position={[0, -1.2, 0]}>
          <cylinderGeometry args={[0.25, 0.3, 0.08, 20]} />
          <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Arm */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 12]} />
          <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Capsule */}
        <mesh position={[0, 0.4, 0]}>
          <capsuleGeometry args={[0.22, 0.5, 12, 24]} />
          <meshStandardMaterial color={COLOR} metalness={0.5} roughness={0.3} emissive={COLOR} emissiveIntensity={0.4} />
        </mesh>
        {/* Grille lines */}
        {[-0.15, -0.05, 0.05, 0.15].map((y, i) => (
          <mesh key={i} position={[0, 0.4 + y, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.005, 20]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        ))}
      </group>
      {/* Waveforms */}
      <group position={[0, -0.2, 0]}>
        <AudioWaveform width={4} amplitude={0.35} frequency={2} color={COLOR} />
      </group>
      <group position={[0, -0.5, 0]}>
        <AudioWaveform width={3.5} amplitude={0.2} frequency={1.5} color={ACCENT} lineCount={60} />
      </group>
      <HolographicPanel position={[-2.8, 0.6, -1]} rotation={[0, 0.5, 0]} width={1.1} height={0.7} color={COLOR} />
      <HolographicPanel position={[2.8, 0.3, -1]} rotation={[0, -0.5, 0]} width={1.1} height={0.7} color={ACCENT} />
    </>
  )
}

const PIPELINE = [
  { step: 'SPEECH INPUT', icon: '🎤', desc: 'Microphone captures live Telugu / English acoustic stream via low-latency ALSA audio ring buffer.' },
  { step: 'VAD GATING', icon: '📡', desc: 'Voice activity detection separates background silence from real human speech packets.' },
  { step: 'WHISPER STT', icon: '⚡', desc: 'faster-whisper (CTranslate2 INT8) transcribes audio to token text on CPU in ~280ms.' },
  { step: 'LOCAL LLM (OLLAMA)', icon: '🧠', desc: 'GGUF Q4_K_M quantized local LLM processes query and generates conversational answer with zero cloud dependency.' },
  { step: 'PIPER TTS', icon: '🔊', desc: 'Piper neural engine synthesizes high-fidelity audio waveform via ONNX runtime voice checkpoint.' },
]

export function VAINIDetailPage() {
  return (
    <div style={{ background: '#071A4A', minHeight: '100vh', color: '#FFFFFF' }}>
      {/* Back Navigation Bar */}
      <div style={{ position: 'fixed', top: '24px', left: '32px', zIndex: 100 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '9999px',
            background: 'rgba(7, 26, 74, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(123, 108, 255, 0.3)',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.15em',
            color: '#FFFFFF',
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement
            el.style.borderColor = 'var(--pink-anime)'
            el.style.background = 'rgba(242, 78, 175, 0.2)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement
            el.style.borderColor = 'rgba(123, 108, 255, 0.3)'
            el.style.background = 'rgba(7, 26, 74, 0.85)'
          }}
        >
          ← BACK TO OVERVIEW
        </Link>
      </div>

      {/* Hero 3D Waveform Canvas */}
      <div style={{ height: '70vh', minHeight: '500px', position: 'relative' }}>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }}>
          <VaaniHeroScene />
        </Canvas>

        {/* Hero Title Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            width: '100%',
            padding: '0 20px',
          }}
        >
          <span className="section-badge">
            01 / PROJECT SHOWCASE
          </span>
          <h1
            style={{
              fontSize: 'clamp(56px, 9vw, 110px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
              margin: '0 0 12px',
              textShadow: '0 8px 32px rgba(7, 26, 74, 0.8)',
            }}
          >
            VAANI<span style={{ color: 'var(--pink-anime)' }}>.AI</span>
          </h1>
          <p
            style={{
              fontSize: '14px',
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: 'var(--blue-soft)',
              textTransform: 'uppercase',
            }}
          >
            LOCAL VOICE ASSISTANT × OFFLINE SPEECH INTELLIGENCE
          </p>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, #071A4A, transparent)',
          }}
        />
      </div>

      {/* Main Content Area */}
      <div className="section-container" style={{ paddingTop: '40px', paddingBottom: '120px' }}>
        {/* Tech Stack Chips & Status */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '50px' }}>
          {['Python', 'faster-whisper', 'Ollama (GGUF)', 'Piper TTS', 'ONNX Runtime', 'FastAPI', 'Linux ALSA'].map(t => (
            <span
              key={t}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 700,
                background: 'rgba(61, 130, 255, 0.12)',
                border: '1px solid rgba(61, 130, 255, 0.3)',
                color: '#93C5FD',
              }}
            >
              {t}
            </span>
          ))}
          <span
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '11px',
              fontWeight: 800,
              color: '#4ADE80',
              background: 'rgba(74, 222, 128, 0.12)',
              border: '1px solid rgba(74, 222, 128, 0.3)',
            }}
          >
            ✓ 100% BUILT & DEMOED
          </span>
        </div>

        {/* 2-Column Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: '40px', marginBottom: '70px' }}>
          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: COLOR }}>
              WHY I BUILT IT
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Cloud-based voice assistants (Siri, Alexa, Google) send raw audio to remote datacenters, creating severe privacy risks and failing completely without steady internet. For our college hackathon, I set out to prove that state-of-the-art voice AI can run 100% locally on standard consumer CPU laptops with zero cloud egress.
            </p>
          </div>

          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: ACCENT }}>
              THE CORE PROBLEM & SOLUTION
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              The hardest challenge was reducing the latency budget: STT + LLM token generation + TTS synthesis had to execute in under one second on a CPU without overheating. By tuning CTranslate2 INT8 quantization, using small quantized GGUF weights, and piping ONNX raw audio buffers directly to ALSA, we achieved real-time dialogue.
            </p>
          </div>
        </div>

        {/* Grav Illustration: Air-Gapped AI */}
        <div className="glass-dark" style={{ padding: '24px', marginBottom: '70px', display: 'flex', justifyContent: 'center', background: '#FFFFFF', borderRadius: '12px' }}>
          <img
            src="/assets/illustrations/grav_airgapped_ai.png"
            alt="Grav cutting the cloud server cord to plug into a local laptop"
            style={{ width: '100%', maxWidth: '800px', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Visual Pipeline Architecture */}
        <div className="glass-dark" style={{ padding: '40px', marginBottom: '70px' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="section-badge" style={{ color: '#F24EAF' }}>
              HOW IT WORKS — AUDIO & INFERENCE PIPELINE
            </span>
            <span className="font-handwritten text-pink-300 text-lg">
              end-to-end local flow
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {PIPELINE.map((stage, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  padding: '16px 20px',
                  background: 'rgba(7, 26, 74, 0.5)',
                  border: '1px solid rgba(123, 108, 255, 0.15)',
                  borderRadius: '12px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: `${COLOR}22`,
                    border: `1.5px solid ${COLOR}66`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    flexShrink: 0,
                  }}
                >
                  {stage.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.12em', color: COLOR, margin: '0 0 4px', textTransform: 'uppercase' }}>
                    STAGE 0{i + 1} — {stage.step}
                  </p>
                  <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: 0 }}>
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features 4-Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '20px', marginBottom: '70px' }}>
          {[
            { title: 'Speech-to-Text', desc: 'faster-whisper INT8 CPU inference with automated punctuation', icon: '⚡' },
            { title: 'Local Reasoning', desc: 'Ollama GGUF Q4 quantized conversational agent', icon: '🧠' },
            { title: 'Neural Speech', desc: 'Piper TTS ONNX checkpoint for human-like timbre', icon: '🔊' },
            { title: 'Offline First', desc: 'Zero cloud telemetry or internet bandwidth required', icon: '🔒' },
          ].map((feat, idx) => (
            <div key={idx} className="glass-dark" style={{ padding: '24px' }}>
              <span style={{ fontSize: '28px', display: 'block', marginBottom: '12px' }}>{feat.icon}</span>
              <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', margin: '0 0 6px' }}>{feat.title}</h4>
              <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6, margin: 0 }}>{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: '14px 28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #1557C0, #3D82FF)',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(61, 130, 255, 0.3)',
            }}
          >
            VIEW SOURCE ON GITHUB →
          </a>
          <Link
            to="/#projects"
            style={{
              padding: '14px 28px',
              borderRadius: '8px',
              background: 'rgba(11, 42, 104, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textDecoration: 'none',
            }}
          >
            ← BROWSE ALL PROJECTS
          </Link>
        </div>
      </div>
    </div>
  )
}
