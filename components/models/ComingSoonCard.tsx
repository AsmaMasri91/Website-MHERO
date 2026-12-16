import Image from "next/image";
import { COMING_SOON_MODELS } from "@/lib/comingSoon";
import { IMAGES } from "@/lib/images";

type Model = (typeof COMING_SOON_MODELS)[number];

/**
 * Non-interactive card for a model that is not on sale yet.
 * No link, price or specs, only the name and a "Coming Soon" label.
 */
export default function ComingSoonCard({
  model,
  label,
  description,
  variant = "tile",
}: {
  model: Model;
  label: string;
  description?: string;
  variant?: "tile" | "listing" | "menu";
}) {
  // Menu cards match the other model cards: square image, then the name below.
  if (variant === "menu") {
    return (
      <div aria-label={`${model.name} - ${label}`} className="overflow-hidden rounded-2xl border border-white/10 bg-mhero-black">
        <div className="relative aspect-square w-full overflow-hidden">
          <Image src={IMAGES.models.x700ComingSoon} alt="" fill sizes="25vw" className="object-contain" />
        </div>
        <div className="p-4">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-bold">{model.name}</h4>
            <span className="bg-mhero-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest2 text-mhero-black">
              {label}
            </span>
          </div>
          {description && <p className="mt-1 text-xs text-white/50">{description}</p>}
        </div>
      </div>
    );
  }

  const shell = variant === "listing" ? "h-[440px] p-6" : "aspect-square p-6";
  return (
    <div
      aria-label={`${model.name} - ${label}`}
      className={`relative flex flex-col items-start justify-end gap-2 overflow-hidden border border-white/10 bg-gradient-to-br from-[#1c1c1e] via-[#121214] to-black ${shell}`}
    >
      <Image
        src={IMAGES.models.x700ComingSoon}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <span className="relative bg-mhero-primary px-2 py-2 text-xs font-semibold uppercase leading-[1.4] tracking-[3px] text-mhero-black">
        {label}
      </span>
      <h3 className="heading-3 relative text-white">{model.name}</h3>
    </div>
  );
}
