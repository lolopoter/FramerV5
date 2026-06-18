import type { ReactNode } from "react";

export function Eyebrow({
  children,
  tone = "lilac",
  className = "",
}: {
  children: ReactNode;
  tone?: "lilac" | "glass" | "dark";
  className?: string;
}) {
  const tones: Record<string, string> = {
    lilac: "bg-[#e7ddf4] text-[#5b3da6]",
    glass: "bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25",
    dark: "bg-ink/5 text-ink/70",
  };
  return (
    <span className={`eyebrow ${tones[tone]} ${className}`}>{children}</span>
  );
}
