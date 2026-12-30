import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  size?: "section" | "small";
};

const sizeClasses = {
  section: "text-lg leading-7 md:text-[1.375rem] md:leading-8",
  small: "text-label-sm",
} as const;

export function Eyebrow({
  children,
  className = "text-secondary",
  size = "section",
}: EyebrowProps) {
  return (
    <span
      className={`font-body font-bold uppercase tracking-[0.14em] ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}
