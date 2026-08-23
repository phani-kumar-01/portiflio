import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function DevRoomScene() {
  const lampLightRef = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // Subtle warm lamp pulsation
    if (lampLightRef.current) {
      lampLightRef.current.intensity = 1.8 + Math.sin(t * 2.5) * 0.25
    }
  })

  return (
    <group position={[0.6, -0.2, 0]} rotation={[0.08, -0.35, 0]}>
      {/* Lights System */}
      <ambientLight intensity={0.4} color="#081B4B" />

      {/* Warm Sunset Window Light */}
      <directionalLight
        position={[-4, 3, -4]}
        intensity={1.4}
        color="#FF7A59"
      />

      {/* Pink Rim Light */}
      <directionalLight
        position={[3, 2, 2]}
        intensity={0.8}
        color="#FF4FA3"
      />

      {/* Desk Warm Lamp Light */}
      <pointLight
        ref={lampLightRef}
        position={[1.1, 0.9, 0.4]}
        intensity={1.8}
        color="#FFBFA5"
        distance={5}
        decay={2}
      />

      {/* Cool Monitor Code Glow */}
      <pointLight
        position={[-0.2, 0.4, 0.6]}
        intensity={2.2}
        color="#3B82F6"
        distance={4}
        decay={2}
      />

      {/* Secondary Accent Glow */}
      <pointLight
        position={[0.8, 0.2, 0.2]}
        intensity={1.2}
        color="#7C4DFF"
        distance={3.5}
        decay={2}
      />

      {/* Room Structure */}
      <RoomStructure />

      {/* Sunset Skyline Window */}
      <SunsetCityWindow />

      {/* Developer Desk & Equipment */}
      <DeskAssembly />

      {/* Stylized Anime Developer Figure */}
      <DeveloperSilhouette />

      {/* Main & Secondary Monitors */}
      <DualMonitorSetup />

      {/* Studio Microphone */}
      <StudioMicrophone />

      {/* Headphones on Desk */}
      <Headphones />

      {/* Potted Succulent Plant */}
      <PottedPlant />

      {/* Warm Desk Lamp */}
      <DeskLamp />

      {/* Coffee Mug */}
      <CoffeeMug />
    </group>
  )
}

function RoomStructure() {
  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#06143B" roughness={0.85} />
      </mesh>
      {/* Back Wall */}
      <mesh position={[0, 1.8, -3.8]}>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#081B4B" roughness={0.9} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-4.5, 1.8, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 7]} />
        <meshStandardMaterial color="#071740" roughness={0.92} />
      </mesh>
    </group>
  )
}

function SunsetCityWindow() {
  const buildings = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      x: -1.2 + i * 0.28,
      h: 0.35 + (Math.sin(i * 1.5) * 0.2 + 0.25),
      w: 0.16 + (i % 3 === 0 ? 0.06 : 0),
      emissive: i % 2 === 0 ? '#FF7A59' : '#3B82F6',
    }))
  }, [])

  return (
    <group position={[-2.4, 1.1, -3.7]}>
      {/* Window Frame */}
      <mesh>
        <boxGeometry args={[3.2, 2.2, 0.08]} />
        <meshStandardMaterial color="#0D2A68" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Sunset Sky Glass Plane */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[3.0, 2.0]} />
        <meshStandardMaterial
          color="#1A0D38"
          emissive="#FF7A59"
          emissiveIntensity={0.28}
          roughness={0.2}
        />
      </mesh>
      {/* Distant Sun Glow */}
      <mesh position={[0.4, 0.2, 0.05]}>
        <circleGeometry args={[0.35, 24]} />
        <meshBasicMaterial color="#FFBFA5" transparent opacity={0.65} />
      </mesh>
      {/* City Skyline Silhouettes */}
      <group position={[0, -0.6, 0.06]}>
        {buildings.map((b, i) => (
          <mesh key={i} position={[b.x, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, 0.02]} />
            <meshStandardMaterial
              color="#06143B"
              emissive={b.emissive}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function DeskAssembly() {
  return (
    <group position={[0, -0.6, 0]}>
      {/* Matte Desk Surface */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.6, 0.09, 1.7]} />
        <meshStandardMaterial color="#091E52" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Desk Chamfer Strip */}
      <mesh position={[0, 0.04, 0.84]}>
        <boxGeometry args={[3.6, 0.02, 0.02]} />
        <meshStandardMaterial color="#1557C0" emissive="#3B82F6" emissiveIntensity={0.25} />
      </mesh>
      {/* Sleek Metal Legs */}
      {[[-1.6, -0.48, 0.65], [1.6, -0.48, 0.65], [-1.6, -0.48, -0.65], [1.6, -0.48, -0.65]].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.035, 0.035, 0.96, 12]} />
          <meshStandardMaterial color="#06143B" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {/* Keyboard with anime RGB underglow */}
      <group position={[-0.1, 0.06, 0.35]}>
        <mesh>
          <boxGeometry args={[0.85, 0.025, 0.3]} />
          <meshStandardMaterial color="#0A1E50" roughness={0.4} />
        </mesh>
        {/* RGB light strip */}
        <mesh position={[0, -0.005, 0.155]}>
          <boxGeometry args={[0.84, 0.008, 0.01]} />
          <meshBasicMaterial color="#FF4FA3" />
        </mesh>
      </group>
      {/* Mousepad & Mouse */}
      <group position={[0.55, 0.05, 0.35]}>
        <mesh>
          <boxGeometry args={[0.3, 0.005, 0.35]} />
          <meshStandardMaterial color="#06143B" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.09, 0.025, 0.14]} />
          <meshStandardMaterial color="#3B82F6" metalness={0.4} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function DeveloperSilhouette() {
  return (
    <group position={[-0.1, -0.65, 0.82]} rotation={[0, 0, 0]}>
      {/* Chair Back */}
      <mesh position={[0, 0.5, 0.2]}>
        <boxGeometry args={[0.55, 0.7, 0.08]} />
        <meshStandardMaterial color="#06143B" roughness={0.7} />
      </mesh>
      {/* Developer Torso / Hoodie */}
      <mesh position={[0, 0.42, 0.02]}>
        <capsuleGeometry args={[0.22, 0.35, 8, 16]} />
        <meshStandardMaterial color="#081B4B" roughness={0.85} />
      </mesh>
      {/* Head / Anime Hair Silhouette */}
      <mesh position={[0, 0.8, 0.02]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#06143B" roughness={0.9} />
      </mesh>
      {/* Headphone band on head */}
      <mesh position={[0, 0.84, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.16, 0.02, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function DualMonitorSetup() {
  const codeTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 320
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#06143B'
    ctx.fillRect(0, 0, 512, 320)

    const lines = [
      '// Phani — 2026 Developer System',
      'const dev = new CreativeEngineer({',
      '  identity: "AI × Systems × 3D",',
      '  stack: ["Java", "Python", "Linux", "Blender"],',
      '  mission: "Build. Learn. Experiment. Repeat."',
      '});',
      '',
      'async function buildFuture() {',
      '  await dev.deployOfflineAI();',
      '  console.log("System operational ✦");',
      '}',
      'buildFuture();',
    ]

    const colors = ['#FF4FA3', '#60A5FA', '#FF9A6B', '#9B8CFF', '#74D69A', '#FFFFFF']

    lines.forEach((line, i) => {
      ctx.font = 'bold 13px monospace'
      ctx.fillStyle = colors[i % colors.length]
      ctx.fillText(line, 22, 32 + i * 22)
    })

    return new THREE.CanvasTexture(canvas)
  }, [])

  return (
    <group position={[-0.1, 0.25, -0.15]}>
      {/* Stand Base */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.04, 20]} />
        <meshStandardMaterial color="#081B4B" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Main Wide Monitor */}
      <group position={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.75, 1.05, 0.05]} />
          <meshStandardMaterial color="#06143B" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.62, 0.92]} />
          <meshStandardMaterial map={codeTexture} emissive="#1557C0" emissiveIntensity={0.4} />
        </mesh>
      </group>
      {/* Right Vertical Secondary Monitor */}
      <group position={[1.1, 0.1, 0.15]} rotation={[0, -0.4, 0]}>
        <mesh>
          <boxGeometry args={[0.75, 1.25, 0.05]} />
          <meshStandardMaterial color="#06143B" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.66, 1.14]} />
          <meshStandardMaterial color="#081B4B" emissive="#7C4DFF" emissiveIntensity={0.35} />
        </mesh>
      </group>
    </group>
  )
}

function StudioMicrophone() {
  return (
    <group position={[-0.75, -0.4, 0.15]} rotation={[0, 0.4, 0]}>
      {/* Base */}
      <mesh>
        <cylinderGeometry args={[0.07, 0.08, 0.03, 16]} />
        <meshStandardMaterial color="#06143B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
        <meshStandardMaterial color="#1557C0" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Shock Mount Ring */}
      <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.06, 0.008, 8, 16]} />
        <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.4} />
      </mesh>
      {/* Capsule */}
      <mesh position={[0, 0.32, 0]}>
        <capsuleGeometry args={[0.035, 0.08, 8, 16]} />
        <meshStandardMaterial color="#1D2A54" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

function Headphones() {
  return (
    <group position={[-1.15, -0.52, 0.3]} rotation={[0, 0.5, 0.4]}>
      {/* Headband */}
      <mesh>
        <torusGeometry args={[0.13, 0.018, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#06143B" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Earcups */}
      <mesh position={[-0.13, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.035, 16]} />
        <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.13, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.035, 16]} />
        <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

function PottedPlant() {
  return (
    <group position={[1.45, -0.48, 0.4]}>
      {/* Ceramic Pot */}
      <mesh>
        <cylinderGeometry args={[0.09, 0.065, 0.14, 16]} />
        <meshStandardMaterial color="#7C4DFF" roughness={0.6} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 0.01, 16]} />
        <meshStandardMaterial color="#1a0f08" roughness={0.9} />
      </mesh>
      {/* Succulent Leaves */}
      {[
        [0, 0.14, 0, 0.07],
        [-0.05, 0.1, 0.04, 0.055],
        [0.05, 0.11, -0.03, 0.055],
        [0.02, 0.12, 0.05, 0.05],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 8, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#74D69A' : '#57B57D'} roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function DeskLamp() {
  return (
    <group position={[1.35, -0.55, -0.2]}>
      {/* Base */}
      <mesh>
        <cylinderGeometry args={[0.1, 0.12, 0.035, 16]} />
        <meshStandardMaterial color="#06143B" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Angled Arm */}
      <mesh position={[-0.05, 0.35, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.014, 0.014, 0.6, 8]} />
        <meshStandardMaterial color="#FF7A59" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Lamp Shade */}
      <mesh position={[-0.2, 0.62, 0]} rotation={[0, 0, 0.7]}>
        <coneGeometry args={[0.12, 0.18, 16, 1, true]} />
        <meshStandardMaterial color="#FFBFA5" side={THREE.DoubleSide} roughness={0.4} />
      </mesh>
    </group>
  )
}

function CoffeeMug() {
  return (
    <group position={[-0.5, -0.52, 0.5]}>
      <mesh>
        <cylinderGeometry args={[0.05, 0.045, 0.1, 16]} />
        <meshStandardMaterial color="#FFEFE3" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[0.046, 0.046, 0.008, 16]} />
        <meshStandardMaterial color="#2d1406" roughness={0.8} />
      </mesh>
    </group>
  )
}
