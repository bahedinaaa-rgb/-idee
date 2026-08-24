"use client";

import { useMemo } from "react";
import { useExperience } from "@/store/experience";
import { getServiceByRoom } from "@/data/services";
import type { RoomComponentProps } from "./types";

const service = getServiceByRoom("kitchens");
const DEFAULT_CABINET = service?.materialOptions?.[0]?.swatch ?? "#2b2c30";

export function KitchenRoom({ centerZ }: RoomComponentProps) {
  const cabinetSelection = useExperience((s) => s.roomMaterials["kitchens"]);
  const cabinetColor = useMemo(() => {
    const opt = service?.materialOptions?.find((o) => o.id === cabinetSelection);
    return opt?.swatch ?? DEFAULT_CABINET;
  }, [cabinetSelection]);

  return (
    <group>
      {/* base cabinet run */}
      <mesh position={[0, 0.45, centerZ + 1]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.9, 0.7]} />
        <meshStandardMaterial color={cabinetColor} roughness={0.45} metalness={0.1} />
      </mesh>
      {/* worktop */}
      <mesh position={[0, 0.95, centerZ + 1]} castShadow receiveShadow>
        <boxGeometry args={[3.7, 0.06, 0.78]} />
        <meshStandardMaterial color="#e9e3d6" roughness={0.25} metalness={0.05} />
      </mesh>
      {/* sink cutout */}
      <mesh position={[0.8, 0.97, centerZ + 1]}>
        <boxGeometry args={[0.6, 0.05, 0.4]} />
        <meshStandardMaterial color="#12141a" roughness={0.2} metalness={0.6} />
      </mesh>
      {/* hob */}
      <mesh position={[-0.9, 0.98, centerZ + 1]}>
        <boxGeometry args={[0.55, 0.02, 0.45]} />
        <meshStandardMaterial color="#0c0c0e" roughness={0.15} metalness={0.7} />
      </mesh>
      {/* wall cabinets */}
      {[-1.2, 0, 1.2].map((x, i) => (
        <mesh key={i} position={[x, 2.35, centerZ + 1.3]} castShadow>
          <boxGeometry args={[1, 0.7, 0.35]} />
          <meshStandardMaterial color={cabinetColor} roughness={0.45} metalness={0.1} />
        </mesh>
      ))}
      {/* splashback */}
      <mesh position={[0, 1.6, centerZ + 1.35]}>
        <planeGeometry args={[3.6, 0.55]} />
        <meshStandardMaterial color="#d8d3c6" roughness={0.3} />
      </mesh>
      {/* island */}
      <mesh position={[0, 0.45, centerZ - 1.6]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.9, 1]} />
        <meshStandardMaterial color={cabinetColor} roughness={0.45} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.95, centerZ - 1.6]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.06, 1.08]} />
        <meshStandardMaterial color="#e9e3d6" roughness={0.25} />
      </mesh>
      {/* pendant lights */}
      {[-0.5, 0.5].map((x, i) => (
        <group key={i} position={[x, 3.4, centerZ - 1.6]}>
          <mesh>
            <cylinderGeometry args={[0.01, 0.01, 1, 6]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0, -0.55, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.2, 0.22, 20]} />
            <meshStandardMaterial color="#c9a45c" roughness={0.3} metalness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
