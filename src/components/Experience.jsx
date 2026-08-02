import { OrbitControls } from '@react-three/drei'
import React from 'react'
import RotatingBox from './RotatingBox'
import ThreeDSphere from './ThreeDSphere'

const Experience = () => {
  return (
    <>
      {/* <RotatingBox /> */}
      <ThreeDSphere />


      <OrbitControls />
    </>
  )
}

export default Experience
