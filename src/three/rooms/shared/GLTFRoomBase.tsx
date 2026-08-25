"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface GLTFRoomBaseProps {
  /** Path under /public, e.g. "/models/kitchen.glb" */
  url: string;
  /** Position, in the room's own frame (usually [0, 0, centerZ]). */
  position?: [number, number, number];
  /**
   * Node names (as authored in Blender, see blender/build_house.py) to hide
   * from the loaded scene -- used where a procedural overlay (RevealWall's
   * animated shader, an interactive material swap) replaces that node
   * instead.
   */
  hiddenNodeNames?: string[];
  /** Node name -> material to substitute on that mesh, e.g. for the
   * interactive cabinet/floor/tile colour swatches. */
  materialOverrides?: Record<string, THREE.Material>;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

/**
 * Loads a room's Blender-exported prop set (see /public/models/README.md)
 * and renders it as a plain Object3D, with optional per-node visibility
 * and material overrides so the interactive bits (before/after reveal
 * walls, colour swatches) can keep working against real geometry.
 */
export function GLTFRoomBase({
  url,
  position,
  hiddenNodeNames,
  materialOverrides,
  castShadow = true,
  receiveShadow = true,
}: GLTFRoomBaseProps) {
  const { scene } = useGLTF(url);
  const hiddenKey = hiddenNodeNames?.join(",");

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((obj) => {
      if (hiddenNodeNames?.includes(obj.name)) {
        obj.visible = false;
        return;
      }
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = castShadow;
        obj.receiveShadow = receiveShadow;
        const override = materialOverrides?.[obj.name];
        if (override) {
          obj.material = override;
        }
      }
    });
    return root;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, hiddenKey, materialOverrides, castShadow, receiveShadow]);

  return <primitive object={cloned} position={position} />;
}

export function preloadRoomGLTF(url: string) {
  useGLTF.preload(url);
}
