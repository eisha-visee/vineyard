import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "outline" | "light" | "secondary";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-on-surface focus-visible:outline-primary",
  outline:
    "border border-primary text-primary hover:bg-primary hover:text-on-primary focus-visible:outline-primary",
  light:
    "bg-surface text-on-surface hover:bg-primary-container focus-visible:outline-surface",
  secondary:
    "bg-secondary text-on-secondary hover:bg-on-surface-sage focus-visible:outline-secondary",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  compact?: boolean;
  withArrow?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  compact = false,
  withArrow = false,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`font-body text-label-lg inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        compact ? "px-6 py-2" : "px-8 py-4"
      } ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {withArrow && <ArrowRight className="size-4" aria-hidden="true" />}
    </a>
  );
}
