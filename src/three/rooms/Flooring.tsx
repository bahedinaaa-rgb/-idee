"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import { GLTFRoomBase } from "./shared/GLTFRoomBase";

const service = getServiceByRoom("flooring");
const DEFAULT_FLOOR = service?.materialOptions?.[0]?.swatch ?? "#b98a55";

export function FlooringRoom() {
  const selection = useExperience((s) => s.roomMaterials["flooring"]);
  const floorOption = useMemo(() => {
    return service?.materialOptions?.find((o) => o.id === selection);
  }, [selection]);

  const materialOverrides = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: floorOption?.swatch ?? DEFAULT_FLOOR,
      roughness: floorOption?.roughness ?? 0.5,
    });
    return { Flooring_Platform: material };
  }, [floorOption]);

  return <GLTFRoomBase url="/models/flooring.glb" materialOverrides={materialOverrides} />;
}
