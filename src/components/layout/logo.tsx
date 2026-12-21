import Image from "next/image";
import Link from "next/link";

const LOGO_WIDTH = 5597;
const LOGO_HEIGHT = 2102;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Lost Acres Vineyard + Mercato, home"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="focus-visible:outline-primary relative block h-12 aspect-[5597/2102] focus-visible:outline-2 md:h-14"
    >
      <Image
        src="/images/brand/logo-dark.png"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority
        sizes="150px"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${light ? "opacity-0" : "opacity-100"}`}
      />
      <Image
        src="/images/brand/logo-light.png"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority
        sizes="150px"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${light ? "opacity-100" : "opacity-0"}`}
      />
    </Link>
  );
}
