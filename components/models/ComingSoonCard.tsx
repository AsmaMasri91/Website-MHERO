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
  variant = "tile",
}: {
  model: Model;
  label: string;
  variant?: "tile" | "listing" | "menu";
}) {
  const shell =
    variant === "listing"
      ? "h-[440px] p-6"
      : variant === "menu"
      ? "aspect-[4/3] p-4"
      : "aspect-square p-6";
  return (
    <div
      aria-label={`${model.name} - ${label}`}
      className={`relative flex flex-col items-start justify-end gap-2 overflow-hidden border border-white/10 bg-gradient-to-br from-[#1c1c1e] via-[#121214] to-black ${shell} ${
        variant === "menu" ? "rounded-2xl" : ""
      }`}
    >
      <Image
        src={IMAGES.models.x700ComingSoon}
        alt=""
        fill
        sizes={variant === "menu" ? "25vw" : "(min-width: 1024px) 33vw, 100vw"}
        className="object-cover"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <span className="relative bg-mhero-primary px-2 py-2 text-xs font-semibold uppercase leading-[1.4] tracking-[3px] text-mhero-black">
        {label}
      </span>
      <h3 className={`relative text-white ${variant === "menu" ? "heading-4" : "heading-3"}`}>{model.name}</h3>
    </div>
  );
}
