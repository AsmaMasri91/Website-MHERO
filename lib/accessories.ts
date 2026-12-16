import modelsData from "@/data/models.json";
import { VehicleModel } from "@/lib/types";
import { IMAGES } from "@/lib/images";

const modelsEn = modelsData as VehicleModel[];

// Photos supplied in the Figma design, keyed by (English) accessory name.
export const ACCESSORY_IMAGES: Record<string, string> = {
  "Roof-Mount Expedition Rack": IMAGES.models.accessoryRoofRack,
  "2.5t Towing System": IMAGES.models.accessoryTowing,
  "Expansion Roof Platform": IMAGES.models.accessoryRoofPlatform,
  "Expansion Roof Platform*": IMAGES.models.accessoryRoofPlatform,
  "Side-Mounted Cargo Net": IMAGES.models.accessoryCargoNet,
  "Electronic Winches": IMAGES.models.accessoryCargoNet,
};

export function slugifyAccessory(name: string): string {
  return name
    .toLowerCase()
    .replace(/\*/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type AccessoryKind = "accessory" | "factory";

export interface AccessoryEntry {
  slug: string;
  /** English name (used for image lookup). */
  nameEn: string;
  /** Name in the requested locale (falls back to English). */
  name: string;
  kind: AccessoryKind;
}

/** All accessories + factory options of a model, with localised names matched by position. */
export function getModelAccessories(
  modelSlug: string,
  localised?: { accessories: string[]; factoryOptionalEquipment?: string[] }
): AccessoryEntry[] {
  const en = modelsEn.find((m) => m.slug === modelSlug)?.detailPage;
  if (!en) return [];
  const out: AccessoryEntry[] = en.accessories.map((nameEn, i) => ({
    slug: slugifyAccessory(nameEn),
    nameEn,
    name: localised?.accessories[i] ?? nameEn,
    kind: "accessory",
  }));
  (en.factoryOptionalEquipment ?? []).forEach((nameEn, i) => {
    out.push({
      slug: slugifyAccessory(nameEn),
      nameEn,
      name: localised?.factoryOptionalEquipment?.[i] ?? nameEn,
      kind: "factory",
    });
  });
  return out;
}

export function accessoryHref(modelSlug: string, slug: string) {
  return `/models/${modelSlug}/accessories/${slug}`;
}

/** Other models that offer an accessory with the same slug. */
export function modelsOffering(slug: string) {
  return modelsEn.filter((m) => getModelAccessories(m.slug).some((a) => a.slug === slug));
}
