import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({
  children,
  className = "text-secondary",
}: EyebrowProps) {
  return (
    <span className={`font-body text-label-sm font-bold uppercase ${className}`}>
      {children}
    </span>
  );
}
