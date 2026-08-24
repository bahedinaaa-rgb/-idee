"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform vec3 uBeforeColor;
  uniform vec3 uAfterColor;
  uniform float uProgress;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }

  void main() {
    float edge = smoothstep(uProgress - 0.03, uProgress + 0.03, vUv.x);

    // "before": rough, uneven, faintly cracked surface
    float grain = hash(floor(vUv * vec2(140.0, 90.0)));
    vec3 before = uBeforeColor * (0.85 + grain * 0.25);
    float crack = step(0.982, hash(floor(vUv * vec2(60.0, 40.0)) + 11.0));
    before = mix(before, before * 0.4, crack);

    // "after": clean, smooth, subtle sheen
    float sheen = smoothstep(0.0, 1.0, vUv.y) * 0.12;
    vec3 after = uAfterColor + sheen;

    vec3 color = mix(before, after, edge);

    // soft light seam at the transition line for a cinematic wipe feel
    float seam = smoothstep(0.0, 0.01, abs(vUv.x - uProgress));
    color += (1.0 - seam) * 0.15;

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface RevealWallProps {
  width?: number;
  height?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  beforeColor?: string;
  afterColor?: string;
  active: boolean;
  reducedMotion?: boolean;
}

export function RevealWall({
  width = 4.5,
  height = 3,
  position = [0, 1.5, 0],
  rotation = [0, 0, 0],
  beforeColor = "#3a352c",
  afterColor = "#c9a45c",
  active,
  reducedMotion = false,
}: RevealWallProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const progressRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uBeforeColor: { value: new THREE.Color(beforeColor) },
      uAfterColor: { value: new THREE.Color(afterColor) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
    }),
    [beforeColor, afterColor]
  );

  useFrame((_, delta) => {
    const target = active ? 1 : 0;
    if (reducedMotion) {
      progressRef.current = target;
    } else {
      progressRef.current +=
        (target - progressRef.current) * Math.min(1, delta * 0.9);
    }
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = progressRef.current;
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={position} rotation={rotation} receiveShadow castShadow>
      <planeGeometry args={[width, height, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
