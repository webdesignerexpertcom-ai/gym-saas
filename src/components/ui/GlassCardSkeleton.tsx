export function GlassCardSkeleton() {
  return (
    <div className="glass-panel p-6 animate-pulse">
      <div className="h-4 bg-white/20 rounded w-1/3 mb-4"></div>
      <div className="h-10 bg-white/10 rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-white/5 rounded w-1/4"></div>
    </div>
  );
}
