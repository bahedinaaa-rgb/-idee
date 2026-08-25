// Service catalogue. Each entry maps 1:1 to a "room" in the 3D experience.
// `room` is the id used by the camera path (see src/three/cameraPath.ts) and
// by the room registry (see src/three/rooms/index.ts) to look up the correct
// 3D module. Keeping this decoupled from the 3D layer means a new tenant can
// reorder, rename or omit services without touching any R3F code.

export type ServiceCategory =
  | "painting"
  | "kitchens"
  | "bathrooms"
  | "flooring"
  | "tiling"
  | "joinery"
  | "plastering"
  | "maintenance"
  | "renovation";

export interface MaterialOption {
  id: string;
  label: string;
  swatch: string; // hex colour used both by the UI chip and the 3D material
  roughness?: number;
  metalness?: number;
}

export interface Service {
  id: string;
  slug: string;
  room: ServiceCategory;
  category: ServiceCategory;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  features: string[];
  image: string;
  beforeImage: string;
  afterImage: string;
  materialOptions?: MaterialOption[];
}

export const services: Service[] = [
  {
    id: "painting-decorating",
    slug: "painting-decorating",
    room: "painting",
    category: "painting",
    title: "Painting & Decorating",
    shortTitle: "Painting",
    summary:
      "Interior and exterior painting, wallpapering and decorative finishes carried out to a professional standard.",
    description:
      "Our decorating team prepares, primes and finishes walls, ceilings and woodwork with the same discipline whether the job is a single room or a full property. Surfaces are properly prepared before any paint is applied, which is what separates a finish that lasts from one that doesn't.",
    features: [
      "Interior painting for walls, ceilings and trim",
      "Exterior painting and weatherproof coatings",
      "Wallpapering and feature walls",
      "Woodwork, skirting and trim finishing",
      "Decorative and specialist paint finishes",
    ],
    image: "/images/placeholders/painting-after.svg",
    beforeImage: "/images/placeholders/painting-before.svg",
    afterImage: "/images/placeholders/painting-after.svg",
  },
  {
    id: "kitchen-fitting",
    slug: "kitchen-fitting",
    room: "kitchens",
    category: "kitchens",
    title: "Kitchen Fitting",
    shortTitle: "Kitchens",
    summary:
      "Full kitchen installation, from cabinetry and worktops to splashbacks, appliances and lighting.",
    description:
      "We fit kitchens end to end: cabinet carcasses, worktops, splashback tiling, integrated appliances, plumbing and electrical connections, and lighting. Because painting, tiling, joinery and flooring all sit under one company, a kitchen refit doesn't need to be handed between separate contractors.",
    features: [
      "Cabinet supply and installation",
      "Worktop fitting (laminate, stone, solid wood)",
      "Splashback tiling",
      "Appliance integration",
      "Kitchen lighting and finishing",
    ],
    image: "/images/placeholders/kitchen-after.svg",
    beforeImage: "/images/placeholders/kitchen-before.svg",
    afterImage: "/images/placeholders/kitchen-after.svg",
    materialOptions: [
      { id: "cab-charcoal", label: "Charcoal", swatch: "#2b2c30", roughness: 0.5, metalness: 0.1 },
      { id: "cab-sage", label: "Sage Green", swatch: "#5c6b56", roughness: 0.5, metalness: 0.1 },
      { id: "cab-oak", label: "Natural Oak", swatch: "#a9784f", roughness: 0.6, metalness: 0 },
      { id: "cab-ivory", label: "Ivory", swatch: "#e9e3d6", roughness: 0.45, metalness: 0.05 },
    ],
  },
  {
    id: "bathroom-fitting",
    slug: "bathroom-fitting",
    room: "bathrooms",
    category: "bathrooms",
    title: "Bathroom Fitting",
    shortTitle: "Bathrooms",
    summary:
      "Complete bathroom installations covering tiling, fixtures, plumbing and finishing.",
    description:
      "From a straightforward refit to a full reconfiguration, we handle tiling, waterproofing, sanitaryware, showers, flooring and lighting so the finished bathroom is watertight, code-compliant and finished to a premium standard.",
    features: [
      "Shower and bath installation",
      "Sink, toilet and fixture fitting",
      "Wall and floor tiling",
      "Waterproofing and tanking",
      "Bathroom lighting and ventilation",
    ],
    image: "/images/placeholders/bathroom-after.svg",
    beforeImage: "/images/placeholders/bathroom-before.svg",
    afterImage: "/images/placeholders/bathroom-after.svg",
  },
  {
    id: "flooring",
    slug: "flooring",
    room: "flooring",
    category: "flooring",
    title: "Flooring",
    shortTitle: "Flooring",
    summary:
      "Supply and installation of hardwood, laminate, luxury vinyl and engineered flooring.",
    description:
      "We supply and fit a range of flooring systems suited to different rooms and budgets, from engineered hardwood and herringbone parquet to laminate and luxury vinyl tile, finished with proper subfloor preparation and trims.",
    features: [
      "Hardwood and engineered wood flooring",
      "Herringbone and parquet patterns",
      "Laminate flooring",
      "Luxury vinyl tile (LVT)",
      "Subfloor preparation and finishing trims",
    ],
    image: "/images/placeholders/flooring-after.svg",
    beforeImage: "/images/placeholders/flooring-before.svg",
    afterImage: "/images/placeholders/flooring-after.svg",
    materialOptions: [
      { id: "floor-oak", label: "Natural Oak", swatch: "#b98a55", roughness: 0.55 },
      { id: "floor-walnut", label: "Walnut", swatch: "#5a3a28", roughness: 0.55 },
      { id: "floor-herringbone", label: "Herringbone", swatch: "#8f6640", roughness: 0.5 },
      { id: "floor-stone", label: "Stone Grey", swatch: "#9a978f", roughness: 0.7 },
      { id: "floor-vinyl", label: "Luxury Vinyl", swatch: "#3f3a34", roughness: 0.35 },
    ],
  },
  {
    id: "tiling",
    slug: "tiling",
    room: "tiling",
    category: "tiling",
    title: "Tiling",
    shortTitle: "Tiling",
    summary:
      "Ceramic, porcelain and mosaic tiling for kitchens, bathrooms and living spaces.",
    description:
      "Precise tiling work across ceramic, porcelain and mosaic materials, with attention to layout, levelling and grouting that keeps sightlines straight and joints consistent.",
    features: [
      "Ceramic wall and floor tiling",
      "Porcelain tiling",
      "Mosaic feature work",
      "Wet room and splashback tiling",
      "Grouting and sealing",
    ],
    image: "/images/placeholders/tiling-after.svg",
    beforeImage: "/images/placeholders/tiling-before.svg",
    afterImage: "/images/placeholders/tiling-after.svg",
    materialOptions: [
      { id: "tile-ceramic", label: "Ceramic White", swatch: "#e7e5df", roughness: 0.3 },
      { id: "tile-porcelain", label: "Porcelain Grey", swatch: "#7c7d80", roughness: 0.2 },
      { id: "tile-mosaic", label: "Mosaic Blue", swatch: "#3a5f6b", roughness: 0.25 },
    ],
  },
  {
    id: "joinery",
    slug: "joinery",
    room: "joinery",
    category: "joinery",
    title: "Joinery",
    shortTitle: "Joinery",
    summary: "Doors, frames, architraves and bespoke interior woodwork.",
    description:
      "Our joinery covers internal and external doors, door and window frames, architraves, skirting and bespoke fitted woodwork, made to fit the specific dimensions and character of the property.",
    features: [
      "Internal and external doors",
      "Door and window frames",
      "Architraves and skirting boards",
      "Bespoke fitted woodwork",
      "Staircase and balustrade joinery",
    ],
    image: "/images/placeholders/joinery-after.svg",
    beforeImage: "/images/placeholders/joinery-before.svg",
    afterImage: "/images/placeholders/joinery-after.svg",
  },
  {
    id: "plastering",
    slug: "plastering",
    room: "plastering",
    category: "plastering",
    title: "Plastering",
    shortTitle: "Plastering",
    summary: "Wall and ceiling plastering, from repairs to full re-skims.",
    description:
      "We repair damaged and uneven walls and ceilings and bring them to a smooth, decoration-ready finish, whether that means patching a section or re-skimming a full room.",
    features: [
      "Crack and damage repair",
      "Full wall and ceiling re-skimming",
      "Plasterboarding",
      "Coving and cornicing",
      "Surface preparation for decoration",
    ],
    image: "/images/placeholders/plastering-after.svg",
    beforeImage: "/images/placeholders/plastering-before.svg",
    afterImage: "/images/placeholders/plastering-after.svg",
  },
  {
    id: "property-maintenance",
    slug: "property-maintenance",
    room: "maintenance",
    category: "maintenance",
    title: "Property Maintenance",
    shortTitle: "Maintenance",
    summary: "Ongoing repairs and upkeep for homeowners and landlords.",
    description:
      "General property maintenance and repairs, including landlord and letting-agent maintenance contracts, so a property stays in good condition between larger projects.",
    features: [
      "General repairs and upkeep",
      "Landlord and rental property maintenance",
      "Pre-let and end-of-tenancy repairs",
      "Small works and callouts",
      "Scheduled maintenance visits",
    ],
    image: "/images/placeholders/maintenance-after.svg",
    beforeImage: "/images/placeholders/maintenance-before.svg",
    afterImage: "/images/placeholders/maintenance-after.svg",
  },
  {
    id: "full-renovation",
    slug: "full-property-renovation",
    room: "renovation",
    category: "renovation",
    title: "Full Property Renovation",
    shortTitle: "Renovation",
    summary:
      "End-to-end renovation combining every trade under a single point of contact.",
    description:
      "For a full renovation we coordinate every trade — plastering, joinery, kitchens, bathrooms, flooring, tiling and decorating — under a single point of contact, taking a property from a dated or unfinished state to a fully modernised home.",
    features: [
      "Whole-property refurbishment",
      "Single point of contact across all trades",
      "Structural, first-fix and second-fix coordination",
      "Kitchen and bathroom renewal",
      "Full decorative finish",
    ],
    image: "/images/placeholders/renovation-after.svg",
    beforeImage: "/images/placeholders/renovation-before.svg",
    afterImage: "/images/placeholders/renovation-after.svg",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceByRoom(room: ServiceCategory): Service | undefined {
  return services.find((s) => s.room === room);
}
