import type { ServiceCategory } from "./services";

export interface PortfolioProject {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  image: string;
  beforeImage: string;
  afterImage: string;
}

// Representative work samples per trade. These describe the type and scope
// of work Jack Decoration carries out (matching the services catalogue) and
// intentionally avoid unverifiable specifics such as client names, exact
// addresses or dates. Replace `image` / `beforeImage` / `afterImage` with
// real project photography as it becomes available — the component API
// (PortfolioCard, BeforeAfterSlider) will not need to change.
export const portfolio: PortfolioProject[] = [
  {
    id: "proj-painting-01",
    title: "Interior Repaint & Feature Wall",
    category: "painting",
    description:
      "Full interior repaint with a wallpapered feature wall and refreshed woodwork trim.",
    image: "/images/placeholders/painting-after.svg",
    beforeImage: "/images/placeholders/painting-before.svg",
    afterImage: "/images/placeholders/painting-after.svg",
  },
  {
    id: "proj-kitchen-01",
    title: "Contemporary Kitchen Refit",
    category: "kitchens",
    description:
      "New cabinetry, worktop and splashback tiling with integrated appliances.",
    image: "/images/placeholders/kitchen-after.svg",
    beforeImage: "/images/placeholders/kitchen-before.svg",
    afterImage: "/images/placeholders/kitchen-after.svg",
  },
  {
    id: "proj-bathroom-01",
    title: "Modern Bathroom Renewal",
    category: "bathrooms",
    description:
      "Full re-tile, new shower enclosure and sanitaryware with updated lighting.",
    image: "/images/placeholders/bathroom-after.svg",
    beforeImage: "/images/placeholders/bathroom-before.svg",
    afterImage: "/images/placeholders/bathroom-after.svg",
  },
  {
    id: "proj-flooring-01",
    title: "Engineered Oak Flooring Install",
    category: "flooring",
    description: "Herringbone-pattern engineered oak flooring with matching trims.",
    image: "/images/placeholders/flooring-after.svg",
    beforeImage: "/images/placeholders/flooring-before.svg",
    afterImage: "/images/placeholders/flooring-after.svg",
  },
  {
    id: "proj-tiling-01",
    title: "Porcelain Wet Room Tiling",
    category: "tiling",
    description: "Large-format porcelain tiling to a fully tanked wet room.",
    image: "/images/placeholders/tiling-after.svg",
    beforeImage: "/images/placeholders/tiling-before.svg",
    afterImage: "/images/placeholders/tiling-after.svg",
  },
  {
    id: "proj-renovation-01",
    title: "Whole-Flat Renovation",
    category: "renovation",
    description:
      "Coordinated plastering, joinery, kitchen, bathroom, flooring and decorating across a full flat.",
    image: "/images/placeholders/renovation-after.svg",
    beforeImage: "/images/placeholders/renovation-before.svg",
    afterImage: "/images/placeholders/renovation-after.svg",
  },
];

export function getProjectsByCategory(
  category: ServiceCategory | "all"
): PortfolioProject[] {
  if (category === "all") return portfolio;
  return portfolio.filter((p) => p.category === category);
}
