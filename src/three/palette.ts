// Shared material palette. Kept separate from component code so a future
// tenant (see src/data/company.ts brand colours) can drive these values.

export const palette = {
  corridorFloor: "#171512",
  corridorWall: "#1c1b19",
  corridorCeiling: "#101010",
  gold: "#c9a45c",
  ivory: "#e8e4dc",
  charcoal: "#2b2c30",
  glassTint: "#0d1114",
} as const;

export const zoneAccent: Record<string, string> = {
  painting: "#b98a55",
  kitchens: "#3a4a4d",
  bathrooms: "#33474d",
  flooring: "#7a5a3a",
  tiling: "#4b5a63",
  joinery: "#5a3f2a",
  plastering: "#8a8478",
  maintenance: "#40454c",
  renovation: "#c9a45c",
};
