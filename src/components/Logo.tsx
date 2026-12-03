import Image from "next/image";

/**
 * Header: the square firm logo next to the name.
 * Footer (light): the same square logo, transparent background.
 */
export default function Logo({ light = false }: { light?: boolean }) {
  if (light) {
    return (
      <Image
        src="/images/logo-square-transparent.png"
        alt="Gill Law Firm, A Professional Law Corporation"
        width={512}
        height={512}
        className="h-36 w-36"
      />
    );
  }

  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/logo-square.png"
        alt=""
        width={512}
        height={512}
        priority
        className="h-14 w-14 sm:h-16 sm:w-16"
      />
      <span className="leading-tight">
        <span className="block font-display text-xl tracking-wide text-ink uppercase sm:text-[22px]">
          Gill Law Firm
        </span>
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-body sm:block">
          A Professional Law Corporation
        </span>
      </span>
    </span>
  );
}
