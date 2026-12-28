export interface SkeletonProps {
  /** Lines of text to stand in for. */
  lines?: number;
}

/**
 * Stands in for text that is on its way. Hidden from screen readers, so always say what is
 * happening in words beside it.
 */
export function Skeleton({ lines = 3 }: SkeletonProps) {
  return (
    <div className="pl-skeleton" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="pl-skeleton__line" />
      ))}
    </div>
  );
}
