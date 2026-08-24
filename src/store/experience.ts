"use client";

import { create } from "zustand";
import { services, type ServiceCategory } from "@/data/services";

export type QualityTier = "high" | "medium" | "low";

export const roomOrder: ServiceCategory[] = services.map((s) => s.room);

interface ExperienceState {
  entered: boolean;
  hasEnteredOnce: boolean;
  currentRoomIndex: number;
  quality: QualityTier;
  reducedMotion: boolean;
  simpleMode: boolean;
  cameraMoving: boolean;
  roomMaterials: Record<string, string>;
  setRoomMaterial: (room: string, materialId: string) => void;
  enter: () => void;
  exitToLanding: () => void;
  goToRoom: (index: number) => void;
  nextRoom: () => void;
  prevRoom: () => void;
  setQuality: (q: QualityTier) => void;
  setReducedMotion: (v: boolean) => void;
  setSimpleMode: (v: boolean) => void;
  setCameraMoving: (v: boolean) => void;
}

export const useExperience = create<ExperienceState>((set, get) => ({
  entered: false,
  hasEnteredOnce: false,
  currentRoomIndex: 0,
  quality: "high",
  reducedMotion: false,
  simpleMode: false,
  cameraMoving: false,
  roomMaterials: {},
  setRoomMaterial: (room, materialId) =>
    set((state) => ({
      roomMaterials: { ...state.roomMaterials, [room]: materialId },
    })),
  enter: () => set({ entered: true, hasEnteredOnce: true }),
  exitToLanding: () => set({ entered: false }),
  goToRoom: (index: number) => {
    const clamped = Math.max(0, Math.min(roomOrder.length - 1, index));
    set({ currentRoomIndex: clamped });
  },
  nextRoom: () => {
    const { currentRoomIndex } = get();
    if (currentRoomIndex < roomOrder.length - 1) {
      set({ currentRoomIndex: currentRoomIndex + 1 });
    }
  },
  prevRoom: () => {
    const { currentRoomIndex } = get();
    if (currentRoomIndex > 0) {
      set({ currentRoomIndex: currentRoomIndex - 1 });
    }
  },
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setSimpleMode: (simpleMode) => set({ simpleMode }),
  setCameraMoving: (cameraMoving) => set({ cameraMoving }),
}));
