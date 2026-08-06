interface SkeletonBlockProps {
  width?: string;
  height?: string;
  className?: string;
}

export default function SkeletonBlock({ width = '100%', height = '14px', className = '' }: SkeletonBlockProps) {
  return (
    <div
      className={`animate-skeleton bg-bg-3 ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
