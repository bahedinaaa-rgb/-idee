"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import { GLTFRoomBase } from "./shared/GLTFRoomBase";

const service = getServiceByRoom("kitchens");
const DEFAULT_CABINET = service?.materialOptions?.[0]?.swatch ?? "#2b2c30";

const CABINET_NODES = [
  "Kitchen_BaseRun",
  "Kitchen_WallCabinet_0",
  "Kitchen_WallCabinet_1",
  "Kitchen_WallCabinet_2",
  "Kitchen_Island",
];

export function KitchenRoom() {
  const cabinetSelection = useExperience((s) => s.roomMaterials["kitchens"]);
  const cabinetColor = useMemo(() => {
    const opt = service?.materialOptions?.find((o) => o.id === cabinetSelection);
    return opt?.swatch ?? DEFAULT_CABINET;
  }, [cabinetSelection]);

  const materialOverrides = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: cabinetColor,
      roughness: 0.45,
      metalness: 0.1,
    });
    return Object.fromEntries(CABINET_NODES.map((name) => [name, material]));
  }, [cabinetColor]);

  return <GLTFRoomBase url="/models/kitchen.glb" materialOverrides={materialOverrides} />;
}
