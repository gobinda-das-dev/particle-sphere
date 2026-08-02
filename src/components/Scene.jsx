import { Canvas } from '@react-three/fiber'
import React from 'react'
import * as THREE from 'three'
import Experience from './Experience'
import PostEffects from './PostEffects'

const Scene = () => {
  return (
    <div id="canvas">
      <Canvas
        gl={{
          toneMapping: THREE.NoToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <Experience />
        <PostEffects />
      </Canvas>
    </div>
  )
}

export default Scene
