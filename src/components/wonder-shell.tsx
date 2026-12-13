import { cn } from "@/lib/utils";

export function WonderShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("wonder-stage relative min-h-full overflow-hidden", className)}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
