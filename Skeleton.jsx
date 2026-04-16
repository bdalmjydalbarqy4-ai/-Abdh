export const Skeleton = ({ className = '' }) => (
  <div className={`relative overflow-hidden rounded-xl bg-white/5 ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
  </div>
);
