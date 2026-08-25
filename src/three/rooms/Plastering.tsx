"use client";

import { RevealWall } from "./shared/RevealWall";
import { GLTFRoomBase } from "./shared/GLTFRoomBase";
import type { RoomComponentProps } from "./types";

const HIDDEN = ["Plastering_RevealWall"];

export function PlasteringRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  return (
    <group>
      <GLTFRoomBase url="/models/plastering.glb" hiddenNodeNames={HIDDEN} />
      <RevealWall
        position={[0, 1.9, centerZ - 4]}
        rotation={[0, 0, 0]}
        width={5.6}
        height={2.8}
        beforeColor="#59544a"
        afterColor="#efece3"
        active={active}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
