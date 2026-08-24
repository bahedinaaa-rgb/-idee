"use client";

import { useMemo } from "react";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import type { RoomComponentProps } from "./types";

const service = getServiceByRoom("tiling");
const DEFAULT_TILE = service?.materialOptions?.[0]?.swatch ?? "#e7e5df";

export function TilingRoom({ centerZ }: RoomComponentProps) {
  const selection = useExperience((s) => s.roomMaterials["tiling"]);
  const tileColor = useMemo(() => {
    const opt = service?.materialOptions?.find((o) => o.id === selection);
    return opt?.swatch ?? DEFAULT_TILE;
  }, [selection]);

  const grid = useMemo(() => {
    const cells: [number, number][] = [];
    for (let x = 0; x < 6; x++) {
      for (let y = 0; y < 4; y++) {
        cells.push([x, y]);
      }
    }
    return cells;
  }, []);

  return (
    <group position={[-3.1, 0, centerZ]} rotation={[0, Math.PI / 2, 0]}>
      {grid.map(([gx, gy], i) => (
        <mesh key={i} position={[gx * 0.7 - 2, gy * 0.7 + 0.6, 0]} receiveShadow>
          <boxGeometry args={[0.64, 0.64, 0.03]} />
          <meshStandardMaterial color={tileColor} roughness={0.25} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}
