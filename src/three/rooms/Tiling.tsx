"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import { GLTFRoomBase } from "./shared/GLTFRoomBase";

const service = getServiceByRoom("tiling");
const DEFAULT_TILE = service?.materialOptions?.[0]?.swatch ?? "#e7e5df";

const TILE_NODES: string[] = [];
for (let gx = 0; gx < 6; gx++) {
  for (let gy = 0; gy < 4; gy++) {
    TILE_NODES.push(`Tiling_Tile_${gx}_${gy}`);
  }
}

export function TilingRoom() {
  const selection = useExperience((s) => s.roomMaterials["tiling"]);
  const tileColor = useMemo(() => {
    const opt = service?.materialOptions?.find((o) => o.id === selection);
    return opt?.swatch ?? DEFAULT_TILE;
  }, [selection]);

  const materialOverrides = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: tileColor,
      roughness: 0.25,
      metalness: 0.05,
    });
    return Object.fromEntries(TILE_NODES.map((name) => [name, material]));
  }, [tileColor]);

  return <GLTFRoomBase url="/models/tiling.glb" materialOverrides={materialOverrides} />;
}
