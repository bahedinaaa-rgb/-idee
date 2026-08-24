import type { ComponentType } from "react";
import type { ServiceCategory } from "@/data/services";
import type { RoomComponentProps } from "./types";
import { PaintingRoom } from "./Painting";
import { KitchenRoom } from "./Kitchen";
import { BathroomRoom } from "./Bathroom";
import { FlooringRoom } from "./Flooring";
import { TilingRoom } from "./Tiling";
import { JoineryRoom } from "./Joinery";
import { PlasteringRoom } from "./Plastering";
import { MaintenanceRoom } from "./Maintenance";
import { RenovationRoom } from "./Renovation";

// Registry mapping a service/room key to its 3D content component. Adding a
// tenant-specific room (or swapping a placeholder for a real GLB-driven
// component) only requires changing this map.
export const roomRegistry: Record<ServiceCategory, ComponentType<RoomComponentProps>> = {
  painting: PaintingRoom,
  kitchens: KitchenRoom,
  bathrooms: BathroomRoom,
  flooring: FlooringRoom,
  tiling: TilingRoom,
  joinery: JoineryRoom,
  plastering: PlasteringRoom,
  maintenance: MaintenanceRoom,
  renovation: RenovationRoom,
};
