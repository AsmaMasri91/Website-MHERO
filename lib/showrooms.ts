import { IMAGES } from "@/lib/images";

export type LocationType = "showroom" | "service";

/**
 * One shared list of MHERO locations. The contact form, the test-drive form and
 * the Showrooms section all read from here. Names, addresses and opening hours
 * are translated in `dict.showrooms.locations[id]`.
 */
export const LOCATIONS = [
  {
    id: "abuDhabi",
    type: "showroom",
    /** value stored by the contact form */
    formValue: "abu-dhabi",
    /** value stored by the test-drive form */
    code: "AUH",
    coords: "24.4917471,54.357316",
    image: IMAGES.root.alGhurairShowroom,
  },
  {
    id: "dubai",
    type: "showroom",
    formValue: "dubai",
    code: "DXB",
    coords: "25.2570309,55.3329931",
    image: IMAGES.root.alGhurairShowroom,
  },
  {
    id: "alQuoz",
    type: "service",
    formValue: "al-quoz",
    code: "SVC",
    coords: "25.1360183,55.2422688",
    image: IMAGES.models.serviceMaintenance,
  },
] as const;

export type LocationId = (typeof LOCATIONS)[number]["id"];

export const SHOWROOMS = LOCATIONS.filter((l) => l.type === "showroom");
