import React from "react";
import { useMemo } from "react";
import vertexShader from "../shaders/three-d-sphere/vertex.glsl";
import pointFragmentShader from "../shaders/three-d-sphere/f-point.glsl";
import sphereFragmentShader from "../shaders/three-d-sphere/f-sphere.glsl";
import { useControls } from "leva";
import { useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, ShaderMaterial } from "three";

const uniforms = {
  time: { value: 0.0 },
  uRandomNumber: { value: 0 },
  uScale: { value: 0.25 },
  uC1: { value: new Color('#042251') },
  uC2: { value: new Color('#fff') },
  uDetail: { value: 2 },
  uSphereColor: { value: new Color('#fff') },
};

const matPoints = new ShaderMaterial({
  vertexShader,
  fragmentShader: pointFragmentShader,
  uniforms: uniforms,
  transparent: true
});

const matSphere = new ShaderMaterial({
  vertexShader,
  fragmentShader: sphereFragmentShader,
  uniforms: uniforms,
  transparent: true
});

const ThreeDSphere = () => {
  const params = useControls('sphere', {
    randomNumber: { value: 0, min: 0, max: 1, step: 0.01 },
    scale: { value: 0.08, min: 0, max: 1, step: 0.01 },
    detail: { value: 3.3, min: 0, max: 10, step: 0.1 },
    speed: { value: 0.4, min: 0, max: 10, step: 0.1 },
    c1: { value: '#fff' },
    c2: { value: '#054ec3' },
    sphereColor: { value: '#2300d5' },
    bg: { value: '#000' },
  });

  uniforms.uRandomNumber.value = params.randomNumber;
  uniforms.uScale.value = params.scale;
  uniforms.uDetail.value = params.detail;
  uniforms.uC1.value.set(params.c1);
  uniforms.uC2.value.set(params.c2);
  uniforms.uSphereColor.value.set(params.sphereColor);

  useFrame(({ clock }) => {
    uniforms.time.value = clock.elapsedTime * params.speed;
  });

  return (
    <>
      <group scale={2.5}>
        <mesh material={matSphere}>
          <icosahedronGeometry args={[1, 32]} />
        </mesh>

        <points material={matPoints} scale={1.0025}>
          <icosahedronGeometry args={[1, 72]} />
        </points>
      </group>

      <color attach="background" args={[params.bg]} />
    </>
  );
};

export default ThreeDSphere;
