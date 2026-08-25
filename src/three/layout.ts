import { roomOrder } from "@/store/experience";

// The experience is modelled as a single showroom corridor: the camera
// travels down the -Z axis at a fixed X/Y and each "room" is a zone along
// that corridor with its own décor, colour palette and props. This is
// deliberately simple procedural geometry so it can be swapped later for a
// real architectural house.glb without changing the camera or data layer —
// only the components in src/three/rooms/*.tsx need to change.

export const CORRIDOR_WIDTH = 5.2;
export const CORRIDOR_HEIGHT = 3.3;
export const ZONE_DEPTH = 9;
export const ENTRANCE_Z = 14;
export const FIRST_ROOM_Z = 0;
export const CAMERA_OFFSET_Z = 3.8;

export interface RoomZone {
  key: string;
  index: number;
  centerZ: number;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
}

export const roomZones: RoomZone[] = roomOrder.map((key, index) => {
  const centerZ = FIRST_ROOM_Z - index * ZONE_DEPTH;
  return {
    key,
    index,
    centerZ,
    cameraPos: [0, 1.7, centerZ + CAMERA_OFFSET_Z],
    lookAt: [0, 1.5, centerZ - 1],
  };
});

export const entranceWaypoint = {
  key: "entrance",
  cameraPos: [0, 1.7, ENTRANCE_Z + 7] as [number, number, number],
  lookAt: [0, 1.6, ENTRANCE_Z - 2] as [number, number, number],
};

// Divider-wall boundaries: one between the entrance and the first room, one
// between each consecutive pair of rooms, and a solid end cap after the
// last room. Each (except the end cap) has a doorway-sized opening so a
// room is only glimpsed once the camera is lined up with its doorway.
export const dividerBoundaries: { z: number; opening: boolean }[] = [
  { z: FIRST_ROOM_Z + ZONE_DEPTH / 2, opening: true },
  ...roomZones.slice(0, -1).map((zone) => ({
    z: zone.centerZ - ZONE_DEPTH / 2,
    opening: true,
  })),
  { z: roomZones[roomZones.length - 1].centerZ - ZONE_DEPTH / 2, opening: false },
];

export const corridorStartZ = ENTRANCE_Z + 6;
export const corridorEndZ =
  roomZones[roomZones.length - 1].centerZ - ZONE_DEPTH / 2 - 1;
export const corridorLength = corridorStartZ - corridorEndZ;
export const corridorCenterZ = (corridorStartZ + corridorEndZ) / 2;
