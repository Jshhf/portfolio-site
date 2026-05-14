import { type ReactNode } from "react";

type SoftCardProps = {
  children: ReactNode;
  className?: string;
  inset?: boolean;
  as?: "article" | "section" | "div" | "aside";
};

export function SoftCard({
  children,
  className = "",
  inset = false,
  as: Component = "div",
}: SoftCardProps) {
  return (
    <Component
      className={`surface-panel ${inset ? "surface-panel--inset" : ""} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
