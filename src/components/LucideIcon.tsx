import type { CSSProperties } from "react";
import type { LucideIcon as LucideIconComponent } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface LucideIconProps {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

function toPascalCase(kebab: string): string {
  return kebab
    .split("-")
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join("");
}

export function LucideIcon({ name, size = 16, className, style }: LucideIconProps) {
  const Icon = (LucideIcons as unknown as Record<string, LucideIconComponent>)[
    toPascalCase(name)
  ];

  if (!Icon) {
    return (
      <span
        className={className}
        style={{ display: "inline-block", width: size, height: size, ...style }}
        aria-hidden
      />
    );
  }

  return (
    <Icon
      size={size}
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden
    />
  );
}
