"use client";

import Image from "next/image";
import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { ACCESSORY_IMAGES } from "@/lib/accessories";

export interface AccessoryItem {
  name: string;
  nameEn: string;
  href: string;
}

interface AccessoriesGridProps {
  accessories: AccessoryItem[];
  accessoriesTabLabel?: string;
  factoryOptionalEquipment?: AccessoryItem[];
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
            <h3 className="heading-3 mb-6 text-mhero-black">{group.title}</h3>
          )}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {group.items.map(({ name, nameEn, href }) => (
          <Link
            key={href}
            href={href}
            aria-label={name}
            className="group block overflow-hidden border border-mhero-fog bg-white transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-md"
          >
            {ACCESSORY_IMAGES[nameEn] ? (
              <div className="relative h-[232px] w-full">
                <Image src={ACCESSORY_IMAGES[nameEn]} alt={name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
            ) : (
              <PlaceholderImage label={name} aspect="aspect-auto h-[232px]" className="h-[232px]" tone="light" />
            )}
            <p className="flex items-center justify-between gap-3 p-6 text-lg font-bold leading-[1.35] text-mhero-black">
              <span>{name}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">→</span>
            </p>
          </Link>
        ))}
      </div>
        </div>
      ))}
    </div>
  );
}
