"use client";

import { useMemo } from "react";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import type { RoomComponentProps } from "./types";

const service = getServiceByRoom("flooring");
const DEFAULT_FLOOR = service?.materialOptions?.[0]?.swatch ?? "#b98a55";

export function FlooringRoom({ centerZ }: RoomComponentProps) {
  const selection = useExperience((s) => s.roomMaterials["flooring"]);
  const floorColor = useMemo(() => {
    const opt = service?.materialOptions?.find((o) => o.id === selection);
    return opt?.swatch ?? DEFAULT_FLOOR;
  }, [selection]);

  return (
    <group>
      {/* raised showcase platform */}
      <mesh position={[0, 0.08, centerZ]} receiveShadow castShadow>
        <boxGeometry args={[4, 0.16, 4]} />
        <meshStandardMaterial color={floorColor} roughness={0.5} />
      </mesh>
      {/* plank seams */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[-2 + i * 0.5, 0.165, centerZ]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.015, 4]} />
          <meshStandardMaterial color="#00000055" transparent opacity={0.3} />
        </mesh>
      ))}
      {/* material sample stands */}
      {service?.materialOptions?.map((opt, i) => {
        const angle = (i / (service.materialOptions!.length - 1) - 0.5) * 2.6;
        const x = Math.sin(angle) * 2.6;
        const z = centerZ - 2.6 + Math.cos(angle) * 0.6;
        return (
          <mesh key={opt.id} position={[x, 0.5, z]} castShadow>
            <boxGeometry args={[0.5, 1, 0.06]} />
            <meshStandardMaterial color={opt.swatch} roughness={opt.roughness ?? 0.5} />
          </mesh>
        );
      })}
    </group>
  );
}
