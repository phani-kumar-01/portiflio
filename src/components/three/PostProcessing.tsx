import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Vector2 } from 'three'

interface ScenePostProcessingProps {
  bloomIntensity?: number
  bloomThreshold?: number
  chromaticOffset?: number
}

export function ScenePostProcessing({
  bloomIntensity = 0.4,
  bloomThreshold = 0.8,
  chromaticOffset = 0.0008,
}: ScenePostProcessingProps) {
  const reduced = useReducedMotion()

  // Disable all effects for reduced-motion users
  if (reduced) return null

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={bloomThreshold}
        luminanceSmoothing={0.9}
        intensity={bloomIntensity}
        blendFunction={BlendFunction.ADD}
        mipmapBlur
      />
      <ChromaticAberration
        offset={new Vector2(chromaticOffset, chromaticOffset)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0.5}
      />
    </EffectComposer>
  )
}
