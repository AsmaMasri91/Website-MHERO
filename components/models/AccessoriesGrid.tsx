"use client";

import Image from "next/image";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

// Photos supplied in the Figma design, keyed by accessory name.
const ACCESSORY_IMAGES: Record<string, string> = {
  "Roof-Mount Expedition Rack": "/images/models/accessory-roof-rack.webp",
  "2.5t Towing System": "/images/models/accessory-towing.webp",
  "Expansion Roof Platform": "/images/models/accessory-roof-platform.webp",
  "Expansion Roof Platform*": "/images/models/accessory-roof-platform.webp",
  "Side-Mounted Cargo Net": "/images/models/accessory-cargo-net.webp",
  "Electronic Winches": "/images/models/accessory-cargo-net.webp",
};

interface AccessoriesGridProps {
  accessories: string[];
  accessoriesTabLabel?: string;
  factoryOptionalEquipment?: string[];
  factoryOptionalEquipmentTabLabel?: string;
}

export default function AccessoriesGrid({
  accessories,
  accessoriesTabLabel = "Accessories",
  factoryOptionalEquipment,
  factoryOptionalEquipmentTabLabel = "Factory Optional Equipment",
}: AccessoriesGridProps) {
  const groups = [
    { title: accessoriesTabLabel, items: accessories },
    ...(factoryOptionalEquipment && factoryOptionalEquipment.length > 0
      ? [{ title: factoryOptionalEquipmentTabLabel, items: factoryOptionalEquipment }]
      : []),
  ];

  return (
    <div className="flex flex-col gap-12">
      {groups.map((group) => (
        <div key={group.title}>
          {groups.length > 1 && (
            <h3 className="mb-6 text-xl font-bold text-mhero-black">{group.title}</h3>
          )}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {group.items.map((name) => (
          <div
            key={name}
            className="overflow-hidden border border-mhero-fog bg-white transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-md"
          >
            {ACCESSORY_IMAGES[name] ? (
              <div className="relative h-[232px] w-full">
                <Image src={ACCESSORY_IMAGES[name]} alt={name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
            ) : (
              <PlaceholderImage label={name} aspect="aspect-auto h-[232px]" className="h-[232px]" tone="light" />
            )}
            <p className="p-6 text-lg font-bold leading-[1.35] text-mhero-black">{name}</p>
          </div>
        ))}
      </div>
        </div>
      ))}
    </div>
  );
}
