import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", className)}>
      <h2 className="font-space text-3xl md:text-5xl font-bold tracking-tight text-ivory mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-ivory/70 text-lg max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
