import Image from "next/image";

/**
 * Header: the firm's crest next to the name.
 * Footer (light): the full horizontal logo with the attorney's name.
 */
export default function Logo({ light = false }: { light?: boolean }) {
  if (light) {
    return (
      <Image
        src="/images/logo-horizontal.png"
        alt="Gill Law Firm, A Professional Law Corporation. Kamalpreet Gill, Attorney at Law"
        width={1542}
        height={524}
        className="h-auto w-full max-w-[260px]"
      />
    );
  }

  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/logo-crest.png"
        alt=""
        width={428}
        height={314}
        priority
        className="h-12 w-auto brightness-[0.85] sm:h-14"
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
