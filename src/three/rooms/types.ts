import type { QualityTier } from "@/store/experience";

export interface RoomComponentProps {
  centerZ: number;
  active: boolean;
  quality: QualityTier;
  reducedMotion: boolean;
}
