import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function Badge({ children, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ivory/20 px-3 py-1 text-xs font-semibold text-ivory transition-colors hover:bg-terracotta hover:border-terracotta hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
