import { additionalCaptures } from "./viewer/venue-captures";
import type { CaptureConfig } from "./viewer/capture-config";
export type Venue = {
  id: string;
  name: string;
  location: string;
  description: string;
  source: string | null;
  creator: string;
  license: string;
  verification: {
    metadata:
      "readme-reviewed" | "source-reviewed" | "unverified" | "project-owned";
    reviewedOn: string | null;
    download:
      | "local-file-verified"
      | "listed-not-tested"
      | "unverified"
      | "not-applicable";
    walking: "unverified" | "proxy-configured" | "not-applicable";
    capture: "configured" | "not-loaded" | "procedural";
  };
  motif: string;
  image: string | null;
  capture?: CaptureConfig;
};
const reviewed: Venue["verification"] = {
  metadata: "readme-reviewed",
  reviewedOn: "2026-12-07",
  download: "listed-not-tested",
  walking: "unverified",
  capture: "not-loaded",
};
const integrated: Venue["verification"] = {
  metadata: "source-reviewed",
  reviewedOn: "2026-12-13",
  download: "local-file-verified",
  walking: "proxy-configured",
  capture: "configured",
};
// Capture bytes are local assets; source webpages are attribution links only.
export const venues: readonly Venue[] = [
  {
    id: "capitoline-courtyard",
    name: "Capitoline Museum Courtyard",
    location: "Rome, Italy",
    description:
      "Step into the Capitoline Museum Courtyard in Rome through a real 3D capture. Walk around the courtyard, explore different viewpoints, and arrange tables, flowers, arches, and animated guests to imagine your celebration.",
    source: "https://superspl.at/scene/5ab604fa",
    creator: "David Fletcher (artfletch)",
    license: "CC BY 4.0",
    verification: {
      ...reviewed,
      download: "local-file-verified",
      capture: "configured",
    },
    capture: {
      assetPath: "/captures/capitoline-courtyard.spz",
      creator: "David Fletcher (artfletch)",
      license: "CC BY 4.0",
      permissionRecord: "/captures/capitoline-courtyard.LICENSE.txt",
      rotation: [Math.PI, 0, 0],
      cameraPosition: [5, 2, 8],
      cameraTarget: [-1, 2, 0],
      dinner: {
        center: [-1, 0],
        floorHeight: 0.85,
        length: 11.4,
        width: 1.25,
        seatsPerSide: 12,
      },
      // Approximate scene units: floor samples .70–.95; conservative open-courtyard proxy.
      walk: {
        floorHeight: 0.85,
        eyeHeight: 1.5,
        radius: 0.25,
        bounds: { minX: -10, maxX: 8.8, minZ: -6.4, maxZ: 6.4 },
        // Keep clear of the north-wall relief bases; other perimeter objects are beyond bounds.
        obstacles: [
          { minX: -10, maxX: 8.8, minZ: -6.4, maxZ: -5.6 },
          { minX: -1.7, maxX: 0.3, minZ: -5.6, maxZ: -5.1 },
          { minX: 2.0, maxX: 3.8, minZ: -5.6, maxZ: -5.1 },
        ],
        start: [5, 5],
        lookAt: [-1, 0],
      },
    },
    motif: "Courtyard",
    image: "/venue-previews/capitoline-courtyard.webp",
  },
  {
    id: "henrykow",
    name: "Henryków 15 XI 2026",
    location: "Henryków, Poland",
    description:
      "Explore the captured historic buildings and gardens, walk within the configured garden area, and create your own celebration layout.",
    source: "https://superspl.at/scene/5719bc6d",
    creator: "rav (mccornik)",
    license: "CC BY 4.0",
    verification: integrated,
    motif: "Henryków",
    image: "/venue-previews/henrykow.webp",
    capture: additionalCaptures["henrykow"],
  },
  {
    id: "scene-b82db830",
    name: "London Museum of Natural History",
    location: "London, United Kingdom",
    description:
      "Explore the museum capture and arrange a celebration in the configured outdoor editing area.",
    source: "https://superspl.at/scene/b82db830",
    creator: "EggMan28 (eggman)",
    license: "CC BY 4.0",
    verification: integrated,
    motif: "Museum",
    image: "/venue-previews/scene-b82db830.webp",
    capture: additionalCaptures["scene-b82db830"],
  },
  {
    id: "tullynakill-church",
    name: "Tullynakill Church – Newtownards [HQ]",
    location: "Newtownards",
    description:
      "Explore the captured church ruins and surrounding grounds with the shared camera and object-editing tools.",
    source: "https://superspl.at/scene/98a692d5",
    creator: "Christopher Kerr (the-cyber-captain)",
    license: "CC BY 4.0",
    verification: integrated,
    motif: "Church",
    image: "/venue-previews/tullynakill-church.webp",
    capture: additionalCaptures["tullynakill-church"],
  },
  {
    id: "lake-brienz",
    name: "Lake Brienz",
    location: "Switzerland",
    description:
      "Explore the captured lakeside promenade and arrange furniture and decorations within its configured editing area.",
    source: "https://superspl.at/scene/8382bc2c",
    creator: "EggMan28 (eggman)",
    license: "CC BY 4.0",
    verification: integrated,
    motif: "Lakeside",
    image: "/venue-previews/lake-brienz.webp",
    capture: additionalCaptures["lake-brienz"],
  },
  {
    id: "church-ruin",
    name: "Church ruin (24M SH2)",
    location: "Location details pending verification",
    description:
      "Explore the detailed church-ruin capture and use the same camera and layout controls. This capture retains its noncommercial, share-alike license.",
    source: "https://superspl.at/scene/2a91c8c0",
    creator: "cows (notcows)",
    license: "CC BY-NC-SA 4.0",
    verification: integrated,
    motif: "Church ruin",
    image: "/venue-previews/church-ruin.webp",
    capture: additionalCaptures["church-ruin"],
  },
  {
    id: "procedural-garden",
    name: "Garden & reception pavilion",
    location: "Procedural demonstration",
    description:
      "Our original garden and pavilion remain available as a separate legacy reference.",
    source: null,
    creator: "Vowscape project",
    license: "Project prototype",
    verification: {
      metadata: "project-owned",
      reviewedOn: null,
      download: "not-applicable",
      walking: "not-applicable",
      capture: "procedural",
    },
    motif: "Interactive reference",
    image: "/legacy/procedural-prototype/pavilion-exterior.png",
  },
];
export function getVenue(id: string) {
  return venues.find((venue) => venue.id === id);
}
