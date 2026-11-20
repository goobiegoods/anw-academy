import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {label && (
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold mb-3">
          {label}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-medium text-parchment leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-parchment/75 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
