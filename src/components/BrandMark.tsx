import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  className?: string;
  decorative?: boolean;
  framed?: boolean;
}

export function BrandMark({
  className = "h-9 w-9",
  decorative = true,
  framed = true,
}: BrandMarkProps) {
  if (!framed) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
        aria-hidden={decorative ? "true" : undefined}
      >
        <Image
          src="/images/money-makers-mark.png"
          alt={decorative ? "" : "Money Makers Egypt"}
          width={512}
          height={512}
          priority
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[#D8B159]/60 bg-[#0D0C09] p-1 shadow-[inset_0_1px_0_rgba(230,211,163,0.22)] ${className}`}
      aria-hidden={decorative ? "true" : undefined}
    >
      <Image
        src="/images/money-makers-mark.png"
        alt={decorative ? "" : "Money Makers Egypt"}
        width={512}
        height={512}
        priority
        className="h-full w-full object-contain"
      />
    </span>
  );
}
