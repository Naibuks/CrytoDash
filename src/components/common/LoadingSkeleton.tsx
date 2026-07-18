interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-pulse rounded-2xl border border-border/50 bg-surface/70 p-6 ${className ?? ""}`}
    >
      <div className="h-4 w-24 rounded bg-border/70" />
      <div className="mt-4 h-10 w-full rounded bg-border/60" />
      <div className="mt-3 h-3 w-2/3 rounded bg-border/50" />
    </div>
  );
}
