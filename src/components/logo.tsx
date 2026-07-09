import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { width: 160, height: 83, className: "h-9 w-auto max-w-[128px] sm:h-11 sm:max-w-none" },
  md: { width: 200, height: 104, className: "h-14 w-auto" },
  lg: { width: 280, height: 146, className: "h-20 w-auto" },
};

export function Logo({ size = "sm" }: LogoProps) {
  const { width, height, className } = sizes[size];

  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/logo.png"
        alt="JN MFUMU SERVICE"
        width={width}
        height={height}
        className={`${className} rounded-md bg-white px-1.5 py-0.5`}
        priority
        unoptimized
      />
    </Link>
  );
}
