import React from 'react'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { useControls } from 'leva'

const TONE_MAPPING_MODES = {
   None: ToneMappingMode.LINEAR,
   Reinhard: ToneMappingMode.REINHARD,
   Reinhard2: ToneMappingMode.REINHARD2,
   Reinhard2Adaptive: ToneMappingMode.REINHARD2_ADAPTIVE,
   Uncharted2: ToneMappingMode.UNCHARTED2,
   ACESFilmic: ToneMappingMode.ACES_FILMIC,
   AgX: ToneMappingMode.AGX,
   Neutral: ToneMappingMode.NEUTRAL,
}

const PostEffects = () => {
   const { threshold, intensity } = useControls('bloom', {
      threshold: { value: 0, min: 0, max: 1, step: 0.01 },
      intensity: { value: 1, min: 0, max: 5, step: 0.01 },
   })

   const { mode, exposure } = useControls('tonemapping', {
      mode: { value: 'ACESFilmic', options: Object.keys(TONE_MAPPING_MODES) },
      exposure: { value: 1, min: 0, max: 3, step: 0.01 },
   })

   return (
      <EffectComposer>
         <Bloom luminanceThreshold={threshold} intensity={intensity} mipmapBlur />
         <ToneMapping mode={TONE_MAPPING_MODES[mode]} averageLuminance={exposure} />
      </EffectComposer>
   )
}

export default PostEffects
