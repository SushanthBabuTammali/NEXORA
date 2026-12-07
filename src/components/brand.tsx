import { cn } from "@/lib/utils";

export const navItems = [
  { href: "#stories", label: "Stories" },
  { href: "#moments", label: "Moments" },
  { href: "#models", label: "Models" },
  { href: "#companies", label: "Companies" },
  { href: "#you", label: "You" },
];

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-5 rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff_0%,transparent_38%),conic-gradient(from_200deg,var(--orb-b),var(--orb-a),var(--orb-c),var(--orb-d),var(--orb-b))] shadow-[inset_-2px_-3px_6px_rgb(10_6_40/0.35)]",
        className,
      )}
    />
  );
}
