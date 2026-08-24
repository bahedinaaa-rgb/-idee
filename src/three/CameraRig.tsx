"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { useExperience } from "@/store/experience";
import { entranceWaypoint, roomZones } from "@/three/layout";

const waypoints = [entranceWaypoint, ...roomZones];

export function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const lookAtRef = useRef(new THREE.Vector3(...entranceWaypoint.lookAt));
  const { entered, currentRoomIndex, reducedMotion, setCameraMoving } = useExperience();
  const { size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const cam = cameraRef.current;
    if (!cam) return;

    const targetWaypoint = entered ? waypoints[currentRoomIndex + 1] : waypoints[0];
    const targetPos = targetWaypoint.cameraPos;
    const targetLook = targetWaypoint.lookAt;

    const distance = cam.position.distanceTo(
      new THREE.Vector3(targetPos[0], targetPos[1], targetPos[2])
    );
    setCameraMoving(distance > 0.05);

    const dampFactor = reducedMotion ? 1 : 1 - Math.pow(0.001, delta);

    cam.position.x += (targetPos[0] - cam.position.x) * dampFactor;
    cam.position.y += (targetPos[1] - cam.position.y) * dampFactor;
    cam.position.z += (targetPos[2] - cam.position.z) * dampFactor;

    lookAtRef.current.x += (targetLook[0] - lookAtRef.current.x) * dampFactor;
    lookAtRef.current.y += (targetLook[1] - lookAtRef.current.y) * dampFactor;
    lookAtRef.current.z += (targetLook[2] - lookAtRef.current.z) * dampFactor;

    // subtle cinematic parallax while stationary at a room, disabled for
    // reduced-motion users
    if (!reducedMotion && distance < 0.08) {
      pointer.current.x = state.pointer.x;
      pointer.current.y = state.pointer.y;
    } else if (reducedMotion) {
      pointer.current.x = 0;
      pointer.current.y = 0;
    }

    const finalLook = lookAtRef.current.clone();
    finalLook.x += pointer.current.x * 0.35;
    finalLook.y += pointer.current.y * 0.15;

    cam.lookAt(finalLook);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      fov={size.width < 768 ? 62 : 50}
      near={0.1}
      far={120}
      position={entranceWaypoint.cameraPos}
    />
  );
}
